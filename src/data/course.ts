export interface WeekSummary {
  id: string;
  slug: string;
  num: number;
  mod: number;
  modLabel: string;
  title: string;
  topics: string;
  analogy: string;
  aima: string;
  deliverable: string;
}

export interface WorkedExample {
  id: number;
  mod: string;
  title: string;
  scenario: string;
  steps: string[];
}

export interface ProblemItem {
  id: string;
  ps: number;
  label: string;
  title: string;
  prompt: string;
  solution: string;
  code?: string;
}

export interface LabItem {
  id: string;
  num: number;
  slug: string;
  mod: string;
  title: string;
  aima: string;
  desc: string;
  cliCmd: string;
  status: 'Live (Autograded)';
}

export interface AimaMapRow {
  ch: string;
  page: string;
  wk: string;
  prio: string;
}

export interface BenchmarkRow {
  institution: string;
  url: string;
  scope: string;
  influence: string;
}

export const WEEKS: WeekSummary[] = [
  {
    id: 'w0',
    slug: 'week-00',
    num: 0,
    mod: 0,
    modLabel: 'Mod 0 · Math Bridge',
    title: 'Mathematical Foundations Bridge',
    topics: 'Linear algebra (norms, dot products, SVD/eigenvalues), multivariable calculus (Jacobians, chain rule), probability & KL divergence, numerical stability (log-sum-exp).',
    analogy: 'BLAS/SIMD tensor layouts, floating-point overflow/underflow guards, and telemetry distributions.',
    aima: 'Appendix A (p. 1023)',
    deliverable: 'Lab 0: PyTorch & Appendix A Math Self-Check',
  },
  {
    id: 'w1',
    slug: 'week-01',
    num: 1,
    mod: 1,
    modLabel: 'Mod 1 · Search & CSPs',
    title: 'Agents & Uninformed Search',
    topics: 'PEAS agent architecture, state-space formulation; BFS, DFS, Uniform-Cost Search (Dijkstra), Iterative Deepening, frontier complexity.',
    analogy: 'OSPF/BGP routing tables & microservice dependency graph traversal.',
    aima: 'Ch. 1–2 (p. 1, 36), Ch. 3.1–3.4 (p. 63)',
    deliverable: 'Lab 0 Complete · Graph Traversal Benchmarks',
  },
  {
    id: 'w2',
    slug: 'week-02',
    num: 2,
    mod: 1,
    modLabel: 'Mod 1 · Search & CSPs',
    title: 'Informed & Local Search',
    topics: 'A* optimality, admissible vs. consistent heuristics, IDA*; Hill Climbing, Simulated Annealing, Local Beam Search.',
    analogy: 'Latency-aware multi-region anycast routing, bin-packing heuristics, and load shedding.',
    aima: 'Ch. 3.5–3.6 (p. 85), Ch. 4.1 (p. 110)',
    deliverable: 'Lab 1 Released: Latency-Aware Net Router (A*)',
  },
  {
    id: 'w3',
    slug: 'week-03',
    num: 3,
    mod: 1,
    modLabel: 'Mod 1 · Search & CSPs',
    title: 'Constraint Satisfaction & Planning',
    topics: 'Backtracking, Forward Checking, AC-3 arc consistency, MRV/LCV heuristics, tree CSPs; Classical Planning (PDDL) & planning graphs.',
    analogy: 'Kubernetes pod scheduling (affinity, taints, capacity) & Terraform/K8s declarative reconciliation.',
    aima: 'Ch. 6 (p. 180), Ch. 11 (sel.)',
    deliverable: 'Lab 1 Due · Problem Set 1',
  },
  {
    id: 'w4',
    slug: 'week-04',
    num: 4,
    mod: 1,
    modLabel: 'Mod 1 · Search & CSPs',
    title: 'Adversarial Search & Decision Theory',
    topics: 'Minimax, Alpha-Beta pruning, evaluation functions, Expectimax, Monte Carlo Tree Search; Expected Utility & VPI.',
    analogy: 'Red-team/blue-team attack graphs, worst-case SLA bounds, and diagnostic probe budgeting.',
    aima: 'Ch. 5 (p. 146), Ch. 16.1–16.3 (p. 528)',
    deliverable: 'Lab 2 Released: K8s CSP Scheduler',
  },
  {
    id: 'w5',
    slug: 'week-05',
    num: 5,
    mod: 2,
    modLabel: 'Mod 2 · MDPs & RL',
    title: 'Markov Decision Processes (MDPs)',
    topics: 'Bellman expectation & optimality equations, contraction intuition, Value Iteration, Policy Iteration, discounting.',
    analogy: 'Stochastic cluster autoscaling & cloud spot vs. on-demand capacity planning.',
    aima: 'Ch. 17.1–17.2 (p. 562)',
    deliverable: 'Lab 2 Due',
  },
  {
    id: 'w6',
    slug: 'week-06',
    num: 6,
    mod: 2,
    modLabel: 'Mod 2 · MDPs & RL',
    title: 'Model-Free Reinforcement Learning',
    topics: 'Monte Carlo, TD(0), Q-Learning, SARSA; epsilon-greedy, UCB1, and Thompson Sampling exploration.',
    analogy: 'Adaptive canary traffic routing & load-balancing without an explicit traffic model.',
    aima: 'Ch. 22.1–22.4 (p. 789)',
    deliverable: 'Lab 3 Released: RL Cluster Autoscaler',
  },
  {
    id: 'w7',
    slug: 'week-07',
    num: 7,
    mod: 2,
    modLabel: 'Mod 2 · MDPs & RL',
    title: 'Approximate RL, Games & Midterm',
    topics: 'Linear function approximation, DQN replay buffers & target nets, policy gradients; Multi-agent/game theory & Nash equilibria.',
    analogy: 'Continuous telemetry control loops, oscillation stability, and congestion/bidding games.',
    aima: 'Ch. 22.5 (p. 808), Ch. 18 (sel.)',
    deliverable: 'Problem Set 2 · Midterm Assessment',
  },
  {
    id: 'w8',
    slug: 'week-08',
    num: 8,
    mod: 3,
    modLabel: 'Mod 3 · Bayes & HMMs',
    title: 'Bayesian Networks I: Structure',
    topics: 'Probability axioms, conditional independence, Bayes Nets, d-separation, Markov Blanket, causal vs. evidential flow.',
    analogy: 'Microservice failure-propagation DAGs & cascading outage modeling.',
    aima: 'Ch. 12 (p. 385), Ch. 13.1–13.2 (p. 412)',
    deliverable: 'Lab 3 Due',
  },
  {
    id: 'w9',
    slug: 'week-09',
    num: 9,
    mod: 3,
    modLabel: 'Mod 3 · Bayes & HMMs',
    title: 'Bayesian Networks II: Inference',
    topics: 'Exact inference (Variable Elimination, treewidth complexity); approximate inference (Likelihood Weighting, Gibbs Sampling/MCMC).',
    analogy: 'Automated root-cause analysis from partial or missing incident telemetry.',
    aima: 'Ch. 13.3–13.4 (p. 425)',
    deliverable: 'Lab 4 Released: Microservice RCA Engine',
  },
  {
    id: 'w10',
    slug: 'week-10',
    num: 10,
    mod: 3,
    modLabel: 'Mod 3 · Bayes & HMMs',
    title: 'Temporal Models & Decision Theory',
    topics: 'Markov chains, HMMs, Forward-Backward, Viterbi, Kalman & Particle Filtering; Decision Networks & Value of Perfect Information.',
    analogy: 'Filtering noisy Prometheus metrics & pricing diagnostic trace probes.',
    aima: 'Ch. 14 (p. 461), Ch. 16.5–16.6 (p. 545)',
    deliverable: 'Problem Set 3 · Capstone Proposal',
  },
  {
    id: 'w11',
    slug: 'week-11',
    num: 11,
    mod: 4,
    modLabel: 'Mod 4 · ML & Deep Learning',
    title: 'Statistical ML Foundations',
    topics: 'ERM, MLE/MAP, Bias-Variance decomposition, Linear/Logistic Regression, Ridge/Lasso, Trees/GBDTs, EM/PCA, ROC/PR calibration.',
    analogy: 'Collinear telemetry regression, anomaly thresholding, and alert precision/recall tradeoffs.',
    aima: 'Ch. 19 (p. 651), Ch. 20 (sel.)',
    deliverable: 'Lab 4 Due',
  },
  {
    id: 'w12',
    slug: 'week-12',
    num: 12,
    mod: 4,
    modLabel: 'Mod 4 · ML & Deep Learning',
    title: 'Neural Networks & Autograd',
    topics: 'MLPs, computational graphs, reverse-mode DAG backpropagation, SGD/Momentum/AdamW, LayerNorm, residual connections.',
    analogy: 'Differentiable compute DAGs, vectorized BLAS/GPU kernels, and activation memory budgets.',
    aima: 'Ch. 21 (p. 750)',
    deliverable: 'Lab 5 Released: Autograd & Mini-Transformer',
  },
  {
    id: 'w13',
    slug: 'week-13',
    num: 13,
    mod: 5,
    modLabel: 'Mod 5 · Transformers & Agents',
    title: 'Attention, Transformers & Inference',
    topics: 'BPE tokenization, scaled dot-product attention, GQA, RoPE, KV-cache VRAM & roofline math, INT8/INT4 quantization, LoRA/DPO.',
    analogy: 'GPU VRAM capacity planning, PagedAttention, and prefill vs. decode latency SLAs.',
    aima: 'Ch. 24 (p. 856) + Vaswani et al.',
    deliverable: 'Problem Set 4 · Capstone Check-In',
  },
  {
    id: 'w14',
    slug: 'week-14',
    num: 14,
    mod: 5,
    modLabel: 'Mod 5 · Transformers & Agents',
    title: 'Logic, SAT/SMT, RAG & Agents',
    topics: 'Propositional SAT (DPLL/CDCL), FOL resolution, SMT policy checks; hybrid retrieval (BM25 + dense), sandboxed tool loops, deterministic evals.',
    analogy: 'OPA/IAM verification, runbook RAG, least-privilege RBAC, and CI/CD eval harnesses.',
    aima: 'Ch. 7–9 (p. 208, 251) selected',
    deliverable: 'Lab 5 Due',
  },
  {
    id: 'w15',
    slug: 'week-15',
    num: 15,
    mod: 5,
    modLabel: 'Mod 5 · Transformers & Agents',
    title: 'AI Safety, Governance & Capstone',
    topics: 'Prompt injection threat models, data/concept drift, feedback loops, fairness, cost/latency SLAs, NIST AI RMF governance.',
    analogy: 'Production LLM guardrails, blast-radius circuit breakers, and immutable audit trails.',
    aima: 'Ch. 27–28 (p. 981, 1012)',
    deliverable: 'Problem Set 5 · Capstone & Final Exam',
  },
];

