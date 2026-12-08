"""Lab 1 Starter: Uniform-Cost Search, A*, and Heuristic Consistency Verification."""
from typing import Callable, Dict, Hashable, List, Tuple

Graph = Dict[Hashable, List[Tuple[Hashable, float]]]


def is_consistent(
    graph: Graph, goal: Hashable, h: Callable[[Hashable], float], tol: float = 1e-9
) -> bool:
    """Return True iff h(goal) == 0, h >= 0 everywhere, and h(u) <= cost(u, v) + h(v)."""
    raise NotImplementedError("Implement is_consistent.")


def uniform_cost_search(
    graph: Graph, start: Hashable, goal: Hashable
) -> Tuple[float, List[Hashable], int]:
    """Return (optimal_cost, path, nodes_expanded) using Dijkstra / UCS."""
    raise NotImplementedError("Implement uniform_cost_search.")


def astar_search(
    graph: Graph,
    start: Hashable,
    goal: Hashable,
    h: Callable[[Hashable], float],
) -> Tuple[float, List[Hashable], int]:
    """Return (optimal_cost, path, nodes_expanded) using A* Graph Search (optimal for consistent h)."""
    raise NotImplementedError("Implement astar_search.")
