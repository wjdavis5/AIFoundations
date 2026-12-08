export type AStarMode = 'example1-astar' | 'example1-ucs' | 'p11-inconsistent';

export interface AStarStep {
  step: number;
  popped: string | null;
  closed: string[];
  open: string[];
  gScores: Record<string, number>;
  hScores: Record<string, number>;
  note: string;
  done: boolean;
  path: string[];
  cost: number | null;
}

export interface AStarTraceResult {
  mode: AStarMode;
  nodes: string[];
  edges: Array<{ from: string; to: string; cost: number }>;
  hScores: Record<string, number>;
  steps: AStarStep[];
}

export function traceAStar(mode: AStarMode): AStarTraceResult {
  const isP11 = mode === 'p11-inconsistent';
  const nodes = isP11 ? ['S', 'A', 'B', 'G'] : ['S', 'A', 'B', 'C', 'D', 'G'];
  const edges = isP11
    ? [
        { from: 'S', to: 'A', cost: 1 },
        { from: 'A', to: 'B', cost: 1 },
        { from: 'S', to: 'B', cost: 3 },
        { from: 'B', to: 'G', cost: 10 },
      ]
    : [
        { from: 'S', to: 'A', cost: 2 },
        { from: 'S', to: 'B', cost: 5 },
        { from: 'A', to: 'B', cost: 1 },
        { from: 'A', to: 'C', cost: 4 },
        { from: 'B', to: 'D', cost: 2 },
        { from: 'C', to: 'G', cost: 3 },
        { from: 'D', to: 'G', cost: 4 },
      ];

  const hScores: Record<string, number> = isP11
    ? { S: 10, A: 11, B: 5, G: 0 }
    : mode === 'example1-ucs'
      ? { S: 0, A: 0, B: 0, C: 0, D: 0, G: 0 }
      : { S: 6, A: 5, B: 4, C: 2, D: 3, G: 0 };

  const adj: Record<string, Array<{ to: string; cost: number }>> = {};
  for (const n of nodes) adj[n] = [];
  for (const e of edges) adj[e.from].push({ to: e.to, cost: e.cost });

  const gScores: Record<string, number> = { S: 0 };
  const parent: Record<string, string | null> = { S: null };
  const closed = new Set<string>();
  const pq: Array<{ node: string; g: number; f: number }> = [{ node: 'S', g: 0, f: hScores.S }];

  const steps: AStarStep[] = [
    {
      step: 0,
      popped: null,
      closed: [],
      open: ['S'],
      gScores: { ...gScores },
      hScores: { ...hScores },
      note: 'Initialized priority queue with start node S (g=0).',
      done: false,
      path: [],
      cost: null,
    },
  ];

  const reconstruct = (end: string): string[] => {
    const out: string[] = [];
    let cur: string | null = end;
    while (cur !== null) {
      out.push(cur);
      cur = parent[cur] ?? null;
    }
    return out.reverse();
  };

  while (pq.length > 0) {
    pq.sort((a, b) => (a.f !== b.f ? a.f - b.f : a.node.localeCompare(b.node)));
    const cur = pq.shift()!;
    if (closed.has(cur.node)) continue;
    closed.add(cur.node);

    if (cur.node === 'G') {
      const path = reconstruct('G');
      steps.push({
        step: steps.length,
        popped: 'G',
        closed: Array.from(closed),
        open: Array.from(new Set(pq.filter((x) => !closed.has(x.node)).map((x) => x.node))),
        gScores: { ...gScores },
        hScores: { ...hScores },
        note: isP11
          ? `Goal G popped with cost ${cur.g} (suboptimal! True optimal S->A->B->G = 12 was blocked because B was closed).`
          : `Goal G popped! Optimal path ${path.join(' -> ')} with total latency ${cur.g} ms.`,
        done: true,
        path,
        cost: cur.g,
      });
      break;
    }

    const updates: string[] = [];
    for (const edge of adj[cur.node]) {
      if (closed.has(edge.to)) {
        const candG = cur.g + edge.cost;
        if (candG < (gScores[edge.to] ?? Infinity)) {
          updates.push(`ignored cheaper path to closed ${edge.to} (g=${candG})`);
        }
        continue;
      }
      const ng = cur.g + edge.cost;
      if (ng < (gScores[edge.to] ?? Infinity)) {
        gScores[edge.to] = ng;
        parent[edge.to] = cur.node;
        const nf = ng + hScores[edge.to];
        pq.push({ node: edge.to, g: ng, f: nf });
        updates.push(`push ${edge.to}(g=${ng}, f=${nf})`);
      }
    }

    steps.push({
      step: steps.length,
      popped: cur.node,
      closed: Array.from(closed),
      open: Array.from(new Set(pq.filter((x) => !closed.has(x.node)).map((x) => x.node))),
      gScores: { ...gScores },
      hScores: { ...hScores },
      note: `Popped ${cur.node} (g=${cur.g}, f=${cur.f})${updates.length ? ': ' + updates.join('; ') : ''}.`,
      done: false,
      path: [],
      cost: null,
    });
  }

  return { mode, nodes, edges, hScores, steps };
}

