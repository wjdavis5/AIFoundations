from pathlib import Path
import numpy as np
from _loader import load_lab_module

LAB_DIR = Path(__file__).resolve().parents[1]
ag = load_lab_module(LAB_DIR, "autograd")
tf = load_lab_module(LAB_DIR, "transformer")


def test_autograd_residual_mlp_matches_finite_diff() -> None:
    rng = np.random.default_rng(12)
    X = ag.Tensor(rng.normal(size=(4, 3)), requires_grad=False)
    W1 = ag.Tensor(rng.normal(scale=0.5, size=(3, 3)))
    b1 = ag.Tensor(np.zeros((1, 3)))
    W2 = ag.Tensor(rng.normal(scale=0.5, size=(3, 2)))
    targets = np.array([0, 1, 0, 1])

    def loss_fn(w1_arr: np.ndarray, b1_arr: np.ndarray, w2_arr: np.ndarray) -> float:
        h = np.maximum(0.0, X.data @ w1_arr + b1_arr) + X.data  # residual skip
        logits = h @ w2_arr
        s = logits - np.max(logits, axis=1, keepdims=True)
        log_p = s - np.log(np.sum(np.exp(s), axis=1, keepdims=True))
        return float(-np.mean(log_p[np.arange(4), targets]))

    h = (X @ W1 + b1).relu() + X
    logits = h @ W2
    loss = ag.softmax_cross_entropy(logits, targets)
    loss.backward()

    eps = 1e-6
    for param, arg_idx in [(W1, 0), (b1, 1), (W2, 2)]:
        num_grad = np.zeros_like(param.data)
        base = [W1.data, b1.data, W2.data]
        for idx in np.ndindex(param.data.shape):
            p_plus = [a.copy() for a in base]
            p_minus = [a.copy() for a in base]
            p_plus[arg_idx][idx] += eps
            p_minus[arg_idx][idx] -= eps
            num_grad[idx] = (loss_fn(*p_plus) - loss_fn(*p_minus)) / (2 * eps)
        assert np.allclose(param.grad, num_grad, atol=1e-5)


def test_autograd_fanout_and_exact_log_softmax() -> None:
    x = ag.Tensor([2.0, -1.0])
    u = x * x
    v = 3.0 * x
    y = (u + v).sum()
    y.backward()
    # d(x^2 + 3x)/dx = 2x + 3 -> [7.0, 1.0]
    assert np.allclose(x.grad, [7.0, 1.0])

    logits = ag.Tensor([[0.0, 50.0]])
    loss = ag.softmax_cross_entropy(logits, np.array([0]))
    assert np.isclose(loss.data, 50.0, atol=1e-12)


def test_example5_exact_causal_attention() -> None:
    Q = np.array([[1.0, 0.0, 1.0, 0.0], [0.0, 2.0, 0.0, 2.0]])
    K = np.array([[1.0, 0.0, 1.0, 0.0], [1.0, 1.0, 1.0, 1.0]])
    V = np.array([[2.0, 0.0], [0.0, 4.0]])
    out = tf.causal_scaled_dot_product(Q, K, V)
    assert np.allclose(out[0], [2.0, 0.0], atol=1e-6)
    assert np.allclose(out[1], [0.23840584, 3.52318831], atol=1e-5)

    # Single query at offset=0 against 4 keys must ignore keys 1..3 completely
    q0 = np.array([[1.0, 0.0, 1.0, 0.0]])
    k4 = np.full((4, 4), 10.0)
    k4[0] = [1.0, 0.0, 1.0, 0.0]
    v4 = np.array([[2.0, 3.0], [99.0, 99.0], [99.0, 99.0], [99.0, 99.0]])
    assert np.allclose(tf.causal_scaled_dot_product(q0, k4, v4, offset=0), [[2.0, 3.0]], atol=1e-12)


def test_kv_cache_token_by_token_matches_full_forward() -> None:
    rng = np.random.default_rng(7)
    mha = tf.CausalMultiHeadAttention(d_model=16, n_heads=4)
    x = rng.normal(size=(2, 6, 16))

    full_out, full_cache = mha.forward(x)

    cache = None
    step_outs = []
    for t in range(6):
        tok_out, cache = mha.forward(x[:, t : t + 1, :], kv_cache=cache)
        step_outs.append(tok_out)
    streamed_out = np.concatenate(step_outs, axis=1)

    assert np.allclose(streamed_out, full_out, atol=1e-6)
    assert np.allclose(cache[0], full_cache[0], atol=1e-6)
    assert np.allclose(cache[1], full_cache[1], atol=1e-6)

    # Chunked prefill (2-token chunks)
    c_out1, c_cache = mha.forward(x[:, :2, :])
    c_out2, c_cache = mha.forward(x[:, 2:4, :], kv_cache=c_cache)
    c_out3, _ = mha.forward(x[:, 4:6, :], kv_cache=c_cache)
    assert np.allclose(np.concatenate([c_out1, c_out2, c_out3], axis=1), full_out, atol=1e-6)


def test_kv_cache_bytes_matches_p5_1() -> None:
    per_tok = tf.kv_cache_bytes(layers=32, kv_heads=8, head_dim=128, seq_len=1, batch_size=1, bytes_per_val=2)
    per_req = tf.kv_cache_bytes(layers=32, kv_heads=8, head_dim=128, seq_len=8192, batch_size=1, bytes_per_val=2)
    assert per_tok == 128 * 1024
    assert per_req == 1024 ** 3
