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

### Phase 1 — Modern Static Site Foundation *(Completed)*
**Goal:** Replace the monolithic `index.html` and runtime CDNs with a maintainable, blazing-fast, zero-backend static site architecture while preserving 100% feature parity.
- **Stack:** **Astro 7** + **Tailwind CSS v4** + **MDX** + **KaTeX** (build-time math rendering) + **Shiki** (build-time syntax highlighting) + **Pagefind** (client-side static full-text search).
- **Deliverables:**
  - [x] Configure `astro.config.mjs` with `site: 'https://wjdavis5.github.io'` and `base: '/AIFoundations'` (zero broken subpath links).
  - [x] Multi-page navigation & deep-linking: Syllabus (`/`), Individual Week Pages (`/weeks/week-00`..`week-15`), Worked Examples (`/examples/`), Problem Sets (`/problem-sets/`), Labs & Calculators (`/labs/`), AIMA 4th Ed. Map (`/aima-map/`), and `404`.
  - [x] Persistent client-side progress engine (`localStorage`) with **Export / Import JSON** backup so engineers can carry progress across devices.
  - [x] Full Light/Dark mode parity (`@custom-variant dark`), keyboard shortcuts (`/` search, `Esc` close modals), print-friendly CSS stylesheets, and mobile-first responsive navigation.
  - [x] Automated `verify-dist.mjs` (HTML/link/KaTeX check) and `verify-math.py` (worked examples/problem sets/calculators check) wired into `.github/workflows/deploy-pages.yml`.

### Phase 2 — Week 0 Math Bridge & Core Lecture Modules (Weeks 0–10) *(Completed)*
**Goal:** Author full, textbook-grade, systems-anchored lecture pages for Week 0 and Modules 1–3.
- **Deliverables:**
  - [x] Full MDX lecture chapters for **Week 0** and **Weeks 1–10** (each containing: Learning Objectives, AIMA 4th Ed. Exact Reading Guide, Rigorous Mathematical Derivations, Systems Engineering Translation Table, Annotated Python/Pseudocode, Inline Theme-Aware SVG Diagrams, "Production Failure Modes" callout, and 3-question Quick Self-Check).
  - [x] Curated, verified **100% Free External Resource Map** per week (MIT OCW, UC Berkeley CS 188, Stanford CS221, 3Blue1Brown, Sutton & Barto 2nd ed., Stanford CS228).
  - [x] Expanded classical planning (AIMA Ch. 11) in Week 3 and multi-agent/game theory (AIMA Ch. 18) in Week 7.
- **Exit Criteria:** Every week 0–10 has a complete standalone study guide reviewed for B.S. mathematical rigor and AIMA copyright compliance (original synthesis).

### Phase 3 — Statistical ML, Deep Learning, Transformers & AI Systems Modules (Weeks 11–15) *(Completed)*
**Goal:** Complete full lecture guides for Modules 4–5, turning engineers into fluent architects of both classical ML and modern LLM/agentic systems.
- **Deliverables:**
  - [x] Full MDX lecture chapters for **Weeks 11–15**:
    - Week 11: Statistical ML depth (ERM, MLE/MAP, Bias-Variance derivation, Trees/GBDTs, EM/PCA, calibration curves).
    - Week 12: Deep Learning & Autograd (computational graphs, reverse-mode backprop derivations, AdamW, LayerNorm, initialization & gradient flow).
    - Week 13: Transformers & Inference Systems (attention algebra, causal masking, GQA/MQA, RoPE, KV-cache & arithmetic intensity / roofline model, quantization, LoRA/DPO).
    - Week 14: Logic, Neuro-Symbolic Bridges, RAG & Agentic Harnesses (DPLL/CDCL SAT, FOL resolution, SMT/Z3 policy checks, BM25 + dense hybrid retrieval, sandboxed tool loops, deterministic CI evals).
    - Week 15: AI Safety, Reliability & SRE Governance (prompt injection threat models, drift detection, feedback loops, fairness metrics, SLA/cost engineering, NIST AI RMF).
- **Exit Criteria:** Complete Weeks 0–15 curriculum published with verified derivations and clean KaTeX rendering.

### Phase 4 — Runnable Engineering Labs & Autograders (`labs/`) *(Completed)*
**Goal:** Build real, local-first coding labs that force mastery through implementation, benchmarking, and automated test verification.
- **Deliverables (`labs/`):**
  - [x] `labs/lab00-math-pytorch-check/` — Vectorized NumPy stability (`logsumexp`, `stable_softmax`), KL divergence, collinear Ridge, and central finite-difference Jacobian checks.
  - [x] `labs/lab01-net-router-astar/` — UCS & A* over a deterministic 500-node datacenter WAN topology with geographic fiber speed-of-light heuristics + node expansion benchmark.
  - [x] `labs/lab02-k8s-csp-scheduler/` — Backtracking + AC-3 + MRV/LCV solver placing 18 pods across 12 heterogeneous nodes under CPU/RAM/GPU limits, anti-affinity, and taints/tolerations.
  - [x] `labs/lab03-rl-cluster-autoscaler/` — 12-state stochastic cluster autoscaler solved via Value Iteration, Policy Iteration, and model-free Q-Learning.
  - [x] `labs/lab04-microservice-rca-bayes/` — Exact Variable Elimination over a 12-service microservice failure DAG + Particle Filter tracking hidden node degradation.
  - [x] `labs/lab05-autograd-minitransformer/` — NumPy tensor reverse-mode autograd engine (`Tensor`) + Causal Multi-Head Attention with incremental KV-caching + optional PyTorch reference.
  - [x] `labs/lab06-deterministic-agent-harness/` — BM25 + RRF runbook retrieval, symbolic `PolicyGuard` with circuit breaker, and deterministic prompt-injection CI evals.
  - [x] `labs/pyproject.toml`, `labs/README.md`, `labs/_loader.py`, and `.github/workflows/test-labs.yml` running all 24 `pytest` autograder assertions across all 7 labs.

