"""Lab 2 Solution: AC-3 arc consistency + MRV/LCV backtracking K8s pod scheduler."""
from collections import deque
from typing import Callable, Dict, List, Optional
from cluster import NodeSpec, PodSpec


def ac3(
    domains: Dict[str, List[str]],
    neighbors: Dict[str, List[str]],
    consistent: Callable[[str, str, str, str], bool],
) -> bool:
    if any(not d for d in domains.values()):
        return False
    queue = deque((xi, xj) for xi in domains for xj in neighbors.get(xi, []))
    while queue:
        xi, xj = queue.popleft()
        kept = [x for x in domains[xi] if any(consistent(xi, x, xj, y) for y in domains[xj])]
        if len(kept) < len(domains[xi]):
            domains[xi] = kept
            if not kept:
                return False
            for xk in neighbors.get(xi, []):
                if xk != xj:
                    queue.append((xk, xi))
    return True


def select_mrv_var(
    unassigned: List[str],
    domains: Dict[str, List[str]],
    neighbors: Dict[str, List[str]],
) -> str:
    unassigned_set = set(unassigned)
    return min(
        unassigned,
        key=lambda v: (
            len(domains[v]),
            -sum(1 for nbr in neighbors.get(v, []) if nbr in unassigned_set),
        ),
    )


def order_lcv_values(
    var: str,
    domains: Dict[str, List[str]],
    neighbors: Dict[str, List[str]],
    consistent: Callable[[str, str, str, str], bool],
) -> List[str]:
    def conflicts(val: str) -> int:
        count = 0
        for nbr in neighbors.get(var, []):
            for y in domains[nbr]:
                if not consistent(var, val, nbr, y):
                    count += 1
        return count

    return sorted(domains[var], key=conflicts)


def schedule_pods(
    pods: List[PodSpec],
    nodes: List[NodeSpec],
    initial_domains: Optional[Dict[str, List[str]]] = None,
) -> Optional[Dict[str, str]]:
    pod_map = {p.name: p for p in pods}
    node_map = {n.name: n for n in nodes}

    domains: Dict[str, List[str]] = {}
    for p in pods:
        cand = initial_domains[p.name] if initial_domains and p.name in initial_domains else [n.name for n in nodes]
        domains[p.name] = [
            n_name
            for n_name in cand
            if n_name in node_map
            and (
                p.cpu <= node_map[n_name].cpu
                and p.ram_gib <= node_map[n_name].ram_gib
                and p.gpus <= node_map[n_name].gpus
                and node_map[n_name].taints.issubset(p.tolerations)
            )
        ]
        if not domains[p.name]:
            return None

    neighbors: Dict[str, List[str]] = {
        p.name: sorted(other for other in p.anti_affinity if other in pod_map) for p in pods
    }
    # Ensure symmetry in anti-affinity neighbor map
    for p in pods:
        for other in p.anti_affinity:
            if other in pod_map and p.name not in neighbors[other]:
                neighbors[other].append(p.name)

    def consistent(xi: str, ni: str, xj: str, nj: str) -> bool:
        if xj in pod_map[xi].anti_affinity or (xj in pod_map and xi in pod_map[xj].anti_affinity):
            return ni != nj
        return True

    if not ac3(domains, neighbors, consistent):
        return None

    used_cpu = {n.name: 0 for n in nodes}
    used_ram = {n.name: 0 for n in nodes}
    used_gpu = {n.name: 0 for n in nodes}
    assignment: Dict[str, str] = {}

    def backtrack(cur_domains: Dict[str, List[str]]) -> Optional[Dict[str, str]]:
        if len(assignment) == len(pods):
            return dict(assignment)

        unassigned = [p.name for p in pods if p.name not in assignment]
        var = select_mrv_var(unassigned, cur_domains, neighbors)
        pod = pod_map[var]

        for node_name in order_lcv_values(var, cur_domains, neighbors, consistent):
            node = node_map[node_name]
            if (
                used_cpu[node_name] + pod.cpu > node.cpu
                or used_ram[node_name] + pod.ram_gib > node.ram_gib
                or used_gpu[node_name] + pod.gpus > node.gpus
            ):
                continue
            if any(
                nbr in assignment and not consistent(var, node_name, nbr, assignment[nbr])
                for nbr in neighbors[var]
            ):
                continue

            next_domains = {k: list(v) for k, v in cur_domains.items()}
            next_domains[var] = [node_name]
            if not ac3(next_domains, neighbors, consistent):
                continue

            assignment[var] = node_name
            used_cpu[node_name] += pod.cpu
            used_ram[node_name] += pod.ram_gib
            used_gpu[node_name] += pod.gpus

            res = backtrack(next_domains)
            if res is not None:
                return res

            del assignment[var]
            used_cpu[node_name] -= pod.cpu
            used_ram[node_name] -= pod.ram_gib
            used_gpu[node_name] -= pod.gpus

        return None

    return backtrack(domains)
