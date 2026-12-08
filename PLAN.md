# PLAN.md — AI 201-S Master Curriculum & Engineering Roadmap

**Course Title:** AI 201-S: Foundations of Artificial Intelligence (Systems Edition)
**Anchor Text:** *Artificial Intelligence: A Modern Approach*, 4th US Edition (Stuart Russell & Peter Norvig)
**Target Audience:** Veteran Software Engineers, DevOps Engineers, Platform Engineers, SREs, and Systems Administrators
**Target Fluency:** Rigorous **Bachelor of Science in Artificial Intelligence (B.S. in AI)** — 100% free and open access
**Live Site:** [https://wjdavis5.github.io/AIFoundations/](https://wjdavis5.github.io/AIFoundations/)

---

## 1. Vision & Definition of Excellence

Most "AI for engineers" resources fall into one of two traps: either they skim high-level LLM API wrappers without mathematical depth, or they teach introductory programming alongside watered-down theory. **AI 201-S** rejects both traps.

Our target reader already ships production code, debugs distributed outages, manages Linux kernels and Kubernetes clusters, and thinks naturally in terms of state machines, asymptotic complexity, memory hierarchies, and tail latency. What they need — and what makes this course extraordinary — is a **complete, uncompromised B.S.-level AI foundation** taught directly through their native systems mental models.

### What "B.S.-Level Fluency in AI" Means Operationally
Upon completing AI 201-S, a graduate can:
1. **Derive and implement classical & modern AI algorithms from scratch** (A*, AC-3, Alpha-Beta/MCTS, Value/Policy Iteration, Q-Learning/TD, Variable Elimination, Particle Filters, Logistic Regression, Reverse-Mode Autograd, Causal Multi-Head Attention).
2. **Reason formally under uncertainty and constraints** using probability theory, Bayesian networks, d-separation, Markov decision processes, utility theory, and SAT/SMT/FOL constraint reasoning.
3. **Analyze convergence, sample/time complexity, and numerical stability** — understanding *why* algorithms fail (inconsistent heuristics, reward hacking, non-stationarity, exploding/vanishing gradients, uncalibrated predictions, data leakage).
4. **Size, profile, and optimize modern AI & LLM infrastructure** from first principles (FLOPs, arithmetic intensity, GPU memory bandwidth, KV-cache capacity, quantization, LoRA/DPO tradeoffs).
5. **Architect safe, deterministic, observable AI systems** (hybrid RAG, least-privilege sandboxing, schema-constrained tool calling, deterministic offline CI eval harnesses, drift & feedback-loop monitoring).

### Academic Benchmarks
Benchmarked for rigor and breadth against:
- **Carnegie Mellon University:** B.S. in Artificial Intelligence (systems core + AI/ML core + ethics/human-AI)
- **MIT:** Course 6-4 S.B. in AI & Decision Making (Data, Model, Decision, Computation, Ethics lenses)
- **UPenn:** B.S.E. in AI (Mathematical foundations + Statistical ML + Systems + Ethics)
- **UC Berkeley:** CS 188 Intro to AI (15-week AIMA 4th ed. backbone: Search, CSPs, Bayes Nets, RL, ML)
- **Stanford:** CS221 AI Principles & Techniques (high-rigor derivations + applied programming)

---

## 2. Baseline Audit (v0.1 Starting Point)

### Existing Strengths
- Strong 15-week syllabus skeleton organized into 5 coherent modules (`index.html`).
- Accurate chapter & page map to **AIMA 4th US Edition** plus premier university benchmarks.
- 5 high-value, systems-grounded worked examples (A* routing, MDP Value Iteration, Bayes Net RCA, Logistic Regression SGD, Hand-computed Causal Attention).
- 15 problem set questions (`P1.1`–`P5.3`) with toggleable step-by-step solutions.
- 5 compelling systems-oriented lab briefs (A* Router, K8s CSP Scheduler, RL Autoscaler, Microservice RCA, Autograd & Mini-Transformer).
- 2 live interactive browser calculators (Microservice RCA Bayes Net & LLM KV-Cache VRAM Planner).
- Dark/light theme support, `localStorage` progress tracking, and a 12-page LaTeX/PDF printable workbook (`docs/`).

### Critical Gaps to Close for "Best AI Foundations Course Ever"
1. **Architecture & Maintainability:** Currently a single ~1,100-line `index.html` relying on runtime Tailwind/Lucide CDNs and plain Unicode/HTML entities (`&sigma;`, `&nabla;`) instead of proper math typesetting.
2. **Missing Full Lecture Guides:** Weeks currently display summary cards (topics + analogy + deliverable) rather than full, B.S.-level interactive study guides with derivations, diagrams, failure modes, and curated free readings/videos.
3. **Missing Week 0 Math Bridge:** Seasoned engineers often haven't touched Jacobian matrix calculus, eigenvalues/SVD, KL divergence, or log-sum-exp tricks recently; a dedicated refresher bridge prevents attrition in Weeks 8–13.
4. **AIMA Breadth Gaps for True B.S. Coverage:**
   - **Classical Planning (AIMA Ch. 11):** PDDL state-action schemas, planning graphs, and links to declarative IaC/Kubernetes reconciliation loops.
   - **Knowledge Representation, SAT/SMT & FOL (AIMA Ch. 7–9):** Deepen Week 14 beyond a brief mention — link DPLL/CDCL SAT and SMT solvers (Z3) to IAM/OPA policy verification and deterministic guardrails.
   - **Multi-Agent Reasoning & Game Theory (AIMA Ch. 18):** Nash equilibria, mechanism design, congestion/routing games, and cloud spot-market bidding.
   - **Statistical & Unsupervised ML Breadth (AIMA Ch. 19–20):** Strengthen MLE/MAP, Naive Bayes, Decision Trees/GBDTs, k-Means/EM/GMM, PCA/SVD, calibration, and cross-validation.
5. **Labs Are Prompts Without Runnable Code:** `labs/` does not yet exist — learners need real Python project skeletons, realistic synthetic datasets, `pytest` autograders, profiling harnesses, and reference solutions.
6. **Limited Visual & Interactive Depth:** Only 2 static calculators today; search, CSP propagation, MDP Value Iteration, HMM particle filtering, and attention weights are ripe for step-by-step interactive visualizers.
7. **Assessment & Capstone Gaps:** Week 7 references a Midterm and Week 15 a Capstone/Final, but no exam specs, grading rubrics, or capstone templates exist yet.

---

## 3. Target B.S.-Level Curriculum Blueprint

The curriculum preserves a disciplined **15-week semester arc** augmented by a self-paced **Week 0 Math Bridge** and an integrated **Capstone Track**:

| Week | Module | Core AI Topics (AIMA 4th Ed.) | Systems / DevOps / Platform Anchor |
| :--- | :--- | :--- | :--- |
| **0** | **Math Bridge** | Linear Algebra (SVD, norms, projections), Vector Calculus (Jacobians, chain rule), Probability & Info Theory (Bayes, entropy, KL), Numerical Stability (log-sum-exp, conditioning). *(App. A)* | BLAS/SIMD tensor layouts, floating-point overflow/underflow, telemetry distributions. |
| **1** | **1 · Search & CSPs** | Intelligent agents (PEAS), state spaces, BFS/DFS, Uniform-Cost Search (Dijkstra), Iterative Deepening, Search complexity. *(Ch. 1–2, 3.1–3.4)* | OSPF/BGP routing graphs, service-dependency discovery, BFS vs. memory limits. |
| **2** | **1 · Search & CSPs** | Informed search, A* admissibility & consistency proofs, IDA*, Local Search (Hill Climbing, Simulated Annealing, Beam). *(Ch. 3.5–3.6, 4.1)* | Latency-aware multi-region anycast routing, bin-packing heuristics, load shedding. |
| **3** | **1 · Search & CSPs** | Constraint Satisfaction Problems, Backtracking, Forward Checking, AC-3 arc consistency, MRV/LCV, Tree CSPs, Classical Planning / PDDL basics. *(Ch. 6, Ch. 11 sel.)* | Kubernetes pod scheduler (affinity, taints, capacity), declarative Terraform/K8s planning. |
| **4** | **1 · Search & CSPs** | Adversarial Search (Minimax, Alpha-Beta pruning, Expectimax, MCTS), Simple Decision Theory (MEU, Utility, VPI). *(Ch. 5, Ch. 16.1–16.3)* | Red-team/blue-team attack graphs, worst-case SLA bounds, diagnostic probe budgeting. |
| **5** | **2 · MDPs & RL** | Markov Decision Processes, Bellman Expectation & Optimality equations, Value Iteration, Policy Iteration, discounting. *(Ch. 17.1–17.2)* | Stochastic cluster autoscaling, cloud spot vs. on-demand capacity planning. |
| **6** | **2 · MDPs & RL** | Model-Free RL: Monte Carlo, TD(0), SARSA, Q-Learning, exploration ($\varepsilon$-greedy, UCB1, Thompson Sampling). *(Ch. 22.1–22.4)* | Adaptive canary rollouts, multi-armed bandit routing, zero-model queue control. |
| **7** | **2 · MDPs & RL** | Function Approximation, DQN (replay buffers, target networks), Policy Gradients (REINFORCE, Actor-Critic), Multi-Agent/Game Theory basics + **Midterm**. *(Ch. 22.5, Ch. 18 sel.)* | Continuous telemetry control loops, oscillation/instability, congestion & bidding games. |
| **8** | **3 · Uncertainty** | Probability axioms, Conditional Independence, Bayesian Networks, d-separation, Markov Blanket, causal vs. evidential flow. *(Ch. 12, 13.1–13.2)* | Microservice failure-propagation DAGs, cascading outage modeling, noisy-OR alarms. |
| **9** | **3 · Uncertainty** | Exact Inference (Variable Elimination, complexity/treewidth), Approximate Inference (Prior/Rejection, Likelihood Weighting, Gibbs/MCMC). *(Ch. 13.3–13.4)* | Automated incident root-cause analysis from partial/missing observability signals. |
| **10** | **3 · Uncertainty** | Temporal Inference: Markov chains, HMMs, Forward-Backward, Viterbi, Kalman & Particle Filtering, Decision Networks. *(Ch. 14, 16.5–16.6)* | Denoising Prometheus/OpenTelemetry series, hidden node-degradation state tracking. |
| **11** | **4 · ML & Deep Learning** | Statistical ML: ERM, Bias-Variance, MLE/MAP, Linear/Logistic Regression, Regularization (L1/L2), Decision Trees/Ensembles, k-Means/EM/PCA, ROC/PR/Calibration. *(Ch. 19–20 sel.)* | Collinear telemetry regression, precision/recall tradeoffs in alerting, anomaly scoring. |
| **12** | **4 · ML & Deep Learning** | Deep Learning: MLPs, Computation Graphs, Reverse-Mode Autograd, SGD/Momentum/AdamW, LayerNorm/BatchNorm, Residual connections, CNNs/RNNs. *(Ch. 21)* | Differentiable compute DAGs, GPU memory/compute bottlenecks, gradient checkpointing. |
| **13** | **5 · Transformers & Systems** | Tokenization (BPE), Embeddings, Causal Scaled Dot-Product Attention, Multi-Head/GQA, RoPE, Pre-training & Post-training (SFT/LoRA/DPO), KV-Cache & Roofline math. *(Ch. 24 + Vaswani)* | GPU VRAM budgeting, PagedAttention, INT8/INT4 quantization, prefill vs. decode bottlenecks. |
| **14** | **5 · Logic, RAG & Agents** | Propositional Logic, SAT (DPLL/CDCL), First-Order Logic & Resolution, SMT basics; Hybrid RAG, Structured Tool Calling, Sandboxing & Deterministic Evals. *(Ch. 7–9 sel.)* | OPA/IAM policy verification, runbook RAG, least-privilege RBAC, CI eval harnesses. |
| **15** | **5 · Safety & Capstone** | AI Reliability, Prompt Injection, Data/Concept Drift, Calibration & Feedback Loops, Alignment/Governance (NIST AI RMF), Cost/Latency SLAs + **Capstone & Final**. *(Ch. 27–28)* | Production LLM guardrails, blast-radius circuit breakers, auditability, SRE runbooks. |

---

## 4. Phased Delivery Roadmap

### Phase 0 — Repository Bootstrap & Live GitHub Pages CI/CD *(Completed)*
- [x] Unpack `ai201_systems_course_repo.zip` to clean repo root (`index.html`, `README.md`, `docs/`).
- [x] Add `.gitignore` (excluding `.opencode/`, build outputs, Python/LaTeX caches) and `.nojekyll`.
- [x] Update `index.html` footer with relative links to `docs/` PDF/TeX workbook and repo.
- [x] Update `README.md` with accurate course links, local preview instructions, and doc pointers.
- [x] Author `AGENTS.md` operating manual and `PLAN.md` master roadmap.
- [x] Create `.github/workflows/deploy-pages.yml` and enable workflow-based GitHub Pages deployment.
- [x] Push to `main` and verify live HTTPS serving at `https://wjdavis5.github.io/AIFoundations/`.

### Phase 1 — Modern Static Site Foundation
**Goal:** Replace the monolithic `index.html` and runtime CDNs with a maintainable, blazing-fast, zero-backend static site architecture while preserving 100% feature parity.
- **Recommended Stack:** **Astro** + **Tailwind CSS** + **MDX** + **KaTeX** (build-time math rendering) + **Shiki** (build-time syntax highlighting) + **Pagefind** (client-side static full-text search).
- **Deliverables:**
  - Configure `astro.config.mjs` with `site: 'https://wjdavis5.github.io'` and `base: '/AIFoundations'` (zero broken subpath links).
  - Multi-page navigation & deep-linking: Overview, Syllabus, Individual Week Pages (`/weeks/week-00`..`week-15`), Worked Examples, Problem Sets, Labs, Interactive Playground, AIMA 4th Ed. Map, Exams, and Capstone.
  - Persistent client-side progress engine (`localStorage`) with **Export / Import JSON** backup so engineers can carry progress across devices.
  - Full Light/Dark mode parity, keyboard shortcuts (`/` search, `Esc` close modals), print-friendly CSS stylesheets, and mobile-first responsive navigation.
  - Update `.github/workflows/deploy-pages.yml` to build Astro (`npm ci && npm run build`) and verify zero broken internal links before deploying.
- **Exit Criteria:** All v0.1 content migrated cleanly; `npm run build` succeeds; zero raw LaTeX/entity glitches; Pages deploy passes with HTTP 200 across all routes.

### Phase 2 — Week 0 Math Bridge & Core Lecture Modules (Weeks 0–10)
**Goal:** Author full, textbook-grade, systems-anchored lecture pages for Week 0 and Modules 1–3.
- **Deliverables:**
  - Full MDX lecture chapters for **Week 0** and **Weeks 1–10** (each containing: Learning Objectives, AIMA 4th Ed. Exact Reading Guide, Rigorous Mathematical Derivations, Systems Engineering Translation Table, Annotated Python/Pseudocode, Mermaid/SVG Architecture Diagrams, "Production Failure Modes" callout, and 3-question Quick Self-Check).
  - Curated, verified **100% Free External Resource Map** per week (MIT OCW 18.06/18.065/6.034, UC Berkeley CS 188 lectures, Stanford CS221 notes, 3Blue1Brown, seminal papers like Vaswani et al., Sutton & Barto 2nd ed. online text).
  - Expand classical planning (AIMA Ch. 11) in Week 3 and multi-agent/game theory (AIMA Ch. 18) in Week 7.
- **Exit Criteria:** Every week 0–10 has a complete standalone study guide reviewed for B.S. mathematical rigor and AIMA copyright compliance (original synthesis).

### Phase 3 — Statistical ML, Deep Learning, Transformers & AI Systems Modules (Weeks 11–15)
**Goal:** Complete full lecture guides for Modules 4–5, turning engineers into fluent architects of both classical ML and modern LLM/agentic systems.
- **Deliverables:**
  - Full MDX lecture chapters for **Weeks 11–15**:
    - Week 11: Statistical ML depth (ERM, MLE/MAP, Bias-Variance derivation, Trees/GBDTs, EM/PCA, calibration curves).
    - Week 12: Deep Learning & Autograd (computational graphs, reverse-mode backprop derivations, AdamW, LayerNorm, initialization & gradient flow).
    - Week 13: Transformers & Inference Systems (attention algebra, causal masking, GQA/MQA, RoPE, KV-cache & arithmetic intensity / roofline model, quantization, LoRA/DPO).
    - Week 14: Logic, Neuro-Symbolic Bridges, RAG & Agentic Harnesses (DPLL/CDCL SAT, FOL resolution, SMT/Z3 policy checks, BM25 + dense hybrid retrieval, sandboxed tool loops, deterministic CI evals).
    - Week 15: AI Safety, Reliability & SRE Governance (prompt injection threat models, drift detection, feedback loops, fairness metrics, SLA/cost engineering, NIST AI RMF).
- **Exit Criteria:** Complete Weeks 0–15 curriculum published with verified derivations and clean KaTeX rendering.

### Phase 4 — Runnable Engineering Labs & Autograders (`labs/`)
**Goal:** Build real, local-first coding labs that force mastery through implementation, benchmarking, and automated test verification.
- **Deliverables (`labs/`):**
  - `labs/lab00-math-pytorch-check/` — Vectorized NumPy/PyTorch tensor ops, numerical stability (`logsumexp`), Jacobian finite-difference checks.
  - `labs/lab01-net-router-astar/` — UCS & A* over a synthetic 500-node datacenter WAN topology with geographic speed-of-light heuristics + node expansion & p99 latency benchmarks.
  - `labs/lab02-k8s-csp-scheduler/` — Backtracking + Forward Checking + AC-3 + MRV/LCV solver placing pods across heterogeneous cluster nodes with CPU/RAM/GPU limits, anti-affinity, and taints/tolerations.
  - `labs/lab03-rl-cluster-autoscaler/` — Discrete-state stochastic traffic simulator solved via Value Iteration, Policy Iteration, and model-free Q-Learning with SLA vs. compute cost Pareto evaluation.
  - `labs/lab04-microservice-rca-bayes/` — Exact Variable Elimination over a 12-service microservice dependency DAG + Particle Filter tracking hidden node degradation from noisy latency telemetry.
  - `labs/lab05-autograd-minitransformer/` — Scalar/tensor reverse-mode autograd engine in NumPy (`Value`/`Tensor`) + PyTorch Causal Multi-Head Self-Attention block with KV-caching & memory benchmark.
  - `labs/lab06-deterministic-agent-harness/` — Schema-validated tool-calling incident triage agent with mock Kubernetes/observability sandbox, prompt-injection tests, and deterministic offline eval suite (`pytest`).
- **Engineering Standards per Lab:** `pyproject.toml` (`uv`-compatible, CPU-friendly), clear `README.md`, `starter/`, `tests/` (`pytest` autograder), `solutions/` (hidden/collapsible or separate branch/folder), and CI test workflow validating every reference solution.
- **Exit Criteria:** All 7 labs run deterministically on CPU in CI with 100% passing `pytest` suites.

### Phase 5 — Interactive In-Browser Algorithm Visualizers & Calculators
**Goal:** Turn abstract algorithms into interactive, step-by-step systems sandboxes directly in the browser.
- **Deliverables:**
  1. **A* & Dijkstra Routing Visualizer:** Interactive node/edge latency graph showing open/closed frontier sets, $g(n), h(n), f(n)$ updates, and admissible vs. inconsistent heuristic failure mode toggle.
  2. **K8s CSP & AC-3 Constraint Propagator:** Interactive pod-to-node placement matrix visualizing domain pruning step by step as AC-3 runs.
  3. **MDP Value Iteration & Q-Learning Sandbox:** Step-by-step Bellman backup heatmap and policy arrows on the cluster autoscaling grid.
  4. **Enhanced Microservice RCA Bayes Net + Particle Filter Simulator:** Expand the existing Bayes RCA calculator with multi-hop causal graphs, d-separation highlighter, and live noisy-telemetry Particle Filter plot.
  5. **Backprop & Optimizer Landscape Playground:** Interactive 2D loss surface comparing SGD, Momentum, and AdamW trajectories + learning-rate instability.
  6. **Causal Attention Heatmap & GPU Roofline / KV-Cache Planner:** Upgrade the existing KV-Cache VRAM Planner with GQA (`n_kv_heads`), INT8/INT4 KV quantization, PagedAttention block sizing, prefill vs. decode arithmetic intensity roofline, and live attention weight matrix visualizer.
- **Exit Criteria:** All 6 interactive components work smoothly in Light & Dark modes, pass numerical unit tests against Python reference formulas, and require zero external backend.

### Phase 6 — Problem Sets, Concept Checks, Exams & Capstone
**Goal:** Provide university-grade mastery verification and a portfolio-worthy capstone.
- **Deliverables:**
  - Expand Problem Sets from 15 items to **6 full Problem Sets (~42+ multi-part problems)** covering every module including Classical Planning, SAT/SMT, Statistical ML, and AI Reliability — each with written derivations and verified numerical solutions.
  - Interactive **Per-Week Active Recall Quizzes** (instant feedback + explanations, stored locally).
  - **Midterm Exam (Weeks 1–7)** and **Comprehensive Final Exam (Weeks 1–15)** with timed practice mode, detailed solution key, and self-grading rubric.
  - **Capstone Project Specification & Architecture Review Guide:** End-to-end engineering project specification (e.g., *Autonomous Incident Triage & Remediation Copilot* or *Hybrid Probabilistic-Agentic Infrastructure Optimizer*) complete with threat model, eval harness requirements, latency/cost SLA budget, and grading rubric.
- **Exit Criteria:** Every exam and problem set computation verified by script; Capstone rubric reviewed against B.S. degree standards.

### Phase 7 — Polish, Accessibility, LaTeX/PDF Sync & Community Readiness
**Goal:** Ship a publication-grade, maintainable open-source educational resource.
- **Deliverables:**
  - Automate **Math & Calculator Verification Suite** (`scripts/verify_math.py`) in CI so worked examples, problem sets, and calculator JS formulas never drift.
  - Automate **LaTeX Workbook Synchronization & PDF Build** (keeping `docs/AI201_Foundations_of_AI_Systems_Edition.tex` and `.pdf` in sync with the web curriculum).
  - Accessibility & performance pass: WCAG 2.1 AA contrast verification, screen-reader landmarks, keyboard navigation audit, Lighthouse >= 95 targets.
  - Community readiness: `CONTRIBUTING.md`, issue/PR templates (for errata, lab fixes, new problems), and open licensing files.
- **Exit Criteria:** Green CI across site build, link checker, math verifier, lab autograders, and PDF build.

---

## 5. Open Decisions for the Course Owner

Before **Phase 1** begins, please confirm preferences on these four design choices (defaults recommended):

1. **Open Licensing:**
   - *Recommendation:* Dual-license using **MIT License** for all code, labs, and site source (`labs/`, `src/`) + **Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)** for written course materials, diagrams, and workbooks.
2. **Static Site Stack (Phase 1):**
   - *Recommendation:* **Astro + Tailwind CSS + MDX + KaTeX + Shiki + Pagefind**. Produces zero-JS-by-default static HTML pages ideal for GitHub Pages, with interactive Islands (TypeScript/Preact or vanilla TS) only for visualizers and calculators.
3. **Domain Name:**
   - *Recommendation:* Launch on `https://wjdavis5.github.io/AIFoundations/` now; optionally attach a custom domain later via `CNAME` without changing site structure.
4. **Semester Cadence:**
   - *Recommendation:* Keep the crisp **Week 0 Math Bridge + 15-Week Core** cadence (matching a standard US university semester) while enriching Weeks 3, 7, 11, and 14 with Planning, Game Theory, ML breadth, and SAT/SMT.
