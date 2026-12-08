"""Optional PyTorch reference nn.Module for Problem P5.2 parity check."""
import math

try:
    import torch
    import torch.nn as nn
    import torch.nn.functional as F

    class CausalSelfAttention(nn.Module):
        def __init__(self, d_model: int, max_seq_len: int):
            super().__init__()
            self.qkv = nn.Linear(d_model, 3 * d_model, bias=False)
            self.proj = nn.Linear(d_model, d_model, bias=False)
            mask = torch.tril(torch.ones(max_seq_len, max_seq_len))
            self.register_buffer("mask", mask.view(1, max_seq_len, max_seq_len))

        def forward(self, x: torch.Tensor) -> torch.Tensor:
            _, T, C = x.shape
            assert T <= self.mask.size(1), f"Sequence length {T} exceeds max_seq_len {self.mask.size(1)}"
            q, k, v = self.qkv(x).chunk(3, dim=-1)
            scores = (q @ k.transpose(-2, -1)) / math.sqrt(C)
            scores = scores.masked_fill(self.mask[:, :T, :T] == 0, float("-inf"))
            weights = F.softmax(scores, dim=-1)
            return self.proj(weights @ v)

except ImportError:  # pragma: no cover
    CausalSelfAttention = None
