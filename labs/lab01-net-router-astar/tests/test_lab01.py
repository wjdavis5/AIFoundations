from pathlib import Path
import math
import random
import pytest
from _loader import load_lab_module
from topology import (
    build_wan_500,
    example1_topology,
    fiber_latency_ms,
    p1_1_inconsistent_topology,
)

LAB_DIR = Path(__file__).resolve().parents[1]
router = load_lab_module(LAB_DIR, "router")


def _verify_path_cost(graph, path, start, goal, reported_cost) -> None:
    assert path and path[0] == start and path[-1] == goal
    total = 0.0
    for u, v in zip(path, path[1:]):
        edges = [w for nbr, w in graph.get(u, []) if nbr == v]
        assert edges, f"Invalid edge ({u}, {v}) in returned path"
        total += min(edges)
    assert total == pytest.approx(reported_cost, abs=1e-6)


def test_example1_exact_trace() -> None:
    graph, h = example1_topology()
    assert router.is_consistent(graph, "G", lambda n: h[n]) is True
    cost, path, _ = router.astar_search(graph, "S", "G", lambda n: h[n])
    assert cost == 9.0
    _verify_path_cost(graph, path, "S", "G", cost)


def test_p1_1_detects_inconsistency() -> None:
    graph, h = p1_1_inconsistent_topology()
    assert router.is_consistent(graph, "G", lambda n: h[n]) is False
    cost, path, _ = router.astar_search(graph, "S", "G", lambda n: h[n])
    _verify_path_cost(graph, path, "S", "G", cost)


def test_edge_cases_and_negative_heuristic() -> None:
    g = {"S": [("G", 5.0)], "G": []}
    assert router.is_consistent(g, "G", lambda n: -10.0 if n == "S" else 0.0) is False
    assert router.is_consistent(g, "G", lambda n: float("nan") if n == "S" else 0.0) is False

    c0, p0, _ = router.astar_search(g, "S", "S", lambda _: 0.0)
    assert c0 == 0.0 and p0 == ["S"]

    disconnected = {"S": [("A", 1.0)], "A": [], "G": []}
    c_inf, p_empty, _ = router.uniform_cost_search(disconnected, "S", "G")
    assert math.isinf(c_inf) and p_empty == []

    bad_edge = {"S": [("G", 0.0)], "G": []}
    with pytest.raises(ValueError):
        router.uniform_cost_search(bad_edge, "S", "G")


def test_500_node_wan_optimality_and_expansion_savings() -> None:
    graph, coords = build_wan_500()
    nodes = list(graph.keys())
    rng = random.Random(7)

    total_ucs = 0
    total_astar = 0
    for _ in range(10):
        src, dst = rng.sample(nodes, 2)
        h_fn = lambda u, target=dst: fiber_latency_ms(coords, str(u), target)
        assert router.is_consistent(graph, dst, h_fn) is True

        c_ucs, p_ucs, e_ucs = router.uniform_cost_search(graph, src, dst)
        c_ast, p_ast, e_ast = router.astar_search(graph, src, dst, h_fn)
        assert abs(c_ucs - c_ast) < 1e-6
        _verify_path_cost(graph, p_ucs, src, dst, c_ucs)
        _verify_path_cost(graph, p_ast, src, dst, c_ast)
        total_ucs += e_ucs
        total_astar += e_ast

    assert total_astar < total_ucs
