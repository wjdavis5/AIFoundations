import assert from 'node:assert/strict';
import {
  computeCausalAttention,
  computeKvRoofline,
  runHmmAndParticleFilter,
  runMdpAutoscaler,
  simulateOptimizers,
  traceAStar,
  traceAc3,
} from '../src/lib/simulators.ts';

// 1. A* & P1.1 Inconsistent heuristic check
const ex1 = traceAStar('example1-astar');
const lastEx1 = ex1.steps[ex1.steps.length - 1];
assert.equal(lastEx1.done, true);
assert.equal(lastEx1.cost, 9);

const p11 = traceAStar('p11-inconsistent');
const lastP11 = p11.steps[p11.steps.length - 1];
assert.equal(lastP11.cost, 13);

// 2. AC-3 P1.2
const ac3Res = traceAc3('p12');
const lastAc3 = ac3Res.steps[ac3Res.steps.length - 1];
assert.deepEqual(lastAc3.domains.P1, ['N2']);
assert.deepEqual(lastAc3.domains.P2, ['N3']);
assert.deepEqual(lastAc3.domains.P3, ['N1']);

// 3. MDP Example 2 fixed point & closed-form high-gamma accuracy
const mdp = runMdpAutoscaler(0.9, -5, -2, 25);
assert.ok(Math.abs(mdp.iterations[2].vH - 16.84) < 1e-6);
assert.ok(Math.abs(mdp.iterations[2].vD - 4.84) < 1e-6);
assert.ok(Math.abs(mdp.exactFixedPoint.vH - 78.4) < 1e-9);
assert.ok(Math.abs(mdp.exactFixedPoint.vD - 66.4) < 1e-9);
assert.equal(mdp.exactFixedPoint.bestActionD, 'ScaleUp');

const mdpHighGamma = runMdpAutoscaler(0.98, -5, -2, 25);
assert.ok(Math.abs(mdpHighGamma.exactFixedPoint.vH - 382.4) < 1e-9);
assert.ok(Math.abs(mdpHighGamma.exactFixedPoint.vD - 370.4) < 1e-9);

const mdpMyopic = runMdpAutoscaler(0, -5, -2, 5);
assert.equal(mdpMyopic.gamma, 0);
assert.equal(mdpMyopic.exactFixedPoint.vH, 10);
assert.equal(mdpMyopic.exactFixedPoint.vD, -2);

// 4. HMM & Particle Filter (exact P3.2 rational 584/681 at t=2 + MAE < 0.05)
const tf = runHmmAndParticleFilter([1, 1, 0, 1, 1, 1, 0, 0, 0, 1], 2000, 201);
assert.ok(Math.abs(tf.exact[1] - 584 / 681) < 1e-9);
assert.ok(tf.mae < 0.05, `Expected ParticleFilter MAE < 0.05, got ${tf.mae}`);

// 5. Optimizer divergence threshold 2 / kappa (including near-threshold eta = 0.21 > 0.20)
const optDiverge = simulateOptimizers(0.25, 10, 20); // 0.25 > 2/10 = 0.20
assert.equal(optDiverge.sgdDiverged, true);
const optNearThreshold = simulateOptimizers(0.21, 10, 25); // 0.21 > 2/10 = 0.20
assert.equal(optNearThreshold.sgdDiverged, true);
const optStable = simulateOptimizers(0.15, 10, 20); // 0.15 < 0.20
assert.equal(optStable.sgdDiverged, false);

// 6. Causal Attention Example 5
const attn = computeCausalAttention(
  [
    [1, 0, 1, 0],
    [0, 2, 0, 2],
  ],
  [
    [1, 0, 1, 0],
    [1, 1, 1, 1],
  ],
  [
    [2, 0],
    [0, 4],
  ],
  true,
  true
);
assert.deepEqual(attn.output[0], [2, 0]);
assert.ok(Math.abs(attn.weights[1][0] - 0.1192029) < 1e-5);
assert.ok(Math.abs(attn.weights[1][1] - 0.8807971) < 1e-5);
assert.ok(Math.abs(attn.output[1][0] - 0.2384058) < 1e-5);
assert.ok(Math.abs(attn.output[1][1] - 3.5231883) < 1e-5);

// 7. KV-Cache Roofline P5.1 + weight-precision roofline separation
const kvFp16 = computeKvRoofline({
  vramGib: 24,
  weightsGib: 5,
  overheadGib: 3,
  layers: 32,
  kvHeads: 8,
  headDim: 128,
  seqLen: 8192,
  bytesPerVal: 2,
  weightBytesPerParam: 0.5,
});
assert.equal(kvFp16.kibPerToken, 128);
assert.equal(kvFp16.gibPerRequest, 1);
assert.equal(kvFp16.maxBatch, 16);
assert.equal(kvFp16.pagedBlocksPerReq, 512);
assert.equal(kvFp16.decodeAiFlopsPerByte, 4);
assert.equal(kvFp16.prefillAiFlopsPerByte, 1928);

const kvInt4 = computeKvRoofline({
  vramGib: 24,
  weightsGib: 5,
  overheadGib: 3,
  layers: 32,
  kvHeads: 8,
  headDim: 128,
  seqLen: 8192,
  bytesPerVal: 0.5,
  weightBytesPerParam: 2,
});
assert.equal(kvInt4.kibPerToken, 32);
assert.equal(kvInt4.maxBatch, 64);
assert.equal(kvInt4.decodeAiFlopsPerByte, 1);

const kvFp8Weights = computeKvRoofline({
  vramGib: 24,
  weightsGib: 5,
  overheadGib: 3,
  layers: 32,
  kvHeads: 8,
  headDim: 128,
  seqLen: 8192,
  bytesPerVal: 1,
  weightBytesPerParam: 1,
});
assert.equal(kvFp8Weights.decodeAiFlopsPerByte, 2);

console.log('All 7 interactive simulator engines verified against mathematical references.');
