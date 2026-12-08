"""Lab 0 Starter: Numerical stability, KL divergence, Ridge regression, and Jacobian checks."""
from typing import Callable
import numpy as np


def logsumexp(z: np.ndarray, axis: int = -1) -> np.ndarray:
    """Compute log(sum(exp(z), axis=axis)) without float overflow/underflow."""
    raise NotImplementedError("Implement logsumexp using max-shift stability.")


def stable_softmax(z: np.ndarray, axis: int = -1) -> np.ndarray:
    """Compute softmax probabilities stably along the given axis."""
    raise NotImplementedError("Implement stable_softmax.")


def kl_divergence(p: np.ndarray, q: np.ndarray, eps: float = 1e-12) -> float:
    """Compute D_KL(P || Q) = sum P(x) * ln(P(x) / Q(x)) in nats."""
    raise NotImplementedError("Implement kl_divergence.")


def ridge_closed_form(X: np.ndarray, y: np.ndarray, lam: float) -> np.ndarray:
    """Return exact minimizer w = (X^T X + lam * I)^(-1) X^T y."""
    raise NotImplementedError("Implement ridge_closed_form.")


def finite_diff_jacobian(
    f: Callable[[np.ndarray], np.ndarray], x: np.ndarray, eps: float = 1e-6
) -> np.ndarray:
    """Compute central-difference Jacobian J[i, j] = df_i / dx_j."""
    raise NotImplementedError("Implement central-difference Jacobian.")
