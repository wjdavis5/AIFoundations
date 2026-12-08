# Lab 5 — Reverse-Mode Autograd & Causal Mini-Transformer (Weeks 12–13)

Build a NumPy tensor reverse-mode autograd engine (`autograd.py`) and a causal multi-head self-attention block with incremental KV-caching + memory budgeting (`transformer.py`). Also includes `pytorch_reference.py` as a single-head P5.2 PyTorch baseline.

## Run Autograder
```bash
uv run --with pytest --with numpy pytest labs/lab05-autograd-minitransformer
```
