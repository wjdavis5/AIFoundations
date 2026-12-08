from pathlib import Path
from _loader import load_lab_module
from cluster import (
    infeasible_cluster,
    p1_2_pod_anti_affinity,
    realistic_12node_cluster,
)

LAB_DIR = Path(__file__).resolve().parents[1]
sched = load_lab_module(LAB_DIR, "scheduler")


def test_p1_2_ac3_solves_without_backtracking() -> None:
    _, _, initial = p1_2_pod_anti_affinity()
    domains = {k: list(v) for k, v in initial.items()}
    neighbors = {"P1": ["P2", "P3"], "P2": ["P1", "P3"], "P3": ["P1", "P2"]}
    assert sched.ac3(domains, neighbors, lambda xi, x, xj, y: x != y) is True
    assert domains == {"P1": ["N2"], "P2": ["N3"], "P3": ["N1"]}


def test_12node_cluster_schedule_invariants() -> None:
    pods, nodes = realistic_12node_cluster()
    plan = sched.schedule_pods(pods, nodes)
    assert plan is not None
    assert set(plan.keys()) == {p.name for p in pods}

    node_map = {n.name: n for n in nodes}
    usage = {n.name: [0, 0, 0] for n in nodes}
    for pod in pods:
        n_name = plan[pod.name]
        node = node_map[n_name]
        assert node.taints.issubset(pod.tolerations)
        for peer in pod.anti_affinity:
            assert plan[peer] != n_name
        usage[n_name][0] += pod.cpu
        usage[n_name][1] += pod.ram_gib
        usage[n_name][2] += pod.gpus

    for n in nodes:
        cpu, ram, gpu = usage[n.name]
        assert cpu <= n.cpu and ram <= n.ram_gib and gpu <= n.gpus


def test_infeasible_cluster_returns_none() -> None:
    pods, nodes = infeasible_cluster()
    assert sched.schedule_pods(pods, nodes) is None
