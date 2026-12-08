"""12-service microservice failure DAG, Example 3 DAG, and HMM emission sequence."""
from typing import Dict, List, Tuple

CPT = Tuple[Tuple[str, ...], Dict[Tuple[int, ...], float]]


def example3_dag() -> List[CPT]:
    """D (DB_Slow), N (Net_Loss) -> T (API_Timeout) -> A (PagerAlert)."""
    return [
        (("D",), {(0,): 0.90, (1,): 0.10}),
        (("N",), {(0,): 0.95, (1,): 0.05}),
        (
            ("D", "N", "T"),
            {
                (1, 1, 1): 0.95, (1, 1, 0): 0.05,
                (1, 0, 1): 0.80, (1, 0, 0): 0.20,
                (0, 1, 1): 0.70, (0, 1, 0): 0.30,
                (0, 0, 1): 0.05, (0, 0, 0): 0.95,
            },
        ),
        (("T", "A"), {(1, 1): 0.90, (1, 0): 0.10, (0, 1): 0.02, (0, 0): 0.98}),
    ]


def _noisy_or_cpt(
    parents: Tuple[str, ...], child: str, inhib: Tuple[float, ...], leak: float
) -> CPT:
    from itertools import product

    table: Dict[Tuple[int, ...], float] = {}
    for pa_vals in product((0, 1), repeat=len(parents)):
        p_ok = 1.0 - leak
        for val, q in zip(pa_vals, inhib):
            if val == 1:
                p_ok *= q
        p1 = 1.0 - p_ok
        table[pa_vals + (1,)] = round(p1, 6)
        table[pa_vals + (0,)] = round(1.0 - p1, 6)
    return parents + (child,), table


def microservice_12_dag() -> Tuple[List[str], List[CPT]]:
    """12-service DAG: 4 root causes -> 4 core services -> 2 edges -> 2 alerts."""
    nodes = [
        "DB_Primary", "Redis_Cache", "DNS_Core", "Net_Backbone",
        "Auth_Svc", "Catalog_Svc", "Order_Svc", "Search_Svc",
        "API_Gateway", "Checkout_UI",
        "Pager_5xx", "SLO_Latency_Alert",
    ]
    cpts: List[CPT] = [
        (("DB_Primary",), {(0,): 0.95, (1,): 0.05}),
        (("Redis_Cache",), {(0,): 0.96, (1,): 0.04}),
        (("DNS_Core",), {(0,): 0.98, (1,): 0.02}),
        (("Net_Backbone",), {(0,): 0.97, (1,): 0.03}),
        _noisy_or_cpt(("DB_Primary", "Redis_Cache"), "Auth_Svc", (0.25, 0.35), 0.01),
        _noisy_or_cpt(("DB_Primary", "Redis_Cache"), "Catalog_Svc", (0.30, 0.20), 0.01),
        _noisy_or_cpt(("DB_Primary", "DNS_Core"), "Order_Svc", (0.15, 0.25), 0.01),
        _noisy_or_cpt(("Redis_Cache", "Net_Backbone"), "Search_Svc", (0.35, 0.20), 0.01),
        _noisy_or_cpt(("Auth_Svc", "Catalog_Svc", "Net_Backbone"), "API_Gateway", (0.20, 0.30, 0.25), 0.005),
        _noisy_or_cpt(("Order_Svc", "Search_Svc"), "Checkout_UI", (0.15, 0.45), 0.005),
        _noisy_or_cpt(("API_Gateway",), "Pager_5xx", (0.08,), 0.01),
        _noisy_or_cpt(("API_Gateway", "Checkout_UI"), "SLO_Latency_Alert", (0.15, 0.20), 0.01),
    ]
    return nodes, cpts


def exact_hmm_filter_degraded(
    obs_seq: List[int],
    p_init_deg: float = 0.1,
    trans_ok_to_ok: float = 0.9,
    trans_deg_to_deg: float = 0.8,
    emit_ok_spike: float = 0.1,
    emit_deg_spike: float = 0.8,
) -> List[float]:
    """Exact marginal P(Degraded | e_1:t) for autograder comparison against ParticleFilter."""
    b_ok, b_deg = 1.0 - p_init_deg, p_init_deg
    out: List[float] = []
    for idx, obs in enumerate(obs_seq):
        if idx > 0:
            next_ok = b_ok * trans_ok_to_ok + b_deg * (1.0 - trans_deg_to_deg)
            next_deg = b_ok * (1.0 - trans_ok_to_ok) + b_deg * trans_deg_to_deg
            b_ok, b_deg = next_ok, next_deg
        e_ok = emit_ok_spike if obs == 1 else (1.0 - emit_ok_spike)
        e_deg = emit_deg_spike if obs == 1 else (1.0 - emit_deg_spike)
        u_ok, u_deg = b_ok * e_ok, b_deg * e_deg
        z = u_ok + u_deg
        if z <= 0.0:
            raise ValueError("Observation has zero probability under current belief.")
        b_ok, b_deg = u_ok / z, u_deg / z
        out.append(b_deg)
    return out
