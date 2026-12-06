# SIS #05 — Report

**Name: Dauren**
**Group: Monday 16:00-19:00**
**Date: 2026-12-06**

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
I performed the risk review using Gemini 4 Hydrogen in a separate chat without repository write access.
I provided the project source code, AGENTS.md, package.json, and baseline verification results. The review was restricted to analysis only.
After receiving the AI findings, I independently inspected the source code and executed targeted checks. Some suggestions were confirmed, while others were rejected based on actual results.

After the review, I ran:
- git status --short -- sis-05/project
- git diff --exit-code -- sis-05/project

Both commands produced no output, confirming that the project files remained unchanged.

What you sent, exactly:

```text
Perform a read-only risk review of my Smart Campus Room Availability Checker project.
The project uses React, TypeScript, Vite, and Vitest.
Do not create, modify, or delete any files. Do not execute destructive commands. Do not invent test results or claim that a finding is confirmed without evidence.
Review the booking validation logic, availability checking, dependencies, test coverage, maintainability, and AI-agent instructions.
Identify at least five potential findings across at least three categories: correctness, maintainability, security, dependency, and agent operations.
For each finding, provide:
- Category
- File and code location
- Description of the potential problem
- Possible consequence
- A command or test to verify it
Clearly distinguish observed source-code facts from hypotheses requiring further verification.
```

The answer, pasted unedited:

```text
Here is the read-only risk review of the Smart Campus Room Availability Checker project based on the provided source code, dependencies, configuration files, and instructions.

---
 1. Findings Summary

| ID | Category | Location | Summary / Primary Risk |
| --- | --- | --- | --- |
| **F-01** | **Correctness** | `booking.ts` (lines 20–21)

 | Rigid constraint `end <= 1440` rejects bookings ending exactly at midnight ($24:00$) when end-of-day boundary conditions are processed. |
| **F-02** | **Correctness** | `booking.ts` (lines 18, 20–25)

 | Missing boundary check for `now` allows negative timestamp inputs or unexpected state evaluations. |
| **F-03** | **Security / Dependency** | `package.json` (lines 16, 21–24)

 | Loose version specifiers (`^`) across non-exact UI and toolchain dependencies risk silent breaking updates or supply-chain vulnerabilities. |
| **F-04** | **Maintainability** | `RoomChecker.tsx` (lines 9–16)

 | Inline state evaluation without memoization or validation error states causing potential UI re-render overhead and unhandled NaN states. |
| **F-05** | **Agent Operations** | `AGENTS.md` (Section 4 & 7)

 | Contradictory instructions permitting `npm audit` while strictly forbidding dependency updates/upgrades without explicit guidance on lockfile handling. |

---

2. Detailed Risk Analysis

Finding F-01: Boundary Violation on End-of-Day Midnight Bookings

* **Category:** Correctness
* **File & Code Location:** `booking.ts`, Line 20


```typescript
if (!(0 <= start && start < end && end <= 1440)) return false;

```


* **Observed Facts:** The validation checks if `end <= 1440` (minutes in a 24-hour day). If a booking starts at 23:00 (1380 min) and lasts 60 minutes, `end` equals 1440. However, if extended to $24:00$ represented as 1440 minutes, the strict boundary condition `< end` alongside minute calculations can reject valid bookings ending at midnight depending on internal string-to-minute parsing.


* **Hypothesis requiring verification:** If `availability.ts` converts `"24:00"` to `1440`, `canBook` returns `true`. But if midnight wraps around to `0` or exceeds `1440` minutes in multi-day tracking, the condition invalidates valid end-of-day slots.


* **Possible Consequence:** Bookings ending at $24:00$ (1440 minutes) may fail validation unexpectedly or cause parsing mismatches between front-end inputs and backend functions.


* **Verification Command:**
```bash
npx vitest run -t "midnight boundary check"

```


*(Execute a unit test passing `start: 1320, end: 1440, now: 0` to confirm output behavior).*

---

Finding F-02: Missing Bounds Validation for `now` Parameter

* **Category:** Correctness
* **File & Code Location:** `booking.ts`, Lines 18–22


```typescript
if (!(0 <= start && start < end && end <= 1440)) return false;
if (!(start > now)) return false;

