import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rand, pick, shuffle } from '../../js/util.js';

test('rand stays within its inclusive bounds', () => {
  const seen = new Set();
  for (let i = 0; i < 500; i++) { const n = rand(2, 5); assert.ok(n >= 2 && n <= 5 && Number.isInteger(n)); seen.add(n); }
  assert.equal(seen.size, 4);
});

test('pick returns an element of the array', () => {
  const a = ['x', 'y', 'z'];
  for (let i = 0; i < 50; i++) assert.ok(a.includes(pick(a)));
});

test('shuffle keeps every element and leaves the input alone', () => {
  const a = [1, 2, 3, 4, 5, 6];
  const s = shuffle(a);
  assert.deepEqual([...s].sort(), a);
  assert.deepEqual(a, [1, 2, 3, 4, 5, 6]);
});
