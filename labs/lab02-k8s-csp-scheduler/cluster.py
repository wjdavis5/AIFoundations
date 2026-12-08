"""Cluster topologies, node taints, pod tolerations, and anti-affinity constraints."""
from dataclasses import dataclass, field
from typing import Dict, FrozenSet, List, Tuple


@dataclass(frozen=True)
class NodeSpec:
    name: str
    zone: str
    cpu: int
    ram_gib: int
    gpus: int = 0
    taints: FrozenSet[str] = field(default_factory=frozenset)


@dataclass(frozen=True)
class PodSpec:
    name: str
    cpu: int
    ram_gib: int
    gpus: int = 0
    tolerations: FrozenSet[str] = field(default_factory=frozenset)
    anti_affinity: FrozenSet[str] = field(default_factory=frozenset)


def p1_2_pod_anti_affinity() -> Tuple[List[PodSpec], List[NodeSpec], Dict[str, List[str]]]:
    nodes = [
        NodeSpec("N1", "z1", cpu=16, ram_gib=64),
        NodeSpec("N2", "z2", cpu=16, ram_gib=64),
        NodeSpec("N3", "z3", cpu=16, ram_gib=64),
    ]
    pods = [
        PodSpec("P1", cpu=4, ram_gib=8, anti_affinity=frozenset({"P2", "P3"})),
        PodSpec("P2", cpu=4, ram_gib=8, anti_affinity=frozenset({"P1", "P3"})),
        PodSpec("P3", cpu=4, ram_gib=8, anti_affinity=frozenset({"P1", "P2"})),
    ]
    initial_domains = {"P1": ["N1", "N2"], "P2": ["N1", "N2", "N3"], "P3": ["N1"]}
    return pods, nodes, initial_domains


def realistic_12node_cluster() -> Tuple[List[PodSpec], List[NodeSpec]]:
    nodes = [
        NodeSpec("cpu-a1", "us-east-1a", cpu=16, ram_gib=64),
        NodeSpec("cpu-a2", "us-east-1a", cpu=16, ram_gib=64),
        NodeSpec("cpu-b1", "us-east-1b", cpu=16, ram_gib=64),
        NodeSpec("cpu-b2", "us-east-1b", cpu=16, ram_gib=64),
        NodeSpec("cpu-c1", "us-east-1c", cpu=16, ram_gib=64),
        NodeSpec("cpu-c2", "us-east-1c", cpu=16, ram_gib=64),
        NodeSpec("mem-a1", "us-east-1a", cpu=8, ram_gib=128, taints=frozenset({"high-mem"})),
        NodeSpec("mem-b1", "us-east-1b", cpu=8, ram_gib=128, taints=frozenset({"high-mem"})),
        NodeSpec("gpu-a1", "us-east-1a", cpu=16, ram_gib=64, gpus=2, taints=frozenset({"nvidia-gpu"})),
        NodeSpec("gpu-b1", "us-east-1b", cpu=16, ram_gib=64, gpus=2, taints=frozenset({"nvidia-gpu"})),
        NodeSpec("edge-a1", "us-east-1a", cpu=8, ram_gib=32, taints=frozenset({"edge"})),
        NodeSpec("edge-c1", "us-east-1c", cpu=8, ram_gib=32, taints=frozenset({"edge"})),
    ]
    pods = [
        PodSpec("vllm-shard-0", cpu=8, ram_gib=32, gpus=1, tolerations=frozenset({"nvidia-gpu"}), anti_affinity=frozenset({"vllm-shard-1"})),
        PodSpec("vllm-shard-1", cpu=8, ram_gib=32, gpus=1, tolerations=frozenset({"nvidia-gpu"}), anti_affinity=frozenset({"vllm-shard-0"})),
        PodSpec("embed-worker-0", cpu=4, ram_gib=16, gpus=1, tolerations=frozenset({"nvidia-gpu"}), anti_affinity=frozenset({"embed-worker-1"})),
        PodSpec("embed-worker-1", cpu=4, ram_gib=16, gpus=1, tolerations=frozenset({"nvidia-gpu"}), anti_affinity=frozenset({"embed-worker-0"})),
        PodSpec("redis-0", cpu=4, ram_gib=64, tolerations=frozenset({"high-mem"}), anti_affinity=frozenset({"redis-1"})),
        PodSpec("redis-1", cpu=4, ram_gib=64, tolerations=frozenset({"high-mem"}), anti_affinity=frozenset({"redis-0"})),
        PodSpec("pg-primary", cpu=6, ram_gib=48, tolerations=frozenset({"high-mem"}), anti_affinity=frozenset({"pg-replica"})),
        PodSpec("pg-replica", cpu=6, ram_gib=48, tolerations=frozenset({"high-mem"}), anti_affinity=frozenset({"pg-primary"})),
        PodSpec("ingress-0", cpu=2, ram_gib=8, tolerations=frozenset({"edge"}), anti_affinity=frozenset({"ingress-1"})),
        PodSpec("ingress-1", cpu=2, ram_gib=8, tolerations=frozenset({"edge"}), anti_affinity=frozenset({"ingress-0"})),
        PodSpec("api-0", cpu=4, ram_gib=16, anti_affinity=frozenset({"api-1", "api-2"})),
        PodSpec("api-1", cpu=4, ram_gib=16, anti_affinity=frozenset({"api-0", "api-2"})),
        PodSpec("api-2", cpu=4, ram_gib=16, anti_affinity=frozenset({"api-0", "api-1"})),
        PodSpec("prom-0", cpu=6, ram_gib=24, anti_affinity=frozenset({"prom-1"})),
        PodSpec("prom-1", cpu=6, ram_gib=24, anti_affinity=frozenset({"prom-0"})),
        PodSpec("worker-0", cpu=4, ram_gib=16),
        PodSpec("worker-1", cpu=4, ram_gib=16),
        PodSpec("worker-2", cpu=4, ram_gib=16),
    ]
    return pods, nodes


def infeasible_cluster() -> Tuple[List[PodSpec], List[NodeSpec]]:
    nodes = [
        NodeSpec("n1", "z1", cpu=8, ram_gib=16, gpus=0),
        NodeSpec("n2", "z2", cpu=8, ram_gib=16, gpus=1, taints=frozenset({"nvidia-gpu"})),
    ]
    pods = [
        PodSpec("gpu-0", cpu=4, ram_gib=8, gpus=1, tolerations=frozenset({"nvidia-gpu"}), anti_affinity=frozenset({"gpu-1"})),
        PodSpec("gpu-1", cpu=4, ram_gib=8, gpus=1, tolerations=frozenset({"nvidia-gpu"}), anti_affinity=frozenset({"gpu-0"})),
    ]
    return pods, nodes
