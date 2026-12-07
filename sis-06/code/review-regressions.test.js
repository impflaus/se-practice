
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSeats } from './logic.js';

test('F6: non-boolean event status must not be accepted', () => {
  const result = checkSeats(2, 10, 'false');

  assert.equal(result.isAvailable, false);
  assert.equal(result.reasonCode, 'event_closed');
});
