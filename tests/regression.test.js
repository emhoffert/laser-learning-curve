// Pins the default results so later changes can't move them silently.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { costAt, solveTarget, costAboveTarget } from '../src/core/learning.js';
import { milestoneRows } from '../src/core/cadence.js';
import { simulateUncertainty } from '../src/core/montecarlo.js';
import { DEFAULTS, PRESETS, LADDER, qMax, perKg, wPerKg, fmt } from '../src/tech/laser.js';

const model = { c0: DEFAULTS.c0, q0: DEFAULTS.q0, lr: DEFAULTS.lr };
const QMAX = qMax(DEFAULTS.q0, DEFAULTS.doublings);
const wpk = wPerKg(DEFAULTS.kgPerKw);

test('default headline numbers', () => {
  const end = costAt(QMAX, model);
  assert.equal(fmt.q(QMAX), '1.02 GW');
  assert.equal(fmt.cost(end), '$3.22/W');
  assert.equal(fmt.perKg(perKg(end, wpk)), '$322/kg');
  assert.equal(fmt.percent(1 - end / DEFAULTS.c0), '89.3%');
  assert.equal(fmt.perKg(perKg(DEFAULTS.c0, wpk)), '$3,000/kg');
});

test('default target, additional production and cost above target', () => {
  const { status, q } = solveTarget(model, DEFAULTS.target);
  assert.equal(status, 'reached');
  assert.equal(fmt.q(q), '261 MW');
  assert.equal(fmt.q(q - DEFAULTS.q0), '260 MW');
  assert.equal(fmt.money(costAboveTarget(model, DEFAULTS.target, q)), '$581.07M');
});

test('default milestone rows under each scenario', () => {
  const rows = (k) => milestoneRows({ model, cadence: PRESETS[k], startYear: 2028, qMax: QMAX, ladder: LADDER, target: DEFAULTS.target });
  assert.deepEqual(rows('base').map((r) => [fmt.cost(r.value), fmt.q(r.q), r.date, r.isTarget]), [
    ['$20/W', '3.52 MW', 'early 2029', false],
    ['$15/W', '8.61 MW', 'mid 2030', false],
    ['$10/W', '30.3 MW', 'late 2032', false],
    ['$5/W', '261 MW', 'early 2037', true],
  ]);
  assert.equal(rows('conservative').at(-1).date, 'late 2050');
  assert.equal(rows('aggressive').at(-1).date, 'mid 2033');
});

test('default probability of $5/W within 1.02 GW (seeded simulation)', () => {
  const { probability } = simulateUncertainty({ ...model, mean: DEFAULTS.lr, sd: DEFAULTS.sd, qs: [DEFAULTS.q0, QMAX], qMax: QMAX, target: DEFAULTS.target });
  assert.equal(probability, 0.7637);
  assert.equal(fmt.probability(probability), '76%');
});
