"""Lab 3 Starter: Value Iteration, Policy Iteration, and Tabular Q-Learning."""
import random
from typing import Dict, List, Tuple


def value_iteration(
    states: List,
    actions: Dict,
    transitions: Dict,
    gamma: float = 0.9,
    tol: float = 1e-8,
) -> Tuple[Dict, Dict]:
    """Return (V_star, policy_star) via Bellman optimality sweeps."""
    raise NotImplementedError("Implement value_iteration.")


def policy_iteration(
    states: List,
    actions: Dict,
    transitions: Dict,
    gamma: float = 0.9,
    eval_tol: float = 1e-9,
) -> Tuple[Dict, Dict]:
    """Return (V_star, policy_star) by alternating iterative evaluation & improvement."""
    raise NotImplementedError("Implement policy_iteration.")


def q_learning_train(
    env,
    episodes: int = 4000,
    horizon: int = 40,
    alpha: float = 0.15,
    gamma: float = 0.9,
    seed: int = 201,
) -> Tuple[Dict, Dict]:
    """Train a model-free Q-learning agent on `env`; return (Q_table, greedy_policy)."""
    raise NotImplementedError("Implement q_learning_train.")