```


* **Observed Facts:** The function verifies `start > now` and checks bounds for `start` ($0 \le start$) and `end` ($end \le 1440$). However, `now` itself is not constrained to $0 \le now \le 1440$.


* **Hypothesis requiring verification:** Passing a negative `now` timestamp (e.g., `-100`) allows invalid past times to satisfy `start > now` if `start` is positive.


* **Possible Consequence:** Edge-case time values or corrupt state inputs bypass past-time detection, producing inconsistent validation results.


* **Verification Command:**
```bash
npx vitest run

```


*(Verify by adding/testing `canBook({ start: 30, end: 60, now: -10, blocked: false, bookings: [] })` expecting `false`).*

---

Finding F-03: Unpinned Version Ranges for Key Dependencies

* **Category:** Dependency / Security
* **File & Code Location:** `package.json`, Lines 11–26


```json
"dependencies": {
  "lucide-react": "^0.446.0",
  "react": "^18.3.1",
  "react-dom": "^18.3.1"
},
"devDependencies": {
  "vite": "^5.4.2",
  "vitest": "^2.1.9"
}

```


* **Observed Facts:** Dependencies in `package.json` use caret ranges (`^`), permitting minor and patch version updates automatically upon fresh installations unless strict lockfile installation (`npm ci`) is executed.


* **Hypothesis requiring verification:** Running `npm install` without explicit lock-checking can fetch non-deterministic downstream packages, introducing unintended breaking changes or vulnerability vectors in build pipelines.


* **Possible Consequence:** Inconsistent developer environments, non-reproducible CI build failures, or vulnerability risk exposure if sub-dependencies publish security advisories.


* **Verification Command:**
```bash
npm audit --json

```



---

Finding F-04: Unhandled Input Types and Synchronous Calculation Bottlenecks

* **Category:** Maintainability
* **File & Code Location:** `RoomChecker.tsx`, Lines 9–16 & 59


```typescript
<input
  id="duration-input"
  type="number"
  value={durationMinutes}
  onChange={(e) => setDurationMinutes(Number(e.target.value))}
/>

```


* **Observed Facts:** `checkAvailability` is called synchronously during component render without wrapping in `useMemo` or guarding against NaN values returned when clearing numeric input fields.


* **Hypothesis requiring verification:** If a user deletes the number in the duration input, `Number("")` evaluates to `0` or `NaN`, which directly flows into `checkAvailability` without early form validation.


* **Possible Consequence:** The component calculates validation logic on invalid standard primitive states, producing suboptimal UI state transitions or unexpected reason codes.


* **Verification Command:**
```bash
npm run typecheck && npm run lint

```



---

Finding F-05: Contradictory Maintenance Guidelines in Agent Operational Rules

* **Category:** Agent Operations
* **File & Code Location:** `AGENTS.md`, Section 4 ("Safe Commands") vs Section 7 ("Forbidden Actions")


* **Observed Facts:** Section 4 authorizes agents to execute `npm audit`. Section 7 explicitly forbids agents to: *"Add, remove, or upgrade dependencies without explicit human review and approval"*.


* **Hypothesis requiring verification:** If `npm audit` recommends automatic fixes via `npm audit fix`, an autonomous agent following automated resolution routines might execute automated upgrades, violating rule 7.4.


* **Possible Consequence:** Automated execution pipelines may inadvertently modify `package-lock.json` or upgrade packages, violating explicit compliance constraints.


* **Verification Command:**
```bash
git status --short

