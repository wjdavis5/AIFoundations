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
    pos_inf = np.isposinf(arr)
    has_pos_inf = np.any(pos_inf, axis=axis, keepdims=True)
    has_nan = np.any(np.isnan(arr), axis=axis, keepdims=True)
    arr_sub = np.where(pos_inf | has_pos_inf, 0.0, arr - m_safe)
    exp = np.where(has_pos_inf, np.where(pos_inf, 1.0, 0.0), np.exp(arr_sub))
    exp = np.where(has_nan, np.nan, exp)
    denom = np.sum(exp, axis=axis, keepdims=True)
    zero_denom = denom == 0.0
    safe_denom = np.where(zero_denom, 1.0, denom)
    return np.where(zero_denom, 0.0, exp / safe_denom)


def kl_divergence(p: np.ndarray, q: np.ndarray, eps: float = 1e-12) -> float:
    p_arr = np.asarray(p, dtype=np.float64)
    q_arr = np.asarray(q, dtype=np.float64)
    if p_arr.shape != q_arr.shape or p_arr.size == 0:
        raise ValueError("p and q must be non-empty arrays with identical shapes.")
    if not np.isfinite(eps) or eps < 0.0:
        raise ValueError("eps must be finite and non-negative.")
    if np.any(np.isnan(p_arr)) or np.any(np.isnan(q_arr)):
        return float("nan")
    if np.any(np.isinf(p_arr)) or np.any(np.isinf(q_arr)):
        raise ValueError("Probabilities must be finite (cannot contain +/-inf).")
    if np.any(p_arr < 0.0) or np.any(q_arr < 0.0):
        raise ValueError("Probabilities must be non-negative.")
    p_sum = float(np.sum(p_arr))
    if p_sum <= 0.0:
        raise ValueError("Distribution p must have positive total mass.")
    p_arr = p_arr / p_sum

    if eps == 0.0:
        if np.any((p_arr > 0.0) & (q_arr == 0.0)):
            return float("inf")
        q_sum = float(np.sum(q_arr))
        if q_sum <= 0.0:
            raise ValueError("Distribution q must have positive total mass when eps == 0.")
        q_arr = q_arr / q_sum
    else:
        q_sum = float(np.sum(q_arr))
        if q_sum > 0.0:
            q_arr = q_arr / q_sum
        q_arr = np.clip(q_arr, eps, 1.0)
        q_arr = q_arr / float(np.sum(q_arr))

    mask = p_arr > 0.0
    val = float(np.sum(p_arr[mask] * np.log(p_arr[mask] / q_arr[mask])))
    return 0.0 if val < 0.0 else val


def ridge_closed_form(X: np.ndarray, y: np.ndarray, lam: float) -> np.ndarray:
    if not np.isfinite(lam) or lam <= 0:
        raise ValueError("lam must be finite and strictly positive for collinear invertibility.")
    X_arr = np.asarray(X, dtype=np.float64)
    y_arr = np.asarray(y, dtype=np.float64)
    if X_arr.ndim != 2 or y_arr.shape[0] != X_arr.shape[0]:
        raise ValueError("X must be 2-D and match len(y) rows.")
    d = X_arr.shape[1]
    return np.linalg.solve(X_arr.T @ X_arr + lam * np.eye(d), X_arr.T @ y_arr)


def finite_diff_jacobian(
    f: Callable[[np.ndarray], np.ndarray], x: np.ndarray, eps: float = 1e-6
) -> np.ndarray:
    if not np.isfinite(eps) or eps <= 0.0:
        raise ValueError("eps must be positive and finite.")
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
