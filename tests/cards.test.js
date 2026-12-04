import { test } from 'node:test';
import assert from 'node:assert/strict';
import { milestoneStrip, whenCard, sureCard, cadenceSummary, toggleOpen, cardState } from '../src/ui/cards.js';
import { solveTarget, costAt } from '../src/core/learning.js';

const model = { c0: 30, q0: 1, lr: 0.2 };
const strip = (m, target = 5) => milestoneStrip({ model: m, qMax: 1024, finalCost: costAt(1024, m), target });

test('default strip text', () => {
  assert.equal(strip(model), 'From $30/W at 1 MW · $5/W by 261 MW · 89.3% lower by 1.02 GW');
});

test('strip at 0%, beyond the search limit, and met at the start', () => {
  assert.equal(strip({ ...model, lr: 0 }), 'From $30/W at 1 MW · $5/W never reached at a 0% learning rate · 0.0% lower by 1.02 GW');
  assert.match(strip({ ...model, lr: 0.001 }, 0.1), /\$0\.1\/W not reached within 1,000,000 GW/);
  assert.match(strip(model, 40), /\$40\/W met at the start/);
});

test('when card with a date', () => {
  assert.deepEqual(whenCard({ result: solveTarget(model, 5), target: 5, date: 'early 2037' }), {
    label: 'When · $5/W', value: 'early 2037', sub: 'at 261 MW',
  });
});

test('when card met at start, unreachable and beyond the limit', () => {
  assert.deepEqual(whenCard({ result: solveTarget(model, 40), target: 40, date: 'early 2028' }), {
    label: 'When · $40/W', value: 'early 2028', sub: 'met at start (1 MW)',
  });
  assert.deepEqual(whenCard({ result: solveTarget({ ...model, lr: 0 }, 10), target: 10, date: null }), {
    label: 'When · $10/W', value: 'Unreachable', sub: 'cost never falls at 0%',
  });
  assert.deepEqual(whenCard({ result: solveTarget({ ...model, lr: 0.001 }, 0.1), target: 0.1, date: null }), {
    label: 'When · $0.1/W', value: 'Not reached', sub: 'within 1,000,000 GW',
  });
});

test('sure card: bands only, probability, and certainty at or above c0', () => {
  assert.deepEqual(sureCard({ whenOn: false, probability: null, target: 5, c0: 30, qMax: 1024 }), {
    label: 'How sure', value: 'Bands on chart', sub: 'Add When? for a probability',
  });
  assert.deepEqual(sureCard({ whenOn: true, probability: 0.7637, target: 5, c0: 30, qMax: 1024 }), {
    label: 'How sure', value: '76%', sub: 'chance by 1.02 GW',
  });
  assert.equal(sureCard({ whenOn: true, probability: 1, target: 40, c0: 30, qMax: 1024 }).value, '100%');
});

test('production summary, open toggling, card state', () => {
  assert.equal(cadenceSummary('base', 2028), 'Base production · from 2028');
  assert.equal(toggleOpen(null, 'when'), 'when');
  assert.equal(toggleOpen('when', 'when'), null);
  assert.equal(cardState({ active: true, error: true }), 'error');
});
