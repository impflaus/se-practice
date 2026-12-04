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
| Baseline commit — Part 1, step 5 | c250e99 |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest 2.1.9 |
| Low-code builder | Google Sheets |
| Assistant (tool) | Gemini |
| Its exact model (with its version, or `not displayed`) | Gemini 4 Hydrogen |
| Where the code build ran (Bolt.new / my computer / Codespace) | My computer (macOS) |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | c250e99 |
| The availability function (file and name) | app/src/booking.ts — canBook() |
| The booking data the page holds now | Aurora Hall — North Wing; bookings 09:00–10:00 and 13:00–14:00. |
| The behaviour I expect, in one sentence | The application checks whether the requested room and time interval are available without modifying existing bookings. |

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
Here is the implementation of the Smart Campus Room Availability Checker following the deterministic rule hierarchy and acceptance criteria specified in Section 3 of the contract.

Implementation Architecture

The architecture separates the deterministic business rules from the React user interface to keep validation logic testable, pure, and independent of component lifecycle side effects.

1. src/utils/availability.ts: Pure deterministic evaluation engine.
2. src/components/RoomChecker.tsx: Responsive React UI component.
3. src/utils/availability.test.ts: Vitest test suite covering T1–T8.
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
| T1 | 11:30, 60 min, blocked=false, now=09:00 | Available; reasonCode=available | isAvailable=true, reasonCode=available | PASS | TRUE, available | PASS |
| T2 | 10:30, 60 min, blocked=false, now=09:00 | Unavailable; reasonCode=overlap | isAvailable=false, reasonCode=overlap | PASS | FALSE, overlap | PASS |
| T3 | 11:30, 60 min, blocked=true, now=09:00 | Unavailable; reasonCode=room_blocked | isAvailable=false, reasonCode=room_blocked | PASS | FALSE, room_blocked | PASS |
| T4 | 11:30, 0 min, blocked=false, now=09:00 | Validation error; reasonCode=invalid_time | isAvailable=false, reasonCode=invalid_time | PASS | FALSE, invalid_time | PASS |
| T5 | 11:30, 121 min, blocked=false, now=09:00 | Validation error; reasonCode=too_long | isAvailable=false, reasonCode=too_long | PASS | FALSE, too_long | PASS |
| T6 | 08:00, 30 min, blocked=false, now=09:00 | Validation error; reasonCode=past_time | isAvailable=false, reasonCode=past_time | PASS | FALSE, past_time | PASS |
| T7 | 13:00, 60 min, blocked=false, now=09:00 | Available; reasonCode=available | isAvailable=true, reasonCode=available | PASS | TRUE, available | PASS |
| T8 | Inspect bookings after T1-T7 | Unchanged: B1 10:00-11:00, B2 14:00-15:00 | Both bookings unchanged after all seven checks | PASS | B1 and B2 remained unchanged | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 | 3 |
| Implementation | 30 | 7 |
| Debugging | 4 | 0 |
| Testing | 8 | 7 |

The minutes are retrospective estimates based on the recorded work timeline, not separately timed measurements.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 1 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Source code can be inspected using Git diff, ESLint, Vitest, and manual browser testing. | Formulas and input cells are inspected directly in Google Sheets, and the eight test cases are executed manually. |
| How it is exported | The source files are stored in Git, and Vite can generate a production build using npm run build. | The spreadsheet was exported as room-checker.xlsx. |
| How it is version-controlled | Git commits and GitHub branches provide a history of changes. | The exported Excel file is committed to Git. Google Sheets also provides its own version history. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both implementations passed 8 out of 8 required acceptance cases. The code-based version also passed 32 automated Vitest tests. | measured |
| Google Sheets felt simpler for creating a small form and checking booking rules, while React and TypeScript offered more control over the interface and automated testing. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Tested invalid duration values and inspected unsafe HTML operations. | ok | ok | React rejected -5 with invalid_time. Its numeric input does not accept ordinary text or HTML input. Google Sheets returned invalid_time for abc, -5, and an HTML injection string. |
| Permissions and public sharing | Checked application access and Google Sheets sharing settings. | n/a | ok | React was tested locally at localhost:5173, without a public deployment. Google Sheets uses Restricted access. |
| Secrets | Searched React source files for common secret identifiers and checked the spreadsheet configuration. | ok | ok | The source search found no API_KEY, SECRET, PASSWORD, or TOKEN matches. No API credentials were configured in the spreadsheet. |
| Connector access | Inspected whether external data connections were required. | n/a | n/a | Both implementations use fictional local or fixed booking data. No external data connectors were configured. |
| Dependency and platform updates (SCA) | Ran npm audit and reviewed responsibility for platform updates. | issue | n/a | npm audit reported 24 vulnerabilities: 2 low, 7 moderate, 12 high, and 3 critical. Google manages Sheets platform updates; an independent dependency audit was not performed. |
| Safe manual runtime checks (DAST) | Tested invalid values and HTML input on my own applications. | ok | ok | React returned invalid_time for -5; its numeric field did not accept alphabetic or HTML text. Google Sheets returned invalid_time for all three hostile inputs without visibly executing the HTML string. |

