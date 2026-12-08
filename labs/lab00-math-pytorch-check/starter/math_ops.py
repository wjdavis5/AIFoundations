"""Lab 0 Starter: Numerical stability, KL divergence, Ridge regression, and Jacobian checks."""
from typing import Callable
import numpy as np


def logsumexp(z: np.ndarray, axis: int | None = -1) -> np.ndarray:
    """Compute log(sum(exp(z), axis=axis)) stably, returning -inf on all--inf slices."""
    raise NotImplementedError("Implement logsumexp using max-shift stability.")


def stable_softmax(z: np.ndarray, axis: int | None = -1) -> np.ndarray:
    """Compute softmax probabilities stably along the given axis (all -inf -> 0)."""
    raise NotImplementedError("Implement stable_softmax.")


def kl_divergence(p: np.ndarray, q: np.ndarray, eps: float = 1e-12) -> float:
    """Compute D_KL(P || Q) = sum P(x) * ln(P(x) / Q(x)) in nats.

    If eps > 0, clip Q to [eps, 1] and renormalize Q to sum to 1 (preserving D_KL >= 0).
    If eps == 0 and any P(x) > 0 where Q(x) == 0, return float('inf').
    """
    raise NotImplementedError("Implement kl_divergence.")


def ridge_closed_form(X: np.ndarray, y: np.ndarray, lam: float) -> np.ndarray:
    """Return exact minimizer w = (X^T X + lam * I)^(-1) X^T y (raise ValueError if lam <= 0)."""
    raise NotImplementedError("Implement ridge_closed_form.")


def finite_diff_jacobian(
    f: Callable[[np.ndarray], np.ndarray], x: np.ndarray, eps: float = 1e-6
) -> np.ndarray:
    """Compute central-difference Jacobian J[i, j] = df_i / dx_j preserving input shape of x."""
    raise NotImplementedError("Implement central-difference Jacobian.")