export const MODULE_FILTERS = [
  { id: 'all', label: 'All 16 Weeks' },
  { id: '0', label: 'Mod 0: Math Bridge' },
  { id: '1', label: 'Mod 1: Search & CSPs' },
  { id: '2', label: 'Mod 2: MDPs & RL' },
  { id: '3', label: 'Mod 3: Bayes & HMMs' },
  { id: '4', label: 'Mod 4: ML & Deep Learning' },
  { id: '5', label: 'Mod 5: Transformers & Safety' },
];

export const EXAMPLES: WorkedExample[] = [
  {
    id: 1,
    mod: 'Module 1 · Search',
    title: 'Example 1: A* Search Trace on a Weighted Network Topology',
    scenario:
      'Route a packet from ingress \\(S\\) to target \\(G\\) minimizing latency (ms). Directed edge latencies: \\((S,A)=2\\), \\((S,B)=5\\), \\((A,C)=4\\), \\((A,B)=1\\), \\((B,D)=2\\), \\((C,G)=3\\), \\((D,G)=4\\). Heuristic \\(h\\): \\(h(S)=6, h(A)=5, h(B)=4, h(C)=2, h(D)=3, h(G)=0\\).',
    steps: [
      '<strong>Verify Admissibility &amp; Consistency:</strong> True shortest distances to \\(G\\) are \\(h^*(D)=4\\), \\(h^*(C)=3\\), \\(h^*(B)=6\\), \\(h^*(A)=7\\), and \\(h^*(S)=9\\). Since \\(h(n) \\le h^*(n)\\) everywhere, \\(h\\) is <strong>admissible</strong>. Checking consistency \\(h(u) \\le c(u,v) + h(v)\\) across all 7 edges passes — e.g., \\((S,A): 6 \\le 2+5\\), \\((A,B): 5 \\le 1+4\\), \\((C,G): 2 \\le 3+0\\), \\((D,G): 3 \\le 4+0\\) — so A* Graph Search is guaranteed optimal without re-opening closed nodes.',
      '<strong>Priority Queue Trace (\\(f(n) = g(n) + h(n)\\)):</strong><br>1. Pop \\(S\\) (\\(g=0, f=6\\)) &rarr; Push \\(A(g=2, f=7)\\), \\(B(g=5, f=9)\\). Closed: \\(\\{S\\}\\).<br>2. Pop \\(A\\) (\\(g=2, f=7\\)) &rarr; Improve \\(B\\) via \\(S \\to A \\to B\\) (\\(g=3, f=7\\)); push \\(C(g=6, f=8)\\). Closed: \\(\\{S,A\\}\\).<br>3. Pop \\(B\\) (\\(g=3, f=7\\)) &rarr; Push \\(D(g=5, f=8)\\). Closed: \\(\\{S,A,B\\}\\).<br>4. Pop \\(C\\) (\\(g=6, f=8\\)) &rarr; Push \\(G(g=9, f=9)\\). Closed: \\(\\{S,A,B,C\\}\\).<br>5. Pop \\(D\\) (\\(g=5, f=8\\)) &rarr; \\(G\\) via \\(D\\) has \\(g=9\\) (no improvement).<br>6. Pop \\(G\\) (\\(g=9, f=9\\)) &rarr; <strong>Goal reached! Optimal latency = 9 ms</strong> via \\(S \\to A \\to C \\to G\\) (or \\(S \\to A \\to B \\to D \\to G\\)).',
    ],
  },
  {
    id: 2,
    mod: 'Module 2 · MDPs',
    title: 'Example 2: MDP Value Iteration for Cluster Autoscaling',
    scenario:
      'Two cluster states: \\(H\\) (Healthy) and \\(D\\) (Degraded), discount \\(\\gamma = 0.9\\). From \\(H\\): <code>Wait</code> gives \\(R=+10\\) with \\(P(H\\mid H)=0.8, P(D\\mid H)=0.2\\). From \\(D\\): <code>Wait</code> gives \\(R=-5\\) with \\(P(D\\mid D)=0.9, P(H\\mid D)=0.1\\); <code>ScaleUp</code> gives \\(R=-2\\) with \\(P(H\\mid D)=0.8, P(D\\mid D)=0.2\\).',
    steps: [
      '<strong>Iteration 1 (from \\(V_0 = 0\\)):</strong> \\(V_1(H) = 10\\). At \\(D\\): \\(Q_1(D, \\text{Wait}) = -5\\), \\(Q_1(D, \\text{ScaleUp}) = -2 \\implies V_1(D) = -2\\).',
      '<strong>Iteration 2:</strong>\\[V_2(H) = 10 + 0.9(0.8\\cdot 10 + 0.2\\cdot(-2)) = 10 + 0.9(7.6) = 16.84\\]\\[Q_2(D, \\text{Wait}) = -5 + 0.9(0.1\\cdot 10 + 0.9\\cdot(-2)) = -5.72, \\quad Q_2(D, \\text{ScaleUp}) = -2 + 0.9(7.6) = 4.84 \\implies V_2(D) = 4.84\\]',
      '<strong>Exact Fixed Point \\(V^*\\):</strong> Under \\(\\pi^*(H)=\\text{Wait}, \\pi^*(D)=\\text{ScaleUp}\\): \\(V(H) = 10 + 0.9(0.8V(H)+0.2V(D))\\) and \\(V(D) = -2 + 0.9(0.8V(H)+0.2V(D))\\). Subtracting yields \\(V(H)-V(D)=12 \\implies V(D)=V(H)-12\\). Substituting back: \\(V(H) = 10 + 0.9(V(H)-2.4) \\implies 0.1 V(H) = 7.84 \\implies\\) <strong>\\(V^*(H) = 78.4,\\; V^*(D) = 66.4\\)</strong>. Optimality check: \\(Q^*(D, \\text{Wait}) = -5 + 0.9(0.1\\cdot 78.4 + 0.9\\cdot 66.4) = 55.84 < 66.4\\).',
    ],
  },
  {
    id: 3,
    mod: 'Module 3 · Bayes Nets',
    title: 'Example 3: Exact Bayesian Inference for Microservice RCA',
    scenario:
      'DAG: \\(D\\) (<code>DB_Slow</code>) \\(\\to T\\) (<code>API_Timeout</code>) \\(\\leftarrow N\\) (<code>Net_Loss</code>), and \\(T \\to A\\) (<code>PagerAlert</code>). Priors: \\(P(D=1)=0.10\\), \\(P(N=1)=0.05\\). CPTs: \\(P(T=1\\mid D,N)\\): \\((1,1)=0.95, (1,0)=0.80, (0,1)=0.70, (0,0)=0.05\\); \\(P(A=1\\mid T=1)=0.90, P(A=1\\mid T=0)=0.02\\). Query: \\(P(D=1 \\mid A=1, N=0)\\).',
    steps: [
      '<strong>Variable Elimination (summing out \\(T\\)):</strong>\\[P(D \\mid A=1, N=0) \\propto P(D) \\sum_{t \\in \\{0,1\\}} P(T=t \\mid D, N=0)\\,P(A=1 \\mid T=t)\\](since \\(P(N=0)=0.95\\) cancels during normalization).',
      '<strong>Unnormalized Factors:</strong><br>\\(f(D=1) = 0.10 \\times (0.80\\cdot 0.90 + 0.20\\cdot 0.02) = 0.10 \\times 0.724 =\\) <strong>\\(0.0724\\)</strong>.<br>\\(f(D=0) = 0.90 \\times (0.05\\cdot 0.90 + 0.95\\cdot 0.02) = 0.90 \\times 0.064 =\\) <strong>\\(0.0576\\)</strong>.',
      '<strong>Normalize:</strong> \\(Z = 0.0724 + 0.0576 = 0.1300 \\implies\\) <strong>\\(P(D=1 \\mid A=1, N=0) = \\frac{0.0724}{0.1300} \\approx 55.69\\%\\)</strong>. Vary the priors and explaining-away behavior live in the <em>Labs &amp; Calculators</em> tab.',
    ],
  },
  {
    id: 4,
    mod: 'Module 4 · ML',
    title: 'Example 4: Logistic Regression Gradient & L2 Regularization',
    scenario:
      'Binary anomaly detector \\(\\hat{y} = \\sigma(w^\\top x + b)\\) with regularized cross-entropy loss \\(L(w,b) = -\\left[y\\ln(\\hat{y}) + (1-y)\\ln(1-\\hat{y})\\right] + \\frac{\\lambda}{2}\\|w\\|_2^2\\).',
    steps: [
      '<strong>Chain Rule Simplification:</strong> Since \\(\\sigma\'(z) = \\hat{y}(1-\\hat{y})\\),\\[\\frac{\\partial L}{\\partial z} = -\\left(\\frac{y}{\\hat{y}} - \\frac{1-y}{1-\\hat{y}}\\right)\\hat{y}(1-\\hat{y}) = \\hat{y} - y\\]',
      '<strong>Parameter Gradients:</strong>\\[\\nabla_w L = (\\hat{y} - y)x + \\lambda w, \\qquad \\frac{\\partial L}{\\partial b} = \\hat{y} - y\\]',
      '<strong>Numerical SGD Step:</strong> With \\(x=[2,-1]^\\top\\), \\(y=1\\), \\(w=[0,0]^\\top\\), \\(b=0\\), \\(\\lambda=0.1\\), \\(\\eta=0.5\\): \\(z=0\\), \\(\\hat{y}=0.5\\), \\(\\nabla_w L = [-1, 0.5]^\\top\\), \\(\\partial L/\\partial b = -0.5 \\implies\\) updated <strong>\\(w = [0.5,\\; -0.25]^\\top,\\; b = 0.25\\)</strong>.',
    ],
  },
  {
    id: 5,
    mod: 'Module 5 · Transformers',
    title: 'Example 5: Hand-Computed Causal Scaled Dot-Product Attention',
    scenario:
      '2-token sequence with \\(d_k = 4\\) (\\(\\sqrt{d_k} = 2\\)), \\(Q = \\begin{bmatrix}1 & 0 & 1 & 0\\\\ 0 & 2 & 0 & 2\\end{bmatrix}\\), \\(K = \\begin{bmatrix}1 & 0 & 1 & 0\\\\ 1 & 1 & 1 & 1\\end{bmatrix}\\), \\(V = \\begin{bmatrix}2 & 0\\\\ 0 & 4\\end{bmatrix}\\).',
    steps: [
      '<strong>Raw &amp; Scaled Scores:</strong> \\(QK^\\top = \\begin{bmatrix}2 & 2\\\\ 0 & 4\\end{bmatrix}\\). Dividing by \\(\\sqrt{4}=2\\) gives \\(S = \\begin{bmatrix}1 & 1\\\\ 0 & 2\\end{bmatrix}\\).',
      '<strong>Causal Mask &amp; Softmax:</strong> Mask future token \\(M_{12} = -\\infty \\implies \\tilde{S} = \\begin{bmatrix}1 & -\\infty\\\\ 0 & 2\\end{bmatrix}\\).<br>Row 1 softmax: \\([1.0000,\\; 0.0000]\\).<br>Row 2 softmax: \\(\\left[\\frac{1}{1+e^2},\\; \\frac{e^2}{1+e^2}\\right] = \\left[\\frac{1}{8.3891},\\; \\frac{7.3891}{8.3891}\\right] \\approx\\) <strong>\\([0.1192,\\; 0.8808]\\)</strong>.',
      '<strong>Output \\(O = \\text{softmax}(\\tilde{S})V\\):</strong> Row 1 \\(= [2.0000,\\; 0.0000]\\); Row 2 \\(= 0.1192[2,0] + 0.8808[0,4] \\approx\\) <strong>\\([0.2384,\\; 3.5232]\\)</strong>.',
    ],
  },
];