**Only my own builds and my own account were tested:** yes 

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 PASS | 8/8 PASS | All required T1–T8 cases passed. Code-based was tested with Vitest, and low-code was tested manually in Google Sheets. |
| Build and repair time | 34 minutes (estimated) | 7 minutes (estimated) | Implementation + debugging from Section 7.1. These are retrospective estimates rather than separately recorded measurements. |
| Customization | React and TypeScript allow direct changes to components, validation, and booking logic. | Google Sheets allows changes through formulas, cells, and formatting. | Source files in app/src/ and formulas in the exported spreadsheet. |
| Security controls | Input validation and React text rendering; 24 dependency vulnerabilities reported by npm audit. | Input validation through formulas and Restricted sharing access. | Security review in Section 8. |
| Versioning / portability | Git commits, source code, and a production build. | Google Sheets version history and an exported XLSX file. | Git history and lowcode/room-checker.xlsx. |
| Ongoing cost | No paid service was required for the local implementation. Dependencies require maintenance. | Implemented using a free personal Google account. | Local development environment and Google Sheets free access. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
I am comparing two implementations of the Smart Campus Room Availability Checker for Practice #12.

Both implementations use the same contract:
- Room A-101
- Booking B1: 10:00–11:00
- Booking B2: 14:00–15:00
- Current time: 09:00
- Six deterministic reason codes
- Acceptance criteria SC1–SC6

Code-based implementation:
- React, TypeScript, Vite
- 8/8 acceptance tests passed
- 32/32 Vitest tests passed
- Production build successful
- ESLint: 0 errors
- npm audit: 24 vulnerabilities, including 3 critical
- Git version control

Low-code implementation:
- Google Sheets, free personal account
- 8/8 manually executed acceptance tests passed
- Formulas calculate availability, reason code, and message
- Restricted sharing access
- Exported as room-checker.xlsx

Security:
- Both implementations reject invalid duration values.
- React uses a numeric input and rejected -5.
- Google Sheets rejected abc, -5, and HTML injection text.
- No unsafe HTML operations or common secret identifiers were found in the inspected React source.
- No external data connectors were configured.

The implementation and debugging times were not separately measured. Do not invent time measurements.

Use these facts as the evidence for the comparison.

Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
### Operational & Architectural Assessment

---

### Key Trade-Off Matrix

| Dimension | Code-Based (React, TS, Vite) | Low-Code (Google Sheets) | Verdict / Primary Advantage |
| --- | --- | --- | --- |
| **Correctness** | Fully automated logic; 8/8 AC and 32/32 Vitest tests pass cleanly. | 8/8 AC manually verified; formula-based calculation engine. | **Code-Based**: Automated test suite eliminates regression risk during changes. |
| **Maintainability** | High initial setup; structured via Git, TypeScript types, and modular files. | Fast to tweak, but manual verification degrades at scale; no native CI/CD. | **Code-Based**: Version control (Git) allows branching, auditing, and multi-dev workflows. |
| **Portability** | High technical portability; builds to static bundle deployable on any web host. | Tied to Google Workspace ecosystem or `.xlsx` runtime engines. | **Code-Based**: Vendor-neutral; can run completely offline or on host of choice. |
| **Cost Profile** | High upfront dev labor; zero ongoing software license fee (open-source stack). | Instant setup; zero initial cost on free account, but scaling costs track Google Workspace seats. | **Contextual**: Low-code wins short-term MVP speed; code-based wins long-term infrastructure scaling. |
| **Security Risk** | Supply chain vulnerability (24 package advisories); runtime code fully isolated. | No dependency advisories, but high access governance risk (sharing permissions, data exfiltration). | **Draw**: Code faces supply-chain risks; Low-code faces authorization and data governance risks. |

