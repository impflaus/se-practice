import { describe, test, expect } from 'vitest';
import { checkAvailability, FIXED_BOOKINGS } from './availability';

describe('Smart Campus Room Availability Checker - Week 12 Suite', () => {
  const defaultNow = '09:00';

  test('T1: 11:30, 60 -> available', () => {
    const res = checkAvailability({
      start: '11:30',
      durationMinutes: 60,
      roomBlocked: false,
      now: defaultNow,
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(true);
    expect(res.reasonCode).toBe('available');
  });

  test('T2: 10:30, 60 -> overlap', () => {
    const res = checkAvailability({
      start: '10:30',
      durationMinutes: 60,
      roomBlocked: false,
      now: defaultNow,
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('overlap');
  });

  test('T3: 11:30, 60, blocked=true -> room_blocked', () => {
    const res = checkAvailability({
      start: '11:30',
      durationMinutes: 60,
      roomBlocked: true,
      now: defaultNow,
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('room_blocked');
  });

  test('T4: 11:30, 0 -> invalid_time', () => {
    const res = checkAvailability({
      start: '11:30',
      durationMinutes: 0,
      roomBlocked: false,
      now: defaultNow,
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('invalid_time');
  });

  test('T5: 11:30, 121 -> too_long', () => {
    const res = checkAvailability({
      start: '11:30',
      durationMinutes: 121,
      roomBlocked: false,
      now: defaultNow,
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('too_long');
  });

  test('T6: 08:00, 30 -> past_time', () => {
    const res = checkAvailability({
      start: '08:00',
      durationMinutes: 30,
      roomBlocked: false,
      now: defaultNow,
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('past_time');
  });

  test('T7: 13:00, 60 -> available (ends exactly at B2 start)', () => {
    const res = checkAvailability({
      start: '13:00',
      durationMinutes: 60,
      roomBlocked: false,
      now: defaultNow,
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(true);
    expect(res.reasonCode).toBe('available');
  });

  test('T8: Bookings remain unchanged after T1-T7', () => {
  const originalBookings = [
    { id: 'B1', start: '10:00', end: '11:00' },
    { id: 'B2', start: '14:00', end: '15:00' },
  ];

  const cases = [
    { start: '11:30', durationMinutes: 60, roomBlocked: false },
    { start: '10:30', durationMinutes: 60, roomBlocked: false },
    { start: '11:30', durationMinutes: 60, roomBlocked: true },
    { start: '11:30', durationMinutes: 0, roomBlocked: false },
    { start: '11:30', durationMinutes: 121, roomBlocked: false },
    { start: '08:00', durationMinutes: 30, roomBlocked: false },
    { start: '13:00', durationMinutes: 60, roomBlocked: false },
  ];

  for (const testCase of cases) {
    checkAvailability({
      ...testCase,
      now: '09:00',
      bookings: FIXED_BOOKINGS,
    });

    expect(FIXED_BOOKINGS).toEqual(originalBookings);
  }

  expect(FIXED_BOOKINGS).toHaveLength(2);
  expect(Object.isFrozen(FIXED_BOOKINGS)).toBe(true);
});
});