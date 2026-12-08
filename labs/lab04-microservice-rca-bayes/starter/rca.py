"""Lab 4 Starter: Factor Variable Elimination and HMM Particle Filter."""
import random
from typing import Dict, List, Tuple
from dag_spec import CPT


class Factor:
    def __init__(self, vars_: Tuple[str, ...], table: Dict[Tuple[int, ...], float]):
        self.vars = vars_
        self.table = table

    def restrict(self, var: str, val: int) -> "Factor":
        """Slice factor fixing `var = val`."""
        raise NotImplementedError("Implement Factor.restrict.")

    def sum_out(self, var: str) -> "Factor":
        """Marginalize out `var` by summing over {0, 1}."""
        raise NotImplementedError("Implement Factor.sum_out.")


def multiply_factors(f1: Factor, f2: Factor) -> Factor:
    """Pointwise product of two factors sharing zero or more variables."""
    raise NotImplementedError("Implement multiply_factors.")


def variable_elimination(
    cpts: List[CPT],
    query_var: str,
    evidence: Dict[str, int],
    elim_order: List[str],
) -> Dict[int, float]:
    """Return exact normalized posterior {0: p0, 1: p1} for query_var | evidence (assuming consistent evidence)."""
    raise NotImplementedError("Implement variable_elimination.")


class ParticleFilter:
    """Sequential Importance Resampling particle filter for binary server health (0=OK, 1=Deg)."""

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
        raise NotImplementedError("Implement ParticleFilter.__init__.")

    def step(self, obs_spike: int) -> float:
        """Advance one tick (predict if t>0, weight by obs_spike, resample) and return P(Degraded)."""
        raise NotImplementedError("Implement ParticleFilter.step.")