---

### Core Dimension Breakdown

#### 1. Correctness

* **Code-Based:** Both functional correctness and edge-case behavior are verified automatically via 32 unit tests and 8 acceptance criteria. The logic is deterministic, enforced at compile time with TypeScript types, and validated via Vitest.
* **Low-Code:** The formulas achieve 100% manual test compliance on AC1–SC6. However, correctness relies entirely on spreadsheet recalculation mechanics and human validation. A formula reference error (e.g., accidental relative cell drift upon row insertion) can silently break calculation correctness without failing a build process.

#### 2. Maintainability

* **Code-Based:** Strong developer maintainability. Source code is tracked in Git with zero linter errors. Modifying business rules requires editing isolated pure functions (e.g., `availability.ts`) backed by instant unit test feedback.
* **Low-Code:** Weak long-term maintainability. Spreadsheet formulas become unreadable as nested IF/LOOKUP logic expands. Exporting to `room-checker.xlsx` creates static snapshots that decouple local edits from live versions, making line-by-line diff tracking nearly impossible compared to Git commits.

#### 3. Portability

* **Code-Based:** Excellent platform portability. Compiles down to standard HTML/JS/CSS assets via Vite. Can be containerized, deployed on static site hosting (Netlify, Vercel, S3), or executed completely air-gapped without external runtime dependencies.
* **Low-Code:** Lock-in to spreadsheet runtimes. While `room-checker.xlsx` can open in Microsoft Excel or LibreOffice, proprietary Google Sheets functions (if present) may break upon export. It cannot run as a headless API or integrate cleanly into custom microservices without middleware connectors.

#### 4. Cost

* **Code-Based:** Higher upfront labor cost (requires developer setup, build pipelines, and testing). Near-zero operational running cost because the static build requires minimal hosting resources and relies on free open-source frameworks.
* **Low-Code:** Zero upfront software cost when using a free personal Google account. However, scaling inside an organization incurs per-user Google Workspace license fees, and labor costs rise over time when maintaining manual spreadsheet testing routines.

#### 5. Security Profile

* **Code-Based:** Client-side execution is isolated, handling invalid inputs cleanly (e.g., rejecting `-5`). However, `npm audit` flagged **24 vulnerabilities (including 3 critical)**. While source-code inspection shows no raw innerHTML usage or embedded credentials, transitive node package dependencies pose supply-chain entry points if deployed into production unpatched.
* **Low-Code:** Native input validation correctly handles text injection (`abc`), negative values (`-5`), and script tags. However, security depends on identity and access management. Restricted access on a free personal Google account risks accidental dataset exposure, uncontrolled downloading/cloning, or link-sharing misconfigurations, making platform security a governance risk rather than a code execution risk.

---

### Unsupported Assumptions

1. **Assumption:** *The React application is safe to deploy because ESLint passed and source code contains no hardcoded secrets.*
* **Why Unsupported:** Passing static linting and manual source inspection does not mitigate the **3 critical npm vulnerabilities** in the transitive dependency tree.


2. **Assumption:** *Google Sheets is inherently secure because access is set to "Restricted sharing."*
* **Why Unsupported:** "Restricted" status on a personal account lacks enterprise features (Data Loss Prevention, audit logs, domain restrictions). Anyone granted View/Edit access can clone, export to `.xlsx`, or forward data beyond control boundaries.


