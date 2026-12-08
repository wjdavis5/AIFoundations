"""Lab 0 Solution: Numerically stable matrix, info-theory, and Jacobian primitives."""
from typing import Callable
import numpy as np


def logsumexp(z: np.ndarray, axis: int | None = -1) -> np.ndarray:
    arr = np.asarray(z, dtype=np.float64)
    m = np.max(arr, axis=axis, keepdims=True)
    m_safe = np.where(np.isfinite(m), m, 0.0)
    with np.errstate(divide="ignore"):
        res = m_safe + np.log(np.sum(np.exp(arr - m_safe), axis=axis, keepdims=True))
    return np.squeeze(res, axis=axis) if axis is not None else np.squeeze(res)


def stable_softmax(z: np.ndarray, axis: int | None = -1) -> np.ndarray:
    arr = np.asarray(z, dtype=np.float64)
    m = np.max(arr, axis=axis, keepdims=True)
    m_safe = np.where(np.isfinite(m), m, 0.0)
    exp = np.exp(arr - m_safe)
    denom = np.sum(exp, axis=axis, keepdims=True)
    safe_denom = np.where(denom > 0.0, denom, 1.0)
    return np.where(denom > 0.0, exp / safe_denom, 0.0)


def kl_divergence(p: np.ndarray, q: np.ndarray, eps: float = 1e-12) -> float:
    p_arr = np.asarray(p, dtype=np.float64)
    q_arr = np.asarray(q, dtype=np.float64)
    if np.any(p_arr < 0.0) or np.any(q_arr < 0.0):
        raise ValueError("Probabilities must be non-negative.")
    p_sum = float(np.sum(p_arr))
    if p_sum > 0.0:
        p_arr = p_arr / p_sum

    if eps == 0.0:
        if np.any((p_arr > 0.0) & (q_arr == 0.0)):
            return float("inf")
        q_sum = float(np.sum(q_arr))
        if q_sum > 0.0:
            q_arr = q_arr / q_sum
    else:
        q_arr = np.clip(q_arr, eps, None)
        q_arr = q_arr / float(np.sum(q_arr))

    mask = p_arr > 0.0
    return float(max(0.0, np.sum(p_arr[mask] * np.log(p_arr[mask] / q_arr[mask]))))


def ridge_closed_form(X: np.ndarray, y: np.ndarray, lam: float) -> np.ndarray:
    if lam <= 0:
        raise ValueError("lam must be strictly positive for collinear invertibility.")
    X_arr = np.asarray(X, dtype=np.float64)
    y_arr = np.asarray(y, dtype=np.float64)
    d = X_arr.shape[1]
    return np.linalg.solve(X_arr.T @ X_arr + lam * np.eye(d), X_arr.T @ y_arr)


def finite_diff_jacobian(
    f: Callable[[np.ndarray], np.ndarray], x: np.ndarray, eps: float = 1e-6
) -> np.ndarray:
    x0 = np.asarray(x, dtype=np.float64)
    y0 = np.asarray(f(x0), dtype=np.float64).ravel()
    jac = np.zeros((y0.size, x0.size), dtype=np.float64)
    for j in range(x0.size):
        step = np.zeros_like(x0)
        step.flat[j] = eps
        f_plus = np.asarray(f(x0 + step), dtype=np.float64).ravel()
        f_minus = np.asarray(f(x0 - step), dtype=np.float64).ravel()
        jac[:, j] = (f_plus - f_minus) / (2.0 * eps)
    return jac
