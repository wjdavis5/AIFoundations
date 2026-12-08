"""Lab 5 Solution: NumPy Tensor Reverse-Mode Autograd Engine."""
from typing import Callable, List, Set, Tuple
import numpy as np


def _unbroadcast(grad: np.ndarray, target_shape: Tuple[int, ...]) -> np.ndarray:
    """Sum gradient axes that were broadcast during forward evaluation."""
    g = grad
    while g.ndim > len(target_shape):
        g = g.sum(axis=0)
    for axis, (g_dim, t_dim) in enumerate(zip(g.shape, target_shape)):
        if t_dim == 1 and g_dim > 1:
            g = g.sum(axis=axis, keepdims=True)
    return g


class Tensor:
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
        self.grad = np.zeros_like(self.data)

    def __add__(self, other) -> "Tensor":
        other_t = other if isinstance(other, Tensor) else Tensor(other, requires_grad=False)
        out = Tensor(self.data + other_t.data, (self, other_t), requires_grad=self.requires_grad or other_t.requires_grad)

        def _backward() -> None:
            if self.requires_grad:
                self.grad += _unbroadcast(out.grad, self.data.shape)
            if other_t.requires_grad:
                other_t.grad += _unbroadcast(out.grad, other_t.data.shape)

        out._backward = _backward
        return out

    def __radd__(self, other) -> "Tensor":
        return self + other

    def __mul__(self, other) -> "Tensor":
        other_t = other if isinstance(other, Tensor) else Tensor(other, requires_grad=False)
        out = Tensor(self.data * other_t.data, (self, other_t), requires_grad=self.requires_grad or other_t.requires_grad)

        def _backward() -> None:
            if self.requires_grad:
                self.grad += _unbroadcast(other_t.data * out.grad, self.data.shape)
            if other_t.requires_grad:
                other_t.grad += _unbroadcast(self.data * out.grad, other_t.data.shape)

        out._backward = _backward
        return out

    def __rmul__(self, other) -> "Tensor":
        return self * other

    def __matmul__(self, other: "Tensor") -> "Tensor":
        out = Tensor(self.data @ other.data, (self, other), requires_grad=self.requires_grad or other.requires_grad)

        def _backward() -> None:
            if self.requires_grad:
                self.grad += out.grad @ other.data.T
            if other.requires_grad:
                other.grad += self.data.T @ out.grad

        out._backward = _backward
        return out

    def relu(self) -> "Tensor":
        mask = (self.data > 0.0).astype(np.float64)
        out = Tensor(self.data * mask, (self,), requires_grad=self.requires_grad)

        def _backward() -> None:
            if self.requires_grad:
                self.grad += mask * out.grad

        out._backward = _backward
        return out

    def sum(self) -> "Tensor":
        out = Tensor(np.sum(self.data), (self,), requires_grad=self.requires_grad)

        def _backward() -> None:
            if self.requires_grad:
                self.grad += np.ones_like(self.data) * out.grad

        out._backward = _backward
        return out

    def backward(self) -> None:
        topo: List[Tensor] = []
        visited: Set[Tensor] = set()

        def dfs(node: Tensor) -> None:
            if node not in visited:
                visited.add(node)
                for child in node._prev:
                    dfs(child)
                topo.append(node)

        dfs(self)
        self.grad = np.ones_like(self.data)
        for node in reversed(topo):
            node._backward()


def softmax_cross_entropy(logits: Tensor, targets: np.ndarray) -> Tensor:
    shifted = logits.data - np.max(logits.data, axis=-1, keepdims=True)
    exp_z = np.exp(shifted)
    sum_exp = np.sum(exp_z, axis=-1, keepdims=True)
    probs = exp_z / sum_exp
    log_probs = shifted - np.log(sum_exp)
    n = logits.data.shape[0]
    tgt = np.asarray(targets, dtype=np.int64)
    loss_val = -np.mean(log_probs[np.arange(n), tgt])
    out = Tensor(loss_val, (logits,), requires_grad=logits.requires_grad)

    def _backward() -> None:
        if logits.requires_grad:
            grad = probs.copy()
            grad[np.arange(n), tgt] -= 1.0
            logits.grad += (grad / n) * out.grad

    out._backward = _backward
    return out
