"""Lab 5 Starter: Causal Multi-Head Self-Attention with KV-Cache & Memory Planner."""
from typing import Optional, Tuple
import numpy as np


def causal_scaled_dot_product(
    q: np.ndarray, k: np.ndarray, v: np.ndarray, offset: int = 0
) -> np.ndarray:
    """Compute causal scaled dot-product attention over (..., T_q, d_k) and (..., T_k, d_k)."""
    raise NotImplementedError("Implement causal_scaled_dot_product.")


class CausalMultiHeadAttention:
    """Pure-NumPy Causal MHA block supporting incremental KV-caching."""

    def __init__(self, d_model: int, n_heads: int, seed: int = 201):
        raise NotImplementedError("Implement CausalMultiHeadAttention.__init__.")

    def forward(
        self,
        x: np.ndarray,
        kv_cache: Optional[Tuple[np.ndarray, np.ndarray]] = None,
    ) -> Tuple[np.ndarray, Tuple[np.ndarray, np.ndarray]]:
        """Forward pass on x: (B, T, d_model) -> (out, (K_all, V_all))."""
        raise NotImplementedError("Implement CausalMultiHeadAttention.forward.")


def kv_cache_bytes(
    layers: int, kv_heads: int, head_dim: int, seq_len: int, batch_size: int, bytes_per_val: int = 2
) -> int:
    """Return total KV-cache memory footprint in bytes."""
    raise NotImplementedError("Implement kv_cache_bytes.")
