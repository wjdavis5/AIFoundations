export interface ExamQuestion {
  id: string;
  num: number;
  points: number;
  topic: string;
  prompt: string;
  solution: string;
  rubric: string[];
}

export interface ExamSpec {
  id: 'midterm' | 'final';
  title: string;
  scope: string;
  durationMinutes: number;
  totalPoints: number;
  questions: ExamQuestion[];
}

export const MIDTERM_EXAM: ExamSpec = {
  id: 'midterm',
  title: 'Midterm Assessment',
  scope: 'Weeks 0–7 · Math Bridge, Search, CSPs, Planning, Adversarial Search, MDPs & RL',
  durationMinutes: 90,
  totalPoints: 100,
  questions: [
    {
      id: 'm1',
      num: 1,
      points: 15,
      topic: 'A* Optimality & Consistency (Week 2)',
      prompt:
        'Prove that if heuristic \\(h\\) is consistent (\\(h(u) \\le c(u,v) + h(v)\\) and \\(h(G)=0\\)), then \\(h\\) is admissible (\\(h(n) \\le h^*(n)\\)), \\(f(n) = g(n) + h(n)\\) is non-decreasing along every path, and A* Graph Search pops every state with optimal \\(g(n)\\).',
      solution:
        'By induction backwards from \\(G\\) (with \\(h(G)=0\\)), summing \\(h(u) \\le c(u,v)+h(v)\\) along an optimal path gives \\(h(n) \\le h^*(n)\\) (admissibility). Along any step \\(u \\to v\\): \\(f(v) = g(u) + c(u,v) + h(v) \\ge g(u) + h(u) = f(u)\\), so popped \\(f\\)-values never decrease. Suppose \\(n\\) were the first node popped with suboptimal \\(g(n) > g^*(n)\\); an optimal path to \\(n\\) must have an ancestor \\(p\\) currently on the frontier with \\(g(p)=g^*(p)\\) and \\(f(p) \\le g^*(n) + h(n) < f(n)\\) — contradicting that \\(n\\) was popped first.',
      rubric: [
        '6 pts: Correct algebraic step showing f(v) >= f(u)',
        '6 pts: Frontier contradiction argument showing optimal g on first pop',
        '3 pts: Explicit statement that h(G)=0 yields h <= h* (admissibility)',
      ],
    },
    {
      id: 'm2',
      num: 2,
      points: 12,
      topic: 'AC-3 Complexity & K8s Scheduling Limits (Week 3)',
      prompt:
        'Prove why binary AC-3 runs in \\(O(c d^3)\\) time for \\(c\\) constraints and domain size \\(d\\), and explain one resource constraint where pairwise AC-3 alone is insufficient in Kubernetes pod scheduling.',
      solution:
        'There are \\(2c\\) directed arcs. An arc \\((X_k, X_i)\\) is re-enqueued only when a value is deleted from \\(D_i\\), which occurs at most \\(d\\) times. Each <code>REVISE</code> checks up to \\(d^2\\) value pairs, giving \\(2c \\cdot d \\cdot O(d^2) = O(c d^3)\\). Pairwise AC-3 cannot enforce multi-pod global sum constraints like \\(\\sum_{\\text{pod} \\in N_j} \\text{RAM} \\le \\text{Cap}(N_j)\\), which require cumulative bin-packing checks.',
      rubric: [
        '4 pts: 2c directed arcs bounded by d re-enqueue events each',
        '4 pts: O(d^2) cost per REVISE -> O(cd^3) total',
        '4 pts: Cumulative global resource vector (CPU/RAM) limitation',
      ],
    },
    {
      id: 'm3',
      num: 3,
      points: 12,
      topic: 'Alpha-Beta Pruning Complexity (Week 4)',
      prompt:
        'In a game tree with branching factor \\(b = 9\\) and depth \\(m = 6\\), compare worst-case Minimax leaf visits against optimal-ordering Alpha-Beta pruning leaf visits.',
      solution:
        'Minimax visits \\(b^m = 9^6 = 531{,}441\\) leaves. With optimal move ordering, Alpha-Beta reduces growth to \\(O(b^{m/2})\\) (giving order-of-magnitude \\(9^3 = \\mathbf{729}\\) leaves; exact Knuth–Moore minimum for even depth is \\(2b^{m/2}-1 = 1{,}457\\) leaves, effectively doubling reachable search depth).',
      rubric: [
        '4 pts: Correct Minimax count 9^6 = 531,441',
        '5 pts: Correct Alpha-Beta optimal-ordering bound O(b^(m/2)) -> 9^3 = 729 (or exact Knuth-Moore 2*9^3 - 1 = 1,457)',
        '3 pts: Explanation of why optimal move ordering doubles effective depth',
      ],
    },
    {
      id: 'm4',
      num: 4,
      points: 15,
      topic: 'MDP Bellman Contraction & Fixed Point (Week 5)',
      prompt:
        'State the Bellman Optimality contraction inequality for \\(0 \\le \\gamma < 1\\), and compute the exact infinite-horizon value \\(V^*(H)\\) for a self-looping healthy state \\(H\\) earning reward \\(+6\\) per step with \\(P(H\\mid H)=1\\) and \\(\\gamma = 0.5\\).',
      solution:
        'Contraction bound: \\(\\|T^* U - T^* V\\|_\\infty \\le \\gamma \\|U - V\\|_\\infty\\). For the self-loop: \\(V^*(H) = 6 + 0.5 V^*(H) \\implies 0.5 V^*(H) = 6 \\implies \\mathbf{V^*(H) = 12}\\).',
      rubric: [
        '7 pts: Exact L-infinity contraction inequality with gamma < 1',
        '8 pts: Exact fixed-point solve V*(H) = 12',
      ],
    },
    {
      id: 'm5',
      num: 5,
      points: 12,
      topic: 'SARSA vs. Q-Learning Calculation (Week 6)',
      prompt:
        'Given \\(Q(s_1, a_1)=2.0\\), \\(Q(s_2, a_1)=4.0\\), \\(Q(s_2, a_2)=10.0\\), transition \\((s_1, a_1, r=0, s_2)\\), \\(\\alpha=0.5\\), \\(\\gamma=0.9\\), and exploratory next action \\(a\' = a_1\\), compute both the Q-Learning update and the SARSA update for \\(Q(s_1,a_1)\\).',
      solution:
        'Q-Learning target \\(= 0 + 0.9 \\max(4, 10) = 9.0 \\implies Q_{\\text{Q}}(s_1,a_1) = 2.0 + 0.5(9.0 - 2.0) = \\mathbf{5.5}\\).<br>SARSA target \\(= 0 + 0.9(4.0) = 3.6 \\implies Q_{\\text{SARSA}}(s_1,a_1) = 2.0 + 0.5(3.6 - 2.0) = \\mathbf{2.8}\\).',
      rubric: [
        '6 pts: Exact Q-Learning value 5.5',
        '6 pts: Exact SARSA value 2.8 using exploratory a\'=a1',
      ],
    },
    {
      id: 'm6',
      num: 6,
      points: 12,
      topic: 'Approximate RL, Deadly Triad & Policy Gradients (Week 7)',
      prompt:
        'Identify the three components of Sutton\'s Deadly Triad, explain the two DQN stabilization mechanisms, and explain why subtracting \\(V(s_t)\\) in REINFORCE lowers variance without biasing gradients.',
      solution:
        'Deadly Triad: <strong>function approximation + TD bootstrapping + off-policy learning</strong>. DQN stabilizes via (1) <strong>Experience Replay</strong> (decorrelating sequential telemetry) and (2) <strong>Target Networks (\\(\\theta^-\\))</strong> (stabilizing Bellman targets). Subtracting baseline \\(b(s)\\) preserves zero bias because \\(\\mathbb{E}_{a\\sim\\pi}[\\nabla_\\theta\\ln\\pi(a\\mid s)\\,b(s)] = b(s)\\nabla_\\theta(1) = 0\\).',
      rubric: [
        '4 pts: All three Deadly Triad ingredients named accurately',
        '4 pts: Replay buffer + target network roles explained',
        '4 pts: Baseline zero-expectation score-function argument',
      ],
    },
    {
      id: 'm7',
      num: 7,
      points: 12,
      topic: 'Log-Sum-Exp Numerical Stability (Week 0)',
      prompt:
        'Compute \\(\\ln(e^{500} + e^{502})\\) cleanly using the max-shift log-sum-exp identity to 4 decimal places.',
      solution:
        'Shift by \\(m = 502\\): \\(502 + \\ln(e^{-2} + 1) = 502 + \\ln(1.135335) \\approx \\mathbf{502.1269}\\).',
      rubric: [
        '6 pts: Correct m = 502 max-shift transformation',
        '6 pts: Exact numerical answer ~502.1269',
      ],
    },
    {
      id: 'm8',
      num: 8,
      points: 10,
      topic: 'Multi-Agent Congestion Games (Week 7)',
      prompt:
        'Explain why uncoordinated client retry loops form a Prisoner\'s Dilemma Nash Equilibrium during partial overload and name two systems mechanisms that restore social optimum.',
      solution:
        'Each client\'s individually dominant move is immediate retry, pushing aggregate cluster queue load into thrashing collapse (Price of Anarchy &gt; 1). Restored via (1) <strong>exponential backoff + jitter</strong> and (2) <strong>server-side token-bucket retry budgets / adaptive concurrency limits</strong>.',
      rubric: [
        '5 pts: Dominant strategy / Nash vs. Pareto optimum explanation',
        '5 pts: Two concrete retry-storm mitigations',
      ],
    },
  ],
};

