"""Lab 5 Solution: Causal Multi-Head Attention with KV-Cache & VRAM Math."""
import math
from typing import Optional, Tuple
import numpy as np


def _stable_softmax(x: np.ndarray) -> np.ndarray:
    m = np.max(x, axis=-1, keepdims=True)
    m_safe = np.where(np.isfinite(m), m, 0.0)
    e = np.exp(x - m_safe)
    denom = np.sum(e, axis=-1, keepdims=True)
    return np.where(denom > 0.0, e / np.where(denom > 0.0, denom, 1.0), 0.0)


def causal_scaled_dot_product(
    q: np.ndarray, k: np.ndarray, v: np.ndarray, offset: int = 0
) -> np.ndarray:
    d_k = q.shape[-1]
    t_q = q.shape[-2]
    t_k = k.shape[-2]
    scores = (q @ np.swapaxes(k, -2, -1)) / math.sqrt(d_k)
    # Query index i (global position offset + i) can only attend to key positions j <= offset + i
    q_pos = np.arange(t_q)[:, None] + offset
    k_pos = np.arange(t_k)[None, :]
    mask = k_pos <= q_pos
    scores = np.where(mask, scores, -np.inf)
    weights = _stable_softmax(scores)
    return weights @ v


class CausalMultiHeadAttention:
    def __init__(self, d_model: int, n_heads: int, seed: int = 201):
        if d_model % n_heads != 0:
            raise ValueError("d_model must be divisible by n_heads")
        self.d_model = d_model
        self.n_heads = n_heads
        self.d_head = d_model // n_heads
        rng = np.random.default_rng(seed)
        scale = 1.0 / math.sqrt(d_model)
        self.W_qkv = rng.normal(0.0, scale, size=(d_model, 3 * d_model))
        self.W_o = rng.normal(0.0, scale, size=(d_model, d_model))

    def forward(
        self,
        x: np.ndarray,
        kv_cache: Optional[Tuple[np.ndarray, np.ndarray]] = None,
    ) -> Tuple[np.ndarray, Tuple[np.ndarray, np.ndarray]]:
        B, T, C = x.shape
        qkv = x @ self.W_qkv
        q, k, v = np.split(qkv, 3, axis=-1)

        # Reshape to (B, H, T, d_head)
        q = q.reshape(B, T, self.n_heads, self.d_head).transpose(0, 2, 1, 3)
        k = k.reshape(B, T, self.n_heads, self.d_head).transpose(0, 2, 1, 3)
        v = v.reshape(B, T, self.n_heads, self.d_head).transpose(0, 2, 1, 3)

        offset = 0
        if kv_cache is not None:
            k_prev, v_prev = kv_cache
            offset = k_prev.shape[-2]
            k = np.concatenate([k_prev, k], axis=-2)
            v = np.concatenate([v_prev, v], axis=-2)

        attn_out = causal_scaled_dot_product(q, k, v, offset=offset)
        merged = attn_out.transpose(0, 2, 1, 3).reshape(B, T, C)
        return merged @ self.W_o, (k, v)


def kv_cache_bytes(
    layers: int,
    kv_heads: int,
    head_dim: int,
    seq_len: int,
    batch_size: int,
    bytes_per_val: int = 2,
) -> int:
    return 2 * layers * kv_heads * head_dim * seq_len * batch_size * bytes_per_val
