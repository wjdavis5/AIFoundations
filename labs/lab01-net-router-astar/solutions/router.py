"""Lab 1 Solution: Uniform-Cost Search, consistent A*, and consistency verification."""
import heapq
import math
from itertools import count
from typing import Callable, Dict, Hashable, List, Tuple

Graph = Dict[Hashable, List[Tuple[Hashable, float]]]


def is_consistent(
    graph: Graph, goal: Hashable, h: Callable[[Hashable], float], tol: float = 1e-9
) -> bool:
    hg = h(goal)
    if not math.isfinite(hg) or abs(hg) > tol:
        return False
    for u, neighbors in graph.items():
        hu = h(u)
        if not math.isfinite(hu) or hu < -tol:
            return False
        for v, cost in neighbors:
            hv = h(v)
            if not (math.isfinite(hv) and math.isfinite(cost)) or hv < -tol or hu > cost + hv + tol:
                return False
    return True


def _reconstruct(parent: Dict[Hashable, Hashable | None], goal: Hashable) -> List[Hashable]:
    path: List[Hashable] = []
    cur: Hashable | None = goal
    while cur is not None:
        path.append(cur)
        cur = parent[cur]
    path.reverse()
    return path


def uniform_cost_search(
    graph: Graph, start: Hashable, goal: Hashable
) -> Tuple[float, List[Hashable], int]:
    return astar_search(graph, start, goal, lambda _: 0.0)


def astar_search(
    graph: Graph,
    start: Hashable,
    goal: Hashable,
    h: Callable[[Hashable], float],
) -> Tuple[float, List[Hashable], int]:
    tie = count()
    pq: List[Tuple[float, int, float, Hashable]] = [(h(start), next(tie), 0.0, start)]
    best_g: Dict[Hashable, float] = {start: 0.0}
    parent: Dict[Hashable, Hashable | None] = {start: None}
    closed: set[Hashable] = set()
    expanded = 0

    while pq:
        _, _, g, u = heapq.heappop(pq)
        if u in closed:
            continue
        closed.add(u)
        expanded += 1
        if u == goal:
            return g, _reconstruct(parent, goal), expanded

        for v, cost in graph.get(u, []):
            if cost <= 0:
                raise ValueError(f"Edge ({u}, {v}) must have strictly positive latency; got {cost}")
            if v in closed:
                continue
            ng = g + cost
            if ng < best_g.get(v, float("inf")):
                best_g[v] = ng
                parent[v] = u
                heapq.heappush(pq, (ng + h(v), next(tie), ng, v))

    return float("inf"), [], expanded
