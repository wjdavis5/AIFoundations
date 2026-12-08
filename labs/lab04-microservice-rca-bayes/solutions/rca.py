"""Lab 4 Solution: Variable Elimination over Bayes Nets & HMM Particle Filter."""
import random
from itertools import product
from typing import Dict, List, Tuple
from dag_spec import CPT


class Factor:
    def __init__(self, vars_: Tuple[str, ...], table: Dict[Tuple[int, ...], float]):
        self.vars = vars_
        self.table = table

    def restrict(self, var: str, val: int) -> "Factor":
        if var not in self.vars:
            return self
        idx = self.vars.index(var)
        new_vars = self.vars[:idx] + self.vars[idx + 1:]
        new_table = {
            k[:idx] + k[idx + 1:]: p for k, p in self.table.items() if k[idx] == val
        }
        return Factor(new_vars, new_table)

    def sum_out(self, var: str) -> "Factor":
        if var not in self.vars:
            return self
        idx = self.vars.index(var)
        new_vars = self.vars[:idx] + self.vars[idx + 1:]
        new_table: Dict[Tuple[int, ...], float] = {}
        for k, p in self.table.items():
            nk = k[:idx] + k[idx + 1:]
            new_table[nk] = new_table.get(nk, 0.0) + p
        return Factor(new_vars, new_table)


def multiply_factors(f1: Factor, f2: Factor) -> Factor:
    all_vars = f1.vars + tuple(v for v in f2.vars if v not in f1.vars)
    i1 = [all_vars.index(v) for v in f1.vars]
    i2 = [all_vars.index(v) for v in f2.vars]
    new_table: Dict[Tuple[int, ...], float] = {}
    for assign in product((0, 1), repeat=len(all_vars)):
        k1 = tuple(assign[i] for i in i1)
        k2 = tuple(assign[i] for i in i2)
        new_table[assign] = f1.table[k1] * f2.table[k2]
    return Factor(all_vars, new_table)


def variable_elimination(
    cpts: List[CPT],
    query_var: str,
    evidence: Dict[str, int],
    elim_order: List[str],
) -> Dict[int, float]:
    if query_var in evidence:
        # Check whether the remaining non-query evidence is possible when other evidence is provided
        v = evidence[query_var]
        if len(evidence) == 1:
            return {0: 1.0 if v == 0 else 0.0, 1: 1.0 if v == 1 else 0.0}
        factors_ev: List[Factor] = []
        for vars_, table in cpts:
            f = Factor(vars_, dict(table))
            for ev_var, ev_val in evidence.items():
                if ev_var in f.vars:
                    f = f.restrict(ev_var, ev_val)
            factors_ev.append(f)
        for h in elim_order:
            if h in evidence:
                continue
            rel = [f for f in factors_ev if h in f.vars]
            if not rel:
                continue
            factors_ev = [f for f in factors_ev if h not in f.vars]
            joined = rel[0]
            for other in rel[1:]:
                joined = multiply_factors(joined, other)
            factors_ev.append(joined.sum_out(h))
        res_ev = factors_ev[0]
        for other in factors_ev[1:]:
            res_ev = multiply_factors(res_ev, other)
        for rem in list(res_ev.vars):
            res_ev = res_ev.sum_out(rem)
        if res_ev.table.get((), 0.0) <= 0.0:
            raise ValueError("Evidence has zero joint probability.")
        return {0: 1.0 if v == 0 else 0.0, 1: 1.0 if v == 1 else 0.0}

    factors: List[Factor] = []
    for vars_, table in cpts:
        f = Factor(vars_, dict(table))
        for ev_var, ev_val in evidence.items():
            if ev_var in f.vars:
                f = f.restrict(ev_var, ev_val)
        factors.append(f)

    for h in elim_order:
        if h == query_var or h in evidence:
            continue
        relevant = [f for f in factors if h in f.vars]
        if not relevant:
            continue
        factors = [f for f in factors if h not in f.vars]
        joined = relevant[0]
        for other in relevant[1:]:
            joined = multiply_factors(joined, other)
        factors.append(joined.sum_out(h))

    result = factors[0]
    for other in factors[1:]:
        result = multiply_factors(result, other)

    # Ensure result only spans query_var (marginalize any stray vars just in case)
    for v in list(result.vars):
        if v != query_var:
            result = result.sum_out(v)

    p0 = result.table[(0,)]
    p1 = result.table[(1,)]
    z = p0 + p1
    if z <= 0.0:
        raise ValueError("Evidence has zero joint probability.")
    return {0: p0 / z, 1: p1 / z}


class ParticleFilter:
    def __init__(
        self,
        n_particles: int = 2000,
        p_init_deg: float = 0.1,
        trans_ok_to_ok: float = 0.9,
        trans_deg_to_deg: float = 0.8,
        emit_ok_spike: float = 0.1,
        emit_deg_spike: float = 0.8,
        seed: int = 201,
    ):
        self.n = n_particles
        self.rng = random.Random(seed)
        self.p_ok_ok = trans_ok_to_ok
        self.p_deg_deg = trans_deg_to_deg
        self.emit_ok_spike = emit_ok_spike
        self.emit_deg_spike = emit_deg_spike
        self.particles = [1 if self.rng.random() < p_init_deg else 0 for _ in range(n_particles)]
        self.steps = 0

    def step(self, obs_spike: int) -> float:
        if self.steps > 0:
            next_p = []
            for s in self.particles:
                if s == 0:
                    next_p.append(0 if self.rng.random() < self.p_ok_ok else 1)
                else:
                    next_p.append(1 if self.rng.random() < self.p_deg_deg else 0)
            self.particles = next_p
        self.steps += 1

        e_ok = self.emit_ok_spike if obs_spike == 1 else (1.0 - self.emit_ok_spike)
        e_deg = self.emit_deg_spike if obs_spike == 1 else (1.0 - self.emit_deg_spike)
        weights = [e_deg if s == 1 else e_ok for s in self.particles]
        total_w = sum(weights)
        if total_w <= 0.0:
            weights = [1.0] * self.n
            total_w = float(self.n)
        p_deg = sum(w for s, w in zip(self.particles, weights) if s == 1) / total_w

        # Systematic resampling for low variance
        step_size = total_w / self.n
        u0 = self.rng.uniform(0.0, step_size)
        resampled: List[int] = []
        cum = weights[0]
        idx = 0
        for m in range(self.n):
            target = u0 + m * step_size
            while target > cum and idx < self.n - 1:
                idx += 1
                cum += weights[idx]
            resampled.append(self.particles[idx])
        self.particles = resampled
        return p_deg
