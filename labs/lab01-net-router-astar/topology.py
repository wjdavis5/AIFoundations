"""Deterministic 500-node WAN topology and Example 1 / Problem P1.1 fixtures."""
import math
import random
from typing import Dict, List, Tuple

Graph = Dict[str, List[Tuple[str, float]]]
Coords = Dict[str, Tuple[float, float]]

FIBER_SPEED_KM_PER_MS = 204.0  # ~c / 1.47 refractive index in silica fiber


def haversine_km(p1: Tuple[float, float], p2: Tuple[float, float]) -> float:
    lat1, lon1 = map(math.radians, p1)
    lat2, lon2 = map(math.radians, p2)
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    a = math.sin(dlat / 2.0) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2.0) ** 2
    return 2.0 * 6371.0 * math.asin(min(1.0, math.sqrt(a)))


def fiber_latency_ms(coords: Coords, u: str, v: str) -> float:
    """Guaranteed admissible & consistent speed-of-light lower bound."""
    return haversine_km(coords[u], coords[v]) / FIBER_SPEED_KM_PER_MS


def build_wan_500(seed: int = 201) -> Tuple[Graph, Coords]:
    """Generate a connected 500-node WAN graph with physically realistic link latencies."""
    rng = random.Random(seed)
    nodes = [f"dc-{i:03d}" for i in range(500)]
    coords: Coords = {
        n: (rng.uniform(-45.0, 60.0), rng.uniform(-125.0, 140.0)) for n in nodes
    }
    graph: Graph = {n: [] for n in nodes}
    seen_edges = set()

    def add_bidir(u: str, v: str) -> None:
        if u == v or (u, v) in seen_edges:
            return
        seen_edges.add((u, v))
        seen_edges.add((v, u))
        base = fiber_latency_ms(coords, u, v)
        # Actual one-way propagation latency includes routing hops + congestion >= physical lower bound
        w_uv = round(base * rng.uniform(1.05, 1.85) + rng.uniform(0.1, 1.5), 4)
        w_vu = round(base * rng.uniform(1.05, 1.85) + rng.uniform(0.1, 1.5), 4)
        graph[u].append((v, w_uv))
        graph[v].append((u, w_vu))

    # Connect each node to its 5 nearest geographic peers + a spanning backbone chain
    for i in range(len(nodes) - 1):
        add_bidir(nodes[i], nodes[i + 1])

    for u in nodes:
        nearest = sorted(
            (v for v in nodes if v != u),
            key=lambda v: haversine_km(coords[u], coords[v]),
        )[:5]
        for v in nearest:
            add_bidir(u, v)

    return graph, coords


def example1_topology() -> Tuple[Graph, Dict[str, float]]:
    graph: Graph = {
        "S": [("A", 2.0), ("B", 5.0)],
        "A": [("B", 1.0), ("C", 4.0)],
        "B": [("D", 2.0)],
        "C": [("G", 3.0)],
        "D": [("G", 4.0)],
        "G": [],
    }
    h = {"S": 6.0, "A": 5.0, "B": 4.0, "C": 2.0, "D": 3.0, "G": 0.0}
    return graph, h


def p1_1_inconsistent_topology() -> Tuple[Graph, Dict[str, float]]:
    graph: Graph = {
        "S": [("A", 1.0), ("B", 3.0)],
        "A": [("B", 1.0)],
        "B": [("G", 10.0)],
        "G": [],
    }
    h = {"S": 10.0, "A": 11.0, "B": 5.0, "G": 0.0}
    return graph, h