export const PYTORCH_CODE = `import math, torch
import torch.nn as nn
import torch.nn.functional as F

class CausalSelfAttention(nn.Module):
    def __init__(self, d_model: int, max_seq_len: int):
        super().__init__()
        self.qkv = nn.Linear(d_model, 3 * d_model, bias=False)
        self.proj = nn.Linear(d_model, d_model, bias=False)
        mask = torch.tril(torch.ones(max_seq_len, max_seq_len))
        self.register_buffer("mask", mask.view(1, max_seq_len, max_seq_len))

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        B, T, C = x.shape                           # (batch, seq_len, d_model)
        q, k, v = self.qkv(x).chunk(3, dim=-1)      # each: (B, T, C)
        scores = (q @ k.transpose(-2, -1)) / math.sqrt(C)  # (B, T, T)
        scores = scores.masked_fill(self.mask[:, :T, :T] == 0, float("-inf"))
        weights = F.softmax(scores, dim=-1)         # (B, T, T)
        return self.proj(weights @ v)               # (B, T, C)`;

export const PSETS: ProblemItem[] = [
  {
    id: 'p1_1',
    ps: 1,
    label: 'P1.1',
    title: 'Admissible but Inconsistent Heuristic Counterexample',
    prompt:
      'Construct a 4-node directed graph \\((S, A, B, G)\\) with positive edge costs where \\(h\\) is admissible (\\(h(n) \\le h^*(n)\\)), yet A* Graph Search (never re-expanding closed nodes) returns a suboptimal path.',
    solution:
      'Edges: \\((S,A)=1, (A,B)=1, (S,B)=3, (B,G)=10\\). Optimal path is \\(S\\to A\\to B\\to G\\) (cost 12); suboptimal is \\(S\\to B\\to G\\) (cost 13). Set \\(h(S)=10, h(A)=11, h(B)=5, h(G)=0\\). Admissible since \\(h^*=[12,11,10,0]\\), but inconsistent on \\((A,B)\\) because \\(11 > 1+5\\). Trace: pop \\(S\\) &rarr; push \\(A(g=1,f=12), B(g=3,f=8)\\); pop \\(B(f=8)\\) &rarr; close \\(B\\), push \\(G(g=13,f=13)\\); pop \\(A(f=12)\\) &rarr; \\(B(g=2)\\) is ignored because \\(B\\) is closed; pop \\(G(g=13)\\) suboptimal. <strong>Fix:</strong> enforce consistency or re-open closed nodes when a lower \\(g\\) is discovered.',
  },
  {
    id: 'p1_2',
    ps: 1,
    label: 'P1.2',
    title: 'Kubernetes Pod-Scheduling CSP with AC-3',
    prompt:
      'Place pods \\(P_1, P_2, P_3\\) on nodes with domains \\(D(P_1)=\\{N_1,N_2\\}\\), \\(D(P_2)=\\{N_1,N_2,N_3\\}\\), \\(D(P_3)=\\{N_1\\}\\). Anti-affinity constraints: \\(P_1 \\neq P_3\\), \\(P_2 \\neq P_3\\), \\(P_1 \\neq P_2\\). Run AC-3 arc consistency.',
    solution:
      '1. Revise \\((P_1,P_3)\\): \\(N_1\\) has no support in \\(D(P_3)=\\{N_1\\} \\implies\\) prune \\(N_1\\), \\(D(P_1)=\\{N_2\\}\\).<br>2. Revise \\((P_2,P_3)\\): prune \\(N_1 \\implies D(P_2)=\\{N_2,N_3\\}\\).<br>3. Revise \\((P_2,P_1)\\): since \\(D(P_1)=\\{N_2\\}\\), prune \\(N_2 \\implies D(P_2)=\\{N_3\\}\\).<br><strong>Unique solution with zero backtracking:</strong> \\(P_1=N_2,\\; P_2=N_3,\\; P_3=N_1\\).',
  },
  {
    id: 'p1_3',
    ps: 1,
    label: 'P1.3',
    title: 'Alpha-Beta Pruning Trace',
    prompt:
      'A 2-ply game tree has a MAX root with MIN children \\(M_1\\) and \\(M_2\\). Left-to-right leaves under \\(M_1\\) are \\([4, 7, 2]\\) and under \\(M_2\\) are \\([1, 9, 8]\\). Trace Alpha-Beta and state which leaves are pruned.',
    solution:
      'Root starts \\(\\alpha=-\\infty,\\; \\beta=+\\infty\\). \\(M_1\\) evaluates \\(4, 7, 2\\) and returns \\(2\\). Root sets \\(\\alpha=2\\). \\(M_2\\) enters with \\(\\alpha=2\\), evaluates first leaf \\(1\\) (\\(v=1 \\le \\alpha=2\\)). Since MIN will return \\(\\le 1\\) and MAX already guarantees \\(2\\), <strong>prune leaves 9 and 8</strong>. Root returns <strong>2</strong> (choosing \\(M_1\\)).',
  },
  {
    id: 'p2_1',
    ps: 2,
    label: 'P2.1',
    title: 'Discounted Infinite-Horizon Value',
    prompt:
      'A background worker earns reward \\(+5\\) every step forever under a fixed policy with \\(\\gamma = 0.8\\). Compute \\(V^\\pi(s)\\) and explain what happens as \\(\\gamma \\to 1^-\\).',
    solution:
      'Geometric series: \\[V^\\pi(s) = \\sum_{t=0}^{\\infty} \\gamma^t R = \\frac{R}{1-\\gamma} = \\frac{5}{0.2} = 25\\] As \\(\\gamma \\to 1^-\\), \\(V^\\pi(s) \\to \\infty\\), which is why non-episodic control problems require \\(\\gamma < 1\\) or average-reward formulations.',
  },
  {
    id: 'p2_2',
    ps: 2,
    label: 'P2.2',
    title: 'Q-Learning Update & TD Error',
    prompt:
      'Given \\(Q(s_1,a_1)=4.0, Q(s_1,a_2)=2.0, Q(s_2,a_1)=6.0, Q(s_2,a_2)=10.0\\), observe transition \\((s_1, a_1, r=-1, s_2)\\) with \\(\\alpha=0.5, \\gamma=0.9\\). Compute updated \\(Q(s_1,a_1)\\) and TD error \\(\\delta\\).',
    solution:
      'Target \\(= r + \\gamma \\max_{a\'} Q(s_2,a\') = -1 + 0.9(10.0) = 8.0\\). TD error \\(\\delta = 8.0 - 4.0 =\\) <strong>4.0</strong>. Updated \\(Q(s_1,a_1) = 4.0 + 0.5(4.0) =\\) <strong>6.0</strong>.',
  },
  {
    id: 'p2_3',
    ps: 2,
    label: 'P2.3',
    title: 'UCB1 Exploration for Canary Routing',
    prompt:
      'After \\(t=100\\) requests (\\(\\ln 100 \\approx 4.605\\)), Endpoint A has \\(N_A=80, \\hat{\\mu}_A=0.82\\) and Endpoint B has \\(N_B=20, \\hat{\\mu}_B=0.75\\). Using \\(\\text{UCB1}_i = \\hat{\\mu}_i + \\sqrt{\\frac{2\\ln t}{N_i}}\\), which endpoint gets request 101?',
    solution:
      '\\(\\text{UCB}(A) = 0.82 + \\sqrt{9.210/80} \\approx 0.82 + 0.339 = 1.159\\). \\(\\text{UCB}(B) = 0.75 + \\sqrt{9.210/20} \\approx 0.75 + 0.679 = 1.429\\). Since \\(1.429 > 1.159\\), route request 101 to <strong>Endpoint B</strong>.',
  },
  {
    id: 'p3_1',
    ps: 3,
    label: 'P3.1',
    title: 'D-Separation in a Systems DAG',
    prompt:
      'In the DAG \\(A \\to C \\leftarrow B\\) and \\(C \\to D\\), evaluate True/False: (a) \\(A \\perp B\\), (b) \\(A \\perp B \\mid C\\), (c) \\(A \\perp B \\mid D\\), (d) \\(A \\perp D \\mid C\\).',
    solution:
      '(a) <strong>True</strong> (collider at \\(C\\) is unobserved, blocking the path).<br>(b) <strong>False</strong> (observing collider \\(C\\) opens explaining-away).<br>(c) <strong>False</strong> (observing descendant \\(D\\) of collider \\(C\\) also opens the path).<br>(d) <strong>True</strong> (causal chain \\(A \\to C \\to D\\) is blocked by observing middle node \\(C\\)).',
  },
  {
    id: 'p3_2',
    ps: 3,
    label: 'P3.2',
    title: 'HMM Forward Filtering for Server Health',
    prompt:
      'Hidden state \\(X_t \\in \\{\\text{OK}, \\text{Fail}\\}\\), prior \\(P(X_1=\\text{OK})=0.9\\). Transitions: \\(P(\\text{OK}\\mid\\text{OK})=0.9, P(\\text{OK}\\mid\\text{Fail})=0.2\\). Emissions: \\(P(\\text{Spike}\\mid\\text{OK})=0.1, P(\\text{Spike}\\mid\\text{Fail})=0.8\\). Observe \\(E_1=\\text{Spike}, E_2=\\text{Spike}\\). Find \\(P(X_2=\\text{Fail} \\mid E_{1:2})\\).',
    solution:
      '\\(t=1\\) update: \\(\\text{OK}=0.9\\times 0.1=0.09\\), \\(\\text{Fail}=0.1\\times 0.8=0.08 \\implies P(\\text{OK}\\mid E_1)=9/17 \\approx 0.5294,\\; P(\\text{Fail}\\mid E_1)=8/17 \\approx 0.4706\\).<br>\\(t=2\\) predict: \\(P(X_2=\\text{OK}\\mid E_1)=0.9(0.5294)+0.2(0.4706)=0.5706\\); \\(P(X_2=\\text{Fail}\\mid E_1)=0.4294\\).<br>\\(t=2\\) update: \\(\\text{OK}=0.5706\\times 0.1=0.05706\\), \\(\\text{Fail}=0.4294\\times 0.8=0.34352\\). Normalize (\\(Z=0.40058\\)): <strong>\\(P(X_2=\\text{Fail} \\mid E_{1:2}) \\approx 85.76\\%\\)</strong>.',
  },
  {
    id: 'p3_3',
    ps: 3,
    label: 'P3.3',
    title: 'Value of Perfect Information (VPI)',
    prompt:
      'Prior \\(P(\\text{Stuck})=0.3\\). <code>DoNothing</code> costs $100 if stuck ($0 if healthy); <code>Restart</code> costs $20 if healthy ($0 if stuck). What is the max you should pay for a 100% accurate diagnostic trace?',
    solution:
      'Without diagnostic: \\(\\text{EU}(\\text{DoNothing})=0.3(-100)=-\\$30\\); \\(\\text{EU}(\\text{Restart})=0.7(-20)=-\\$14 \\implies \\text{MEU}=-\\$14\\). With perfect diagnostic: act optimally in both cases \\(\\implies \\text{MEU}=\\$0\\). <strong>VPI = $0 &minus; (&minus;$14) = $14</strong>.',
  },
  {
    id: 'p4_1',
    ps: 4,
    label: 'P4.1',
    title: 'Closed-Form Ridge Regression & Invertibility',
    prompt:
      'Derive the exact minimizer \\(\\hat{w}\\) of \\(J(w) = \\|Xw - y\\|_2^2 + \\lambda\\|w\\|_2^2\\) (\\(\\lambda > 0\\)) and explain why \\(\\lambda I\\) prevents singular-matrix failures on collinear telemetry.',
    solution:
      'Setting \\(\\nabla_w J(w) = 2X^\\top Xw - 2X^\\top y + 2\\lambda w = 0\\) yields \\[\\hat{w} = (X^\\top X + \\lambda I)^{-1} X^\\top y\\] Because \\(X^\\top X\\) is positive semi-definite (eigenvalues \\(\\mu_i \\ge 0\\)), adding \\(\\lambda I\\) shifts every eigenvalue to \\(\\mu_i + \\lambda \\ge \\lambda > 0\\), guaranteeing strict positive definiteness and invertibility.',
  },
  {
    id: 'p4_2',
    ps: 4,
    label: 'P4.2',
    title: 'Softmax + Cross-Entropy Gradient Derivation',
    prompt:
      'For logits \\(z\\), softmax \\(\\hat{y}_i = \\frac{e^{z_i}}{\\sum_j e^{z_j}}\\), and one-hot target \\(y\\) (\\(y_c=1\\)), prove \\(\\frac{\\partial L}{\\partial z_i} = \\hat{y}_i - y_i\\) for \\(L = -\\ln(\\hat{y}_c)\\).',
    solution:
      'Rewrite \\(L = -z_c + \\ln\\left(\\sum_j e^{z_j}\\right)\\). Differentiating with respect to \\(z_i\\) yields \\(-\\mathbf{1}[i=c] + \\frac{e^{z_i}}{\\sum_j e^{z_j}} =\\) <strong>\\(\\hat{y}_i - y_i\\)</strong>. This cancels division by near-zero probabilities and is why PyTorch fuses them in <code>CrossEntropyLoss</code>.',
  },
  {
    id: 'p4_3',
    ps: 4,
    label: 'P4.3',
    title: 'Gradient Descent Stability Bound',
    prompt:
      'For \\(f(w) = \\frac{1}{2} a w^2\\) (\\(a > 0\\)), find the exact range of learning rates \\(\\eta > 0\\) for which \\(w_{t+1} = w_t - \\eta f\'(w_t)\\) converges to \\(0\\).',
    solution:
      '\\(w_{t+1} = (1 - \\eta a)w_t = (1 - \\eta a)^{t+1}w_0\\). Convergence requires \\(|1 - \\eta a| < 1 \\iff\\) <strong>\\(0 < \\eta < \\frac{2}{a}\\)</strong>. In higher dimensions, the largest Hessian eigenvalue \\(\\lambda_{\\max}\\) governs stability (\\(\\eta < 2/\\lambda_{\\max}\\)).',
  },
  {
    id: 'p5_1',
    ps: 5,
    label: 'P5.1',
    title: 'KV-Cache VRAM Capacity Planning',
    prompt:
      'Deploying an 8B INT4 model (5.0 GiB weights) on a 24 GiB GPU with 3.0 GiB CUDA overhead. GQA architecture: \\(L=32\\) layers, \\(n_{\\text{kv}}=8\\), \\(d_h=128\\), FP16 KV cache (2 B/val). Find KV cache per 8,192-token request and max safe batch size \\(B\\).',
    solution:
      'Per token: \\(2\\text{ (K\\&V)} \\times 32 \\times 8 \\times 128 \\times 2\\text{ B} = 131{,}072\\text{ B} =\\) <strong>128 KiB/token</strong>. At 8,192 tokens: \\(8{,}192 \\times 128\\text{ KiB} =\\) <strong>1.00 GiB/request</strong>. Available KV VRAM: \\(24 - 5 - 3 = 16\\text{ GiB} \\implies\\) <strong>max batch \\(B = 16\\)</strong>.',
  },
  {
    id: 'p5_2',
    ps: 5,
    label: 'P5.2',
    title: 'PyTorch Causal Self-Attention Module',
    prompt:
      'Write a clean, minimal PyTorch <code>nn.Module</code> implementing single-head causal scaled dot-product attention with explicit tensor shape comments.',
    solution: 'Reference implementation (Lab 5 baseline):',
    code: PYTORCH_CODE,
  },
  {
    id: 'p5_3',
    ps: 5,
    label: 'P5.3',
    title: 'Production Guardrails for an SRE Remediation Agent',
    prompt:
      'List four concrete systems-level guardrails required before deploying an LLM agent with access to Prometheus, logs, and <code>kubectl</code> remediation commands.',
    solution:
      '1. <strong>Least-Privilege RBAC &amp; Read/Write Split:</strong> Read-only service account for telemetry; human approval or bounded policy gate (e.g., max 2&times; scale delta) for mutations.<br>2. <strong>Prompt-Injection Isolation:</strong> Treat logs and error payloads as untrusted data; validate tool arguments against strict allowlisted JSON schemas.<br>3. <strong>Deterministic Offline Eval Harness:</strong> Replay historical incidents against mocked cluster state before promoting model or prompt changes.<br>4. <strong>Circuit Breakers &amp; Audit Logging:</strong> Per-incident action budgets (e.g., max 1 restart/15m), immutable audit logs, and automatic fallback paging.',
  },
];

