"""Lab 0 Solution: Numerically stable matrix, info-theory, and Jacobian primitives."""
from typing import Callable
import numpy as np


def logsumexp(z: np.ndarray, axis: int = -1) -> np.ndarray:
    arr = np.asarray(z, dtype=np.float64)
    m = np.max(arr, axis=axis, keepdims=True)
    res = m + np.log(np.sum(np.exp(arr - m), axis=axis, keepdims=True))
    return np.squeeze(res, axis=axis)


def stable_softmax(z: np.ndarray, axis: int = -1) -> np.ndarray:
    arr = np.asarray(z, dtype=np.float64)
    lse = np.expand_dims(logsumexp(arr, axis=axis), axis=axis)
    return np.exp(arr - lse)


def kl_divergence(p: np.ndarray, q: np.ndarray, eps: float = 1e-12) -> float:
    p_arr = np.asarray(p, dtype=np.float64)
    q_arr = np.clip(np.asarray(q, dtype=np.float64), eps, 1.0)
    mask = p_arr > 0
    return float(np.sum(p_arr[mask] * np.log(p_arr[mask] / q_arr[mask])))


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
    x0 = np.asarray(x, dtype=np.float64).ravel()
    y0 = np.asarray(f(x0), dtype=np.float64).ravel()
    jac = np.zeros((y0.size, x0.size), dtype=np.float64)
    for j in range(x0.size):
        step = np.zeros_like(x0)
        step[j] = eps
        f_plus = np.asarray(f(x0 + step), dtype=np.float64).ravel()
        f_minus = np.asarray(f(x0 - step), dtype=np.float64).ravel()
        jac[:, j] = (f_plus - f_minus) / (2.0 * eps)
    return jac
