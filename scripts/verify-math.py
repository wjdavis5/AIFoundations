"""Programmatic verification of all worked examples, problem sets, and calculator formulas."""
import heapq
import math


def verify_example_1_astar() -> None:
    edges = {
        "S": [("A", 2), ("B", 5)],
        "A": [("B", 1), ("C", 4)],
        "B": [("D", 2)],
        "C": [("G", 3)],
        "D": [("G", 4)],
        "G": [],
    }
    h = {"S": 6, "A": 5, "B": 4, "C": 2, "D": 3, "G": 0}
    h_star = {"S": 9, "A": 7, "B": 6, "C": 3, "D": 4, "G": 0}

    for node in h:
        assert h[node] <= h_star[node], f"Admissibility failed at {node}"
    for u, nbrs in edges.items():
        for v, c in nbrs:
            assert h[u] <= c + h[v], f"Consistency failed on ({u}, {v})"

    pq = [(h["S"], 0, "S")]
    best_g = {"S": 0}
    closed = set()
    optimal_cost = None
    while pq:
        _, g, u = heapq.heappop(pq)
        if u in closed:
            continue
        closed.add(u)
        if u == "G":
            optimal_cost = g
            break
        for v, c in edges[u]:
            ng = g + c
            if ng < best_g.get(v, math.inf):
                best_g[v] = ng
                heapq.heappush(pq, (ng + h[v], ng, v))
    assert optimal_cost == 9, f"Expected A* cost 9, got {optimal_cost}"


def verify_example_2_mdp() -> None:
    gamma = 0.9
    v_h, v_d = 0.0, 0.0
    # Iteration 1
    v_h1 = 10.0 + gamma * (0.8 * v_h + 0.2 * v_d)
    q_d_wait1 = -5.0 + gamma * (0.1 * v_h + 0.9 * v_d)
    q_d_scale1 = -2.0 + gamma * (0.8 * v_h + 0.2 * v_d)
    v_d1 = max(q_d_wait1, q_d_scale1)
    assert math.isclose(v_h1, 10.0) and math.isclose(v_d1, -2.0)

    # Iteration 2
    v_h2 = 10.0 + gamma * (0.8 * v_h1 + 0.2 * v_d1)
    q_d_wait2 = -5.0 + gamma * (0.1 * v_h1 + 0.9 * v_d1)
    q_d_scale2 = -2.0 + gamma * (0.8 * v_h1 + 0.2 * v_d1)
    v_d2 = max(q_d_wait2, q_d_scale2)
    assert math.isclose(v_h2, 16.84, rel_tol=1e-9)
    assert math.isclose(q_d_wait2, -5.72, rel_tol=1e-9)
    assert math.isclose(q_d_scale2, 4.84, rel_tol=1e-9)
    assert math.isclose(v_d2, 4.84, rel_tol=1e-9)

    # Fixed point check
    vh, vd = v_h2, v_d2
    for _ in range(500):
        vh_new = 10.0 + gamma * (0.8 * vh + 0.2 * vd)
        vd_new = max(
            -5.0 + gamma * (0.1 * vh + 0.9 * vd),
            -2.0 + gamma * (0.8 * vh + 0.2 * vd),
        )
        vh, vd = vh_new, vd_new
    assert math.isclose(vh, 78.4, abs_tol=1e-9)
    assert math.isclose(vd, 66.4, abs_tol=1e-9)
    q_wait_star = -5.0 + gamma * (0.1 * vh + 0.9 * vd)
    assert math.isclose(q_wait_star, 55.84, abs_tol=1e-9) and q_wait_star < vd


def bayes_posterior(p_d: float, p_n: float, alert: int, net_obs: int | None) -> float:
    p_t1 = {(1, 1): 0.95, (1, 0): 0.80, (0, 1): 0.70, (0, 0): 0.05}
    p_a1 = {1: 0.90, 0: 0.02}
    net_states = [0, 1] if net_obs is None else [net_obs]
    joints = {}
    for d in (0, 1):
        pd = p_d if d == 1 else (1.0 - p_d)
        total = 0.0
        for n in net_states:
            pn = p_n if n == 1 else (1.0 - p_n)
            for t in (0, 1):
                pt = p_t1[(d, n)] if t == 1 else (1.0 - p_t1[(d, n)])
                pa = p_a1[t] if alert == 1 else (1.0 - p_a1[t])
                total += pd * pn * pt * pa
        joints[d] = total
    return joints[1] / (joints[0] + joints[1])


