# AI 201-S: Foundations of Artificial Intelligence (Systems Edition)

**Live Course Website:** [https://wjdavis5.github.io/AIFoundations/](https://wjdavis5.github.io/AIFoundations/)

A **100% free, open-access** B.S.-level Foundations of Artificial Intelligence course tailored for experienced practitioners in **Software Development, DevOps, Platform Engineering, SRE, and Systems Administration**, anchored to Stuart Russell & Peter Norvig's *Artificial Intelligence: A Modern Approach* (4th US ed., [aima.cs.berkeley.edu](https://aima.cs.berkeley.edu)).

---

## Mission

Instead of spending weeks on introductory Python, Git, or basic data structures, **AI 201-S** assumes veteran production systems experience and channels it directly into **uncompromised B.S.-level AI fluency** — covering Search, Constraint Satisfaction, MDPs & Reinforcement Learning, Bayesian Networks & Temporal Inference, Statistical ML, Deep Learning, Transformers, Neuro-Symbolic Logic/Agents, and AI Safety & Reliability. Every concept is taught rigorously from first principles and grounded in production systems intuition (routing, cluster scheduling, autoscaling, microservice root-cause analysis, GPU VRAM/roofline sizing, and deterministic agent harnesses).

Benchmarked against undergraduate AI curricula at **Carnegie Mellon (B.S. in AI)**, **MIT (Course 6-4)**, **UPenn (B.S.E. in AI)**, **UC Berkeley (CS 188)**, and **Stanford (CS221)**.

---

## Repository Contents

| Path | Description |
| :--- | :--- |
| [`index.html`](index.html) | Interactive course website (15-week syllabus, 5 worked examples, 15 problem sets with step-by-step solutions, 5 engineering labs, live Bayes Net RCA & LLM KV-Cache VRAM calculators, and AIMA 4th ed. reading map). |
| [`docs/AI201_Foundations_of_AI_Systems_Edition.pdf`](docs/AI201_Foundations_of_AI_Systems_Edition.pdf) | Compiled 12-page PDF workbook. |
| [`docs/AI201_Foundations_of_AI_Systems_Edition.tex`](docs/AI201_Foundations_of_AI_Systems_Edition.tex) | Complete LaTeX source for the syllabus, worked examples, and problem sets. |
| [`PLAN.md`](PLAN.md) | Comprehensive multi-phase curriculum and engineering roadmap to evolve this baseline into a flagship open B.S.-level AI Foundations course. |
| [`AGENTS.md`](AGENTS.md) | Operating manual, pedagogical standards, verification gates, and architecture rules for AI agents and contributors. |
| [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) | GitHub Actions workflow that builds and deploys the site to GitHub Pages on every push to `main`. |

---

## Local Preview

Because the site currently serves static files directly (and will deploy cleanly as static output in future phases), you can preview it locally with any static HTTP server:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

---

## Deployment

Pushes to `main` automatically trigger [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml), staging publishable site files and deploying to GitHub Pages at:

- **Production URL:** [https://wjdavis5.github.io/AIFoundations/](https://wjdavis5.github.io/AIFoundations/)

---

## Contributing & Roadmap

- Read [`PLAN.md`](PLAN.md) for the full curriculum blueprint and phased development roadmap (Phases 0–7).
- Read [`AGENTS.md`](AGENTS.md) before authoring content, modifying calculators/labs, or updating the site so all mathematical proofs, systems analogies, subpath links, and verification gates stay consistent.