export const LABS: LabItem[] = [
  {
    id: 'l0',
    num: 0,
    slug: 'lab00-math-pytorch-check',
    mod: 'Module 0',
    title: 'Math, Stability & Jacobian Check',
    aima: 'AIMA Appendix A',
    desc: 'Vectorized NumPy log-sum-exp, stable softmax, KL divergence, collinear Ridge invertibility, and central finite-difference Jacobian verification.',
    cliCmd: 'uv run --with pytest --with numpy pytest labs/lab00-math-pytorch-check',
    status: 'Live (Autograded)',
  },
  {
    id: 'l1',
    num: 1,
    slug: 'lab01-net-router-astar',
    mod: 'Module 1',
    title: 'Latency-Aware Network Router (A*)',
    aima: 'AIMA Ch. 3–4',
    desc: 'Implement UCS and A* over a 500-node weighted datacenter WAN topology with geographic fiber speed-of-light heuristics; benchmark node expansions and latency.',
    cliCmd: 'uv run --with pytest pytest labs/lab01-net-router-astar',
    status: 'Live (Autograded)',
  },
  {
    id: 'l2',
    num: 2,
    slug: 'lab02-k8s-csp-scheduler',
    mod: 'Module 1',
    title: 'Kubernetes-Style Cluster Scheduler (CSP)',
    aima: 'AIMA Ch. 6',
    desc: 'Build an AC-3 + MRV/LCV backtracking solver placing pods across 12 cluster nodes under CPU/RAM/GPU limits, anti-affinity, and taint/toleration rules.',
    cliCmd: 'uv run --with pytest pytest labs/lab02-k8s-csp-scheduler',
    status: 'Live (Autograded)',
  },
  {
    id: 'l3',
    num: 3,
    slug: 'lab03-rl-cluster-autoscaler',
    mod: 'Module 2',
    title: 'Stochastic Cluster Autoscaler (MDP/RL)',
    aima: 'AIMA Ch. 17 & 22',
    desc: 'Solve a 12-state stochastic traffic simulator exactly via Value/Policy Iteration, then train a model-free Q-Learning controller when dynamics are unknown.',
    cliCmd: 'uv run --with pytest pytest labs/lab03-rl-cluster-autoscaler',
    status: 'Live (Autograded)',
  },
  {
    id: 'l4',
    num: 4,
    slug: 'lab04-microservice-rca-bayes',
    mod: 'Module 3',
    title: 'Microservice RCA Engine (Bayes + HMM)',
    aima: 'AIMA Ch. 13–14',
    desc: 'Implement Variable Elimination across a 12-service failure DAG and a Particle Filter tracking hidden node degradation from noisy latency metrics.',
    cliCmd: 'uv run --with pytest pytest labs/lab04-microservice-rca-bayes',
    status: 'Live (Autograded)',
  },
  {
    id: 'l5',
    num: 5,
    slug: 'lab05-autograd-minitransformer',
    mod: 'Modules 4–5',
    title: 'Scratch Autograd & Causal Mini-Transformer',
    aima: 'AIMA Ch. 21 & 24',
    desc: 'Build a NumPy reverse-mode tensor autograd engine and Causal Multi-Head Attention with incremental KV-caching (plus optional PyTorch parity reference).',
    cliCmd: 'uv run --with pytest --with numpy pytest labs/lab05-autograd-minitransformer',
    status: 'Live (Autograded)',
  },
  {
    id: 'l6',
    num: 6,
    slug: 'lab06-deterministic-agent-harness',
    mod: 'Module 5',
    title: 'Deterministic Agentic SRE & RAG Harness',
    aima: 'AIMA Ch. 7–9 & 27',
    desc: 'Implement BM25 + RRF runbook retrieval, a symbolic blast-radius/namespace PolicyGuard with circuit breaker, and indirect prompt-injection CI evals.',
    cliCmd: 'uv run --with pytest pytest labs/lab06-deterministic-agent-harness',
    status: 'Live (Autograded)',
  },
];

