from pathlib import Path
import random
from _loader import load_lab_module
from topology import (
    build_wan_500,
    example1_topology,
    fiber_latency_ms,
    p1_1_inconsistent_topology,
)

LAB_DIR = Path(__file__).resolve().parents[1]
router = load_lab_module(LAB_DIR, "router")


def test_example1_exact_trace() -> None:
    graph, h = example1_topology()
    assert router.is_consistent(graph, "G", lambda n: h[n]) is True
    cost, path, _ = router.astar_search(graph, "S", "G", lambda n: h[n])
    assert cost == 9.0
    assert path[0] == "S" and path[-1] == "G"


def test_p1_1_detects_inconsistency() -> None:
    graph, h = p1_1_inconsistent_topology()
    assert router.is_consistent(graph, "G", lambda n: h[n]) is False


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
        assert p_ast[0] == src and p_ast[-1] == dst
        total_ucs += e_ucs
        total_astar += e_ast

    assert total_astar < total_ucs
