import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initialState, pressKey, formatNumber } from '../expo-calculator/calculator.mjs';

const cases = [
  ['12×3=', '36'],
  ['9÷0=', 'Деление на ноль'],
  ['0.1+0.2=', '0,3'],
  ['5+2==', '9'],
  ['50%', '0,5'],
  ['8−3=', '5'],
  ['9÷0=AC', '0'],
];

for (const [input, expected] of cases) {
  test(input, () => {
    const keys = input.match(/AC|./gu);
    const state = keys.reduce(pressKey, initialState);
    assert.equal(state.error || formatNumber(state.display), expected);
    if (input.endsWith('AC')) assert.deepEqual(state, initialState);
  });
}
