"""Discrete Cluster Autoscaler MDP & Example 2 MDP fixture."""
import random
from typing import Dict, List, Tuple

State = Tuple[int, int]  # (replicas in 1..4, load_tier in 0..2)
TransitionList = List[Tuple[float, object, float]]


def example2_mdp():
    states = ["H", "D"]
    actions = {"H": ["Wait"], "D": ["Wait", "ScaleUp"]}
    transitions = {
        ("H", "Wait"): [(0.8, "H", 10.0), (0.2, "D", 10.0)],
        ("D", "Wait"): [(0.9, "D", -5.0), (0.1, "H", -5.0)],
        ("D", "ScaleUp"): [(0.8, "H", -2.0), (0.2, "D", -2.0)],
    }
    return states, actions, transitions


class ClusterAutoscalerMDP:
    """12-state stochastic autoscaler MDP (replicas 1..4 x load_tier 0..2)."""

    LOAD_PROBS = {
        0: [(0.75, 0), (0.20, 1), (0.05, 2)],
        1: [(0.25, 0), (0.55, 1), (0.20, 2)],
        2: [(0.10, 0), (0.30, 1), (0.60, 2)],
    }
    REQUIRED_REPLICAS = {0: 1, 1: 2, 2: 4}

    def __init__(self) -> None:
        self.states: List[State] = [(r, load) for r in (1, 2, 3, 4) for load in (0, 1, 2)]
        self.action_list = ["down", "hold", "up"]
        self.actions: Dict[State, List[str]] = {s: list(self.action_list) for s in self.states}
        self.transitions: Dict[Tuple[State, str], List[Tuple[float, State, float]]] = {}

        for r, load in self.states:
            for act in self.action_list:
                if act == "down":
                    next_r = max(1, r - 1)
                elif act == "up":
                    next_r = min(4, r + 1)
                else:
                    next_r = r

                churn_pen = 0.5 if next_r != r else 0.0
                entries: List[Tuple[float, State, float]] = []
                for prob, next_load in self.LOAD_PROBS[load]:
                    deficit = max(0, self.REQUIRED_REPLICAS[next_load] - next_r)
                    reward = -2.0 * next_r - 25.0 * deficit - churn_pen
                    entries.append((prob, (next_r, next_load), reward))
                self.transitions[((r, load), act)] = entries

    def step(self, state: State, action: str, rng: random.Random) -> Tuple[State, float]:
        entries = self.transitions[(state, action)]
        u = rng.random()
        cum = 0.0
        for prob, next_s, rew in entries:
            cum += prob
            if u <= cum:
                return next_s, rew
        _, next_s, rew = entries[-1]
        return next_s, rew