```


*(Verify that workspace working files remain uncommitted and unchanged after audit operations).*
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.


| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | F-01: Midnight boundary incorrectly rejects valid bookings | correctness | Inspected `project/src/booking.ts:27` and executed `canBook()` with start=1380, end=1440, now=600 | unsupported | The function returned `true`. The condition allows end=1440, so Gemini's specific claim was incorrect. |
| 2 | F-02: Negative now values are accepted | correctness | Inspected `project/src/booking.ts:27-28` and executed `canBook()` with start=30, end=60, now=-10 | confirmed | The function returned `true`. No range validation is applied to `now`. |
| 3 | F-03: Caret dependency ranges may cause unintended updates | dependency | Inspected `project/package.json` and `project/package-lock.json` | plausible | Caret ranges exist, but `npm ci` uses the lockfile. No unintended update was reproduced. |
| 4 | F-04: Empty numeric input causes NaN or excessive rendering overhead | maintainability | Inspected `project/src/components/RoomChecker.tsx:67` and executed `Number("")` | unsupported | `Number("")` returned `0`, which is rejected by the availability validator. No performance problem was demonstrated. |
| 5 | F-05: AGENTS.md contains contradictory dependency instructions | agent operations | Inspected Sections 4 and 7 of `project/AGENTS.md` | unsupported | `npm audit` is a diagnostic command. It does not perform the prohibited dependency upgrades. The instructions are compatible. |
| 6 | F-06: Invalid existing booking data is silently ignored | correctness | Inspected `project/src/utils/availability.ts:112-125` and executed `checkAvailability()` with an invalid booking start | confirmed | The function returned `isAvailable: true` and `reasonCode: available` despite the malformed booking. This additional finding was discovered during independent verification. |
| 7 | F-07: Installed dependencies contain security vulnerabilities | dependency | Executed `npm ci` during baseline verification | confirmed | npm reported 24 vulnerabilities: 2 low, 7 moderate, 12 high, and 3 critical. This additional finding is based on real terminal output. |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**


| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Invalid existing booking data is silently skipped → the checker reports an available room → a conflicting reservation may be accepted. | `project/src/utils/availability.ts` | Lines 112–125 skip bookings with invalid times. A manual test with `start: 'invalid'` returned `available`. | confirmed | 2 | 3 | 6 | Reject malformed existing booking data instead of ignoring it. Add a regression test. | Dauren | Add `test('R1 ...')` that fails before the fix and passes afterward. Run the full test suite. |
| R2 | correctness | The current time is not range-validated → a negative `now` value is accepted → booking decisions may be incorrect. | `project/src/booking.ts` | Lines 27–28 validate start and end but not `now`. A manual test with `now: -10` returned `true`. | confirmed | 2 | 2 | 4 | Validate the `now` parameter before evaluating availability. Add a regression test. | Dauren | Add `test('R2 ...')` for negative current time, demonstrate failure before the fix, and rerun all tests. |
| R3 | dependency | Vulnerable third-party dependencies are installed → a vulnerable package may be exploited → application or development environment security may be affected. | `project/package-lock.json` | Baseline `npm ci` reported 24 vulnerabilities, including 3 critical. | confirmed | 1 | 3 | 3 | Review `npm audit` findings and plan dependency upgrades after human approval. | Dauren | Run `npm audit`, review affected packages, and verify any approved changes with tests and build. |
| R4 | maintainability | Similar booking rules exist in separate modules → one implementation changes without the other → inconsistent validation behaviour may occur. | `project/src/booking.ts` and `project/src/utils/availability.ts` | `canBook()` and `checkAvailability()` implement overlapping validation conditions. This was inspected during Task 3. | confirmed | 1 | 2 | 2 | Keep both implementations covered by regression tests. Consider shared validation functions if requirements expand. | Dauren | Run both existing test suites and compare relevant boundary cases. |
| R5 | dependency | The installed TypeScript version is outside the supported ESLint parser range → future tooling changes may cause inaccurate analysis or lint failures. | `project/package.json` | `npm run lint` warned that TypeScript 5.6.3 is not officially supported by the installed parser. | confirmed | 1 | 2 | 2 | Plan a compatible dependency update with human review. Do not modify dependencies without approval. | Dauren | Verify compatibility and rerun lint, typecheck, tests, and build after an approved update. |


### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.


1. **R1 — Invalid existing booking data is silently ignored (Score: 6).**
The risk is confirmed by a manual execution of `checkAvailability()` using a malformed existing booking. The function returned `available` instead of rejecting the invalid data. Likelihood is 2 because malformed booking data is possible, although the current fixed dataset is valid. Impact is 3 because incorrect availability results could lead to booking conflicts. This is the highest-priority risk and will be mitigated with input validation and a targeted regression test.

2. **R2 — Negative current time is accepted (Score: 4).**
The risk is confirmed by executing `canBook()` with `now: -10`, which returned `true`. Likelihood is 2 because invalid input may be introduced through direct function calls or future integrations. Impact is 2 because it can cause incorrect booking decisions. The mitigation will add explicit current-time validation and an automated regression test.


---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).


| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `npm test` executed successfully with 32/32 passing Vitest tests across two test files. |
| 1b | Lint or type check | yes | `npm run lint` and `npm run typecheck` completed successfully. ESLint reported a non-blocking TypeScript compatibility warning. |
| 1c | Build or run from a clean copy | yes | Dependencies were installed using `npm ci`, and `npm run build` completed successfully with Vite 5.4.8. |
| 1d | Pinned dependencies | yes | `project/package-lock.json` records resolved dependency versions and supports reproducible installation with `npm ci`. |
| 2a | README accurate | yes | `project/README.md` documents installation, testing, linting, type checking, and build commands verified during this assignment. |
| 2b | Reproducible setup | yes | `project/README.md` describes Node.js, npm, `npm ci`, and `npm run dev`. Dependency installation and production build were verified locally. |
| 2c | AGENTS.md with safe commands and forbidden actions | yes | `project/AGENTS.md` contains seven required sections, including Safe Commands and Forbidden Actions. |
| 3a | CI | no | The command `find sis-05/project/.github -maxdepth 3 -type f` returned no workflow files. No project-level CI configuration was found. |
| 3b | Logging an agent can read | yes | `project/src/utils/availability.ts` returns structured `reasonCode` and `message` fields. `RoomChecker.tsx` displays them to explain rejected booking requests. |
| 3c | Security safeguards | no | Input validation exists in `availability.ts`, and `npm audit` is documented, but automated secret scanning and dependency security enforcement were not found. |
| 3d | Review gate before merge | yes | `project/AGENTS.md` line 102 states that pull requests must not be merged without human approval. |

### 7.2 The level and the missing evidence

**Level:** 2

**Missing evidence for the next level:**
The project satisfies all four Level 1 requirements and all three Level 2 requirements.
Level 3 currently satisfies 2 out of 4 requirements (50%), which is below the required 80% threshold.

<!-- Name the rows and what would have to exist. -->
- **3a — Continuous Integration:** No GitHub Actions workflow or equivalent CI configuration was found inside `project/`. A workflow should automatically execute tests, linting, type checking, and production builds.
- **3c — Security Safeguards:** Input validation and a documented manual dependency audit command exist, but automated secret scanning and dependency security checks have not been configured.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**
I fixed R1 by updating checkAvailability() in project/src/utils/availability.ts.
Previously, the function silently ignored existing bookings with malformed time data. This could cause an incorrect available result.
I added validation for booking start and end times. If either time is invalid or the start is not earlier than the end, the function now returns isAvailable: false with reasonCode: invalid_time.
I kept the existing overlap logic and rejected unrelated refactoring and dependency updates.
The new R1 regression test failed before the fix and passed afterward. All 33 automated tests passed.

The test that fails before the fix (or why a test is not feasible):

```text
 RUN  v2.1.9 /Users/daurenkaztay/Desktop/3year/SE /se-practice/sis-05/project

 ❯ src/utils/R1-malformed-booking.test.ts (1)
   ❯ R1: Malformed booking validation (1)
     × R1 rejects an existing booking with invalid time data

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/utils/R1-malformed-booking.test.ts > R1: Malformed booking validation > R1 rejects an existing booking with invalid time data
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/utils/R1-malformed-booking.test.ts:21:32
     19|     });
     20| 
     21|     expect(result.isAvailable).toBe(false);
       |                                ^
     22|     expect(result.reasonCode).toBe('invalid_time');
     23|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

 Test Files  1 failed (1)
      Tests  1 failed (1)
   Start at  19:51:16
   Duration  549ms (transform 58ms, setup 0ms, collect 39ms, tests 6ms, environment 0ms, prepare 214ms)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/utils/availability.ts b/sis-05/project/src/utils/availability.ts