export type CspScenario = 'p12' | 'k8s';

export interface Ac3Step {
  step: number;
  arc: [string, string] | null;
  pruned: string[];
  domains: Record<string, string[]>;
  note: string;
}

export interface Ac3TraceResult {
  scenario: CspScenario;
  vars: string[];
  nodes: string[];
  edges: Array<[string, string]>;
  steps: Ac3Step[];
}

export function traceAc3(scenario: CspScenario): Ac3TraceResult {
  const vars = scenario === 'p12' ? ['P1', 'P2', 'P3'] : ['GPU-Pod', 'Cache-0', 'Cache-1', 'Web-0'];
  const nodes = scenario === 'p12' ? ['N1', 'N2', 'N3'] : ['n1-cpu', 'n2-cpu', 'n3-gpu'];

  const initialDomains: Record<string, string[]> =
    scenario === 'p12'
      ? { P1: ['N1', 'N2'], P2: ['N1', 'N2', 'N3'], P3: ['N1'] }
      : {
          'GPU-Pod': ['n3-gpu'],
          'Cache-0': ['n1-cpu', 'n2-cpu', 'n3-gpu'],
          'Cache-1': ['n1-cpu', 'n2-cpu'],
          'Web-0': ['n1-cpu', 'n2-cpu'],
        };

  const neighbors: Record<string, string[]> =
    scenario === 'p12'
      ? { P1: ['P2', 'P3'], P2: ['P1', 'P3'], P3: ['P1', 'P2'] }
      : {
          'GPU-Pod': ['Cache-0'],
          'Cache-0': ['GPU-Pod', 'Cache-1'],
          'Cache-1': ['Cache-0', 'Web-0'],
          'Web-0': ['Cache-1'],
        };

  const edges: Array<[string, string]> = [];
  const seenEdges = new Set<string>();
  for (const xi of vars) {
    for (const xj of neighbors[xi]) {
      const key = xi < xj ? `${xi}|${xj}` : `${xj}|${xi}`;
      if (!seenEdges.has(key)) {
        seenEdges.add(key);
        edges.push(xi < xj ? [xi, xj] : [xj, xi]);
      }
    }
  }

  const domains: Record<string, string[]> = {};
  for (const v of vars) domains[v] = [...initialDomains[v]];

  const cloneDomains = (): Record<string, string[]> => {
    const c: Record<string, string[]> = {};
    for (const k of vars) c[k] = [...domains[k]];
    return c;
  };

  const queue: Array<[string, string]> = [];
  for (const xi of vars) {
    for (const xj of neighbors[xi]) queue.push([xi, xj]);
  }

  const steps: Ac3Step[] = [
    {
      step: 0,
      arc: null,
      pruned: [],
      domains: cloneDomains(),
      note: 'Initial pod-to-node domains after node taints & tolerations.',
    },
  ];

  while (queue.length > 0) {
    const [xi, xj] = queue.shift()!;
    const kept: string[] = [];
    const pruned: string[] = [];
    for (const x of domains[xi]) {
      const supported = domains[xj].some((y) => x !== y);
      if (supported) kept.push(x);
      else pruned.push(x);
    }
    if (pruned.length > 0) {
      domains[xi] = kept;
      for (const xk of neighbors[xi]) {
        if (xk !== xj) queue.push([xk, xi]);
      }
      steps.push({
        step: steps.length,
        arc: [xi, xj],
        pruned,
        domains: cloneDomains(),
        note:
          kept.length === 0
            ? `WIPEOUT on (${xi}, ${xj}): D(${xi}) became empty — CSP is unsatisfiable.`
            : `Revise (${xi}, ${xj}): pruned [${pruned.join(', ')}] -> D(${xi}) = {${kept.join(', ')}}.`,
      });
      if (kept.length === 0) break;
    }
  }

  return { scenario, vars, nodes, edges, steps };
}

