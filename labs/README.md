# AI 201-S Engineering Labs

Seven local-first, CPU-runnable Python engineering labs paired with the [AI 201-S curriculum](../PLAN.md). Every lab includes:
- `starter/` — Typed skeleton with docstrings and `NotImplementedError` placeholders for learners.
- `solutions/` — Verified, deterministic reference implementation.
- `tests/` — `pytest` autograder checking exact mathematical invariants, edge cases, and scaling behavior.

## Quickstart (Recommended: `uv`)

Run the autograder against your `starter/` implementation:

```bash
uv run --with pytest --with numpy pytest labs/lab01-net-router-astar
```

Verify the reference `solutions/` implementation across all 7 labs:

```bash
# macOS / Linux
AI201_IMPL=solution uv run --with pytest --with numpy pytest labs/ -v

# Windows PowerShell
$env:AI201_IMPL = "solution"; uv run --with pytest --with numpy pytest labs/ -v
```

## Lab Index

| Lab | Directory | Weeks | Core Algorithms & Systems Domain |
| :--- | :--- | :--- | :--- |
| **Lab 0** | `lab00-math-pytorch-check/` | Week 0 | Log-sum-exp, stable softmax, KL divergence, collinear Ridge, Jacobian check |
| **Lab 1** | `lab01-net-router-astar/` | Weeks 1–2 | UCS & A* over a 500-node datacenter WAN with fiber latency lower bounds |
| **Lab 2** | `lab02-k8s-csp-scheduler/` | Week 3 | Kubernetes pod placement via AC-3, MRV/LCV, taints/tolerations & capacity bin-packing |
| **Lab 3** | `lab03-rl-cluster-autoscaler/` | Weeks 5–6 | Value Iteration, Policy Iteration & Q-Learning stochastic cluster autoscaler |
| **Lab 4** | `lab04-microservice-rca-bayes/` | Weeks 8–10 | Variable Elimination over a 12-service failure DAG + HMM Particle Filter |
| **Lab 5** | `lab05-autograd-minitransformer/` | Weeks 12–13 | Reverse-mode autograd engine + Causal Multi-Head Attention with KV-cache |
| **Lab 6** | `lab06-deterministic-agent-harness/` | Weeks 14–15 | Hybrid RAG (BM25 + RRF), policy-guarded tool loop & prompt-injection CI evals |
