# Week 12 — Lab report

**Name: Dauren**
**Group: Monday 16:00-19:00**
**Date: 2026-12-04**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-10 |
| Baseline commit — Part 1, step 5 | |
| Code-based stack (language, framework, test runner) | |
| Low-code builder | |
| Assistant (tool) | |
| Its exact model (with its version, or `not displayed`) | |
| Where the code build ran (Bolt.new / my computer / Codespace) | |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | |
| The availability function (file and name) | src/booking.ts — canBook() |
| The booking data the page holds now | Aurora Hall — North Wing; 09:00–10:00 and 13:00–14:00 |
| The behaviour I expect, in one sentence | The checker validates the requested interval and returns whether the room is available without modifying existing bookings. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
 RUN  v2.1.9 /Users/daurenkaztay/Desktop/3year/SE /se-practice/week-12/app

 ✓ src/booking.test.ts (24)
   ✓ canBook Unit Tests (21)
     ✓ AC1 - Valid Time Interval & Bounds (8)
       ✓ rejects negative start time (start < 0)
       ✓ T02: rejects request starting exactly at current time (540-570)
       ✓ T03: rejects zero-duration interval (720-720)
       ✓ T04: rejects inverted interval where start > end (750-720)
       ✓ T05: rejects interval exceeding 1440 limit (1380-1441)
       ✓ X1: accepts interval up to exact upper boundary of 1440 (1320-1440)
       ✓ accepts exact 1-minute slot ending at 1440 limit (1439-1440)
       ✓ X2: rejects start == now even when bookings list is empty (540-660)
     ✓ AC2 - Maximum Duration Limit (3)
       ✓ accepts booking of 119 minutes (720-839)
       ✓ T06: accepts booking of exactly 120 minutes (720-840)
       ✓ T07: rejects booking exceeding 120 minutes (720-841)
     ✓ AC3 - Blocked Room Status (1)
       ✓ T13: rejects request on a blocked room (660-720)
     ✓ AC4 - Booking Overlaps & Boundaries (8)
       ✓ T01: accepts request touching endpoint after existing booking (660-720)
       ✓ T08: accepts request touching endpoint before existing booking (570-600)
       ✓ T09: rejects request overlapping end of existing booking (630-690)
       ✓ T10: rejects request completely encapsulating existing booking (570-690)
       ✓ T11: rejects request inside existing booking (615-645)
       ✓ T12: rejects request matching existing booking bounds exactly (600-660)
       ✓ T14: accepts request when no existing bookings exist (630-690)
       ✓ accepts valid request fitting between two non-adjacent existing bookings
     ✓ AC5 - Pure Function Decision & Immutability (1)
       ✓ AC5: returns explicit boolean and leaves frozen input data untouched
   ✓ Week 08 regression tests (2)
     ✓ BUG-A: accepts request touching bookings on both sides
     ✓ BUG-B: available request does not mutate bookings
   ✓ Week 10 risk regression (1)
     ✓ R1 AC6: displays the valid end-of-day boundary 1440 as 24:00

 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  09:36:13
   Duration  311ms (transform 42ms, setup 0ms, collect 36ms, tests 5ms, environment 0ms, prepare 65ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
The baseline screenshot shows the original Smart Campus Room Availability Checker before any changes. The selected room is Aurora Hall — North Wing, with existing bookings at 09:00–10:00 and 13:00–14:00. The interface includes current time, room selection, start and end time inputs, and an availability check button.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->
As a student, I want to check whether a campus room is available for a selected start time and duration, so that I can choose a free time slot without conflicting with existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | The start-time input is compared with the current-time input. If start <= now, the result is Unavailable with past_time. | The builder compares the start-time and current-time fields and displays past_time when the start is not in the future. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | The durationMinutes field accepts whole minutes. Invalid values produce invalid_time, while values above 120 produce too_long. | The builder validates the numeric duration field using the same limits and reason codes. |
| SC3 | Overlapping bookings are unavailable. | The availability function compares the requested interval with B1 and B2. An overlap produces overlap. | The builder checks the requested interval against both bookings using the same overlap expression. |
| SC4 | Blocked room is unavailable. | The roomBlocked input is checked before booking overlaps. A blocked room produces room_blocked. | The builder uses a room-status control and displays room_blocked when enabled. |
| SC5 | Display a clear decision without changing existing bookings. | The interface displays isAvailable, reasonCode, and message. The availability function does not modify the bookings array. | The builder displays the same three outputs and keeps the booking records unchanged. |
| SC6 | Invalid input receives understandable feedback. | Invalid start times and durations are rejected with clear messages explaining the problem. | The builder validates input values and displays understandable error messages. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | String in HH:MM format, from 00:00 to 23:59 | Time input for the requested booking start | Time picker for the requested booking start |
| `durationMinutes` | Number of whole minutes; invalid values must be rejected | Number input with validation | Numeric input with validation |
| `roomBlocked` | Boolean: true or false | Checkbox for blocked room status | Checkbox or toggle for blocked room status |
| `now` | String in HH:MM format; 09:00 for all tests | Current-time input, default 09:00 | Time picker, default 09:00 |
| `bookings` | Fixed array: B1 10:00–11:00, B2 14:00–15:00 | Read-only booking data in the application | Fixed booking records in the builder |
| `isAvailable` | Boolean: true or false | Result calculated by the availability function | Result calculated by the builder workflow |
| `reasonCode` | available, invalid_time, past_time, too_long, room_blocked, overlap | Deterministic reason code displayed in the result | Reason code displayed in the result |
| `message` | String explaining the decision | Text displayed in the result panel | Text displayed in the result component |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in app/ (and function) | What it does |
| --- | --- | --- |
| Validation | src/utils/availability.ts — parseTimeToMinutes(), checkAvailability() | Validates time format, duration, and booking boundaries before processing the request. |
| Availability calculation | src/utils/availability.ts — checkAvailability() | Applies the six deterministic rules in order and returns isAvailable, reasonCode, and message without changing bookings. |
| UI display | src/components/RoomChecker.tsx — RoomChecker() | Displays the input controls, existing bookings, availability status, reason code, and explanation. |

### 4.2 How to run it

```text
Environment: Local computer (macOS)
Stack: React, TypeScript, Vite, Vitest

Commands:
cd week-12/app
npm ci
npm run dev

Open the local address displayed by Vite.

Verification:
npx vitest run
npm run build
npm run lint

Observed results:
- Vitest: 32 tests passed across 2 test files.
- Production build: successful.
- ESLint: 0 errors after removing two unused constants.
- A TypeScript parser compatibility warning remains.
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local React + TypeScript (Vite) project at week-12/app. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Here is the implementation of the **Smart Campus Room Availability Checker** following the deterministic rule hierarchy and acceptance criteria specified in Section 3 of the contract.

---

### Implementation Architecture

The architecture separates the deterministic business rules from the React user interface to keep validation logic testable, pure, and independent of component lifecycle side effects.

1. **`src/utils/availability.ts`**: Pure deterministic evaluation engine.
2. **`src/components/RoomChecker.tsx`**: Responsive React UI component.
3. **`src/utils/availability.test.ts`**: Vitest test suite covering T1–T8.

---

### 1. Deterministic Core Logic (`src/utils/availability.ts`)

```typescript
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

  // Rule 5: overlap (start < booking.end AND end > booking.start)
  for (const booking of bookings) {
    const bStartMins = parseTimeToMinutes(booking.start);
    const bEndMins = parseTimeToMinutes(booking.end);

    if (bStartMins !== null && bEndMins !== null) {
      if (startMins < bEndMins && endMins > bStartMins) {
        return {
          isAvailable: false,
          reasonCode: 'overlap',
          message: `Requested time conflicts with existing booking ${booking.id} (${booking.start}–${booking.end}).`,
        };
      }
    }
  }

  // Rule 6: available
  return {
    isAvailable: true,
    reasonCode: 'available',
    message: 'Room A-101 is available for the requested time.',
  };
}

