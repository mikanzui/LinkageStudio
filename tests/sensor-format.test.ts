import assert from 'node:assert/strict';
import test from 'node:test';
import { formatSensorForce } from '../src/core/sensor-reading';

for (const [value, display] of [
  [0, '0'], [-0, '0'], [250, '250'], [12.34, '12.3'], [-12.34, '-12.3'],
  [1.01, '1'], [.049, '~0'], [-.049, '~0'], [Number.MIN_VALUE, '~0'], [.05, '0.1'],
  [999.99, '1K'], [1234.567, '1.2K'], [-1234.567, '-1.2K'], [1234567, '1.2M'],
  [1.25e9, '1.3B'], [1e12, '1T+'], [-1e12, '-1T+'], [Number.MAX_VALUE, '1T+'],
  [null, '--'], [undefined, '--'], [NaN, '--'], [Infinity, '--'],
] as const) test(`force display ${String(value)} is ${display}`, () => {
  assert.equal(formatSensorForce(value), display);
  assert(display.length <= 7);
});