### Phase 5 — Interactive In-Browser Algorithm Visualizers & Calculators *(Completed)*
**Goal:** Turn abstract algorithms into interactive, step-by-step systems sandboxes directly in the browser.
- **Deliverables:**
  - [x] **A* & Dijkstra Routing Visualizer:** Interactive node/edge latency graph showing open/closed frontier sets, $g(n), h(n), f(n)$ updates, and admissible vs. inconsistent heuristic failure mode toggle.
  - [x] **K8s CSP & AC-3 Constraint Propagator:** Interactive pod-to-node placement matrix visualizing domain pruning step by step as AC-3 runs.
  - [x] **MDP Value Iteration Autoscaler:** Interactive Bellman backup trajectory, optimal policy badge, and discount/penalty sliders.
  - [x] **Enhanced Microservice RCA Bayes Net + Particle Filter Simulator:** Upgraded Bayes RCA calculator with dynamic DAG + d-separation status plus interactive 10-tick HMM vs. Particle Filter chart.
  - [x] **Optimizer Landscape Playground:** Interactive 2D loss contour comparing SGD, Momentum, and AdamW trajectories + $2/\kappa$ stability threshold check.
  - [x] **Causal Attention Heatmap & GPU Roofline / KV-Cache Planner:** Upgraded KV-Cache VRAM Planner with INT4 KV precision, PagedAttention blocks, prefill vs. decode roofline intensity, and live Causal Attention softmax heatmap.
  - [x] Unit-tested TypeScript simulation core (`src/lib/simulators.ts` + `scripts/verify-simulators.mjs`) wired into CI.

### Phase 6 — Problem Sets, Concept Checks, Exams & Capstone *(Completed)*
**Goal:** Provide university-grade mastery verification and a portfolio-worthy capstone.
- **Deliverables:**
  - [x] Expanded Problem Sets from 15 items to **6 full Problem Sets (42 verified problems)** (`P1.1`–`P6.7`) covering all modules including Math Stability, PDDL, Game Theory, Treewidth, Statistical ML, Roofline/PagedAttention, SAT/RRF, and Fairness/Drift.
  - [x] Interactive **Per-Week Active Recall Quizzes** (`QuickCheck.astro`, stored locally) across all 16 weeks.
  - [x] **Midterm Exam (Weeks 0–7)** and **Comprehensive Final Exam (Weeks 0–15)** (`/exams/`) with interactive practice timers, official solution keys, and 100-point self-grading rubrics.
  - [x] **Capstone Project Specification & Architecture Review Guide** (`/capstone/`): dual-track engineering specifications, threat modeling, pre-defense checklist, and 100-point B.S. rubric.
- **Exit Criteria:** Every exam and problem set computation verified by `scripts/verify-math.py`; Capstone rubric aligned with B.S. degree standards.

### Phase 7 — Polish, Accessibility, LaTeX/PDF Sync & Community Readiness *(Completed)*
**Goal:** Ship a publication-grade, maintainable open-source educational resource.
- **Deliverables:**
  - [x] Automated **Math & Simulator Verification Suite** (`scripts/verify-math.py`, `scripts/verify-simulators.mjs`) in CI so worked examples, 42 problem sets, Midterm/Final exams, calculators, and interactive simulators stay exact.
  - [x] Automated **LaTeX Workbook Synchronization & PDF CI Build** (`docs/AI201_Foundations_of_AI_Systems_Edition.tex` synchronized with Week 0–15, Labs 0–6, PS 1–6; verified via `scripts/verify-sync.py` and `.github/workflows/build-pdf.yml`).
  - [x] Accessibility & keyboard audit: skip-to-main-content link, semantic `<nav>`/`<main>` landmarks, `focus-visible` outlines, SVG `aria-label` checks, zero forbidden CDNs, enforced per-page in `scripts/verify-dist.mjs`.
  - [x] Community readiness: [`CONTRIBUTING.md`](CONTRIBUTING.md), `.github/ISSUE_TEMPLATE/` (`errata.md`, `lab_issue.md`), and `.github/pull_request_template.md`, plus MIT licensing.
- **Status:** **All Phases 0–7 complete**, built, verified, and live on GitHub Pages.

---

## 5. Resolved Decisions

Confirmed by the course owner prior to Phase 1:

1. **Open Licensing:** **MIT License** across the entire repository (`LICENSE`) — covering all site source, labs, diagrams, and written course materials.
2. **Static Site Stack:** **Astro + Tailwind CSS v4 + MDX + KaTeX + Shiki + Pagefind** (build-time math and syntax highlighting, zero runtime CDNs, static client-side search, and interactive JS only where needed).
3. **Domain Name:** Launch on `https://wjdavis5.github.io/AIFoundations/` (with relative/base-prefixed URLs throughout so a custom domain can be added later without friction).
4. **Semester Cadence:** **Week 0 Math Bridge + 15-Week Core** cadence (standard US semester arc), enriching Weeks 3, 7, 11, and 14 with Classical Planning, Game Theory, Statistical ML breadth, and SAT/SMT.
