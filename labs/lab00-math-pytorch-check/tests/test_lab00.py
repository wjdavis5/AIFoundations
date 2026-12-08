from pathlib import Path
import numpy as np
from _loader import load_lab_module

LAB_DIR = Path(__file__).resolve().parents[1]
m = load_lab_module(LAB_DIR, "math_ops")


def test_logsumexp_prevents_float32_overflow() -> None:
    z = np.array([1000.0, 1001.0], dtype=np.float32)
    val = float(m.logsumexp(z))
    expected = 1001.0 + np.log(1.0 + np.exp(-1.0))
    assert np.isfinite(val)
    assert np.isclose(val, expected, atol=1e-6)


def test_stable_softmax_batch_rows() -> None:
    logits = np.array([[500.0, 501.0, 499.0], [-200.0, -200.0, -200.0]])
    probs = m.stable_softmax(logits, axis=1)
    assert probs.shape == (2, 3)
    assert np.allclose(probs.sum(axis=1), [1.0, 1.0])
    assert np.allclose(probs[1], [1 / 3, 1 / 3, 1 / 3])


def test_kl_divergence_gibbs_inequality() -> None:
    p = np.array([0.2, 0.5, 0.3])
    q = np.array([0.4, 0.4, 0.2])
    assert np.isclose(m.kl_divergence(p, p), 0.0, atol=1e-12)
    assert m.kl_divergence(p, q) > 0.0


def test_ridge_handles_collinear_features() -> None:
    X = np.array([[1.0, 2.0], [2.0, 4.0], [3.0, 6.0]])
    y = np.array([2.0, 4.0, 6.0])
    w = m.ridge_closed_form(X, y, lam=0.01)
    assert w.shape == (2,)
    assert np.all(np.isfinite(w))
    assert np.allclose(X @ w, y, atol=1e-2)


def test_finite_diff_jacobian_matches_analytic() -> None:
    A = np.array([[2.0, -1.0, 0.5], [0.0, 3.0, -2.0]])
    f = lambda x: np.sin(A @ x) + 0.5 * (x[:2] ** 2)
    x = np.array([0.4, -0.7, 1.2])
    num_j = m.finite_diff_jacobian(f, x)
    ax = A @ x
    analytic = np.cos(ax)[:, None] * A
    analytic[0, 0] += x[0]
    analytic[1, 1] += x[1]
    assert np.allclose(num_j, analytic, atol=1e-6)
