import math
from pathlib import Path

from _loader import load_lab_module
from dag_spec import exact_hmm_filter_degraded, example3_dag, microservice_12_dag

LAB_DIR = Path(__file__).resolve().parents[1]
rca = load_lab_module(LAB_DIR, "rca")


def test_example3_exact_and_explaining_away() -> None:
    cpts = example3_dag()
    post_n0 = rca.variable_elimination(cpts, "D", {"A": 1, "N": 0}, ["T"])
    assert math.isclose(post_n0[1], 0.0724 / 0.1300, rel_tol=1e-9)

    post_n1 = rca.variable_elimination(cpts, "D", {"A": 1, "N": 1}, ["T"])
    assert post_n1[1] < post_n0[1]

    # Unconditional prior and d-separated collider without Alert observed
    prior_d = rca.variable_elimination(cpts, "D", {}, ["N", "T", "A"])
    assert math.isclose(prior_d[1], 0.10, abs_tol=1e-9)
    indep_d = rca.variable_elimination(cpts, "D", {"N": 1}, ["T", "A"])
    assert math.isclose(indep_d[1], 0.10, abs_tol=1e-9)
    obs_d = rca.variable_elimination(cpts, "D", {"D": 1}, ["T", "N", "A"])
    assert obs_d == {0: 0.0, 1: 1.0}


def test_12_service_dag_order_invariance() -> None:
    nodes, cpts = microservice_12_dag()
    evidence = {"Pager_5xx": 1, "SLO_Latency_Alert": 1, "Net_Backbone": 0}
    hidden = [n for n in nodes if n != "DB_Primary" and n not in evidence]

    post_fwd = rca.variable_elimination(cpts, "DB_Primary", evidence, hidden)
    post_rev = rca.variable_elimination(cpts, "DB_Primary", evidence, list(reversed(hidden)))

    assert math.isclose(post_fwd[1], post_rev[1], abs_tol=1e-9)
    assert post_fwd[1] > 0.05  # Alert raises posterior DB_Primary fault probability over 5% prior


def test_particle_filter_tracks_exact_hmm() -> None:
    obs_seq = [1, 1, 0, 1, 1, 1, 0, 0, 0, 1]
    exact = exact_hmm_filter_degraded(obs_seq)
    pf = rca.ParticleFilter(n_particles=4000, seed=201)
    est = [pf.step(obs) for obs in obs_seq]

    # Exact P3.2 rational posterior at t=2 (index 1) is 584/681 (~0.857562)
    assert math.isclose(exact[1], 584.0 / 681.0, abs_tol=1e-9)
    mae = sum(abs(a - b) for a, b in zip(exact, est)) / len(exact)
    assert mae < 0.04
