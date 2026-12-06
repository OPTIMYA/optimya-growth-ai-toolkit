import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { transform } from '../src/core.js';

const example = readFileSync(new URL('../examples/campaigns.json', import.meta.url), 'utf8');

test('calculates conversion and CPA and handles an undefined CPA', () => {
  const report = transform(example);
  assert.match(report, /Synthetic search \| 100 \| 5 \| 5\.00% \| 12500 \| 2500\.00 \| USD/);
  assert.match(report, /Synthetic email \| 20 \| 0 \| 0\.00% \| 0 \| — \| USD/);
});

test('rejects conversions greater than visits', () => {
  assert.throws(() => transform(example.replace('"conversions": 5', '"conversions": 101')), /Invalid campaign/);
});
