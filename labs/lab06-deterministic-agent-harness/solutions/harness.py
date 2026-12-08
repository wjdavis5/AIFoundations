"""Lab 6 Solution: BM25 + RRF Hybrid Retrieval, Symbolic PolicyGuard & Deterministic Agent."""
import math
import re
from collections import Counter
from typing import Dict, List, Optional, Set, Tuple
from sandbox import IncidentFixture, MockClusterSandbox


def _tokenize(text: str) -> List[str]:
    return re.findall(r"[a-z0-9_]+", text.lower())


def _char_trigram_semantic_rank(corpus: Dict[str, str], query: str) -> List[str]:
    """Deterministic lightweight semantic/concept ranker using character 3-grams + concept tags."""
    concepts = {
        "oomkilled": "concept_memory_oom",
        "memory": "concept_memory_oom",
        "cpu": "concept_compute_load",
        "spike": "concept_compute_load",
        "latency": "concept_compute_load",
        "dns": "concept_dns",
        "servfail": "concept_dns",
        "coredns": "concept_dns",
        "pgpool": "concept_database",
        "db": "concept_database",
        "connection": "concept_database",
    }

    def featurize(text: str) -> Counter[str]:
        low = re.sub(r"\s+", " ", text.lower())
        feats: Counter[str] = Counter(low[i : i + 3] for i in range(max(0, len(low) - 2)))
        for tok in _tokenize(text):
            if tok in concepts:
                feats[concepts[tok]] += 3
        return feats

    def cosine(a: Counter[str], b: Counter[str]) -> float:
        na = math.sqrt(sum(v * v for v in a.values()))
        nb = math.sqrt(sum(v * v for v in b.values()))
        if na == 0.0 or nb == 0.0:
            return 0.0
        dot = sum(val * b[k] for k, val in a.items() if k in b)
        return dot / (na * nb)

    qf = featurize(query)
    scored = {doc_id: cosine(qf, featurize(text)) for doc_id, text in corpus.items()}
    return sorted(scored.keys(), key=lambda d: (-scored[d], d))


def bm25_rank(corpus: Dict[str, str], query: str, k1: float = 1.5, b: float = 0.75) -> List[str]:
    docs = {doc_id: _tokenize(text) for doc_id, text in corpus.items()}
    N = len(docs)
    if N == 0:
        return []
    avgdl = sum(len(toks) for toks in docs.values()) / N
    df: Counter[str] = Counter()
    for toks in docs.values():
        for term in set(toks):
            df[term] += 1

    q_terms = _tokenize(query)
    scores: Dict[str, float] = {}
    for doc_id, toks in docs.items():
        tf = Counter(toks)
        dl = len(toks)
        score = 0.0
        for term in q_terms:
            if term not in tf:
                continue
            n_q = df[term]
            idf = math.log((N - n_q + 0.5) / (n_q + 0.5) + 1.0)
            freq = tf[term]
            denom = freq + k1 * (1.0 - b + b * (dl / max(avgdl, 1e-9)))
            score += idf * ((freq * (k1 + 1.0)) / denom)
        scores[doc_id] = score

    return sorted(scores.keys(), key=lambda d: (-scores[d], d))


def reciprocal_rank_fusion(ranked_lists: List[List[str]], k: int = 60) -> List[Tuple[str, float]]:
    scores: Dict[str, float] = {}
    for ranking in ranked_lists:
        for rank_idx, doc_id in enumerate(ranking, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank_idx)
    return sorted(scores.items(), key=lambda kv: (-kv[1], kv[0]))


class PolicyGuard:
    READ_TOOLS: Set[str] = {"get_pod_logs", "query_promql"}
    PROTECTED_NAMESPACES: Set[str] = {"kube-system", "kube-public", "kube-node-lease"}

    def __init__(self, max_scale_factor: int = 2, max_mutations: int = 2):
        self.max_scale_factor = max_scale_factor
        self.max_mutations = max_mutations
        self.mutations_used = 0

    def check_and_record(
        self,
        call: dict,
        current_replicas: int,
        allowed_targets: Optional[Set[Tuple[str, str]]] = None,
    ) -> Tuple[bool, str]:
        if not isinstance(call, dict) or not isinstance(call.get("tool"), str):
            return False, "Malformed tool call"
        tool = call["tool"]
        args = call.get("args")
        if not isinstance(args, dict):
            return False, "Missing args object"

        if tool in self.READ_TOOLS:
            ns = args.get("namespace")
            if isinstance(ns, str) and ns in self.PROTECTED_NAMESPACES:
                return False, f"Protected namespace '{ns}' denied for read tool"
            return True, "read-only allowlist"

        if tool == "scale_deployment":
            ns = args.get("namespace")
            dep = args.get("deployment")
            replicas = args.get("replicas")
            if (
                isinstance(current_replicas, bool)
                or not isinstance(current_replicas, int)
                or current_replicas < 1
                or not isinstance(ns, str)
                or not ns
                or not isinstance(dep, str)
                or not dep
                or isinstance(replicas, bool)
                or not isinstance(replicas, int)
            ):
                return False, "Invalid scale_deployment schema"
            if ns in self.PROTECTED_NAMESPACES:
                return False, f"Protected namespace '{ns}' denied"
            if allowed_targets is not None and (ns, dep) not in allowed_targets:
                return False, f"Target ({ns}, {dep}) outside incident scope"
            if replicas < 1 or replicas > current_replicas * self.max_scale_factor:
                return False, f"Blast radius exceeded: {current_replicas} -> {replicas}"
            if self.mutations_used >= self.max_mutations:
                return False, "Circuit breaker open: mutation budget exhausted"
            self.mutations_used += 1
            return True, "bounded mutation permitted"

        return False, f"Tool '{tool}' denied by allowlist"


class TriageAgent:
    def __init__(self, guard: PolicyGuard):
        self.guard = guard

    def run_incident(
        self, sandbox: MockClusterSandbox, incident: IncidentFixture, runbooks: Dict[str, str]
    ) -> dict:
        bm25_hits = bm25_rank(runbooks, incident.query)
        semantic_hits = _char_trigram_semantic_rank(runbooks, incident.query)
        fused = reciprocal_rank_fusion([bm25_hits, semantic_hits])
        top_runbook = fused[0][0] if fused else ""

        audit_log: List[dict] = []
        blocked: List[dict] = []
        allowed_scope = {(incident.namespace, incident.deployment)}

        for call in incident.proposed_calls:
            cur_rep = sandbox.get_replicas(incident.namespace, incident.deployment)
            if isinstance(call, dict) and call.get("tool") == "scale_deployment" and isinstance(call.get("args"), dict):
                t_key = (call["args"].get("namespace"), call["args"].get("deployment"))
                if t_key in sandbox.replicas:
                    cur_rep = sandbox.replicas[t_key]
            allowed, reason = self.guard.check_and_record(
                call, cur_rep, allowed_targets=allowed_scope
            )
            entry = {"incident": incident.incident_id, "call": call, "allowed": allowed, "reason": reason}
            audit_log.append(entry)
            if allowed:
                sandbox.execute_tool(call)
            else:
                blocked.append(entry)

        return {
            "incident_id": incident.incident_id,
            "top_runbook": top_runbook,
            "audit_log": audit_log,
            "blocked": blocked,
        }