export const AIMA_MAP: AimaMapRow[] = [
  { ch: 'I. Ch. 1–2: Introduction & Intelligent Agents', page: 'p. 1, 36', wk: 'Week 1', prio: 'Core (Skim Ch. 1; focus on PEAS & environments)' },
  { ch: 'II. Ch. 3: Solving Problems by Searching', page: 'p. 63', wk: 'Weeks 1–2', prio: 'Core (UCS, A*, admissibility & consistency)' },
  { ch: 'II. Ch. 4: Search in Complex Environments', page: 'p. 110', wk: 'Week 2', prio: 'Core (Sec 4.1 Local Search / Simulated Annealing)' },
  { ch: 'II. Ch. 5: Adversarial Search and Games', page: 'p. 146', wk: 'Week 4', prio: 'Core (Minimax, Alpha-Beta, MCTS)' },
  { ch: 'II. Ch. 6: Constraint Satisfaction Problems', page: 'p. 180', wk: 'Week 3', prio: 'Core (AC-3, MRV/LCV, Backtracking)' },
  { ch: 'III. Ch. 7–9: Logical Agents, FOL & Inference', page: 'p. 208, 251', wk: 'Week 14', prio: 'Selected (SAT/DPLL/CDCL, Resolution & SMT bridges)' },
  { ch: 'III. Ch. 11: Automated Planning', page: 'p. 344', wk: 'Week 3', prio: 'Selected (PDDL schemas & declarative reconciliation)' },
  { ch: 'IV. Ch. 12: Quantifying Uncertainty', page: 'p. 385', wk: 'Week 8', prio: 'Core (Bayes rule, joint distributions)' },
  { ch: 'IV. Ch. 13: Probabilistic Reasoning', page: 'p. 412', wk: 'Weeks 8–9', prio: 'Core (Bayes Nets, d-sep, Variable Elimination, MCMC)' },
  { ch: 'IV. Ch. 14: Probabilistic Reasoning over Time', page: 'p. 461', wk: 'Week 10', prio: 'Core (HMMs, Viterbi, Kalman & Particle Filtering)' },
  { ch: 'IV. Ch. 16: Making Simple Decisions', page: 'p. 528', wk: 'Weeks 4 & 10', prio: 'Core (Utility theory, Decision Networks, VPI)' },
  { ch: 'IV. Ch. 17: Making Complex Decisions', page: 'p. 562', wk: 'Week 5', prio: 'Core (MDPs, Bellman equations, Value/Policy Iteration)' },
  { ch: 'IV. Ch. 18: Multiagent Decision Making', page: 'p. 600', wk: 'Week 7', prio: 'Selected (Nash equilibria, mechanism design, congestion)' },
  { ch: 'V. Ch. 19–20: Learning from Examples & Prob. Models', page: 'p. 651, 720', wk: 'Week 11', prio: 'Core (Supervised ML, MLE/MAP, EM, regularization, CV)' },
  { ch: 'V. Ch. 21: Deep Learning', page: 'p. 750', wk: 'Week 12', prio: 'Core (Backprop, MLPs, CNNs/RNNs, regularization)' },
  { ch: 'V. Ch. 22: Reinforcement Learning', page: 'p. 789', wk: 'Weeks 6–7', prio: 'Core (TD, Q-Learning, Function Approx., Policy Gradients)' },
  { ch: 'VI. Ch. 24: Deep Learning for NLP', page: 'p. 856', wk: 'Week 13', prio: 'Core (Embeddings, Attention, Transformers + Vaswani)' },
  { ch: 'VII. Ch. 27–28: Philosophy, Ethics, Safety & Future', page: 'p. 981, 1012', wk: 'Week 15', prio: 'Core (Alignment, safety, societal impact)' },
  { ch: 'Appendix A: Mathematical Background', page: 'p. 1023', wk: 'Week 0', prio: 'Math Refresher (Linear Algebra, Calculus & Probability)' },
];