def verify_example_3_bayes() -> None:
    f1 = 0.10 * (0.80 * 0.90 + 0.20 * 0.02)
    f0 = 0.90 * (0.05 * 0.90 + 0.95 * 0.02)
    assert math.isclose(f1, 0.0724, rel_tol=1e-12)
    assert math.isclose(f0, 0.0576, rel_tol=1e-12)
    assert math.isclose(f1 + f0, 0.1300, rel_tol=1e-12)

    post_n0 = bayes_posterior(0.10, 0.05, alert=1, net_obs=0)
    assert math.isclose(post_n0, 0.0724 / 0.1300, rel_tol=1e-12)
    assert f"{post_n0 * 100:.2f}" == "55.69"

    # Explaining away: confirmed Net_Loss drops DB_Slow posterior
    post_n1 = bayes_posterior(0.10, 0.05, alert=1, net_obs=1)
    assert post_n1 < post_n0


def verify_example_4_logreg() -> None:
    x = [2.0, -1.0]
    y = 1.0
    w = [0.0, 0.0]
    b = 0.0
    lam = 0.1
    eta = 0.5
    z = w[0] * x[0] + w[1] * x[1] + b
    y_hat = 1.0 / (1.0 + math.exp(-z))
    grad_w = [(y_hat - y) * xi + lam * wi for xi, wi in zip(x, w)]
    grad_b = y_hat - y
    w_new = [wi - eta * gi for wi, gi in zip(w, grad_w)]
    b_new = b - eta * grad_b
    assert math.isclose(w_new[0], 0.5) and math.isclose(w_new[1], -0.25)
    assert math.isclose(b_new, 0.25)


def verify_example_5_attention() -> None:
    q = [[1, 0, 1, 0], [0, 2, 0, 2]]
    k = [[1, 0, 1, 0], [1, 1, 1, 1]]
    v = [[2, 0], [0, 4]]
    scale = math.sqrt(4)
    scores = [
        [sum(qi[m] * kj[m] for m in range(4)) / scale for kj in k]
        for qi in q
    ]
    assert scores == [[1.0, 1.0], [0.0, 2.0]]

    # Causal mask: row 0 attends only to col 0; row 1 softmax([0, 2])
    row0_w = [1.0, 0.0]
    e0, e2 = math.exp(0.0), math.exp(2.0)
    row1_w = [e0 / (e0 + e2), e2 / (e0 + e2)]
    assert f"{row1_w[0]:.4f}" == "0.1192"
    assert f"{row1_w[1]:.4f}" == "0.8808"

    out0 = [row0_w[0] * v[0][c] + row0_w[1] * v[1][c] for c in range(2)]
    out1 = [row1_w[0] * v[0][c] + row1_w[1] * v[1][c] for c in range(2)]
    assert out0 == [2.0, 0.0]
    assert math.isclose(out1[0], 0.23840584, abs_tol=1e-6)
    assert math.isclose(out1[1], 3.52318831, abs_tol=1e-6)


def verify_psets_and_kv_calculator() -> None:
    # P2.1
    assert math.isclose(5.0 / (1.0 - 0.8), 25.0)
    # P2.2
    delta = (-1.0 + 0.9 * 10.0) - 4.0
    q_new = 4.0 + 0.5 * delta
    assert math.isclose(delta, 4.0) and math.isclose(q_new, 6.0)
    # P2.3
    ucb_a = 0.82 + math.sqrt(2 * math.log(100) / 80)
    ucb_b = 0.75 + math.sqrt(2 * math.log(100) / 20)
    assert ucb_b > ucb_a
    # P3.2
    p1_ok = 0.9 * 0.1
    p1_fail = 0.1 * 0.8
    z1 = p1_ok + p1_fail
    b1_ok, b1_fail = p1_ok / z1, p1_fail / z1
    pred_ok = 0.9 * b1_ok + 0.2 * b1_fail
    pred_fail = 0.1 * b1_ok + 0.8 * b1_fail
    u2_ok = pred_ok * 0.1
    u2_fail = pred_fail * 0.8
    post2_fail = u2_fail / (u2_ok + u2_fail)
    assert f"{post2_fail * 100:.2f}" == "85.76"
    # P3.3
    meu_no_info = max(0.3 * (-100) + 0.7 * 0, 0.3 * 0 + 0.7 * (-20))
    meu_perfect = 0.3 * 0 + 0.7 * 0
    assert (meu_perfect - meu_no_info) == 14
    # P5.1 / KV-Cache Calculator
    bytes_per_tok = 2 * 32 * 8 * 128 * 2
    assert bytes_per_tok == 131072
    assert bytes_per_tok // 1024 == 128
    gib_per_req = (bytes_per_tok * 8192) / (1024 ** 3)
    assert math.isclose(gib_per_req, 1.0)
    avail_gib = 24 - 5.0 - 3.0
    assert int(avail_gib // gib_per_req) == 16


if __name__ == "__main__":
    verify_example_1_astar()
    verify_example_2_mdp()
    verify_example_3_bayes()
    verify_example_4_logreg()
    verify_example_5_attention()
    verify_psets_and_kv_calculator()
    print("All worked examples, problem sets, and calculator formulas verified.")