```

---

### 2. UI Component (`src/components/RoomChecker.tsx`)

This component provides accessible controls for desktop and mobile screens using fluid grid CSS.

```tsx
import React, { useState } from 'react';
import { checkAvailability, FIXED_BOOKINGS, AvailabilityResult } from '../utils/availability';

export const RoomChecker: React.FC = () => {
  const [now, setNow] = useState<string>('09:00');
  const [start, setStart] = useState<string>('11:30');
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [roomBlocked, setRoomBlocked] = useState<boolean>(false);

  const result: AvailabilityResult = checkAvailability({
    start,
    durationMinutes,
    roomBlocked,
    now,
    bookings: FIXED_BOOKINGS,
  });

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Smart Campus Room Checker</h1>
        <p style={styles.subtitle}>Room: <strong>Room A-101</strong></p>
      </header>

      <section style={styles.card}>
        <h2 style={styles.sectionTitle}>Existing Bookings (Immutable)</h2>
        <ul style={styles.bookingList}>
          {FIXED_BOOKINGS.map((b) => (
            <li key={b.id} style={styles.bookingItem}>
              <span>{b.id}</span>
              <span>{b.start} – {b.end}</span>
            </li>
          ))}
        </ul>
      </section>

      <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
        <div style={styles.fieldGroup}>
          <label htmlFor="now-input" style={styles.label}>Current Time (now)</label>
          <input
            id="now-input"
            type="time"
            value={now}
            onChange={(e) => setNow(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="start-input" style={styles.label}>Start Time</label>
          <input
            id="start-input"
            type="time"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="duration-input" style={styles.label}>Duration (minutes)</label>
          <input
            id="duration-input"
            type="number"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(Number(e.target.value))}
            style={styles.input}
          />
        </div>

        <div style={styles.checkboxGroup}>
          <input
            id="blocked-checkbox"
            type="checkbox"
            checked={roomBlocked}
            onChange={(e) => setRoomBlocked(e.target.checked)}
            style={styles.checkbox}
          />
          <label htmlFor="blocked-checkbox" style={styles.label}>Block Room</label>
        </div>
      </form>

      <section
        style={{
          ...styles.resultCard,
          borderColor: result.isAvailable ? '#10B981' : '#EF4444',
          backgroundColor: result.isAvailable ? '#F0FDF4' : '#FEF2F2',
        }}
      >
        <h2 style={styles.sectionTitle}>Status</h2>
        <p style={{ ...styles.statusText, color: result.isAvailable ? '#047857' : '#B91C1C' }}>
          {result.isAvailable ? 'AVAILABLE' : 'UNAVAILABLE'}
        </p>
        <div style={styles.resultDetails}>
          <p><strong>Reason Code:</strong> <code>{result.reasonCode}</code></p>
          <p><strong>Details:</strong> {result.message}</p>
        </div>
      </section>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '640px',
    margin: '0 auto',
    padding: '1.5rem',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    boxSizing: 'border-box',
  },
  header: { marginBottom: '1.5rem' },
  title: { fontSize: '1.5rem', margin: 0 },
  subtitle: { margin: '0.25rem 0 0 0', color: '#4B5563' },
  card: {
    backgroundColor: '#F9FAFB',
    padding: '1rem',
    borderRadius: '8px',
    border: '1px solid #E5E7EB',
    marginBottom: '1.5rem',
  },
  sectionTitle: { fontSize: '1rem', marginTop: 0, marginBottom: '0.5rem' },
  bookingList: { listStyle: 'none', padding: 0, margin: 0 },
  bookingItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.375rem 0',
    borderBottom: '1px solid #E5E7EB',
    fontSize: '0.9rem',
  },
  form: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '0.25rem' },
  checkboxGroup: { display: 'flex', alignItems: 'center', gap: '0.5rem', gridColumn: '1 / -1' },
  label: { fontSize: '0.875rem', fontWeight: 600, color: '#374151' },
  input: {
    padding: '0.5rem',
    borderRadius: '4px',
    border: '1px solid #D1D5DB',
    fontSize: '1rem',
    width: '100%',
    boxSizing: 'border-box',
  },
  checkbox: { width: '1.2rem', height: '1.2rem', cursor: 'pointer' },
  resultCard: {
    padding: '1.25rem',
    borderRadius: '8px',
    borderWidth: '2px',
    borderStyle: 'solid',
  },
  statusText: { fontSize: '1.25rem', fontWeight: 'bold', margin: '0.25rem 0' },
  resultDetails: { fontSize: '0.9rem', color: '#1F2937' },
};

