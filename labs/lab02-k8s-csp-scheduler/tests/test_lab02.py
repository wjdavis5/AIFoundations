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


def test_mrv_unassigned_degree_and_lcv() -> None:
    domains = {"A": ["N1", "N2"], "B": ["N1", "N2"], "C": ["N1", "N2"], "D": ["N1"]}
    neighbors = {
        "A": ["B", "C"],
        "B": ["A", "C", "D"],  # 3 total neighbors, but D is already assigned -> only 2 unassigned
        "C": ["A", "B"],
        "D": ["B"],
    }
    # A and B both have domain size 2 and 2 unassigned neighbors (A<B alphabetically)
    assert sched.select_mrv_var(["A", "B", "C"], domains, neighbors) == "A"
    # B appears first and has higher total degree (2, all assigned D/E), while A has 1 unassigned neighbor C:
    neighbors2 = {"A": ["C"], "B": ["D", "E"], "C": ["A"], "D": ["B"], "E": ["B"]}
    assert (
        sched.select_mrv_var(
            ["B", "A", "C"],
            {"A": ["N1", "N2"], "B": ["N1", "N2"], "C": ["N1", "N2", "N3"]},
            neighbors2,
        )
        == "A"
    )

    lcv = sched.order_lcv_values(
        "A",
        {"A": ["N1", "N2"], "C": ["N1"]},
        {"A": ["C"], "C": ["A"]},
        lambda xi, x, xj, y: x != y,
    )
    assert lcv == ["N2", "N1"]


def test_infeasible_cluster_returns_none() -> None:
    pods, nodes = infeasible_cluster()
    assert sched.schedule_pods(pods, nodes) is None
    assert sched.ac3({"A": [], "B": ["N1"]}, {"A": ["B"], "B": ["A"]}, lambda xi, x, xj, y: x != y) is False