export interface MdpIteration {
  k: number;
  vH: number;
  vD: number;
  qWaitD: number;
  qScaleD: number;
  bestActionD: 'Wait' | 'ScaleUp';
}

export interface MdpAutoscalerResult {
  gamma: number;
  iterations: MdpIteration[];
  exactFixedPoint: { vH: number; vD: number; bestActionD: 'Wait' | 'ScaleUp' } | null;
}

export function runMdpAutoscaler(
  gamma: number,
  waitDegradedReward: number,
  scaleReward: number,
  iterationsCount = 25
): MdpAutoscalerResult {
  const g = Math.min(0.98, Math.max(0, gamma));
  const iterations: MdpIteration[] = [
    { k: 0, vH: 0, vD: 0, qWaitD: waitDegradedReward, qScaleD: scaleReward, bestActionD: scaleReward >= waitDegradedReward ? 'ScaleUp' : 'Wait' },
  ];

  let vH = 0;
  let vD = 0;
  for (let k = 1; k <= iterationsCount; k++) {
    const nextVH = 10 + g * (0.8 * vH + 0.2 * vD);
    const qWait = waitDegradedReward + g * (0.1 * vH + 0.9 * vD);
    const qScale = scaleReward + g * (0.8 * vH + 0.2 * vD);
    const bestActionD: 'Wait' | 'ScaleUp' = qScale >= qWait ? 'ScaleUp' : 'Wait';
    const nextVD = Math.max(qWait, qScale);
    vH = nextVH;
    vD = nextVD;
    iterations.push({ k, vH, vD, qWaitD: qWait, qScaleD: qScale, bestActionD });
  }

  // Closed-form exact fixed point by solving policy-induced 2x2 systems and checking Bellman optimality
  const v1H = (10 - 0.2 * g * (10 - scaleReward)) / (1 - g);
  const v1D = v1H - (10 - scaleReward);
  const q1WaitD = waitDegradedReward + g * (0.1 * v1H + 0.9 * v1D);

  const det = (1 - g) * (1 - 0.7 * g);
  const v2H = (10 * (1 - 0.9 * g) + 0.2 * g * waitDegradedReward) / det;
  const v2D = ((1 - 0.8 * g) * waitDegradedReward + g) / det;

  const useScale = v1D >= q1WaitD - 1e-12;
  const vhExact = useScale ? v1H : v2H;
  const vdExact = useScale ? v1D : v2D;

  return {
    gamma: g,
    iterations,
    exactFixedPoint: {
      vH: vhExact,
      vD: vdExact,
      bestActionD: useScale ? 'ScaleUp' : 'Wait',
    },
  };
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface TemporalFilterResult {
  exact: number[];
  particleFilter: number[];
  mae: number;
}

export function runHmmAndParticleFilter(
  obsSeq: number[],
  nParticles = 1000,
  seed = 201
): TemporalFilterResult {
  const n = Math.min(5000, Math.max(50, Math.round(Number.isFinite(nParticles) ? nParticles : 1000)));
  const pInitDeg = 0.1;
  const transOkOk = 0.9;
  const transDegDeg = 0.8;
  const emitOkSpike = 0.1;
  const emitDegSpike = 0.8;

  // Exact forward filter
  let bOk = 1 - pInitDeg;
  let bDeg = pInitDeg;
  const exact: number[] = [];
  for (let t = 0; t < obsSeq.length; t++) {
    if (t > 0) {
      const nextOk = bOk * transOkOk + bDeg * (1 - transDegDeg);
      const nextDeg = bOk * (1 - transOkOk) + bDeg * transDegDeg;
      bOk = nextOk;
      bDeg = nextDeg;
    }
    const obs = obsSeq[t] === 1 ? 1 : 0;
    const eOk = obs === 1 ? emitOkSpike : 1 - emitOkSpike;
    const eDeg = obs === 1 ? emitDegSpike : 1 - emitDegSpike;
    const uOk = bOk * eOk;
    const uDeg = bDeg * eDeg;
    const z = uOk + uDeg;
    bOk = uOk / z;
    bDeg = uDeg / z;
    exact.push(bDeg);
  }

  // Particle filter (systematic resampling)
  const rng = mulberry32(seed);
  let particles = Array.from({ length: n }, () => (rng() < pInitDeg ? 1 : 0));
  const particleFilter: number[] = [];

  for (let t = 0; t < obsSeq.length; t++) {
    if (t > 0) {
      particles = particles.map((s) =>
        s === 0 ? (rng() < transOkOk ? 0 : 1) : rng() < transDegDeg ? 1 : 0
      );
    }
    const obs = obsSeq[t] === 1 ? 1 : 0;
    const eOk = obs === 1 ? emitOkSpike : 1 - emitOkSpike;
    const eDeg = obs === 1 ? emitDegSpike : 1 - emitDegSpike;
    let weights = particles.map((s) => (s === 1 ? eDeg : eOk));
    let totalW = 0;
    let degW = 0;
    for (let i = 0; i < n; i++) {
      totalW += weights[i];
      if (particles[i] === 1) degW += weights[i];
    }
    if (totalW <= 0) {
      weights = Array.from({ length: n }, () => 1);
      totalW = n;
      degW = particles.reduce((acc, s) => acc + (s === 1 ? 1 : 0), 0);
    }
    particleFilter.push(degW / totalW);

    const stepSize = totalW / n;
    const u0 = rng() * stepSize;
    const resampled: number[] = [];
    let cum = weights[0];
    let idx = 0;
    for (let m = 0; m < n; m++) {
      const target = u0 + m * stepSize;
      while (target > cum && idx < n - 1) {
        idx++;
        cum += weights[idx];
      }
      resampled.push(particles[idx]);
    }
    particles = resampled;
  }

  const mae =
    exact.length > 0
      ? exact.reduce((acc, v, i) => acc + Math.abs(v - particleFilter[i]), 0) / exact.length
      : 0;

  return { exact, particleFilter, mae };
}

export interface OptimizerResult {
  lr: number;
  kappa: number;
  stabilityLimit: number;
  sgd: Array<{ x: number; y: number; loss: number }>;
  momentum: Array<{ x: number; y: number; loss: number }>;
  adamw: Array<{ x: number; y: number; loss: number }>;
  sgdDiverged: boolean;
}

export function simulateOptimizers(lr: number, kappa: number, steps = 25): OptimizerResult {
  const eta = Math.min(0.8, Math.max(0.01, lr));
  const kap = Math.min(25, Math.max(1, kappa));
  const lossFn = (x: number, y: number) => 0.5 * (x * x + kap * y * y);

  let sx = 3.5;
  let sy = 3.0;
  const sgd = [{ x: sx, y: sy, loss: lossFn(sx, sy) }];
  let sgdDiverged = eta > 2.0 / kap + 1e-9;

  let mx = 3.5;
  let my = 3.0;
  let vx = 0;
  let vy = 0;
  const momentum = [{ x: mx, y: my, loss: lossFn(mx, my) }];

  let ax = 3.5;
  let ay = 3.0;
  let m1x = 0;
  let m1y = 0;
  let v2x = 0;
  let v2y = 0;
  const adamw = [{ x: ax, y: ay, loss: lossFn(ax, ay) }];

  for (let t = 1; t <= steps; t++) {
    // SGD
    const sgx = sx;
    const sgy = kap * sy;
    sx = sx - eta * sgx;
    sy = sy - eta * sgy;
    if (!Number.isFinite(sx) || !Number.isFinite(sy) || Math.abs(sx) > 50 || Math.abs(sy) > 50) {
      sgdDiverged = true;
      sx = Math.max(-50, Math.min(50, sx));
      sy = Math.max(-50, Math.min(50, sy));
    }
    sgd.push({ x: sx, y: sy, loss: lossFn(sx, sy) });

    // Heavy-ball Momentum (beta = 0.85)
    vx = 0.85 * vx + mx;
    vy = 0.85 * vy + kap * my;
    mx = Math.max(-50, Math.min(50, mx - eta * vx));
    my = Math.max(-50, Math.min(50, my - eta * vy));
    momentum.push({ x: mx, y: my, loss: lossFn(mx, my) });

    // AdamW (decoupled wd = 0.01)
    const agx = ax;
    const agy = kap * ay;
    m1x = 0.9 * m1x + 0.1 * agx;
    m1y = 0.9 * m1y + 0.1 * agy;
    v2x = 0.999 * v2x + 0.001 * agx * agx;
    v2y = 0.999 * v2y + 0.001 * agy * agy;
    const mhX = m1x / (1 - Math.pow(0.9, t));
    const mhY = m1y / (1 - Math.pow(0.9, t));
    const vhX = v2x / (1 - Math.pow(0.999, t));
    const vhY = v2y / (1 - Math.pow(0.999, t));
    ax = ax - eta * (mhX / (Math.sqrt(vhX) + 1e-8) + 0.01 * ax);
    ay = ay - eta * (mhY / (Math.sqrt(vhY) + 1e-8) + 0.01 * ay);
    adamw.push({ x: ax, y: ay, loss: lossFn(ax, ay) });
  }

  return {
    lr: eta,
    kappa: kap,
    stabilityLimit: 2.0 / kap,
    sgd,
    momentum,
    adamw,
    sgdDiverged,
  };
}

export interface AttentionResult {
  rawScores: number[][];
  maskedScores: number[][];
  weights: number[][];
  output: number[][];
}

export function computeCausalAttention(
  q: number[][],
  k: number[][],
  v: number[][],
  causal = true,
  scaled = true
): AttentionResult {
  const tQ = q.length;
  const tK = k.length;
  const dk = q[0].length;
  const dv = v[0].length;
  const divisor = scaled ? Math.sqrt(dk) : 1.0;

  const rawScores: number[][] = Array.from({ length: tQ }, (_, i) =>
    Array.from({ length: tK }, (_, j) => {
      let dot = 0;
      for (let d = 0; d < dk; d++) dot += q[i][d] * k[j][d];
      return dot / divisor;
    })
  );

  const maskedScores: number[][] = rawScores.map((row, i) =>
    row.map((val, j) => (causal && j > i ? -Infinity : val))
  );

  const weights: number[][] = maskedScores.map((row) => {
    const finiteMax = Math.max(...row.filter((x) => Number.isFinite(x)));
    const exps = row.map((x) => (Number.isFinite(x) ? Math.exp(x - finiteMax) : 0));
    const sumExp = exps.reduce((a, b) => a + b, 0);
    return exps.map((e) => (sumExp > 0 ? e / sumExp : 0));
  });

  const output: number[][] = weights.map((wRow) =>
    Array.from({ length: dv }, (_, c) =>
      wRow.reduce((acc, w, j) => acc + w * v[j][c], 0)
    )
  );

  return { rawScores, maskedScores, weights, output };
}

export interface KvRooflineParams {
  vramGib: number;
  weightsGib: number;
  overheadGib: number;
  layers: number;
  kvHeads: number;
  headDim: number;
  seqLen: number;
  bytesPerVal: number;
  weightBytesPerParam?: number;
  activationBytesPerVal?: number;
  hiddenDim?: number;
}

export interface KvRooflineResult {
  bytesPerToken: number;
  kibPerToken: number;
  gibPerRequest: number;
  availGib: number;
  maxBatch: number;
  pagedBlocksPerReq: number;
  decodeAiFlopsPerByte: number;
  prefillAiFlopsPerByte: number;
}

export function computeKvRoofline(p: KvRooflineParams): KvRooflineResult {
  const bytesPerToken = 2 * p.layers * p.kvHeads * p.headDim * p.bytesPerVal;
  const kibPerToken = bytesPerToken / 1024;
  const gibPerRequest = (bytesPerToken * p.seqLen) / 1024 ** 3;
  const availGib = Math.max(0, p.vramGib - p.weightsGib - p.overheadGib);
  const maxBatch = gibPerRequest > 0 ? Math.floor(availGib / gibPerRequest) : 0;
  const pagedBlocksPerReq = Math.ceil(p.seqLen / 16);

  // Linear projection W (d_model x d_model) roofline:
  // Decode (B=1) loads each weight once for 2 FLOPs -> AI = 2 / b_w FLOP/B (1 FP16, 2 FP8, 4 INT4)
  // Prefill (S tokens) loads weights (b_w * d^2) + reads/writes activations (2 * b_a * S * d)
  const wBytes = Math.max(0.5, p.weightBytesPerParam ?? 0.5);
  const aBytes = Math.max(0.5, p.activationBytesPerVal ?? 2);
  const dModel = Math.max(256, p.hiddenDim ?? 4096);
  const decodeAiFlopsPerByte = Number((2.0 / wBytes).toFixed(2));
  const prefillAiFlopsPerByte = Math.round(
    (2 * p.seqLen * dModel) / (wBytes * dModel + 2 * aBytes * p.seqLen)
  );

  return {
    bytesPerToken,
    kibPerToken,
    gibPerRequest,
    availGib,
    maxBatch,
    pagedBlocksPerReq,
    decodeAiFlopsPerByte,
    prefillAiFlopsPerByte,
  };
}