```

---

### 3. Unit Test Suite (`src/utils/availability.test.ts`)

These tests verify required cases **T1–T8** without altering any pre-existing Week 10 tests.

```typescript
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

  test('T8: Bookings remain unchanged after checks', () => {
    // Run checks to ensure execution doesn't mutate bookings state
    checkAvailability({ start: '11:30', durationMinutes: 60, roomBlocked: false, now: defaultNow, bookings: FIXED_BOOKINGS });

    expect(FIXED_BOOKINGS).toEqual([
      { id: 'B1', start: '10:00', end: '11:00' },
      { id: 'B2', start: '14:00', end: '15:00' },
    ]);
    expect(Object.isFrozen(FIXED_BOOKINGS)).toBe(true);
  });
});

```

---

### Verification & Test Run

Run Vitest locally in the project root:

```bash
cd week-12/app
npx vitest run

```

Running this command executes the 24 legacy tests along with the 8 new Week 12 tests (T1–T8), ensuring **32 total tests pass**.

---

### Limitations & Assumptions

1. **Midnight Crossover**: Bookings spanning across midnight (e.g., starting at `23:30` for `90` minutes) evaluate to `invalid_time` because end time exceeds `24:00` (1440 minutes). Multi-day scheduling requires an explicit date-aware parser.
2. **Timezone Offset**: Evaluation treats input strings strictly as wall-clock times in local time without UTC/ISO conversion.
3. **Immutability Assurance**: The array and objects inside `FIXED_BOOKINGS` are frozen using `Object.freeze` to guarantee static references across re-renders.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| src/utils/availability.ts | Generated deterministic booking rules, six reason codes, and two fixed bookings. | accept | The required scenarios passed the unit tests. |
| src/components/RoomChecker.tsx | Generated the responsive React interface. | modify | The page initially failed because useState was undefined. I corrected the import and checked the interface in the browser. |
| src/utils/availability.test.ts | Generated eight tests covering T1–T8. | modify | I strengthened T8 to verify that bookings remain unchanged after all seven previous scenarios. |
| src/App.tsx | Connected the new RoomChecker component to the application. | accept | The new interface now renders correctly. |
| src/booking.ts | Two unused constants were removed manually after ESLint reported errors. | modify | The cleanup fixed lint errors without changing the booking rules. All 24 legacy tests still pass. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
I tested the code-based application on desktop and at a narrow mobile viewport of 375px.
On desktop, the input fields are displayed in a two-column layout. On mobile, the fields stack vertically. Both versions display the fixed bookings B1 and B2, current time, start time, duration, room status, and availability result.
The original React interface displayed a blank page due to a missing useState import. I corrected this problem and verified that the application renders correctly.
The screenshots are saved as evidence/code-desktop.png and evidence/code-narrow.png.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets |
| Plan (must be a free one: say so) | Free personal Google account |
| Built-in AI used | No. The low-code implementation was configured manually using Google Sheets formulas. |
| Export (what is in lowcode/) | lowcode/room-checker.xlsx — exported spreadsheet containing input fields, fixed bookings, and availability formulas. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Cell B6, formatted as time (HH:MM). |
| Duration control | Cell B7, numeric input in minutes. |
| Room-status control | Cell B8, checkbox returning TRUE or FALSE. |
| Current-time control | Cell B5, manually set to 09:00 for deterministic testing. |
| Bookings data (where B1 and B2 live) | Cells D4:F5. B1 is 10:00–11:00 and B2 is 14:00–15:00. |
| Availability workflow (the rules, in order) | Cell B11 checks invalid_time, past_time, too_long, room_blocked, overlap, and available, in this exact order. B10 converts the reason code to a Boolean result. B12 displays the explanation. |
| Expressions or scripts (paste each one) | The three formulas used in cells B10, B11, and B12 are provided below. |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Standalone application interface | Google Sheets provides a spreadsheet-based interface rather than a standalone web application. I used labeled input cells, a checkbox, fixed booking records, and formula-generated results. All eight required test cases were completed in this interface. |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
The low-code implementation uses real Google Sheets formulas to calculate availability. The results are not manually typed or simulated.
The current time is manually controlled and set to 09:00 for reproducible testing, as required by the shared contract.
The two existing bookings are stored in fixed cells and remain unchanged after checking availability.
The implementation is a spreadsheet-based prototype rather than a standalone application. All eight required test cases were performed using the actual formulas.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | | | | | | |
| T2 | | | | | | |
| T3 | | | | | | |
| T4 | | | | | | |
| T5 | | | | | | |
| T6 | | | | | | |
| T7 | | | | | | |
| T8 | | | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
