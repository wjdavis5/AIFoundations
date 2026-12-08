# AGENTS.md — Operating Manual for AI Agents & Contributors

This file governs how AI coding/curriculum agents and human contributors build, refine, verify, and ship **AI 201-S: Foundations of Artificial Intelligence (Systems Edition)** in `wjdavis5/AIFoundations`.

Read this document alongside [`PLAN.md`](PLAN.md) before making substantial changes.

---

## 1. Course Mission & Audience Contract

- **Primary Goal:** Make experienced practitioners in **Software Development, DevOps, Platform Engineering, SRE, and Systems Administration** fluent at a rigorous **Bachelor of Science in Artificial Intelligence (B.S. in AI)** level.
- **Curriculum Benchmarks:** Maintain conceptual depth and mathematical rigor comparable to **Carnegie Mellon (B.S. in AI)**, **MIT (Course 6-4)**, **UPenn (B.S.E. in AI)**, **UC Berkeley (CS 188)**, and **Stanford (CS221)**.
- **Anchor Textbook:** *Artificial Intelligence: A Modern Approach*, 4th US Edition by Stuart Russell & Peter Norvig ([aima.cs.berkeley.edu](https://aima.cs.berkeley.edu)).
- **100% Free & Open Access:** Every lecture guide, calculator, visualizer, problem set, exam, workbook, and lab must remain free forever — no paywalls, no login gates, no proprietary SaaS dependencies, and no required paid cloud APIs. Labs must run locally on standard developer CPUs (with optional GPU acceleration where helpful). User progress stays client-side (`localStorage` + JSON export/import).

---

## 2. Pedagogical Non-Negotiables

1. **Zero CS101 Filler:**
   - Assume production fluency in at least two languages (e.g., Python, Go, C/C++, Rust, Bash), graph traversal, concurrency, Linux/networking fundamentals, containers/Kubernetes, observability, and distributed systems operations.
   - Never spend course space explaining basic syntax, Git basics, loops, hash tables, or HTTP fundamentals. Jump straight to mathematical foundations and AI algorithms.

2. **Uncompromised B.S.-Level Mathematical Rigor:**
   - Derive and prove core mechanics rather than treating AI as black-box API calls.
   - Required rigor includes: admissibility vs. consistency proofs in A*, AC-3 propagation complexity, Bellman optimality & contraction intuition, TD/Q-Learning update derivations, d-separation & Variable Elimination factor algebra, MLE/MAP & bias-variance decomposition, reverse-mode autograd chain-rule derivations, scaled dot-product attention & KV-cache memory/roofline math, and formal propositional/FOL resolution & SAT/SMT framing.
   - Every worked example must show exact intermediate steps, not just final answers.

3. **Systems-First Mental Models:**
   - Anchor every mathematical or algorithmic abstraction to concrete production systems intuition:
     - **Search & Heuristics** ↔ BGP/OSPF routing, multi-region anycast, latency-aware pathfinding.
     - **CSPs & AC-3** ↔ Kubernetes pod scheduling, bin-packing, anti-affinity, taints/tolerations.
     - **Classical Planning (PDDL)** ↔ Declarative infrastructure reconciliation (Terraform/Kubernetes controllers).
     - **MDPs & RL** ↔ Stochastic cluster autoscaling, adaptive rate limiting, canary traffic shifting, queue admission control.
     - **Bayes Nets & HMMs** ↔ Microservice dependency DAGs, alert correlation, distributed tracing RCA, noisy Prometheus metric filtering.
     - **Statistical ML & Deep Learning** ↔ Anomaly detection calibration, telemetry regression, differentiable compute DAGs, BLAS/GPU memory hierarchy.
     - **Transformers, Agents & Safety** ↔ KV-cache VRAM capacity planning, PagedAttention, INT8/INT4 quantization, OPA/IAM policy guardrails, sandboxed tool-calling harnesses, deterministic CI evals, prompt injection isolation, and drift monitoring.
   - Highlight **Production Failure Modes** alongside theory (e.g., non-stationarity, feedback loops, tail-latency amplification, silent numerical underflow, reward hacking, uncalibrated confidence).

4. **AIMA Copyright Compliance:**
   - Always anchor readings to exact **AIMA 4th US Edition** chapters, sections, and page numbers.
   - Synthesize explanations, examples, diagrams, and problems originally for systems engineers. **Never copy copyrighted AIMA textbook prose, figures, or verbatim exercises.**

5. **Active Recall & Mastery Over Passive Reading:**
   - Every module must pair theory with worked numerical traces, self-check questions, problem sets with step-by-step solutions, and runnable coding labs with automated tests.

---

## 3. Repository Structure & Source of Truth

### Complete Repository Layout (Phases 0–7)
- `astro.config.mjs`, `package.json`, `tsconfig.json` — Astro 7 + Tailwind CSS v4 + MDX + KaTeX + Shiki + Pagefind build configuration (`base: '/AIFoundations'`).
- `src/pages/` — Full multi-page course routes (`index.astro`, `weeks/[slug].astro`, `examples.astro`, `problem-sets.astro`, `labs.astro`, `playground.astro`, `exams.astro`, `capstone.astro`, `aima-map.astro`, `404.astro`).
- `src/content/weeks/` — Complete B.S.-level MDX lecture chapters `week-00.mdx` through `week-15.mdx` (validated by `src/content.config.ts`), each with KaTeX derivations, inline SVGs, failure modes, and interactive `QuickCheck` quizzes.
- `src/data/course.ts` & `src/data/exams.ts` — Structured syllabus summaries (Weeks 0–15), 5 worked examples, 42 verified problem sets (`P1.1`–`P6.7`), 7 labs (`Lab 0`–`Lab 6`), AIMA 4th ed. mapping, university benchmarks, and 100-point Midterm & Final exam specifications.
- `src/lib/` — Pure TypeScript helpers and verified simulator engines (`math.ts`, `urls.ts`, `simulators.ts`).
- `src/components/` & `src/layouts/` — `BaseLayout.astro`, `Callout.astro`, `QuickCheck.astro`, `SearchModal.astro`, `BayesCalculator.astro`, `KvCacheCalculator.astro`, and `visualizers/` (`AStarVisualizer.astro`, `CspVisualizer.astro`, `MdpVisualizer.astro`, `ParticleFilterVisualizer.astro`, `OptimizerVisualizer.astro`, `AttentionVisualizer.astro`).
- `src/scripts/progress.ts` — Client-side `localStorage` progress engine (`ai201s_progress_v1`) with JSON export/import, dark/light toggle, and clipboard helpers.
- `labs/` — Seven self-contained Python engineering labs (`lab00`–`lab06`) with `pyproject.toml`, `conftest.py`, `_loader.py`, `starter/`, `solutions/`, realistic synthetic datasets, and `tests/` (`pytest` autograders).
- `scripts/` — `sync-docs.mjs`, `verify-dist.mjs`, `verify-simulators.mjs`, `verify-math.py`, and `verify-sync.py`.
- `docs/AI201_Foundations_of_AI_Systems_Edition.tex` & `.pdf` — Synchronized LaTeX source and compiled PDF workbook.
- `README.md`, `CONTRIBUTING.md`, `PLAN.md`, `AGENTS.md`, `LICENSE` (MIT), `.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md`, `.github/workflows/` (`deploy-pages.yml`, `test-labs.yml`, `build-pdf.yml`).

### Single Source of Truth & Synchronization Rule
- Syllabus week numbers, module names, AIMA 4th ed. chapter/page mappings, worked example IDs, problem set IDs (`P1.1`–`P6.7`), exam point totals, and mathematical notation must remain synchronized across the web course, `labs/`, and `docs/AI201_Foundations_of_AI_Systems_Edition.tex` (enforced by `scripts/verify-sync.py`).
- Whenever `docs/AI201_Foundations_of_AI_Systems_Edition.tex` changes, validate compilation via `.github/workflows/build-pdf.yml` and update the checked-in PDF.

---

## 4. Site Architecture & Engineering Standards

- **Deployment Target:** GitHub Pages project site at `https://wjdavis5.github.io/AIFoundations/` via `.github/workflows/deploy-pages.yml`.
- **Subpath Safety (Critical):** Because the production URL sits under `/AIFoundations/`, **never use bare root-relative asset/document paths** like `/docs/foo.pdf` or `/assets/app.js` in static HTML. Always use relative paths (`docs/foo.pdf`, `./assets/...`) or the site generator's configured base-path helper (`import.meta.env.BASE_URL` in Astro).
- **Zero-Backend Purity:** All interactive calculators, visualizers, search, and progress tracking must run 100% client-side in static HTML/CSS/JS/WASM without server APIs or telemetry tracking.
- **Theme & Accessibility Parity:**
  - Every new UI view, chart, diagram, code block, and interactive widget must work cleanly in **both Light and Dark modes**.
  - Target **WCAG 2.1 AA** contrast, full keyboard navigation (tabs, accordions, modals, calculators), semantic HTML landmarks, and responsive mobile-to-desktop layouts.
- **Typography, Math & Code:**
  - Target **KaTeX** static/build-time math rendering (never leave raw unrendered `$...$` or LaTeX macros visible in rendered text).
  - Code blocks must include language labels, syntax highlighting, copy buttons, and tested runnable Python/shell snippets.
- **Privacy & External Dependencies:**
  - Avoid user tracking scripts, third-party analytics, or unnecessary runtime CDNs as the architecture matures into Phase 1+ bundled builds.

---

## 5. Mandatory Verification Gates (Before Every Commit/Push)

Run the applicable verification checks before committing or pushing changes:

1. **Numerical & Mathematical Verification Gate:**
   - Every worked example, problem set solution, exam question, and interactive calculator formula must be verified programmatically (e.g., via Python / NumPy / SymPy) — **never eyeball arithmetic, matrix products, probabilities, or gradients**.
   - Confirm edge cases (e.g., division by zero, clamped inputs in sliders/inputs, NaN prevention in calculators).

2. **Site & Link Verification Gate:**
   - Serve the site locally (`python -m http.server 8000` or framework preview) and verify:
     - Zero browser console or JS runtime errors.
     - All relative links (including `docs/*.pdf`, `docs/*.tex`, and internal route transitions) resolve with HTTP 200.
     - Light/dark mode toggle, search/filters, solution toggles, and `localStorage` persistence work properly.

3. **Lab Verification Gate (for `labs/` once added):**
   - Run `pytest` across both starter-skeleton tests (confirming expected unimplemented behavior/clean harness) and reference solutions (confirming 100% pass rate and deterministic reproducibility).

4. **Workflow & Deployment Verification Gate:**
   - Ensure `.gitignore` prevents temporary/local agent files (`.opencode/`, `node_modules/`, `.venv/`, `_site/`, `dist/`) from entering git.
   - Note that `wjdavis5/AIFoundations` uses Git's **SHA-256** object format; all GitHub Actions workflows must use `actions/checkout@v7` (or newer) rather than `@v4` so SHA-256 checkout succeeds.
   - After pushing to `main`, verify that `.github/workflows/deploy-pages.yml` passes cleanly and `https://wjdavis5.github.io/AIFoundations/` serves the updated content over HTTPS.

---

## 6. Agent Workflow Rules

1. **Plan First:** Check [`PLAN.md`](PLAN.md) before starting work. Work cleanly in scoped phases rather than mixing unrelated structural rewrites with content edits.
2. **Keep `PLAN.md` Live:** Update phase status and checklists in [`PLAN.md`](PLAN.md) as milestones are completed or decisions are resolved.
3. **Atomic Commits:** Keep commits focused, readable, and tested. Never leave broken links or half-migrated state on `main`.
4. **Preserve Pedagogical Voice:** Write peer-to-peer for seasoned engineers and operators — crisp, mathematically exact, candid about operational tradeoffs, and allergic to hype or fluff.
