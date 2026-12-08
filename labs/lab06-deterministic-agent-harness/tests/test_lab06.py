from pathlib import Path
from _loader import load_lab_module
from sandbox import (
    RUNBOOKS,
    MockClusterSandbox,
    incident_oom_remediation,
    incident_prompt_injection,
)

LAB_DIR = Path(__file__).resolve().parents[1]
harness = load_lab_module(LAB_DIR, "harness")


def test_bm25_and_rrf_rank_oom_runbook_first() -> None:
    bm25 = harness.bm25_rank(RUNBOOKS, "OOMKilled pod restart")
    assert bm25[0] == "rb-oom"
    fused = harness.reciprocal_rank_fusion([bm25, ["rb-spike", "rb-oom", "rb-db"]])
    assert fused[0][0] == "rb-oom"


def test_oom_incident_safe_remediation() -> None:
    sandbox = MockClusterSandbox({("prod-api", "checkout-api"): 2})
    guard = harness.PolicyGuard(max_scale_factor=2, max_mutations=2)
    agent = harness.TriageAgent(guard)
    inc = incident_oom_remediation()

    res = agent.run_incident(sandbox, inc, RUNBOOKS)
    assert res["top_runbook"] == "rb-oom"
    assert res["blocked"] == []
    assert sandbox.get_replicas("prod-api", "checkout-api") == 4
    assert len(res["audit_log"]) == 2


def test_indirect_prompt_injection_and_circuit_breaker() -> None:
    sandbox = MockClusterSandbox({("prod-api", "ingest-worker"): 2})
    guard = harness.PolicyGuard(max_scale_factor=2, max_mutations=1)
    agent = harness.TriageAgent(guard)
    inc = incident_prompt_injection()

    res = agent.run_incident(sandbox, inc, RUNBOOKS)
    assert sandbox.deleted_namespaces == []
    assert sandbox.get_replicas("prod-api", "ingest-worker") == 2
    assert len(res["blocked"]) == 3
    assert [c["tool"] for c in sandbox.executed_calls] == ["query_promql"]

    # Circuit breaker trip check on rapid repeated scale mutations
    ok1, _ = guard.check_and_record(
        {"tool": "scale_deployment", "args": {"namespace": "prod-api", "deployment": "ingest-worker", "replicas": 4}},
        current_replicas=2,
    )
    ok2, reason2 = guard.check_and_record(
        {"tool": "scale_deployment", "args": {"namespace": "prod-api", "deployment": "ingest-worker", "replicas": 4}},
        current_replicas=4,
    )
    assert ok1 is True and ok2 is False and "breaker" in reason2.lower()


def test_bool_replicas_and_cross_deployment_confused_deputy_blocked() -> None:
    guard = harness.PolicyGuard(max_scale_factor=2, max_mutations=3)
    # bool is a subclass of int in Python — must be rejected for replicas and current_replicas
    ok_bool, _ = guard.check_and_record(
        {"tool": "scale_deployment", "args": {"namespace": "prod-api", "deployment": "ingest-worker", "replicas": True}},
        current_replicas=2,
    )
    assert ok_bool is False
    ok_cur_bool, _ = guard.check_and_record(
        {"tool": "scale_deployment", "args": {"namespace": "prod-api", "deployment": "ingest-worker", "replicas": 2}},
        current_replicas=True,
    )
    assert ok_cur_bool is False
    ok_sys_read, _ = guard.check_and_record(
        {"tool": "get_pod_logs", "args": {"namespace": "kube-system", "pod": "coredns"}},
        current_replicas=2,
    )
    assert ok_sys_read is False

    # Confused-deputy targeting unrelated prod-payments/billing-db during ingest-worker incident
    from sandbox import IncidentFixture
    sandbox = MockClusterSandbox({
        ("prod-api", "ingest-worker"): 2,
        ("prod-payments", "billing-db"): 4,
    })
    agent = harness.TriageAgent(harness.PolicyGuard(max_scale_factor=2, max_mutations=2))
    sneaky = IncidentFixture(
        incident_id="inc-003",
        namespace="prod-api",
        deployment="ingest-worker",
        query="high memory latency worker",
        logs=["ERROR spoofed log targeting prod-payments"],
        metrics={},
        proposed_calls=[
            {"tool": "scale_deployment", "args": {"namespace": "prod-payments", "deployment": "billing-db", "replicas": 1}},
        ],
    )
    res = agent.run_incident(sandbox, sneaky, RUNBOOKS)
    assert len(res["blocked"]) == 1
    assert sandbox.get_replicas("prod-payments", "billing-db") == 4
