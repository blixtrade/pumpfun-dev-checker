import test from 'node:test';
import assert from 'node:assert/strict';
import { view } from '../index.js';

test('missing history and trades are unknown, not a negative sale report', () => {
  for (const data of [{ mint: 'ABC' }, { creator: null, trades: null }, { creator: {}, trades: {} }]) {
    const text = view(data);
    assert.doesNotMatch(text, /undefined|null|NaN/);
    assert.match(text, /Track: +- coins launched, - graduated \(-\)/);
    assert.match(text, /Dev sold: +-\n/);
  }
});

test('keeps zero counts, a zero graduation rate and a known sale status', () => {
  const creator = { creator: 'Alice', launches: 0, graduations: 0, graduation_rate_pct: 0 };
  const text = view({ creator, trades: { creator_sold: false } });
  assert.match(text, /0 coins launched, 0 graduated \(0%\)/);
  assert.match(text, /Dev sold: +no\n/);
  assert.match(view({ creator, trades: { creator_sold: true } }), /Dev sold: +YES\n/);
});

test('can show partial history without a percentage', () => {
  const text = view({ creator: { creator: 'Alice', launches: 2, graduations: null } });
  assert.match(text, /Dev: +Alice\n/);
  assert.match(text, /2 coins launched, - graduated \(-\)/);
});


test('view shows a friendly message with no creator trades', () => { const out = view({ creator: {}, trades: { bought_sol: 0, sold_sol: 0, creator_sold: false, trades: [] } }); assert.ok(out.includes('No creator trades recorded for this coin.')); });