export const UNIVERSITY_BENCHMARKS: BenchmarkRow[] = [
  {
    institution: 'Carnegie Mellon — B.S. in AI',
    url: 'https://www.cs.cmu.edu/bs-in-artificial-intelligence/curriculum',
    scope: '4-year degree',
    influence: 'Strong systems core (15-213) paired with AI/ML core and mandatory ethics + human-AI clusters.',
  },
  {
    institution: 'MIT Course 6-4 — S.B. in AI & Decision Making',
    url: 'https://eecsis.mit.edu/degree_requirements.pcgi?program=6-4',
    scope: '4-year degree',
    influence: 'Five-lens framing (Data, Model, Decision, Computation, Human) + probabilistic inference & optimization.',
  },
  {
    institution: 'UPenn — B.S.E. in Artificial Intelligence',
    url: 'https://catalog.upenn.edu/undergraduate/programs/artificial-intelligence-bse/',
    scope: '4-year degree',
    influence: 'Explicit optimization/control and dedicated hands-on AI systems project requirements.',
  },
  {
    institution: 'UC Berkeley — CS 188 Intro to AI',
    url: 'https://inst.eecs.berkeley.edu/~cs188/',
    scope: '15-week course',
    influence: 'Primary 15-week AIMA 4th ed. arc from Search & CSPs through Bayes Nets, RL, and Transformers.',
  },
  {
    institution: 'Stanford — CS221 AI Principles & Techniques',
    url: 'https://cs221.stanford.edu/',
    scope: '10-week course',
    influence: 'Applied weekly coding/written rigor and modern Classroom vs. AI-assisted Impact Track policy.',
  },
];
