"""Benchmark UCS vs. Geographic Fiber-Bound A* across 20 pairs in the 500-node WAN."""
import random
import statistics
import sys
import time
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR.parent))
sys.path.insert(0, str(LAB_DIR))

from _loader import load_lab_module
from topology import build_wan_500, fiber_latency_ms

router = load_lab_module(LAB_DIR, "router")


def main() -> None:
    graph, coords = build_wan_500()
    nodes = list(graph.keys())
    rng = random.Random(42)
    pairs = [(rng.choice(nodes), rng.choice(nodes)) for _ in range(20)]

    ucs_exp, astar_exp = [], []
    ucs_times, astar_times = [], []

    for src, dst in pairs:
        if src == dst:
            continue
        t0 = time.perf_counter()
        c_ucs, _, e_ucs = router.uniform_cost_search(graph, src, dst)
        ucs_times.append((time.perf_counter() - t0) * 1000.0)

        t1 = time.perf_counter()
        c_ast, _, e_ast = router.astar_search(
            graph, src, dst, lambda u, d=dst: fiber_latency_ms(coords, str(u), d)
        )
        astar_times.append((time.perf_counter() - t1) * 1000.0)

        assert abs(c_ucs - c_ast) < 1e-6
        ucs_exp.append(e_ucs)
        astar_exp.append(e_ast)

    print(f"500-node WAN Benchmark ({len(ucs_exp)} routes)")
    print(f"Mean expansions -> UCS: {statistics.mean(ucs_exp):.1f} | A*: {statistics.mean(astar_exp):.1f}")
    print(f"Max latency ms  -> UCS: {max(ucs_times):.2f} ms | A*: {max(astar_times):.2f} ms")


if __name__ == "__main__":
    main()
