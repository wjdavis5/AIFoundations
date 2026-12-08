# Contributing to AI 201-S

Thank you for helping improve **AI 201-S: Foundations of Artificial Intelligence (Systems Edition)**! All contributions are licensed under the repository [MIT License](LICENSE) and keep the entire course **100% free and open access**.

Before opening a pull request, please read [`AGENTS.md`](AGENTS.md) and [`PLAN.md`](PLAN.md).

---

## Core Contribution Rules

1. **Zero CS101 Filler & B.S.-Level Rigor:** Write peer-to-peer for experienced software, DevOps, platform, and SRE practitioners. Show exact intermediate mathematical steps rather than hand-waving formulas.
2. **Respect AIMA Copyright:** Reference exact *Artificial Intelligence: A Modern Approach* (4th US Edition) chapters and page numbers, but **synthesize every explanation, worked trace, diagram, and problem originally** — never copy prose, figures, or verbatim exercises from the textbook.
3. **Programmatic Verification Only:** Never eyeball matrix products, probabilities, Bellman backups, gradients, or GPU memory math. Add or update unit checks in [`scripts/verify-math.py`](scripts/verify-math.py) or [`scripts/verify-simulators.mjs`](scripts/verify-simulators.mjs) whenever mathematical examples change.
4. **Subpath & Theme Safety:** Because the live site deploys under `/AIFoundations/`, always construct internal links with `withBase(...)` (`src/lib/urls.ts`) rather than bare root-relative URLs. Verify both **Light** and **Dark** modes as well as keyboard navigation.
5. **Cross-Artifact Sync:** Keep week topics, lab slugs, problem IDs (`P1.1`–`P6.7`), exam totals, and `docs/AI201_Foundations_of_AI_Systems_Edition.tex` synchronized so `scripts/verify-sync.py` stays green.

---

## Local Development & Verification Commands

Requires **Node.js >= 22.23** (Node 24 recommended), **Python 3**, and [`uv`](https://docs.astral.sh/uv/) (or `pytest` + `numpy`).

```bash
# Install dependencies and run local dev server
npm install
npm run dev

# Build production bundle (dist/ + Pagefind search index) and run all checks
npm run build
npm run verify
npm run preview
```

Run Python lab autograders locally against both unimplemented starters and reference solutions:

```bash
# Verify starter skeletons raise clean NotImplementedError stubs (bash/zsh)
AI201_IMPL=starter uv run --with pytest --with numpy pytest labs/ -v

# Verify reference solutions pass 100% of autograded assertions
AI201_IMPL=solution uv run --with pytest --with numpy pytest labs/ -v

# Run Lab 1 500-node WAN routing benchmark
AI201_IMPL=solution uv run --with pytest pytest labs/lab01-net-router-astar/ -q
AI201_IMPL=solution python3 labs/lab01-net-router-astar/benchmark.py
```

If you edit [`docs/AI201_Foundations_of_AI_Systems_Edition.tex`](docs/AI201_Foundations_of_AI_Systems_Edition.tex), run **Build LaTeX PDF Workbook** via GitHub Actions (or `pdflatex` locally twice) and keep the checked-in PDF up to date.
