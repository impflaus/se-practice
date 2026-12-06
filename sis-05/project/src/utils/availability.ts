export interface Booking {
  readonly id: string;
  readonly start: string; // HH:MM
  readonly end: string;   // HH:MM
}

export interface AvailabilityInput {
  readonly start: string;
  readonly durationMinutes: number;
  readonly roomBlocked: boolean;
  readonly now: string;
  readonly bookings: ReadonlyArray<Booking>;
}

export type ReasonCode =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

export interface AvailabilityResult {
  readonly isAvailable: boolean;
  readonly reasonCode: ReasonCode;
  readonly message: string;
}

export const FIXED_BOOKINGS: ReadonlyArray<Booking> = Object.freeze([
  Object.freeze({ id: 'B1', start: '10:00', end: '11:00' }),
  Object.freeze({ id: 'B2', start: '14:00', end: '15:00' }),
]);

/**
  Converts "HH:MM" string to minutes from midnight (0–1440).
  Returns null if format is invalid.
 */
export function parseTimeToMinutes(timeStr: string): number | null {
  if (!timeStr || typeof timeStr !== 'string') return null;

  // Accept valid 24-hour time "00:00" through "23:59" or explicit "24:00"
  if (timeStr === '24:00') return 1440;
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(timeStr)) return null;

  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

/**
  Evaluates room availability following strict rule precedence:
  1. invalid_time
  2. past_time
  3. too_long
  4. room_blocked
  5. overlap
  6. available
 */
export function checkAvailability(input: AvailabilityInput): AvailabilityResult {
  const { start, durationMinutes, roomBlocked, now, bookings } = input;

  const startMins = parseTimeToMinutes(start);
  const nowMins = parseTimeToMinutes(now);
  const isIntegerDuration = Number.isInteger(durationMinutes);

  // Rule 1: invalid_time
  // Duration must be positive integer; times must be valid HH:MM; end <= 24:00 (1440 mins)
  if (!isIntegerDuration || durationMinutes <= 0 || startMins === null || nowMins === null) {
    return {
      isAvailable: false,
      reasonCode: 'invalid_time',
      message: 'Invalid input: duration must be a positive integer and times must follow HH:MM format.',
    };
  }

  const endMins = startMins + durationMinutes;
  if (endMins > 1440) {
    return {
      isAvailable: false,
      reasonCode: 'invalid_time',
      message: 'Invalid time: requested booking exceeds 24:00.',
    };
  }

  // Rule 2: past_time (start <= now)
  if (startMins <= nowMins) {
    return {
      isAvailable: false,
      reasonCode: 'past_time',
      message: 'Start time must be strictly after the current time.',
    };
  }

  // Rule 3: too_long (duration > 120 minutes)
  if (durationMinutes > 120) {
    return {
      isAvailable: false,
      reasonCode: 'too_long',
      message: 'Requested duration exceeds the maximum limit of 120 minutes.',
    };
  }

  // Rule 4: room_blocked (roomBlocked === true)
  if (roomBlocked) {
    return {
      isAvailable: false,
      reasonCode: 'room_blocked',
      message: 'Room A-101 is currently blocked.',
    };
  }

  
  // Rule 5: validate existing bookings and check overlaps
  for (const booking of bookings) {
    const bStartMins = parseTimeToMinutes(booking.start);
    const bEndMins = parseTimeToMinutes(booking.end);

    // R1: Fail closed when existing booking data is malformed.
    if (
      bStartMins === null ||
      bEndMins === null ||
      bStartMins >= bEndMins
    ) {
      return {
        isAvailable: false,
        reasonCode: 'invalid_time',
        message: `Invalid existing booking time for ${booking.id}.`,
      };
    }

    if (startMins < bEndMins && endMins > bStartMins) {
      return {
        isAvailable: false,
        reasonCode: 'overlap',
        message: `Requested time conflicts with existing booking ${booking.id} (${booking.start}–${booking.end}).`,
      };
    }
  }


  // Rule 6: available
  return {
    isAvailable: true,
    reasonCode: 'available',
    message: 'Room A-101 is available for the requested time.',
  };
}