index 585043d..c283273 100644
--- a/sis-05/project/src/utils/availability.ts
+++ b/sis-05/project/src/utils/availability.ts
@@ -108,22 +108,35 @@ export function checkAvailability(input: AvailabilityInput): AvailabilityResult
     };
   }
 
-  // Rule 5: overlap (start < booking.end AND end > booking.start)
+  
+  // Rule 5: validate existing bookings and check overlaps
   for (const booking of bookings) {
     const bStartMins = parseTimeToMinutes(booking.start);
     const bEndMins = parseTimeToMinutes(booking.end);
 
-    if (bStartMins !== null && bEndMins !== null) {
-      if (startMins < bEndMins && endMins > bStartMins) {
-        return {
-          isAvailable: false,
-          reasonCode: 'overlap',
-          message: `Requested time conflicts with existing booking ${booking.id} (${booking.start}–${booking.end}).`,
-        };
-      }
+    // R1: Fail closed when existing booking data is malformed.
+    if (
+      bStartMins === null ||
+      bEndMins === null ||
+      bStartMins >= bEndMins
+    ) {
+      return {
+        isAvailable: false,
+        reasonCode: 'invalid_time',
+        message: `Invalid existing booking time for ${booking.id}.`,
+      };
+    }
+
+    if (startMins < bEndMins && endMins > bStartMins) {
+      return {
+        isAvailable: false,
+        reasonCode: 'overlap',
+        message: `Requested time conflicts with existing booking ${booking.id} (${booking.start}–${booking.end}).`,
+      };
     }
   }
 
+
   // Rule 6: available
   return {
     isAvailable: true,
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**
I mitigated R2 by adding explicit validation of the current time in project/src/booking.ts.
Previously, canBook() accepted negative current-time values, which could produce incorrect availability decisions.
I added a validation condition using Number.isInteger(now) and range checks to ensure that now is between 0 and 1440 minutes.
I rejected unrelated refactoring and dependency updates because they were unnecessary for this mitigation.
The R2 regression test failed before the correction and passed afterward. The existing booking behaviour remained unchanged, and all 35 automated tests passed.

The test that fails before the fix (or why a test is not feasible):

```text
 RUN  v2.1.9 /Users/daurenkaztay/Desktop/3year/SE /se-practice/sis-05/project

 ❯ src/R2-invalid-now.test.ts (2)
   ❯ R2: Current time validation (2)
     × R2 rejects a negative current time
     ✓ R2 accepts a valid future booking

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/R2-invalid-now.test.ts > R2: Current time validation > R2 rejects a negative current time
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/R2-invalid-now.test.ts:15:20
     13|     };
     14| 
     15|     expect(result).toBe(false);
       |                    ^
     16|   };
     17| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

 Test Files  1 failed (1)
      Tests  1 failed | 1 passed (2)
   Start at  19:56:38
   Duration  452ms (transform 28ms, setup 0ms, collect 20ms, tests 6ms, environment 0ms, prepare 51ms)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/booking.ts b/sis-05/project/src/booking.ts
index b0f658f..572cc4a 100644
--- a/sis-05/project/src/booking.ts
+++ b/sis-05/project/src/booking.ts
@@ -24,8 +24,15 @@ export function canBook({ start, end, now, blocked, bookings }: {
   blocked: boolean;
   bookings: { start: number; end: number }[];
 }): boolean {
+
+  
   if (!(0 <= start && start < end && end <= 1440)) return false;
-  if (!(start > now)) return false;
+
+  // R2: Validate current time and require a future start.
+  if (!Number.isInteger(now) || now < 0 || now > 1440 || start <= now) {
+  return false;
+ }
+
   if (end - start > 120) return false;
   if (blocked) return false;
   for (const b of bookings) }
```


### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
 RUN  v2.1.9 /Users/daurenkaztay/Desktop/3year/SE /se-practice/sis-05/project

 ✓ src/R2-invalid-now.test.ts (2)
 ✓ src/booking.test.ts (24)
 ✓ src/utils/R1-malformed-booking.test.ts (1)
 ✓ src/utils/availability.test.ts (8)

 Test Files  4 passed (4)
      Tests  35 passed (35)
   Start at  20:47:51
   Duration  592ms (transform 116ms, setup 0ms, collect 166ms, tests 13ms, environment 1ms, prepare 328ms)
```

Additional checks performed:

- `npm run lint`: PASS with a TypeScript compatibility warning.
- `npm run typecheck`: PASS.
- `npm run build`: PASS with a Browserslist warning.
- `git diff --check`: PASS.

Tests and checks I did not run, and why:

I did not run automated end-to-end browser tests because the project does not have an E2E framework configured.

I did not run CI checks because no CI workflow exists.

I did not perform production deployment or penetration testing because the application is local and uses fictional data.

I did not upgrade dependencies. The previously reported dependency vulnerabilities remain unresolved.


### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | Added validation of existing booking times in `availability.ts`. The R1 regression test failed before the fix and passed afterward. All 35 tests passed. |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | Added current-time validation in `booking.ts`. The R2 regression test failed before the fix and passed afterward. All 35 tests passed. |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->
Both targeted correctness risks were mitigated without changing the existing booking requirements.
R1 now rejects malformed existing booking times, preventing the checker from silently treating invalid booking data as available.
R2 now validates the current-time parameter before evaluating booking requests.
The remaining limitations include 24 previously reported npm dependency vulnerabilities, a TypeScript compatibility warning in ESLint, and outdated Browserslist data.
The project still lacks automated CI and end-to-end browser tests.
Both mitigations were intentionally small to preserve existing behaviour. Further improvements should be reviewed separately to avoid introducing unnecessary changes.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task


| Safeguard | For this project |
| --- | --- |
| The task | A hypothetical background AI agent reviews the Smart Campus booking validation and adds regression tests for additional time boundaries and malformed booking data. The agent must preserve AC1–AC5 and must not change the booking rules. |
| Isolation (branch or worktree) | Run the task in a separate Git branch named `sis-05-agent-tests`, preferably using an isolated worktree. The main development branch must remain unchanged until human review. |
| Allowed files | The agent may modify only test files under `project/src/`, including `project/src/booking.test.ts` and `project/src/utils/availability.test.ts`. Production source files and dependency configuration are read-only. |
| Commands | Allowed commands: `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, `git diff`, and `git status`. All execution results must be recorded. |
| Time limit | Maximum 30 minutes. If the task is incomplete, the agent must stop and report the current state without claiming completion. |
| Prohibited operations | No production deployment, destructive commands, secret access, dependency installation or upgrades without approval, modification of unrelated files, or automatic merging. |
| Required artifacts | A change summary, complete Git diff, regression test results, lint and typecheck results, build output, identified risks, and a list of tests or checks not executed. |
| Human approval, failure and rollback | Dauren must review the diff and verification evidence before accepting changes. If tests fail or the agent exceeds its scope, the changes must not be merged. The isolated branch is retained for investigation, and the original project remains unchanged. |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

The release decision is CONDITIONAL.
The project successfully passed all 35 automated tests, ESLint, TypeScript type checking, and the production build. R1 and R2 were mitigated using targeted regression tests that failed before the fixes and passed afterward. Their residual risk scores decreased to 3 and 2.
However, R3 remains unresolved because the baseline dependency audit reported 24 vulnerabilities, including three critical. The project also has no automated CI workflow and currently reaches only Agent-Readiness Level 2.
The application may be used for local demonstration with fictional data under human supervision. Dauren remains responsible for reviewing dependency vulnerabilities and implementing automated security checks before production deployment. External deployment and automatic agent merging remain prohibited.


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

In SIS #05, I used Gemini 4 Hydrogen to perform a read-only review of my Smart Campus Room Availability Checker. I provided the booking logic, availability checker, React component, dependency information, AGENTS.md, and baseline results. I also used ChatGPT (GPT-6) to help prepare agent instructions, regression tests, and documentation.
One useful Gemini finding was that the canBook() function did not validate the current-time parameter. I verified this by passing now = -10, which incorrectly returned true. I created a regression test that failed before the fix and passed after adding current-time validation.
However, not every AI suggestion was accurate. Gemini suggested that bookings ending at midnight could be rejected. I tested this with end = 1440, and the function returned true. This demonstrated why AI findings must be verified rather than accepted automatically.
During further investigation, I discovered another problem: malformed existing booking data was silently ignored. I reproduced the issue, added a failing R1 regression test, and updated the availability logic. After both mitigations, all 35 automated tests passed. ESLint, TypeScript checking, and the production build also succeeded, although some dependency-related warnings remained.
Updating AGENTS.md improved the development process by documenting the architecture, safe commands, testing requirements, and forbidden operations. It made the expected behaviour of coding agents clearer.
In the future, I would introduce continuous integration, automated security checks, and a more systematic dependency review. The baseline audit identified 24 vulnerabilities, so additional security work is necessary before considering production deployment.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT, December 6, 2026 |
| Exact model | GPT-6 |
| Prompt (summary) | I requested help updating the existing AGENTS.md for the Smart Campus project according to SIS #05 requirements. I provided the original AGENTS.md, package.json, and project structure. |
| Output I used | A revised AGENTS.md covering seven required topics, four forbidden actions, and project-specific commands. I also received a project README structure. |
| Problems I found in it | The suggested instructions required verification against the actual project configuration. In particular, the typecheck command had not been executed during the initial baseline checks. |
| Changes I made | I updated project/AGENTS.md and created project/README.md. I reviewed the Git diff and documented the instructions in report.md Section 3. |
| How I verified it | I executed npm test (32 PASS), npm run lint (PASS with warning), npm run typecheck (PASS), and npm run build (PASS). The documentation changes were committed as cef20b4. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, December 6, 2026 |
| Exact model | GPT-6 |
| Prompt (summary) | I requested step-by-step assistance with mitigating confirmed risks R1 and R2. The required workflow was to reproduce each problem using a failing test, apply a minimal correction, review the diff, and run regression checks. |
| Output I used | ChatGPT proposed an R1 regression test and validation for malformed existing bookings in availability.ts. It also proposed an R2 regression test and current-time validation in booking.ts. |
| Problems I found in it | The R1 patch introduced a whitespace-only line detected by git diff --check. I also needed to preserve the complete failing test outputs as evidence instead of recording only the final passing results. |
| Changes I made | I created R1-malformed-booking.test.ts and R2-invalid-now.test.ts, applied the two validation fixes, and documented their failing tests, changes, and verification results in report.md Section 8. |
| How I verified it | R1 failed before correction and passed afterward. R2 initially produced 1 failed and 1 passed test, then 2 passed after correction. The final test suite passed 35/35 tests. ESLint, typecheck, and build succeeded. The mitigation commits were 593af70 and 01e8d93. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | ChatGPT, December 6, 2026 |
| Exact model | GPT-6 |
| Prompt (summary) | I requested step-by-step assistance with mitigating confirmed risks R1 and R2. The required workflow was to reproduce each problem using a failing test, apply a minimal correction, review the diff, and run regression checks. |
| Output I used | ChatGPT proposed an R1 regression test and validation for malformed existing bookings in availability.ts. It also proposed an R2 regression test and current-time validation in booking.ts. |
| Problems I found in it | The R1 patch introduced a whitespace-only line detected by git diff --check. I also needed to preserve the complete failing test outputs as evidence instead of recording only the final passing results. |
| Changes I made | I created R1-malformed-booking.test.ts and R2-invalid-now.test.ts, applied the two validation fixes, and documented their failing tests, changes, and verification results in report.md Section 8. |
| How I verified it | R1 failed before correction and passed afterward. R2 initially produced 1 failed and 1 passed test, then 2 passed after correction. The final test suite passed 35/35 tests. ESLint, typecheck, and build succeeded. The mitigation commits were 593af70 and 01e8d93. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 23 checks passed. No remaining FAIL or ERROR. |
