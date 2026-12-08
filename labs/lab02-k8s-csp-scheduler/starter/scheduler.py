"""Lab 2 Starter: AC-3, MRV/LCV heuristics, and Kubernetes CSP pod scheduler."""
from typing import Callable, Dict, List, Optional
from cluster import NodeSpec, PodSpec


def ac3(
    domains: Dict[str, List[str]],
    neighbors: Dict[str, List[str]],
    consistent: Callable[[str, str, str, str], bool],
) -> bool:
    """Enforce binary arc consistency on domains in-place; return False on wipeout."""
    raise NotImplementedError("Implement ac3.")


def select_mrv_var(
    unassigned: List[str],
    domains: Dict[str, List[str]],
    neighbors: Dict[str, List[str]],
) -> str:
    """Pick variable with smallest domain (tie-break by highest unassigned-neighbor degree)."""
    raise NotImplementedError("Implement select_mrv_var.")


def order_lcv_values(
    var: str,
    domains: Dict[str, List[str]],
    neighbors: Dict[str, List[str]],
    consistent: Callable[[str, str, str, str], bool],
) -> List[str]:
    """Order values of `var` from least constraining to most constraining for neighbors."""
    raise NotImplementedError("Implement order_lcv_values.")


def schedule_pods(
    pods: List[PodSpec],
    nodes: List[NodeSpec],
    initial_domains: Optional[Dict[str, List[str]]] = None,
) -> Optional[Dict[str, str]]:
    """Return {pod_name: node_name} satisfying taints, anti-affinity, and capacities, or None."""
    raise NotImplementedError("Implement schedule_pods.")
