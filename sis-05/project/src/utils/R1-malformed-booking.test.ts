
import { describe, expect, test } from 'vitest';
import { checkAvailability } from './availability';

describe('R1: Malformed booking validation', () => {
  test('R1 rejects an existing booking with invalid time data', () => {
    const result = checkAvailability({
      start: '11:30',
      durationMinutes: 60,
      roomBlocked: false,
      now: '09:00',
      bookings: [
        {
          id: 'BROKEN',
          start: 'invalid',
          end: '12:00',
        },
      ],
    });

    expect(result.isAvailable).toBe(false);
    expect(result.reasonCode).toBe('invalid_time');
  });
});
