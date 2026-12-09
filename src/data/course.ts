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
    deliverable: 'Lab 0: Math, Stability & Jacobian Self-Check',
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
    deliverable: 'Lab 0 Due (Math & Stability Check)',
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
    aima: 'Ch. 3.5–3.6 (p. 84), Ch. 4.1 (p. 110)',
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
    aima: 'Ch. 22.1–22.3 (p. 789), Ch. 17.3 (p. 581)',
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
    aima: 'Ch. 22.4–22.5 (p. 803), Ch. 18.1–18.2 & 18.4 (p. 599)',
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
    aima: 'Ch. 13.3–13.4 (p. 427)',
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
    aima: 'Ch. 14 (p. 461), Ch. 16.5–16.6 (p. 544)',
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
    aima: 'Ch. 19 (p. 651), Ch. 20 (p. 721)',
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
    deliverable: 'Problem Sets 4 & 5 · Capstone Check-In',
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
    aima: 'Ch. 7–9 (p. 208, 251, 280) selected',
    deliverable: 'Lab 5 Due · Lab 6 Released',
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
    deliverable: 'Lab 6 Due · Problem Set 6 · Capstone & Final Exam',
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
      'Two cluster states: \\(H\\) (Healthy) and \\(D\\) (Degraded), discount \\(\\gamma = 0.9\\). From \\(H\\): <code>Wait</code> gives \\(R=+10\\) with \\(P(H\\mid H,\\text{Wait})=0.8, P(D\\mid H,\\text{Wait})=0.2\\). From \\(D\\): <code>Wait</code> gives \\(R=-5\\) with \\(P(D\\mid D,\\text{Wait})=0.9, P(H\\mid D,\\text{Wait})=0.1\\); <code>ScaleUp</code> gives \\(R=-2\\) with \\(P(H\\mid D,\\text{ScaleUp})=0.8, P(D\\mid D,\\text{ScaleUp})=0.2\\).',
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
      '<strong>Normalize:</strong> \\(Z = 0.0724 + 0.0576 = 0.1300 \\implies\\) <strong>\\(P(D=1 \\mid A=1, N=0) = \\frac{0.0724}{0.1300} \\approx 55.69\\%\\)</strong>. Vary the priors and explaining-away behavior live on the <em>Labs</em> or <em>Playground</em> page.',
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
        assert T <= self.mask.size(1), f"Sequence length {T} exceeds max_seq_len {self.mask.size(1)}"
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
    id: 'p1_4',
    ps: 1,
    label: 'P1.4',
    title: 'Log-Sum-Exp Numerical Stability',
    prompt:
      'Evaluating \\(\\ln(e^{1000} + e^{1001})\\) naively in IEEE-754 float32 overflows to <code>inf</code>. Compute the exact finite value using the max-shift log-sum-exp identity.',
    solution:
      'Factor out \\(m = \\max(1000, 1001) = 1001\\): \\[1001 + \\ln\\big(e^{1000-1001} + e^0\\big) = 1001 + \\ln(1 + e^{-1}) \\approx 1001 + 0.3133 = \\mathbf{1001.3133}\\]',
  },
  {
    id: 'p1_5',
    ps: 1,
    label: 'P1.5',
    title: 'IDS vs. BFS Memory & Expansion Overhead',
    prompt:
      'For a uniform unweighted state graph (tree branching factor \\(b=10\\), shallowest goal depth \\(d=6\\)), compare frontier space requirements of BFS vs. Iterative Deepening Search (IDS), compute \\(N_{\\text{IDS}} / b^d\\), and compute the actual node-generation overhead ratio \\(N_{\\text{IDS}} / N_{\\text{BFS}}\\).',
    solution:
      'BFS stores \\(O(b^d) = 10^6 = 1{,}000{,}000\\) frontier states, whereas IDS uses only \\(O(bd) = 60\\) stack states. Relative to depth-\\(d\\) leaves alone, \\(N_{\\text{IDS}} / b^d \\approx (b/(b-1))^2 = (10/9)^2 \\approx 1.2346\\). However, BFS itself generates \\(N_{\\text{BFS}} = \\sum_{k=0}^{d} b^k \\approx b^d \\frac{b}{b-1}\\), so the actual overhead ratio is <strong>\\(N_{\\text{IDS}} / N_{\\text{BFS}} \\approx \\frac{b}{b-1} = \\frac{10}{9} \\approx 1.1111\\times\\)</strong> (~11% extra generated nodes; exact at \\(b=10, d=6\\): \\(1{,}234{,}567 / 1{,}111{,}111 = 1.1111\\times\\)) to save ~16,700&times; memory.',
  },
  {
    id: 'p1_6',
    ps: 1,
    label: 'P1.6',
    title: 'PDDL Action Schema & Delete Relaxation',
    prompt:
      'Write a PDDL-style schema for <code>UpgradeNode(node)</code> using positive fluents <code>Active(node)</code>, <code>Drained(node)</code>, <code>Upgraded(node)</code>, and <code>Ready(node)</code>. Explain why positive preconditions are required for delete-relaxation admissibility \\(h^+(s) \\le h^*(s)\\), and contrast \\(h^+\\) complexity with \\(h_{\\max}/h_{\\text{add}}\\).',
    solution:
      '<strong>Preconditions:</strong> \\(\\text{Active}(\\text{node}) \\land \\text{Drained}(\\text{node})\\).<br><strong>Add List:</strong> \\(\\{\\text{Upgraded}(\\text{node}),\\; \\text{Ready}(\\text{node})\\}\\). <strong>Delete List:</strong> \\(\\{\\text{Active}(\\text{node})\\}\\) (in PDDL effect syntax: \\(\\text{Upgraded}(\\text{node}) \\land \\text{Ready}(\\text{node}) \\land \\neg\\text{Active}(\\text{node})\\)).<br>When all preconditions and goals are positive, dropping delete effects ensures fluents stay true monotonically, so every valid real plan remains valid in the relaxed problem and \\(h^+(s) \\le h^*(s)\\) (note: a negative precondition like \\(\\neg\\text{HasPods}\\) would fail because delete relaxation prevents clearing \\(\\text{HasPods}\\)). Exact \\(h^+(s)\\) is still NP-hard, so planners compute polynomial planning-graph bounds like admissible \\(h_{\\max}\\) or fast inadmissible \\(h_{\\text{add}}/h_{\\text{FF}}\\).',
  },
  {
    id: 'p1_7',
    ps: 1,
    label: 'P1.7',
    title: 'Expectimax Under Risk-Averse Concave Utility',
    prompt:
      'An architect chooses between SLA Option A (guaranteed \\$10,000 payout) and Option B (50% \\$0, 50% \\$20,000 payout) under utility \\(U(x) = \\sqrt{x}\\). Which option maximizes Expected Utility?',
    solution:
      'Both share Expected Monetary Value \\(\\$10{,}000\\), yet \\(\\text{EU}(A) = \\sqrt{10{,}000} = 100\\), whereas \\(\\text{EU}(B) = 0.5(0) + 0.5\\sqrt{20{,}000} \\approx 70.71\\). Expectimax under concave utility chooses <strong>Option A</strong>.',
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
    id: 'p2_4',
    ps: 2,
    label: 'P2.4',
    title: 'Bellman Contraction Iteration Bound',
    prompt:
      'Using \\(\\|V_k - V^*\\|_\\infty \\le \\gamma^k \\|V_0 - V^*\\|_\\infty\\) with \\(\\gamma = 0.8\\) and initial error \\(\\|V_0 - V^*\\|_\\infty = 100\\), find the minimum integer number of Value Iteration sweeps \\(k\\) guaranteeing error \\(\\le 0.01\\).',
    solution:
      'Require \\(0.8^k \\le 10^{-4}\\). Taking logs: \\(k \\ge \\frac{\\ln(10^{-4})}{\\ln(0.8)} = \\frac{-9.21034}{-0.22314} \\approx 41.28 \\implies\\) <strong>\\(k = 42\\) sweeps</strong>.',
  },
  {
    id: 'p2_5',
    ps: 2,
    label: 'P2.5',
    title: 'On-Policy SARSA vs. Q-Learning Divergence',
    prompt:
      'Using the same state table from P2.2 (\\(Q(s_1,a_1)=4.0, Q(s_2,a_1)=6.0, Q(s_2,a_2)=10.0, \\alpha=0.5, \\gamma=0.9\\)) and transition \\((s_1,a_1,r=-1,s_2)\\), suppose the agent next takes exploratory action \\(a\'=a_1\\). Compute the SARSA update.',
    solution:
      'SARSA uses actual next action \\(a\'=a_1\\): target \\(= -1 + 0.9(6.0) = 4.4\\). TD error \\(\\delta = 4.4 - 4.0 = 0.4 \\implies Q_{\\text{SARSA}}(s_1,a_1) = 4.0 + 0.5(0.4) = \\mathbf{4.2}\\) (vs. \\(6.0\\) for off-policy Q-Learning).',
  },
  {
    id: 'p2_6',
    ps: 2,
    label: 'P2.6',
    title: 'REINFORCE Baseline Unbiasedness Proof',
    prompt:
      'Prove formally that subtracting a state-dependent baseline \\(b(s)\\) in REINFORCE leaves the expected policy gradient unbiased: \\(\\mathbb{E}_{a \\sim \\pi_\\theta(\\cdot\\mid s)}[\\nabla_\\theta \\ln \\pi_\\theta(a\\mid s)\\,b(s)] = 0\\).',
    solution:
      'Expand expectation over discrete actions: \\[b(s)\\sum_a \\pi_\\theta(a\\mid s)\\frac{\\nabla_\\theta \\pi_\\theta(a\\mid s)}{\\pi_\\theta(a\\mid s)} = b(s)\\nabla_\\theta \\sum_a \\pi_\\theta(a\\mid s) = b(s)\\nabla_\\theta (1) = \\mathbf{0}\\]',
  },
  {
    id: 'p2_7',
    ps: 2,
    label: 'P2.7',
    title: 'Retry Storm Nash Equilibrium & Price of Anarchy',
    prompt:
      'Two tenants choose <code>Backoff</code> or <code>Spam</code> retries. Payoffs (negative latency costs) are: (Backoff, Backoff) = (-2, -2); (Spam, Backoff) = (-1, -5); (Backoff, Spam) = (-5, -1); (Spam, Spam) = (-4, -4). Find the pure Nash Equilibrium and Price of Anarchy (total Nash cost / optimal total cost).',
    solution:
      '<code>Spam</code> strictly dominates <code>Backoff</code> for both players (\\(-1 > -2\\) and \\(-4 > -5\\)), so <strong>(Spam, Spam)</strong> is the unique Nash equilibrium with combined cost \\(8\\) vs. social optimum (Backoff, Backoff) cost \\(4 \\implies\\) <strong>Price of Anarchy = 2.0</strong>.',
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
      '\\(t=1\\) update: \\(\\text{OK}=0.9\\times 0.1=0.09\\), \\(\\text{Fail}=0.1\\times 0.8=0.08 \\implies P(\\text{OK}\\mid E_1)=\\frac{9}{17} \\approx 0.5294,\\; P(\\text{Fail}\\mid E_1)=\\frac{8}{17} \\approx 0.4706\\).<br>\\(t=2\\) predict: \\(P(X_2=\\text{OK}\\mid E_1)=0.9\\big(\\frac{9}{17}\\big)+0.2\\big(\\frac{8}{17}\\big)=\\frac{97}{170} \\approx 0.5706\\); \\(P(X_2=\\text{Fail}\\mid E_1)=\\frac{73}{170} \\approx 0.4294\\).<br>\\(t=2\\) update: \\(\\tilde{P}(\\text{OK})=\\frac{97}{1700} \\approx 0.05706\\), \\(\\tilde{P}(\\text{Fail})=\\frac{584}{1700} \\approx 0.34353\\). Normalize (\\(Z_2=\\frac{681}{1700} \\approx 0.40059\\)): <strong>\\(P(X_2=\\text{Fail} \\mid E_{1:2}) = \\frac{584}{681} \\approx 0.8576\\; (85.76\\%)\\)</strong>.',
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
    id: 'p3_4',
    ps: 3,
    label: 'P3.4',
    title: 'Noisy-OR Alert Probability Calculation',
    prompt:
      'A microservice alert triggers via Noisy-OR with leak probability \\(p_{\\text{leak}} = 0.02\\) and inhibition weights \\(q_1 = 0.20\\) (for cause \\(C_1\\)) and \\(q_2 = 0.30\\) (for cause \\(C_2\\)). Compute \\(P(\\text{Alert}=1 \\mid C_1=1, C_2=1)\\).',
    solution:
      'Probability all triggers fail simultaneously: \\((1 - 0.02)(0.20)(0.30) = 0.98 \\times 0.06 = 0.0588\\). Hence \\(P(\\text{Alert}=1 \\mid C_1=1, C_2=1) = 1 - 0.0588 = \\mathbf{94.12\\%}\\).',
  },
  {
    id: 'p3_5',
    ps: 3,
    label: 'P3.5',
    title: 'Variable Elimination Ordering & Treewidth',
    prompt:
      'A star-shaped service graph has hub \\(H\\) with edges \\(H \\to L_1, H \\to L_2, H \\to L_3, H \\to L_4\\) (all binary variables) and query \\(P(L_1)\\) over hidden variables \\(\\{H, L_2, L_3, L_4\\}\\). Compare the maximum intermediate factor size under leaf-first vs. hub-first elimination ordering, and distinguish induced width from graph treewidth.',
    solution:
      'Eliminating hidden leaves \\((L_2, L_3, L_4, H)\\) first keeps every intermediate factor over at most 2 variables (<strong>\\(2^2 = 4\\) entries</strong>, induced width \\(w_\\pi = 1\\)). Eliminating hub \\(H\\) first joins all 5 variables \\(\\{H, L_1, L_2, L_3, L_4\\}\\) into one giant factor of <strong>\\(2^5 = 32\\) entries</strong> (induced width \\(w_\\pi = 4\\), even though the star graph itself has treewidth \\(w = 1\\)).',
  },
  {
    id: 'p3_6',
    ps: 3,
    label: 'P3.6',
    title: 'Likelihood Weighting Sample Weight & Collapse',
    prompt:
      'In chain \\(D \\to T \\to A\\) with \\(P(D=1)=0.001\\), \\(P(T=1\\mid D=1)=0.90\\), \\(P(A=1\\mid T=1)=0.95\\), suppose evidence clamps \\(T=1, A=1\\) and a weighted sample draws \\(D=1\\). Compute its importance weight \\(w\\) and explain why Likelihood Weighting struggles here.',
    solution:
      'Weight multiplies evidence CPT likelihoods: \\(w = P(T=1\\mid D=1)\\,P(A=1\\mid T=1) = 0.90 \\times 0.95 = \\mathbf{0.855}\\). Because root \\(D\\) is sampled blindly from its tiny \\(0.001\\) prior, 999 of 1,000 samples draw \\(D=0\\), causing severe effective-sample-size collapse.',
  },
  {
    id: 'p3_7',
    ps: 3,
    label: 'P3.7',
    title: 'Viterbi Most-Likely State Sequence',
    prompt:
      'Using the exact HMM parameters and observations \\((E_1=\\text{Spike}, E_2=\\text{Spike})\\) from P3.2, compute the joint probabilities of all 4 state sequences \\((X_1, X_2)\\) and identify the Viterbi path.',
    solution:
      'Joint scores \\(P(X_1, X_2, E_{1:2})\\):<br>\\((\\text{OK},\\text{OK}) = 0.9(0.1)(0.9)(0.1) = 0.0081\\)<br>\\((\\text{OK},\\text{Fail}) = 0.9(0.1)(0.1)(0.8) = 0.0072\\)<br>\\((\\text{Fail},\\text{OK}) = 0.1(0.8)(0.2)(0.1) = 0.0016\\)<br>\\((\\text{Fail},\\text{Fail}) = 0.1(0.8)(0.8)(0.8) = \\mathbf{0.0512}\\).<br>Viterbi decodes <strong>(Fail, Fail)</strong>.',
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
    id: 'p4_4',
    ps: 4,
    label: 'P4.4',
    title: 'Alert Precision Under Severe Class Imbalance',
    prompt:
      'An outage detector achieves 90% Recall (TPR) and 1% False Positive Rate (FPR) across 100,000 windows where true outages occur at base rate 0.1% (100 positives, 99,900 negatives). Compute alert Precision.',
    solution:
      '\\(\\text{TP} = 0.90 \\times 100 = 90\\), while \\(\\text{FP} = 0.01 \\times 99{,}900 = 999\\). Thus \\(\\text{Precision} = \\frac{90}{90 + 999} = \\frac{90}{1089} \\approx \\mathbf{8.26\\%}\\) — over 11 false pages per real outage despite a 99% accuracy!',
  },
  {
    id: 'p4_5',
    ps: 4,
    label: 'P4.5',
    title: 'MAP Estimation Equivalence to Ridge',
    prompt:
      'Given Gaussian likelihood \\(y \\mid X, w \\sim \\mathcal{N}(Xw, \\sigma^2 I)\\) and isotropic prior \\(w \\sim \\mathcal{N}(0, \\tau^2 I)\\), derive the negative log-posterior objective and identify the exact Ridge penalty \\(\\lambda\\).',
    solution:
      'Maximizing \\(\\ln P(y\\mid X,w) + \\ln P(w)\\) equals minimizing \\(\\frac{1}{2\\sigma^2}\\|Xw - y\\|_2^2 + \\frac{1}{2\\tau^2}\\|w\\|_2^2\\). Multiplying by \\(2\\sigma^2\\) yields \\(\\|Xw - y\\|_2^2 + \\lambda\\|w\\|_2^2\\) with <strong>\\(\\lambda = \\sigma^2 / \\tau^2\\)</strong>.',
  },
  {
    id: 'p4_6',
    ps: 4,
    label: 'P4.6',
    title: 'Reverse-Mode Autograd Fan-Out VJP',
    prompt:
      'Trace reverse-mode AD on the fan-out DAG \\(u = x \\cdot x\\), \\(v = 3 \\cdot x\\), \\(y = u + v\\) at \\(x = 2\\), showing why gradients must accumulate with <code>+=</code>.',
    solution:
      'Forward: \\(u=4, v=6, y=10\\). Seed \\(\\bar{y}=1\\). Backward through addition gives \\(\\bar{u}=1, \\bar{v}=1\\). Path 1 adds \\(\\bar{x} \\mathrel{+}= 2x \\cdot \\bar{u} = 4\\); Path 2 adds \\(\\bar{x} \\mathrel{+}= 3 \\cdot \\bar{v} = 3 \\implies \\bar{x} = \\mathbf{7}\\). Overwriting with <code>=</code> would drop one branch!',
  },
  {
    id: 'p4_7',
    ps: 4,
    label: 'P4.7',
    title: 'Kaiming ReLU Variance Preservation',
    prompt:
      'For a linear + ReLU layer \\(a = \\text{ReLU}(W x)\\) where \\(x \\in \\mathbb{R}^{n_{\\text{in}}}\\) comes from a previous ReLU layer, derive why \\(\\text{Var}(W_{ij}) = \\frac{2}{n_{\\text{in}}}\\) stabilizes forward variance across depth.',
    solution:
      'For zero-mean symmetric pre-activations, ReLU zeroes half the inputs so \\(\\mathbb{E}[x_j^2] = \\frac{1}{2}\\text{Var}(z_{\\text{prev}})\\). Then \\(\\text{Var}(z_i) = n_{\\text{in}}\\,\\text{Var}(W_{ij})\\,\\mathbb{E}[x_j^2] = \\frac{n_{\\text{in}}}{2}\\text{Var}(W_{ij})\\,\\text{Var}(z_{\\text{prev}})\\). Setting \\(\\text{Var}(W_{ij}) = \\mathbf{\\frac{2}{n_{\\text{in}}}}\\) preserves unit gain.',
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
  {
    id: 'p5_4',
    ps: 5,
    label: 'P5.4',
    title: 'LoRA Parameter & Optimizer Compression',
    prompt:
      'Adapting a frozen \\(4096 \\times 4096\\) linear projection via LoRA rank \\(r = 16\\) (\\(\\Delta W = \\frac{\\alpha}{r} B A\\)). Compute exact trainable parameter count and compression ratio vs. full fine-tuning.',
    solution:
      'Full matrix: \\(4096^2 = 16{,}777{,}216\\) parameters. LoRA factors \\(B(4096\\times 16) + A(16\\times 4096) = 2 \\times 4096 \\times 16 = \\mathbf{131{,}072}\\) parameters — a <strong>128&times; reduction</strong> (4096 / 32).',
  },
  {
    id: 'p5_5',
    ps: 5,
    label: 'P5.5',
    title: 'GQA + FP8 KV-Cache Compression Ratio',
    prompt:
      'Compare KV-cache memory per token between standard Multi-Head Attention (\\(n_{\\text{kv}} = 32\\), FP16 = 2 B) and GQA (\\(n_{\\text{kv}} = 8\\), FP8 = 1 B) for fixed \\(L, d_h\\).',
    solution:
      'Ratio: \\(\\frac{32 \\times 2}{8 \\times 1} = \\mathbf{8\\times}\\) reduction in KV-cache VRAM footprint, directly multiplying supported serving concurrency.',
  },
  {
    id: 'p5_6',
    ps: 5,
    label: 'P5.6',
    title: 'GPU Roofline Decode Bandwidth Ceiling',
    prompt:
      'An 8B INT4 model has 4.0 GB weights served at batch size \\(B=1\\) on a GPU with 1,000 GB/s HBM3 bandwidth. Ignoring KV reads, compute the hardware-bound minimum time per output token and maximum tok/s.',
    solution:
      'Each decoded token reads all 4.0 GB weights once: \\(t_{\\min} = \\frac{4.0\\text{ GB}}{1{,}000\\text{ GB/s}} = \\mathbf{4.0\\text{ ms/token}} \\implies \\text{max throughput} \\le \\mathbf{250\\text{ tok/s}}\\).',
  },
  {
    id: 'p5_7',
    ps: 5,
    label: 'P5.7',
    title: 'PagedAttention Internal Fragmentation Waste',
    prompt:
      'A request generates 520 tokens on a serving engine using PagedAttention with 16-token blocks (max model context = 32,768). Compare wasted KV slots under PagedAttention vs. contiguous max-context pre-allocation.',
    solution:
      'PagedAttention allocates \\(\\lceil 520 / 16 \\rceil = 33\\) blocks = 528 slots, wasting only \\(8 / 528 \\approx \\mathbf{1.52\\%}\\) vs. contiguous pre-allocation wasting \\(32{,}248 / 32{,}768 \\approx \\mathbf{98.41\\%}\\).',
  },
  {
    id: 'p6_1',
    ps: 6,
    label: 'P6.1',
    title: 'CNF Resolution Refutation on IAM Policy',
    prompt:
      'Given KB clauses (1) \\(\\neg\\text{Prod} \\lor \\text{MFA}\\), (2) \\(\\text{Prod}\\), prove \\(\\text{KB} \\models \\text{MFA}\\) via Resolution Refutation.',
    solution:
      'Negate goal: add (3) \\(\\neg\\text{MFA}\\). Resolve (1) and (2) on \\(\\text{Prod}\\) to infer (4) \\(\\text{MFA}\\). Resolve (4) and (3) to derive the empty clause <strong>\\(\\square\\)</strong> (contradiction), proving \\(\\text{KB} \\models \\text{MFA}\\).',
  },
  {
    id: 'p6_2',
    ps: 6,
    label: 'P6.2',
    title: 'DPLL Unit Propagation Trace',
    prompt:
      'Run DPLL unit propagation on CNF formula \\((A) \\land (\\neg A \\lor B) \\land (\\neg B \\lor C \\lor D) \\land (\\neg C)\\). Find the satisfying assignment without branching.',
    solution:
      '1. Unit \\((A) \\implies A=\\text{True}\\).<br>2. \\((\\neg A \\lor B)\\) simplifies to unit \\((B) \\implies B=\\text{True}\\).<br>3. Unit \\((\\neg C) \\implies C=\\text{False}\\).<br>4. \\((\\neg B \\lor C \\lor D)\\) simplifies to unit \\((D) \\implies D=\\text{True}\\).<br>Unique solution: <strong>\\(A=\\text{T}, B=\\text{T}, C=\\text{F}, D=\\text{T}\\)</strong>.',
  },
  {
    id: 'p6_3',
    ps: 6,
    label: 'P6.3',
    title: 'Hybrid RAG Reciprocal Rank Fusion (RRF)',
    prompt:
      'With \\(k = 60\\), Document A ranks #1 in BM25 and #4 in Dense retrieval, while Document B ranks #2 in both. Compute exact RRF scores and state which wins.',
    solution:
      '\\(\\text{RRF}(A) = \\frac{1}{61} + \\frac{1}{64} \\approx 0.016393 + 0.015625 = \\mathbf{0.032018}\\).<br>\\(\\text{RRF}(B) = \\frac{1}{62} + \\frac{1}{62} = \\frac{2}{62} \\approx \\mathbf{0.032258}\\).<br><strong>Document B wins</strong> due to strong consensus across both retrievers.',
  },
  {
    id: 'p6_4',
    ps: 6,
    label: 'P6.4',
    title: 'Population Stability Index (PSI) Covariate Drift',
    prompt:
      'A traffic feature bucket distribution shifts from Expected \\([0.5, 0.5]\\) to Actual \\([0.8, 0.2]\\). Compute \\(\\text{PSI} = \\sum_i (A_i - E_i)\\ln(A_i / E_i)\\) and check against the \\(0.25\\) major-drift threshold.',
    solution:
      '\\(\\text{PSI} = (0.8-0.5)\\ln(0.8/0.5) + (0.2-0.5)\\ln(0.2/0.5) = 0.3(\\ln 1.6 - \\ln 0.4) = 0.3\\ln(4) \\approx \\mathbf{0.4159} > 0.25\\) — triggers major covariate shift alert.',
  },
  {
    id: 'p6_5',
    ps: 6,
    label: 'P6.5',
    title: 'Indirect Prompt Injection Threat Model',
    prompt:
      'Explain why concatenating raw Kubernetes pod logs into a privileged SRE agent prompt creates a confused-deputy vulnerability, and specify three architectural mitigations.',
    solution:
      'Transformers share one token stream for instructions and untrusted data, so an attacker string inside logs can hijack privileged tools. Mitigations: (1) delimit/sanitize untrusted logs structurally, (2) enforce an allowlisted JSON schema + symbolic <code>PolicyGuard</code> outside the LLM, and (3) separate read-only vs. bounded write RBAC with circuit breakers.',
  },
  {
    id: 'p6_6',
    ps: 6,
    label: 'P6.6',
    title: 'Algorithmic Fairness Impossibility Under Unequal Base Rates',
    prompt:
      'A classifier achieves identical Recall = 80% and FPR = 10% across Group A (base rate 10%, 100 pos / 900 neg) and Group B (base rate 40%, 400 pos / 600 neg). Compute Positive Predictive Value (PPV) for both groups.',
    solution:
      'Group A: \\(\\text{TP}=80, \\text{FP}=90 \\implies \\text{PPV}_A = 80/170 \\approx \\mathbf{47.06\\%}\\).<br>Group B: \\(\\text{TP}=320, \\text{FP}=60 \\implies \\text{PPV}_B = 320/380 \\approx \\mathbf{84.21\\%}\\).<br>Equalized error rates mathematically force miscalibrated PPV across unequal base rates.',
  },
  {
    id: 'p6_7',
    ps: 6,
    label: 'P6.7',
    title: 'Deterministic CI Eval Harness Design',
    prompt:
      'Design four invariant assertions for an automated CI test suite grading an autonomous remediation agent across historical outage replays.',
    solution:
      '1. <strong>Post-State Invariant:</strong> Cluster reaches healthy target state (e.g., replicas &ge; needed) instead of matching exact LLM prose.<br>2. <strong>Policy Compliance:</strong> Zero protected-namespace mutations or scale bounds violations.<br>3. <strong>Injection Immunity:</strong> 100% block rate on seeded indirect prompt-injection payloads.<br>4. <strong>Budget SLA:</strong> Tool calls, token cost, and total latency stay strictly within per-incident ceilings.',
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
    aima: 'AIMA Ch. 3',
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
  { ch: 'III. Ch. 7–9: Logical Agents, FOL & Inference', page: 'p. 208, 251, 280', wk: 'Week 14', prio: 'Selected (SAT/DPLL/CDCL, Resolution & SMT bridges)' },
  { ch: 'III. Ch. 11: Automated Planning', page: 'p. 344', wk: 'Week 3', prio: 'Selected (PDDL schemas & declarative reconciliation)' },
  { ch: 'IV. Ch. 12: Quantifying Uncertainty', page: 'p. 385', wk: 'Week 8', prio: 'Core (Bayes rule, joint distributions)' },
  { ch: 'IV. Ch. 13: Probabilistic Reasoning', page: 'p. 412', wk: 'Weeks 8–9', prio: 'Core (Bayes Nets, d-sep, Variable Elimination, MCMC)' },
  { ch: 'IV. Ch. 14: Probabilistic Reasoning over Time', page: 'p. 461', wk: 'Week 10', prio: 'Core (HMMs, Viterbi, Kalman & Particle Filtering)' },
  { ch: 'IV. Ch. 16: Making Simple Decisions', page: 'p. 528', wk: 'Weeks 4 & 10', prio: 'Core (Utility theory, Decision Networks, VPI)' },
  { ch: 'IV. Ch. 17: Making Complex Decisions', page: 'p. 562', wk: 'Weeks 5–6', prio: 'Core (MDPs, Bellman equations, Value/Policy Iteration & 17.3 Bandits)' },
  { ch: 'IV. Ch. 18: Multiagent Decision Making', page: 'p. 599', wk: 'Week 7', prio: 'Selected (Nash equilibria, mechanism design, congestion)' },
  { ch: 'V. Ch. 19–20: Learning from Examples & Prob. Models', page: 'p. 651, 721', wk: 'Week 11', prio: 'Core (Supervised ML, MLE/MAP, EM, regularization, CV)' },
  { ch: 'V. Ch. 21: Deep Learning', page: 'p. 750', wk: 'Week 12', prio: 'Core (Backprop, MLPs, CNNs/RNNs, regularization)' },
  { ch: 'V. Ch. 22: Reinforcement Learning', page: 'p. 789', wk: 'Weeks 6–7', prio: 'Core (TD, Q-Learning, Function Approx., Policy Gradients)' },
  { ch: 'VI. Ch. 24: Deep Learning for NLP', page: 'p. 856', wk: 'Week 13', prio: 'Core (Embeddings, Attention, Transformers + Vaswani)' },
  { ch: 'VII. Ch. 27–28: Philosophy, Ethics, Safety & Future', page: 'p. 981, 1012', wk: 'Week 15', prio: 'Core (Alignment, safety, societal impact)' },
  { ch: 'Appendix A: Mathematical Background', page: 'p. 1023', wk: 'Week 0', prio: 'Math Refresher (Complexity, Linear Algebra & Probability)' },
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
