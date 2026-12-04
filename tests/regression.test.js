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
  assert.equal(fmt.q(QMAX), '4.1 GW');
  assert.equal(fmt.cost(end), '$6.87/W');
  assert.equal(fmt.perKg(perKg(end, wpk)), '$687/kg');
  assert.equal(fmt.percent(1 - end / DEFAULTS.c0), '93.1%');
  assert.equal(fmt.perKg(perKg(DEFAULTS.c0, wpk)), '$10,000/kg');
});

test('default target, additional production and cost above target', () => {
  const { status, q } = solveTarget(model, DEFAULTS.target);
  assert.equal(status, 'reached');
  assert.equal(fmt.q(q), '1.28 GW');
  assert.equal(fmt.q(q - DEFAULTS.q0), '1.28 GW');
  assert.equal(fmt.money(costAboveTarget(model, DEFAULTS.target, q)), '$5.93B');
});

test('default milestone rows under each scenario', () => {
  const rows = (k) => milestoneRows({ model, cadence: PRESETS[k], startYear: 2028, qMax: QMAX, ladder: LADDER, target: DEFAULTS.target });
  assert.deepEqual(rows('base').map((r) => [fmt.cost(r.value), fmt.q(r.q), r.date, r.isTarget]), [
    ['$50/W', '8.61 MW', 'early 2033', false],
    ['$30/W', '42.1 MW', 'early 2037', false],
    ['$20/W', '148 MW', 'early 2040', false],
    ['$10/W', '1.28 GW', 'mid 2045', true],
  ]);
  assert.equal(rows('conservative').at(-1).date, 'mid 2059');
  assert.equal(rows('aggressive').at(-1).date, 'mid 2038');
});

test('default probability of $10/W within 4.1 GW (seeded simulation)', () => {
  const { probability } = simulateUncertainty({ ...model, mean: DEFAULTS.lr, sd: DEFAULTS.sd, qs: [DEFAULTS.q0, QMAX], qMax: QMAX, target: DEFAULTS.target });
  assert.equal(probability, 0.692);
  assert.equal(fmt.probability(probability), '69%');
});
