import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULTS, LIMITS, PRESETS, STARTING_POINTS, SCENARIO_LABELS, SENSITIVITY, LADDER, qMax, perKg, wPerKg, electricalIn, wasteHeat, fmt, labels } from '../src/tech/laser.js';

test('defaults match the v1 assumptions', () => {
  assert.deepEqual({ ...DEFAULTS }, {
    lr: 0.2, sd: 0.05, c0: 30, q0: 1, doublings: 10, kgPerKw: 10, efficiency: 0.4, target: 5, startYear: 2028, startingPoint: 'base', scenario: 'base',
  });
  assert.deepEqual([...LADDER], [20, 15, 10, 5]);
  assert.deepEqual([...SENSITIVITY.q0], [0.01, 1, 10]);
  assert.ok(LIMITS.q0Min <= 0.01 && LIMITS.q0Max >= 10);
});

test('production presets are MW of optical capacity per year with growth', () => {
  assert.deepEqual(Object.keys(PRESETS), ['conservative', 'base', 'aggressive']);
  assert.deepEqual(['conservative', 'base', 'aggressive'].map((k) => [PRESETS[k].first, PRESETS[k].growth]), [[0.2, 0.3], [2, 0.6], [10, 0.7]]);
  assert.equal(SCENARIO_LABELS.custom, 'Custom');
});

test('starting points set C0 and Q0 together; the default is Base', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(STARTING_POINTS)), {
    narrow: { c0: 100, q0: 0.01 }, base: { c0: 30, q0: 1 }, broad: { c0: 10, q0: 10 },
  });
  assert.equal(STARTING_POINTS[DEFAULTS.startingPoint].c0, DEFAULTS.c0);
  assert.equal(STARTING_POINTS[DEFAULTS.startingPoint].q0, DEFAULTS.q0);
});

test('qMax, $/kg from kg/kW optical, and the waste-heat bridge', () => {
  assert.equal(qMax(1, 12), 4096);
  assert.equal(wPerKg(10), 100);
  assert.equal(perKg(100, wPerKg(10)), 10000);
  assert.equal(electricalIn(0.4), 2.5);
  assert.ok(Math.abs(wasteHeat(0.4) - 1.5) < 1e-12);
  assert.ok(Math.abs(wasteHeat(0.5) - 1) < 1e-12);
});

test('formatters: $/W, $/kg, kW/MW/GW optical capacity, money', () => {
  assert.equal(fmt.cost(100), '$100/W');
  assert.equal(fmt.cost(6.8719), '$6.87/W');
  assert.equal(fmt.perKg(10000), '$10,000/kg');
  assert.equal(fmt.q(0.01), '10 kW');
  assert.equal(fmt.q(1), '1 MW');
  assert.equal(fmt.q(8.61), '8.61 MW');
  assert.equal(fmt.q(1276.5), '1.28 GW');
  assert.equal(fmt.q(4096), '4.1 GW');
  assert.equal(fmt.kw(2.5), '2.5 kW');
  assert.equal(fmt.money(5930), '$5.93B');
  assert.equal(fmt.probability(0.692), '69%');
});

test('labels carry the specific mass', () => {
  assert.equal(labels.y2(10), 'Cost per kg ($/kg, 10 kg/kW)');
  assert.equal(labels.chartTitle(22.5), '· $/W optical left · $/kg right (22.5 kg/kW optical)');
  assert.equal(labels.x, 'Cumulative manufactured optical capacity');
});