export const FINAL_EXAM: ExamSpec = {
  id: 'final',
  title: 'Comprehensive Final Exam',
  scope: 'Weeks 0–15 · Search, RL, Bayes/HMMs, Statistical ML, Autograd, Transformers, SAT/RAG & Safety',
  durationMinutes: 120,
  totalPoints: 100,
  questions: [
    {
      id: 'f1',
      num: 1,
      points: 10,
      topic: 'Search & CSP Systems Foundations (Weeks 1–3)',
      prompt:
        'Contrast A* with geographic speed-of-light fiber bounds vs. UCS on WAN routing, and explain why Kubernetes pod schedulers pair AC-3/filtering with cumulative resource bin-packing.',
      solution:
        'Fiber latency lower bounds satisfy the triangle inequality (consistent), letting A* prune non-target continents while keeping exact shortest latency. AC-3 prunes pairwise anti-affinity/taints in \\(O(cd^3)\\), while explicit CPU/RAM/GPU cumulative bounds prevent multi-pod over-subscription.',
      rubric: [
        '5 pts: Consistent speed-of-light lower bound & expansion pruning',
        '5 pts: AC-3 binary filtering + global cumulative capacity enforcement',
      ],
    },
    {
      id: 'f2',
      num: 2,
      points: 10,
      topic: 'MDP Contraction Convergence Bound (Week 5)',
      prompt:
        'For an MDP with \\(\\gamma = 0.9\\) and initial error \\(\\|V_0 - V^*\\|_\\infty = 50\\), compute the minimum integer sweeps \\(k\\) guaranteeing \\(\\|V_k - V^*\\|_\\infty \\le 0.05\\).',
      solution:
        'Require \\(0.9^k \\le 0.05 / 50 = 10^{-3}\\). Taking logs: \\(k \\ge \\frac{\\ln(10^{-3})}{\\ln(0.9)} = \\frac{-6.90776}{-0.10536} \\approx 65.56 \\implies \\mathbf{k = 66\\text{ sweeps}}\\).',
      rubric: [
        '5 pts: Ratio 0.05 / 50 = 1e-3 setup',
        '5 pts: Log calculation yielding k = 66',
      ],
    },
    {
      id: 'f3',
      num: 3,
      points: 10,
      topic: 'Bayes Nets, D-Separation & Treewidth (Weeks 8–9)',
      prompt:
        'In DAG \\(A \\to B \\to C\\) and \\(D \\to C\\), evaluate (a) \\(A \\perp D\\), (b) \\(A \\perp D \\mid C\\), and (c) \\(A \\perp C \\mid B\\). Why can Variable Elimination blow up on dense service meshes?',
      solution:
        '(a) <strong>True</strong> (unobserved collider \\(C\\)); (b) <strong>False</strong> (collider \\(C\\) observed, explaining away active); (c) <strong>True</strong> (chain blocked by \\(B\\)). Variable Elimination scales as \\(O(n \\cdot d^{w+1})\\) in induced treewidth \\(w\\); dense multiply-connected DAGs (many undirected loops) drive \\(w\\) large.',
      rubric: [
        '6 pts: (a) True, (b) False, (c) True (2 pts each)',
        '4 pts: Induced treewidth O(d^(w+1)) bottleneck',
      ],
    },
    {
      id: 'f4',
      num: 4,
      points: 10,
      topic: 'Temporal Filtering & Particle Degeneracy (Week 10)',
      prompt:
        'Compare exact HMM forward filtering vs. Viterbi decoding, and explain how Effective Sample Size \\(N_{\\text{eff}} = 1 / \\sum \\tilde{w}_i^2\\) (for normalized weights \\(\\tilde{w}_i = w_i / \\sum_j w_j\\)) + roughening prevent Particle Filter impoverishment.',
      solution:
        'Forward filtering marginalizes paths (sum) to track current belief \\(P(X_t \\mid e_{1:t})\\), while Viterbi maximizes paths in log-space to recover the full optimal trajectory. Resampling only when \\(N_{\\text{eff}} < N/2\\) and adding small transition jitter keeps hypothesis diversity alive.',
      rubric: [
        '5 pts: Marginal filtering (sum) vs. log-Viterbi (max)',
        '5 pts: N_eff adaptive resampling + jitter explanation',
      ],
    },
    {
      id: 'f5',
      num: 5,
      points: 10,
      topic: 'Statistical ML & Imbalanced Alert Precision (Week 11)',
      prompt:
        'An anomaly detector has Recall = 80% and FPR = 2% on 100,000 telemetry windows with 0.5% base rate (500 outages, 99,500 healthy). Compute Precision, and state why temporal splits must precede scaling.',
      solution:
        '\\(\\text{TP} = 0.80 \\times 500 = 400\\); \\(\\text{FP} = 0.02 \\times 99{,}500 = 1{,}990\\). Precision \\(= 400 / 2390 \\approx \\mathbf{16.74\\%}\\). Fitting scalers before splitting leaks future test mean/variance into training folds.',
      rubric: [
        '6 pts: TP=400, FP=1990 -> PPV ~ 16.74%',
        '4 pts: Preprocessing leakage explanation',
      ],
    },
    {
      id: 'f6',
      num: 6,
      points: 10,
      topic: 'Reverse-Mode Autograd VJP Trace (Week 12)',
      prompt:
        'Given \\(u = w_1 w_2 + w_1\\) and scalar loss \\(L = u^2\\), evaluate \\(L\\), \\(\\partial L / \\partial w_1\\), and \\(\\partial L / \\partial w_2\\) at \\((w_1 = 1, w_2 = 2)\\).',
      solution:
        'Forward: \\(u = 1(2) + 1 = 3\\), \\(L = 3^2 = \\mathbf{9}\\). Backward: \\(\\bar{u} = 2u = 6\\). Fan-out at \\(w_1\\): \\(\\partial L / \\partial w_1 = \\bar{u}(w_2 + 1) = 6(3) = \\mathbf{18}\\); \\(\\partial L / \\partial w_2 = \\bar{u}(w_1) = 6(1) = \\mathbf{6}\\).',
      rubric: [
        '3 pts: Forward L = 9',
        '4 pts: dL/dw1 = 18 (accumulated across both w1 paths)',
        '3 pts: dL/dw2 = 6',
      ],
    },
    {
      id: 'f7',
      num: 7,
      points: 10,
      topic: 'Attention Scaling & GQA KV-Cache Math (Week 13)',
      prompt:
        'Why does attention scale by \\(1/\\sqrt{d_k}\\)? Also compute per-token and per-request KV-cache VRAM for \\(L=40\\) layers, \\(n_{\\text{kv}}=4\\), \\(d_h=128\\), FP8 KV (1 B/val), and context \\(S=16{,}384\\).',
      solution:
        'Unit-variance \\(q, k\\) have \\(\\text{Var}(q^\\top k) = d_k\\); dividing by \\(\\sqrt{d_k}\\) keeps unit variance so softmax avoids vanishing gradients. KV per token: \\(2 \\times 40 \\times 4 \\times 128 \\times 1 = 40{,}960\\text{ B} = \\mathbf{40\\text{ KiB/token}}\\). Per 16,384-token request: \\(40\\text{ KiB} \\times 16{,}384 = 655{,}360\\text{ KiB} = \\mathbf{0.625\\text{ GiB}}\\).',
      rubric: [
        '4 pts: Var(q^T k) = d_k variance proof',
        '6 pts: 40 KiB/token and 0.625 GiB/request exact',
      ],
    },
    {
      id: 'f8',
      num: 8,
      points: 10,
      topic: 'GPU Roofline & Serving Optimization (Week 13)',
      prompt:
        'Explain why \\(B=1\\) LLM decoding sits on the memory-bandwidth slope of the GPU Roofline while prefill is compute-bound, and name two systems techniques improving decode throughput.',
      solution:
        'Single-token decode loads all model weights + KV cache from HBM to do 1 multiply-add (2 FLOPs) per weight (\\(\\text{AI} \\approx 1\\text{–}4\\) FLOPs/B \\(\\ll\\) GPU ridge), starving tensor cores. Improving decode: (1) <strong>continuous batching + PagedAttention</strong> (reuse loaded weights across requests), (2) <strong>INT4 weight quantization</strong> (cuts weight HBM bytes by &approx;4&times; vs. FP16/BF16).',
      rubric: [
        '5 pts: Arithmetic intensity contrast (prefill GEMM vs. decode GEMV)',
        '5 pts: Two concrete throughput optimizations explained accurately',
      ],
    },
    {
      id: 'f9',
      num: 9,
      points: 10,
      topic: 'Logic, SAT/SMT & Hybrid RAG RRF (Week 14)',
      prompt:
        'With \\(k=60\\), compare RRF scores for Doc X (BM25 #1, Dense #5) vs. Doc Y (BM25 #3, Dense #3), and explain why symbolic SMT/policy guards should gate LLM tool calls.',
      solution:
        '\\(\\text{RRF}(X) = 1/61 + 1/65 \\approx 0.016393 + 0.015385 = \\mathbf{0.031778}\\); \\(\\text{RRF}(Y) = 2/63 \\approx \\mathbf{0.031746}\\) (Doc X wins narrowly). Symbolic SMT/schema policy guards provide deterministic zero-hallucination safety invariants before destructive infra mutations.',
      rubric: [
        '6 pts: Exact RRF(X) = 0.031778 vs RRF(Y) = 0.031746',
        '4 pts: Deterministic symbolic safety boundary rationale',
      ],
    },
    {
      id: 'f10',
      num: 10,
      points: 10,
      topic: 'AI Safety, Drift & Fairness Impossibility (Week 15)',
      prompt:
        'Contrast covariate shift vs. concept drift, summarize the confused-deputy prompt injection risk, and explain why calibration and equal FPR/FNR cannot coexist when group base rates differ.',
      solution:
        'Covariate shift changes \\(P(X)\\) (detected via input PSI/KL), whereas concept drift changes \\(P(Y\\mid X)\\) (invalidating old labels). Indirect prompt injection mixes untrusted logs with privileged system directives. By Chouldechova (2017) / Kleinberg et al. (2016), unequal base rates plus non-zero error prevent satisfying both equal calibration/PPV and equal FPR/FNR simultaneously.',
      rubric: [
        '3 pts: Covariate P(X) vs. Concept P(Y|X) drift distinction',
        '3 pts: Indirect prompt injection / confused deputy risk',
        '4 pts: Calibration vs. error-rate impossibility across differing base rates',
      ],
    },
  ],
};
