# SIS #05 — Report

**Name: Dauren**
**Group: Monday 16:00-19:00**
**Date: **

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability Checker — checks whether a campus room is available for a selected time and duration. |
| Language and stack | TypeScript, React, Vite, Vitest, ESLint |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus project from Practice Week 12 |
| Baseline commit — the project brought in unchanged (§3 of the README) | 0dd0499 |
| Assistant (tool) | Gemini |
| Exact model (with its version, or `not displayed`) | Gemini 4 Hydrogen |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My computer (macOS, local terminal) |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | src/main.tsx initializes React; src/App.tsx renders the main application. |
| Modules | src/components/RoomChecker.tsx displays the booking interface. src/utils/availability.ts calculates availability and returns reason codes. src/booking.ts contains the original booking rules. src/data/rooms.ts contains room data. |
| Dependencies (and where they are declared) | package.json defines dependencies and scripts. package-lock.json locks installed dependency versions. |
| Tests | src/booking.test.ts contains 24 booking and regression tests. src/utils/availability.test.ts contains 8 additional availability tests. |
| Build / run scripts | package.json provides npm run dev, npm run build, and npm run lint. Vitest is executed using npx vitest run. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| npx vitest run | test | yes | pass | 32 tests passed across 2 test files using Vitest 2.1.9. |
| npm run lint | lint | yes | pass | ESLint completed with 0 errors. A TypeScript compatibility warning was displayed. |
| npm run build | build | yes | pass | Vite 5.4.8 successfully built the application. Browserslist displayed an outdated database warning. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
 RUN  v2.1.9 /Users/daurenkaztay/Desktop/3year/SE /se-practice/sis-05/project

 ✓ src/booking.test.ts (24)
 ✓ src/utils/availability.test.ts (8)

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  18:53:06
   Duration  500ms (transform 67ms, setup 0ms, collect 73ms, tests 8ms, environment 0ms, prepare 112ms)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The project contains vulnerable npm dependencies. | `npm ci` reported 24 vulnerabilities: 2 low, 7 moderate, 12 high, and 3 critical. | fact |
| 2 | The installed TypeScript version is outside the officially supported range of the ESLint parser. | `npm run lint` warned that TypeScript 5.6.3 is not officially supported by `@typescript-eslint/typescript-estree`, which supports versions below 5.6.0. | fact |
| 3 | The Browserslist compatibility database is outdated. | `npm run build` displayed the warning: `Browserslist: caniuse-lite is outdated`. | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Invalid booking times and durations must be rejected with the correct reason code. | Run `npx vitest run` and verify the availability validation tests. |
| AC2 | A booking longer than 120 minutes must be rejected with `too_long`. | Run the duration validation test in `src/utils/availability.test.ts`. |
| AC3 | A blocked room must return `room_blocked` and must not be available. | Run the blocked-room test in `src/utils/availability.test.ts`. |
| AC4 | Overlapping bookings must be rejected, but bookings that only touch at their endpoints must be accepted. | Run the overlap and touching-endpoint tests in `src/utils/availability.test.ts`. |
| AC5 | Availability checks must not modify the existing booking data. | Run the booking immutability test in `src/utils/availability.test.ts`. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Improved the existing AGENTS.md from the Smart Campus project. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | Section 1 — Purpose |
| Architecture | Section 2 — Architecture |
| Setup | Section 3 — Setup |
| Safe commands | Section 4 — Safe Commands |
| Coding conventions | Section 5 — Coding Conventions |
| Test expectations | Section 6 — Test Expectations |
| Forbidden actions | Section 7 — Forbidden Actions |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->
The project contains partially duplicated booking validation logic.
In `project/src/booking.ts` (lines 27–32), the `canBook()` function checks time boundaries, duration, blocked status, and overlapping bookings.
In `project/src/utils/availability.ts` (lines 58–133), `checkAvailability()` performs similar validations but also returns reason codes and explanatory messages.
Maintaining two implementations may create inconsistent behaviour if booking rules change in the future.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->
I evaluated the Adapter pattern.
An Adapter could convert the HH:MM time format used by `checkAvailability()` into the numeric minute format expected by `canBook()`.
However, `canBook()` returns only a boolean, while `checkAvailability()` must return detailed reason codes and messages.
Introducing an Adapter would add another abstraction without removing the need for detailed validation logic.

### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->
I decided not to introduce an Adapter because the current project is small and uses a fixed set of booking rules.

The pattern would increase complexity without providing a clear benefit. A future refactoring could extract common validation rules into shared functions if the application grows.

Before:
- `booking.ts` contains `canBook()` with boolean results.
- `availability.ts` contains `checkAvailability()` with detailed reason codes.
- `RoomChecker.tsx` calls `checkAvailability()`.

After:
- The structure remains unchanged.
- No unnecessary abstraction was introduced.
- Existing behaviour and test coverage are preserved.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v2.1.9 /Users/daurenkaztay/Desktop/3year/SE /se-practice/sis-05/project

 ✓ src/booking.test.ts (24)
 ✓ src/utils/availability.test.ts (8)

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  19:29:13
   Duration  1.27s (transform 112ms, setup 0ms, collect 121ms, tests 11ms, environment 0ms, prepare 195ms)
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
