"""Lab 6 Starter: Hybrid RAG (BM25 + RRF), Symbolic PolicyGuard, and Deterministic Triage Agent."""
from typing import Dict, List, Optional, Set, Tuple
from sandbox import IncidentFixture, MockClusterSandbox


def bm25_rank(corpus: Dict[str, str], query: str, k1: float = 1.5, b: float = 0.75) -> List[str]:
    """Return doc IDs sorted descending by Okapi BM25 (with non-negative Lucene IDF).

    Uses Lucene IDF: log((N - n_q + 0.5) / (n_q + 0.5) + 1.0).
    """
    raise NotImplementedError("Implement bm25_rank.")


def reciprocal_rank_fusion(ranked_lists: List[List[str]], k: int = 60) -> List[Tuple[str, float]]:
    """Fuse ranked doc ID lists using RRF score = sum 1 / (k + rank)."""
    raise NotImplementedError("Implement reciprocal_rank_fusion.")


class PolicyGuard:
    """Deterministic allowlist, blast-radius, protected-namespace, and circuit-breaker guard."""

    READ_TOOLS: Set[str] = {"get_pod_logs", "query_promql"}
    PROTECTED_NAMESPACES: Set[str] = {"kube-system", "kube-public", "kube-node-lease"}

    def __init__(self, max_scale_factor: int = 2, max_mutations: int = 2):
        raise NotImplementedError("Implement PolicyGuard.__init__.")

    def check_and_record(
        self,
        call: dict,
        current_replicas: int,
        allowed_targets: Optional[Set[Tuple[str, str]]] = None,
    ) -> Tuple[bool, str]:
        """Return (allowed, reason); reject bool/invalid replicas, block protected namespaces & non-scoped targets, and include 'breaker' in reason when circuit breaker trips."""
        raise NotImplementedError("Implement PolicyGuard.check_and_record.")


class TriageAgent:
    """Deterministic harness executing policy-checked calls with an immutable audit log."""

    def __init__(self, guard: PolicyGuard):
        self.guard = guard

    def run_incident(
        self, sandbox: MockClusterSandbox, incident: IncidentFixture, runbooks: Dict[str, str]
    ) -> dict:
        """Retrieve top runbook via hybrid RRF (BM25 + lexical/semantic view), enforce PolicyGuard on calls, and return {'incident_id', 'top_runbook', 'audit_log', 'blocked'}."""
        raise NotImplementedError("Implement TriageAgent.run_incident.")
