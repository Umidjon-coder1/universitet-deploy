import { test } from 'node:test';
import assert from 'node:assert/strict';
import { darslar, kunBoyicha, haftalikSoat } from './jadval.js';

test('dushanba kuni 2 ta dars bor', () => {
  assert.equal(kunBoyicha(darslar, 'Dushanba').length, 2);
});

test('juma kuni dars yo‘q', () => {
  assert.deepEqual(kunBoyicha(darslar, 'Juma'), []);
});

test('haftalik soat to‘g‘ri hisoblanadi', () => {
  assert.equal(haftalikSoat(darslar), 6.666666666666667);
});
