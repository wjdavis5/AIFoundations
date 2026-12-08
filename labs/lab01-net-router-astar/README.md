# Lab 1 — Latency-Aware Network Router (UCS & A*, Weeks 1–2)

Implement Uniform-Cost Search, consistent A\* Graph Search, and edge-consistency verification over a deterministic 500-node datacenter WAN topology (`topology.py`).

## Run Autograder & Benchmark
```bash
uv run --with pytest pytest labs/lab01-net-router-astar
AI201_IMPL=solution uv run python labs/lab01-net-router-astar/benchmark.py
```