3. **Assumption:** *Both systems perform equally fast in real-world use because build times were unmeasured.*
* **Why Unsupported:** Cold-start formula execution in cloud spreadsheets differs significantly from localized, client-side React rendering under varying network conditions.



---

### Risk Analysis & Observable Verification Evidence

```
[Risk Identified] -------------------> [Observable Evidence Needed]
1. Critical Supply-Chain Exploit ----> Run `npm audit --omit=dev` & inspect dependency call graph
2. Spreadsheet Governance Leak ------> Audit Workspace Sharing Audit Logs & download permissions
3. Regression via Untested Formula --> Insert row into Sheet & observe if formulas return incorrect values

```

#### Risk 1: Transitive Dependency Exploitation (React)

* **Risk:** A critical advisory in a build or runtime package could expose the application or build pipeline to remote code execution or supply-chain compromise.
* **Observable Evidence Needed to Verify:**
1. Run `npm audit --omit=dev` to determine if the 3 critical vulnerabilities affect production runtime code or developer tooling only.
2. Run `npm explain <vulnerable-package>` to trace the exact path from direct dependencies to the vulnerable package.
3. Execute dependency reachability tools (e.g., static AST call-graph analysis) to verify if the vulnerable function is actually invoked by the codebase.



#### Risk 2: Data Exfiltration & Uncontrolled Access (Google Sheets)

* **Risk:** The spreadsheet context can be downloaded, duplicated, or re-shared without audit trails, circumventing access restrictions.
* **Observable Evidence Needed to Verify:**
1. Inspect file permissions to check if *"Editors can change permissions"* and *"Viewers can download/copy"* checkboxes are enabled.
2. Perform a test share to an external personal account to verify whether enterprise policy blocks cross-domain sharing.
3. Inspect Google Drive activity logs to see if prior versions containing historical data are exposed via Version History.



#### Risk 3: Silent Logic Regressions (Google Sheets)

* **Risk:** Modifying sheet layout (adding columns, pasting rows, altering cell ranges) breaks formulas without surfacing automated build or test errors.
* **Observable Evidence Needed to Verify:**
1. Insert a blank row above the formula range and check if cell references in evaluation formulas update or throw `#REF!`/silent logical errors.
2. Change local regional settings (e.g., decimal comma vs. point) in `room-checker.xlsx` and verify if time parsing breaks.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| The code-based implementation passed 8/8 acceptance cases and 32/32 Vitest tests. | I ran npx vitest run. The terminal reported 32 passed tests across two test files, including T1-T8. | confirmed |
| The low-code implementation passed 8/8 manually verified acceptance cases. | I tested T1-T7 in Google Sheets and checked that bookings B1 and B2 remained unchanged for T8. All results matched the expected reason codes. | confirmed |
| npm audit reported 24 vulnerabilities, including 3 critical. | I ran npm audit and reviewed the actual report: 2 low, 7 moderate, 12 high, and 3 critical vulnerabilities. | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->
I recommend the code-based implementation for the Smart Campus Room Availability Checker. Both implementations passed all eight acceptance tests, but the code-based version also passed 32 automated Vitest tests. This makes it easier to detect regression problems after future changes. React and TypeScript also provide clearer separation of validation, booking rules, and UI components. Google Sheets is suitable for a small prototype, but testing its formulas requires more manual work. However, the code-based version still has 24 reported dependency vulnerabilities that must be addressed before production deployment. Exact development-time differences were not measured, so I cannot conclude which implementation was faster.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | No remaining checker failures. |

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
In this practice, I compared two implementations of the Smart Campus Room Availability Checker: React with TypeScript and Google Sheets. Gemini generated the availability logic, interface, and eight test cases. I manually added the code to my project and discovered that the application initially showed a blank page because the useState import was missing. After fixing the issue, I tested the interface on desktop and mobile. All 32 Vitest tests passed.
I also implemented the same booking rules in Google Sheets and tested T1–T8 manually. T7 confirmed that a booking ending exactly when another begins is available. Both implementations passed 8/8 acceptance tests. The security review also revealed 24 npm vulnerabilities, showing that functional correctness does not guarantee security.