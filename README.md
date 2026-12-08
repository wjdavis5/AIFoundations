# AI 201-S: Foundations of Artificial Intelligence (Systems Edition)

**Live Course Website:** [https://wjdavis5.github.io/AIFoundations/](https://wjdavis5.github.io/AIFoundations/)  
**License:** [MIT License](LICENSE)

A **100% free, open-access** B.S.-level Foundations of Artificial Intelligence course tailored for experienced practitioners in **Software Development, DevOps, Platform Engineering, SRE, and Systems Administration**, anchored to Stuart Russell & Peter Norvig's *Artificial Intelligence: A Modern Approach* (4th US ed., [aima.cs.berkeley.edu](https://aima.cs.berkeley.edu)).

---

## Mission

Instead of spending weeks on introductory Python, Git, or basic data structures, **AI 201-S** assumes veteran production systems experience and channels it directly into **uncompromised B.S.-level AI fluency** — covering Search, Constraint Satisfaction, MDPs & Reinforcement Learning, Bayesian Networks & Temporal Inference, Statistical ML, Deep Learning, Transformers, Neuro-Symbolic Logic/Agents, and AI Safety & Reliability. Every concept is taught rigorously from first principles and grounded in production systems intuition (routing, cluster scheduling, autoscaling, microservice root-cause analysis, GPU VRAM/roofline sizing, and deterministic agent harnesses).

Benchmarked against undergraduate AI curricula at **Carnegie Mellon (B.S. in AI)**, **MIT (Course 6-4)**, **UPenn (B.S.E. in AI)**, **UC Berkeley (CS 188)**, and **Stanford (CS221)**.

---

## Repository Contents

| Path | Description |
| :--- | :--- |
| [`src/`](src/) | Astro 7 + Tailwind CSS v4 + MDX + KaTeX + Shiki course site source (`Week 0`–`Week 15` chapters with `QuickCheck` quizzes, worked examples, 42 verified problem sets, 6 interactive visualizers/Playground, timed Midterm & Final exams, Systems AI Capstone spec, calculators, AIMA map, client-side progress & JSON backup, Pagefind full-text search). |
| [`docs/AI201_Foundations_of_AI_Systems_Edition.pdf`](docs/AI201_Foundations_of_AI_Systems_Edition.pdf) | Compiled printable PDF workbook synchronized with Week 0–15, Labs 0–6, and Problem Sets 1–6. |
| [`docs/AI201_Foundations_of_AI_Systems_Edition.tex`](docs/AI201_Foundations_of_AI_Systems_Edition.tex) | Complete LaTeX source for the syllabus, worked examples, and problem sets. |
| [`labs/`](labs/) | Seven runnable Python engineering labs (`lab00`–`lab06`) with `starter/`, `solutions/`, realistic synthetic datasets, and `pytest` autograders (28 tests). |
| [`scripts/`](scripts/) | Automated build, accessibility, math, simulator, and cross-artifact sync scripts (`sync-docs.mjs`, `verify-dist.mjs`, `verify-simulators.mjs`, `verify-math.py`, `verify-sync.py`). |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Engineering contributor guide, verification commands, and AIMA copyright guidelines. |
| [`PLAN.md`](PLAN.md) | Comprehensive multi-phase curriculum and engineering roadmap (Phases 0–7 completed). |
| [`AGENTS.md`](AGENTS.md) | Operating manual, pedagogical standards, verification gates, and architecture rules for AI agents and contributors. |
| [`.github/workflows/`](.github/workflows/) | CI/CD workflows: [`deploy-pages.yml`](.github/workflows/deploy-pages.yml), [`test-labs.yml`](.github/workflows/test-labs.yml), and [`build-pdf.yml`](.github/workflows/build-pdf.yml). |
| [`LICENSE`](LICENSE) | MIT License covering all code, labs, and written course materials. |

---

## Local Development, Build & Verification

Requires **Node.js >= 22.23** (Node 24 recommended), **Python 3**, and [`uv`](https://docs.astral.sh/uv/) (or `pytest` + `numpy`) for the Python labs.

```bash
npm install
npm run dev       # Syncs docs/ and starts local Astro dev server
```

To produce the exact production static bundle (`dist/`), build the Pagefind search index, and run all automated link, accessibility, simulator, math, and cross-artifact sync checks:

```bash
npm run build
npm run verify    # verify-dist.mjs + verify-simulators.mjs + verify-math.py + verify-sync.py
npm run preview   # Preview dist/ locally under /AIFoundations/

# Run Python lab autograders (starter skeletons vs. reference solutions)
uv run --with pytest --with numpy pytest labs/lab01-net-router-astar
AI201_IMPL=solution uv run --with pytest --with numpy pytest labs/ -v   # bash/zsh
```

---

## Deployment

Pushes to `main` automatically trigger [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml), which builds the Astro + Pagefind static bundle, runs all verification gates (`verify-dist.mjs`, `verify-simulators.mjs`, `verify-math.py`, `verify-sync.py`), and deploys to GitHub Pages at:

- **Production URL:** [https://wjdavis5.github.io/AIFoundations/](https://wjdavis5.github.io/AIFoundations/)

---

## Contributing & Roadmap

- Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`PLAN.md`](PLAN.md) for contributor guidelines and the complete Phases 0–7 curriculum blueprint.
- Read [`AGENTS.md`](AGENTS.md) before authoring content, modifying calculators/labs, or updating the site so all mathematical derivations, systems analogies, subpath links, and verification gates stay consistent.
