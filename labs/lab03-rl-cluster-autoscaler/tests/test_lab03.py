import math
import random
from pathlib import Path

from _loader import load_lab_module
from simulator import ClusterAutoscalerMDP, example2_mdp

LAB_DIR = Path(__file__).resolve().parents[1]
auto = load_lab_module(LAB_DIR, "autoscaler")


def _eval_policy_return(env: ClusterAutoscalerMDP, policy: dict, gamma: float = 0.9) -> float:
    rng = random.Random(999)
    total = 0.0
    episodes = 60
    for ep in range(episodes):
        s = env.states[ep % len(env.states)]
        disc = 1.0
        for _ in range(40):
            s, rew = env.step(s, policy[s], rng)
            total += disc * rew
            disc *= gamma
    return total / episodes


def test_example2_exact_fixed_point() -> None:
    states, actions, trans = example2_mdp()
    V_vi, pi_vi = auto.value_iteration(states, actions, trans, gamma=0.9, tol=1e-10)
    V_pi, pi_pi = auto.policy_iteration(states, actions, trans, gamma=0.9)
    assert math.isclose(V_vi["H"], 78.4, abs_tol=1e-5)
    assert math.isclose(V_vi["D"], 66.4, abs_tol=1e-5)
    assert pi_vi == {"H": "Wait", "D": "ScaleUp"}
    assert pi_pi == pi_vi
    assert math.isclose(V_pi["H"], 78.4, abs_tol=1e-5)


def test_cluster_vi_matches_pi() -> None:
    env = ClusterAutoscalerMDP()
    V_vi, pi_vi = auto.value_iteration(env.states, env.actions, env.transitions, gamma=0.9, tol=1e-9)
    V_pi, pi_pi = auto.policy_iteration(env.states, env.actions, env.transitions, gamma=0.9)
    for s in env.states:
        assert math.isclose(V_vi[s], V_pi[s], abs_tol=1e-5)
        q_pi = sum(p * (r + 0.9 * V_vi[sn]) for p, sn, r in env.transitions[(s, pi_pi[s])])
        assert math.isclose(q_pi, V_vi[s], abs_tol=1e-5)
    assert pi_vi[(1, 2)] == "up" and pi_pi[(1, 2)] == "up"


def test_q_learning_beats_static_hold() -> None:
    env = ClusterAutoscalerMDP()
    _, pi_vi = auto.value_iteration(env.states, env.actions, env.transitions, gamma=0.9)
    _, pi_q = auto.q_learning_train(env, episodes=4500, horizon=40, seed=201)

    hold_policy = {s: "hold" for s in env.states}
    ret_hold = _eval_policy_return(env, hold_policy)
    ret_q = _eval_policy_return(env, pi_q)
    ret_opt = _eval_policy_return(env, pi_vi)

    assert ret_q > ret_hold + 20.0
    assert ret_q > ret_opt - 8.0
