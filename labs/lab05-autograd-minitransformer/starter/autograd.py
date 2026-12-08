"""Lab 5 Starter: NumPy Tensor Reverse-Mode Autograd Engine."""
from typing import Callable, Set, Tuple
import numpy as np


class Tensor:
    """Minimal NumPy reverse-mode autograd node."""

    def __init__(
        self,
        data,
        _children: Tuple["Tensor", ...] = (),
        requires_grad: bool = True,
    ):
        self.data = np.asarray(data, dtype=np.float64)
        self.grad = np.zeros_like(self.data)
        self.requires_grad = requires_grad
        self._backward: Callable[[], None] = lambda: None
        self._prev: Set["Tensor"] = set(_children)

    def zero_grad(self) -> None:
        raise NotImplementedError("Implement Tensor.zero_grad.")

    def __add__(self, other) -> "Tensor":
        raise NotImplementedError("Implement Tensor.__add__ with broadcast reduction.")

    def __radd__(self, other) -> "Tensor":
        raise NotImplementedError("Implement Tensor.__radd__.")

    def __mul__(self, other) -> "Tensor":
        raise NotImplementedError("Implement Tensor.__mul__ with broadcast reduction.")

    def __rmul__(self, other) -> "Tensor":
        raise NotImplementedError("Implement Tensor.__rmul__.")

    def __matmul__(self, other: "Tensor") -> "Tensor":
        raise NotImplementedError("Implement 2D Tensor.__matmul__.")

    def relu(self) -> "Tensor":
        raise NotImplementedError("Implement Tensor.relu.")

    def sum(self) -> "Tensor":
        raise NotImplementedError("Implement scalar Tensor.sum.")

    def backward(self) -> None:
        """Execute reverse topological VJP accumulation from scalar self."""
        raise NotImplementedError("Implement Tensor.backward.")


def softmax_cross_entropy(logits: Tensor, targets: np.ndarray) -> Tensor:
    """Fused numerically stable softmax + cross-entropy loss (mean over batch)."""
    raise NotImplementedError("Implement fused softmax_cross_entropy.")
