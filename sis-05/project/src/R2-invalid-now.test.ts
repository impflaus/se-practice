
import { describe, expect, test } from 'vitest';
import { canBook } from './booking';

describe('R2: Current time validation', () => {
  test('R2 rejects a negative current time', () => {
    const result = canBook({
      start: 30,
      end: 60,
      now: -10,
      blocked: false,
      bookings: [],
    });

    expect(result).toBe(false);
  });

  test('R2 accepts a valid future booking', () => {
    const result = canBook({
      start: 600,
      end: 660,
      now: 540,
      blocked: false,
      bookings: [],
    });

    expect(result).toBe(true);
  });
});
