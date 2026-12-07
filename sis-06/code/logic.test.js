
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSeats } from './logic.js';

const cases = [
  ['T1 normal request', 2, 10, true, 'available', true],
  ['T2 lower boundary', 1, 1, true, 'available', true],
  ['T3 upper boundary', 4, 4, true, 'available', true],
  ['T4 invalid request', 0, 10, true, 'invalid_request', false],
  ['T5 invalid capacity', 2, -1, true, 'invalid_capacity', false],
  ['T6 event closed', 2, 10, false, 'event_closed', false],
  ['T7 insufficient seats', 3, 2, true, 'insufficient_seats', false]
];

for (const [name, requested, remaining, open, reason, available] of cases) {
  test(name, () => {
    const result = checkSeats(requested, remaining, open);

    assert.equal(result.reasonCode, reason);
    assert.equal(result.isAvailable, available);
  });
}

test('T8 repeated check does not change seats', () => {
  const remainingSeats = 3;

  const first = checkSeats(2, remainingSeats, true);
  const second = checkSeats(2, remainingSeats, true);

  assert.deepEqual(first, second);
  assert.equal(first.reasonCode, 'available');
  assert.equal(remainingSeats, 3);
});
