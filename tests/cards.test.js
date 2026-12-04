import { test } from 'node:test';
import assert from 'node:assert/strict';
import { milestoneStrip, whenCard, sureCard, cadenceSummary, toggleOpen, cardState } from '../src/ui/cards.js';
import { solveTarget, costAt } from '../src/core/learning.js';

const model = { c0: 100, q0: 1, lr: 0.2 };
const strip = (m, target = 10) => milestoneStrip({ model: m, qMax: 4096, finalCost: costAt(4096, m), target });

test('default strip text', () => {
  assert.equal(strip(model), 'From $100/W at 1 MW · $10/W by 1.28 GW · 93.1% lower by 4.1 GW');
});

test('strip at 0%, beyond the search limit, and met at the start', () => {
  assert.equal(strip({ ...model, lr: 0 }), 'From $100/W at 1 MW · $10/W never reached at a 0% learning rate · 0.0% lower by 4.1 GW');
  assert.match(strip({ ...model, lr: 0.001 }, 0.1), /\$0\.1\/W not reached within 1,000,000 GW/);
  assert.match(strip(model, 120), /\$120\/W met at the start/);
});

test('when card with a date', () => {
  assert.deepEqual(whenCard({ result: solveTarget(model, 10), target: 10, date: 'mid 2045' }), {
    label: 'When · $10/W', value: 'mid 2045', sub: 'at 1.28 GW',
  });
});

test('when card met at start, unreachable and beyond the limit', () => {
  assert.deepEqual(whenCard({ result: solveTarget(model, 120), target: 120, date: 'early 2028' }), {
    label: 'When · $120/W', value: 'early 2028', sub: 'met at start (1 MW)',
  });
  assert.deepEqual(whenCard({ result: solveTarget({ ...model, lr: 0 }, 10), target: 10, date: null }), {
    label: 'When · $10/W', value: 'Unreachable', sub: 'cost never falls at 0%',
  });
  assert.deepEqual(whenCard({ result: solveTarget({ ...model, lr: 0.001 }, 0.1), target: 0.1, date: null }), {
    label: 'When · $0.1/W', value: 'Not reached', sub: 'within 1,000,000 GW',
  });
});

test('sure card: bands only, probability, and certainty at or above c0', () => {
  assert.deepEqual(sureCard({ whenOn: false, probability: null, target: 10, c0: 100, qMax: 4096 }), {
    label: 'How sure', value: 'Bands on chart', sub: 'Add When? for a probability',
  });
  assert.deepEqual(sureCard({ whenOn: true, probability: 0.692, target: 10, c0: 100, qMax: 4096 }), {
    label: 'How sure', value: '69%', sub: 'chance by 4.1 GW',
  });
  assert.equal(sureCard({ whenOn: true, probability: 1, target: 120, c0: 100, qMax: 4096 }).value, '100%');
});

test('production summary, open toggling, card state', () => {
  assert.equal(cadenceSummary('base', 2028), 'Base production · from 2028');
  assert.equal(toggleOpen(null, 'when'), 'when');
  assert.equal(toggleOpen('when', 'when'), null);
  assert.equal(cardState({ active: true, error: true }), 'error');
});
