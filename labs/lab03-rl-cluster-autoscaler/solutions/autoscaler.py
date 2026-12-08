"""Lab 3 Solution: Value Iteration, Policy Iteration, and Q-Learning Autoscaler."""
import random
from collections import defaultdict
from typing import Dict, List, Tuple


def _q_value(V: Dict, transitions: Dict, s, a, gamma: float) -> float:
    return sum(prob * (rew + gamma * V[s_next]) for prob, s_next, rew in transitions[(s, a)])


def value_iteration(
    states: List,
    actions: Dict,
    transitions: Dict,
    gamma: float = 0.9,
    tol: float = 1e-8,
) -> Tuple[Dict, Dict]:
    V = {s: 0.0 for s in states}
    stop_thresh = tol * (1.0 - gamma) / gamma if gamma > 0.0 else tol
    while True:
        delta = 0.0
        V_next = {}
        for s in states:
            V_next[s] = max(_q_value(V, transitions, s, a, gamma) for a in actions[s])
            delta = max(delta, abs(V_next[s] - V[s]))
        V = V_next
        if delta < stop_thresh:
            break

    policy = {
        s: max(actions[s], key=lambda a: _q_value(V, transitions, s, a, gamma))
        for s in states
    }
    return V, policy


def policy_iteration(
    states: List,
    actions: Dict,
    transitions: Dict,
    gamma: float = 0.9,
    eval_tol: float = 1e-9,
) -> Tuple[Dict, Dict]:
    policy = {s: actions[s][0] for s in states}
    V = {s: 0.0 for s in states}
    eval_stop = eval_tol * (1.0 - gamma) / gamma if gamma > 0.0 else eval_tol

    while True:
        # Iterative Policy Evaluation
        while True:
            delta = 0.0
            for s in states:
                v_new = _q_value(V, transitions, s, policy[s], gamma)
                delta = max(delta, abs(v_new - V[s]))
                V[s] = v_new
            if delta < eval_stop:
                break

        # Policy Improvement (require strict > 1e-12 gain to prevent tie cycling)
        stable = True
        for s in states:
            cur_q = _q_value(V, transitions, s, policy[s], gamma)
            best_a = max(actions[s], key=lambda a: _q_value(V, transitions, s, a, gamma))
            best_q = _q_value(V, transitions, s, best_a, gamma)
            if best_a != policy[s] and best_q > cur_q + 1e-12:
                policy[s] = best_a
                stable = False
        if stable:
            break

    return V, policy


def q_learning_train(
    env,
    episodes: int = 4000,
    horizon: int = 40,
    alpha: float = 0.15,
    gamma: float = 0.9,
    seed: int = 201,
) -> Tuple[Dict, Dict]:
    rng = random.Random(seed)
    Q: Dict[Tuple, float] = defaultdict(float)
    counts: Dict[Tuple, int] = defaultdict(int)

    for ep in range(episodes):
        eps = max(0.02, 0.35 * (1.0 - ep / episodes))
        s = rng.choice(env.states)
        for _ in range(horizon):
            acts = env.actions[s]
            if rng.random() < eps:
                a = rng.choice(acts)
            else:
                a = max(acts, key=lambda act: Q[(s, act)])

            s_next, rew = env.step(s, a, rng)
            best_next = max(Q[(s_next, ap)] for ap in env.actions[s_next])
            counts[(s, a)] += 1
            cur_alpha = alpha / (1.0 + 0.02 * counts[(s, a)])
            Q[(s, a)] += cur_alpha * (rew + gamma * best_next - Q[(s, a)])
            s = s_next

    greedy_policy = {
        s: max(env.actions[s], key=lambda act: Q[(s, act)]) for s in env.states
    }
    return dict(Q), greedy_policy
