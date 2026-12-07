# SIS #06 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup


| | |
| --- | --- |
| Application (name, and what it does in one line) | Student Event Seat Checker — validates seat requests for a fictional student event. |
| The feature (one line) | Check whether a request for 1–4 seats can be accepted without changing the remaining seat count. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript, HTML, CSS, Node.js |
| Low-code platform and plan | Google Sheets, free Google account |
| Assistant (tool) | Gemini |
| Exact model (with its version, or `not displayed`) | Gemini 4 Hydrogen |
| Environment (OS, browser, editor, runtime versions) | macOS, Google Chrome, Visual Studio Code, Node.js v24.13.1, npm 11.8.0, Python 3.12.7 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

The Student Event Seat Checker is a small application designed for students and event organizers who need to check whether a seat request can be accepted for a university event. For example, students may want to attend a workshop, club meeting, or educational seminar with a limited number of available seats.
The main problem is that event organizers must validate seat requests before accepting them. A student might request too many seats, enter an invalid number, or try to register for an event that is already closed. Without proper validation, the application could display incorrect availability information.
The selected feature checks one seat request using three inputs: requested seats, remaining seats, and event status. A student can request between one and four seats. The application returns an availability decision, a reason code, and a clear message explaining the result.
The feature will be implemented in two ways: a code-based application using JavaScript, HTML, and CSS, and a low-code implementation using Google Sheets with formulas. Both implementations will use identical validation rules and test cases.
The scope includes input validation, seat availability checking, failure messages, and repeated checks. It excludes authentication, payments, real student records, databases, and actual reservations. All sample data will be fictional.


### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.


| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid request for an open event with enough remaining seats returns `available`. | normal | Submit 2 requested seats with 10 remaining seats and event status open. |
| AC2 | Requested seats must be a whole number from 1 to 4. Any other value returns `invalid_request`. | invalid input | Test requests of 0, 5, and 2.5 seats. |
| AC3 | Remaining seats must be a whole number from 0 to 100. Invalid values return `invalid_capacity`. | invalid input | Enter -1 as the remaining seat count. |
| AC4 | A closed event returns `event_closed`, even when enough seats remain. | failure | Submit a valid request while event status is closed. |
| AC5 | A request exceeding the remaining seats returns `insufficient_seats`. | failure | Request 3 seats when only 2 remain. |
| AC6 | Repeating the same request returns the same decision and does not change the remaining seat count. | normal | Perform the same check twice and compare both results and the remaining seats. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `requestedSeats`: integer from 1 to 4. `remainingSeats`: integer from 0 to 100. `eventOpen`: boolean (`true` or `false`). |
| Outputs | `isAvailable`: boolean. `reasonCode`: `available`, `invalid_request`, `invalid_capacity`, `event_closed`, or `insufficient_seats`. `message`: a user-readable explanation. |
| Rules | Check requested seats first, remaining seats second, event status third, and seat sufficiency fourth. Return `available` only if every check passes. Checking availability must not modify any input or reduce the remaining seats. |
| Error feedback | `invalid_request`: "Choose 1 to 4 whole seats." `invalid_capacity`: "Enter 0 to 100 whole remaining seats." `event_closed`: "Event registration is closed." `insufficient_seats`: "Not enough seats available." `available`: "Seats are available." |

Example data, at least three rows:


| # | Input | Expected result |
| --- | --- | --- |
| 1 | requestedSeats=2, remainingSeats=10, eventOpen=true | `available`, isAvailable=true, "Seats are available." |
| 2 | requestedSeats=3, remainingSeats=2, eventOpen=true | `insufficient_seats`, isAvailable=false, "Not enough seats available." |
| 3 | requestedSeats=2, remainingSeats=10, eventOpen=false | `event_closed`, isAvailable=false, "Event registration is closed." |
| 4 | requestedSeats=0, remainingSeats=10, eventOpen=true | `invalid_request`, isAvailable=false, "Choose 1 to 4 whole seats." |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.js` | Validates requested seats (1–4) and remaining seats (0–100), rejecting invalid or non-integer values. |
| Core logic | `code/logic.js` | Applies event status and seat availability rules, returning the correct reason code and message. |
| User-facing output | `code/app.js`, `code/index.html` | Reads form inputs, calls checkSeats(), and displays AVAILABLE or UNAVAILABLE with a message. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
npm start
npm test
npm run check
node --check server.js
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->
evidence/code-demo.png
The screenshot shows the working Student Event Seat Checker in Google Chrome on localhost:3000.
The test input is requestedSeats=2, remainingSeats=10, and eventOpen=true.
The application displays AVAILABLE, reasonCode=available, and the message "Seats are available." The remaining seat count stays at 10.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Requested step-by-step assistance from ChatGPT (GPT-6) to implement the feature using JavaScript, HTML, and CSS according to the contract written before development. | To build the code-based version against the predefined acceptance criteria. |
| 2 | edit | Manually created and integrated the validation, logic, interface, test, and local server files from the provided code snippets. | To make the application executable in the local project structure. |
| 3 | decision | Selected native JavaScript modules and the Node.js built-in test runner without third-party dependencies. | To reduce setup complexity and simplify local verification. |
| 4 | decision | Kept availability checks read-only, without modifying the remaining seat count. | To satisfy AC6 and ensure repeated checks return consistent results. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform


| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | free Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/student-event-seat-checker.xlsx` |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.


| Part | How I configured it |
| --- | --- |
| Inputs | B2 contains requested seats (1–4), B3 contains remaining seats (0–100), and B4 contains a checkbox representing whether the event is open. |
| Rules | B7 applies the same validation order as the JavaScript implementation: validate requested seats, validate remaining capacity, check event status, and check whether enough seats remain. |
| Outputs | B6 shows the boolean availability result, B7 shows the reason code, B8 displays the corresponding message, and B9 shows the unchanged remaining seat count. |
| Sample data | The initial test uses requestedSeats=2, remainingSeats=10, and eventOpen=TRUE. The expected result is available with 10 remaining seats. |
| Expressions | B7 uses nested IF, OR, ISNUMBER, and INT functions. B6 uses `=B7="available"`. B8 uses SWITCH to display the reason message. B9 uses `=B3` to preserve the remaining seat count. |

### 4.3 Restrictions and workarounds


| Restriction | Workaround |
| --- | --- |
| Google Sheets initially displayed a formula syntax error because the spreadsheet locale required semicolons instead of commas as function argument separators. | I replaced commas with semicolons in the formulas and verified that the calculations returned the expected results. |
| The initial remaining-seat output did not automatically follow changes to the input value. | I replaced the value in B9 with `=B3`, ensuring that the displayed remaining seats always match the input without being reduced. |
| Google Sheets does not provide the same source-code version control workflow as Git. | I exported the spreadsheet as `student-event-seat-checker.xlsx` and included screenshots documenting the working configuration. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

None of the availability results were simulated or manually entered as outputs. The Google Sheets formulas calculated the results from the input values.
The implementation is a read-only availability checker. Actual seat reservations, authentication, payments, and database persistence are outside the defined feature scope.
The test cases were performed using fictional data. No paid features or external integrations were required.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | requested=2, remaining=10, open=true | `available`; true; remaining=10 | `available`; true; npm test passed | PASS | `available`; TRUE; B9=10 | PASS |
| T2 | boundary | requested=1, remaining=1, open=true | `available`; true; remaining=1 | `available`; true; npm test passed | PASS | `available`; TRUE; B9=1 | PASS |
| T3 | boundary | requested=4, remaining=4, open=true | `available`; true; remaining=4 | `available`; true; npm test passed | PASS | `available`; TRUE; B9=4 | PASS |
| T4 | invalid | requested=0, remaining=10, open=true | `invalid_request`; false; remaining=10 | `invalid_request`; false; npm test passed | PASS | `invalid_request`; FALSE; B9=10 | PASS |
| T5 | invalid | requested=2, remaining=-1, open=true | `invalid_capacity`; false; remaining=-1 | `invalid_capacity`; false; npm test passed | PASS | `invalid_capacity`; FALSE; B9=-1 | PASS |
| T6 | error | requested=2, remaining=10, open=false | `event_closed`; false; remaining=10 | `event_closed`; false; npm test passed | PASS | `event_closed`; FALSE; B9=10 | PASS |
| T7 | error | requested=3, remaining=2, open=true | `insufficient_seats`; false; remaining=2 | `insufficient_seats`; false; npm test passed | PASS | `insufficient_seats`; FALSE; B9=2 | PASS |
| T8 | repeated | requested=2, remaining=3, open=true; check twice | Both checks `available`; true; remaining stays 3 | Two identical results; remaining=3; npm test passed | PASS | Repeated input produced `available`; TRUE; B3=3 and B9=3 | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->
I used Gemini 4 Hydrogen in a separate chat for a read-only review of the Student Event Seat Checker.
The assistant received the application source files, the feature contract, and the existing test results. It was explicitly instructed not to modify files, install dependencies, or invent verification results.
The findings were treated as candidates rather than confirmed defects. I independently checked the relevant code and executed targeted tests before assigning labels.

What you sent, exactly:

```text
Perform a read-only agentic code review of my Student Event Seat Checker application for SIS #06.
The application uses JavaScript, HTML, CSS, and Node.js. It validates student event seat requests without creating actual bookings.
STRICT READ-ONLY REQUIREMENTS:
- Do not create, modify, rename, or delete any files.
- Do not automatically fix issues.
- Do not install packages or execute destructive commands.
- Do not invent test results or security vulnerabilities.
- Only inspect the supplied code and report potential findings.
Review these five areas:
1. Correctness — validation logic, boundary conditions, input types, and compliance with the feature contract.
2. Security — injection, XSS, unsafe input handling, and potential exposure of sensitive information.
3. Maintainability — code structure, duplication, readability, and separation of responsibilities.
4. Testing — missing edge cases, weak assertions, and insufficient test coverage.
5. Failure handling — unexpected input, HTTP errors, runtime exceptions, and user-facing error messages.
Identify at least five candidate findings across these areas.
For each finding, provide:
- Finding number (F1, F2, etc.)
- Area
- Exact file and line number
- Description of the potential issue
- Possible consequence
- A reproducible verification procedure
- A suggested minimal fix
Separate facts directly visible in the supplied files from hypotheses that require testing.
Known verification results:
- Node.js built-in tests: 8/8 PASS.
- JavaScript syntax checks: PASS.
- Local server: running successfully.
- Browser demonstration: working.
- The application uses fictional data only.
- The application does not modify remaining seats.
Do not claim that any additional tests were executed unless their real output is provided.
Return your review as a structured report with a findings summary and detailed explanations.
```

The answer, pasted unedited:

```text
Here is the read-only agentic code review of your Student Event Seat Checker application for SIS #06, structured according to your requirements.

---

Executive Summary & Findings Overview

| Finding ID | Area | Exact File & Line | Short Description | Label |
| --- | --- | --- | --- | --- |
| **F1** | Correctness | `app.js:28-29`

 | Mismatch between raw input string and validated numeric value for `remainingDisplay` | Confirmed |
| **F2** | Security | `server.js:9-25`

 | Lack of URL decoding and path normalization leading to potential path traversal risk | Plausible |
| **F3** | Maintainability | `app.js:10-13` & `validation.js:2-19`

 | Duplicate string trimming and parsing responsibility split across UI and validation layers | Plausible |
| **F4** | Testing | `logic.test.js:5-13`

 | Missing test coverage for floating-point / decimal inputs (e.g., `2.5`) and non-numeric strings | Confirmed |
| **F5** | Failure Handling | `app.js:12` & `logic.js:4`

 | `NaN` inputs pass silently into validation, relying on implicit comparison failures rather than explicit type checks | Confirmed |

---

Fact vs. Hypothesis Ledger

* **Facts Directly Visible in Supplied Files:**
* `readNumber()` in `app.js:10-13` returns `NaN` when an input is empty or contains non-numeric text.


* `app.js:28-29` reads `document.getElementById('remaining').value` directly from the DOM input rather than using `remainingSeats` or the validation result.


* `logic.test.js` contains 8 test cases, none of which supply float values like `2.5` or `NaN`.


* `server.js` does not call `decodeURIComponent()` or sanitize path delimiters (e.g., `../`) on `req.url` before `files[path]` lookup, though it relies on exact key matching in `files` object.


* Node.js built-in tests pass (8/8 PASS) as specified.




* **Hypotheses Requiring Testing:**
* Special URL encodings or query parameters (e.g., `http://localhost:3000/?foo=bar`) cause `server.js` to return `404 Not Found` because `new URL(req.url, ...).pathname` retains query string paths while exact key matching fails.


* If a user types `2.5` into `#requested`, `Number.isInteger(2.5)` returns `false`, causing `validateInputs` to return `invalid_request`, but this path is unhedged by explicit unit tests.





---

Detailed Findings
F1: Output Display Mismatch on Invalid Remaining Seats

* **Area:** Correctness
* **Exact File & Line:** `app.js:28-29`


* **Description:** In `app.js`, `remainingDisplay.textContent` is set using `document.getElementById('remaining').value` directly (the raw user input string), rather than checking if the input is valid or formatting the processed numeric value. If a user submits an invalid input (e.g., `-5` or `abc`), the UI banner displays `UNAVAILABLE` alongside `Remaining Seats: -5` or `Remaining Seats: abc`, despite the feature contract stating that invalid inputs trigger validation errors (`invalid_capacity`).


* **Possible Consequence:** Displaying raw invalid user input back to the user in the result status section creates inconsistent UI state where invalid capacity text is rendered as valid capacity context.


* **Reproducible Verification Procedure:**
1. Open the application in the browser at `[http://127.0.0.1:3000](http://127.0.0.1:3000)`.


2. Enter `2` for Requested Seats and `-5` for Remaining Seats.


3. Click "Check Availability".


4. Observe that while the status reads `UNAVAILABLE` and reason reads `invalid_capacity`, the footer text displays `Remaining Seats: -5`.




* **Suggested Minimal Fix:**
javascript
// Change line 28-29 in app.js from:
// remainingDisplay.textContent = `Remaining Seats: ${document.getElementById('remaining').value}`;
// To:
remainingDisplay.textContent = Number.isInteger(remainingSeats) && remainingSeats >= 0 && remainingSeats <= 100
  ? `Remaining Seats: ${remainingSeats}`
  : '';


---

F2: Unsanitized Path Parsing in HTTP Static Server

* **Area:** Security
* **Exact File & Line:** `server.js:12-14`


* **Description:** `server.js` resolves incoming requests using `const path = new URL(req.url, 'http://localhost').pathname` and directly indexes into the `files` object. While the whitelist dictionary `files` prevents arbitrary filesystem access under standard static lookups, `new URL()` does not normalize path traversal sequences if keys are dynamically modified or extended, nor does it strip matrix parameters or query string noise before key checking.


* **Possible Consequence:** Requests containing unexpected query parameters (e.g., `GET /app.js?v=1`) fail with a `404 Not Found` error because `/app.js?v=1`'s pathname strictly evaluates to `/app.js`, but any sub-path manipulation could cause route resolution mismatches.


* **Reproducible Verification Procedure:**
1. Start the server using `npm start`.


2. Issue a request using `curl`: `curl -i [http://127.0.0.1:3000/app.js?v=1.0](http://127.0.0.1:3000/app.js?v=1.0)`.


3. Observe that `server.js` returns HTTP 404 because query parameters prevent matching, despite `/app.js` being a valid script route.




* **Suggested Minimal Fix:**
javascript
// In server.js line 12:
const url = new URL(req.url, 'http://localhost');
const file = files[url.pathname];





---

F3: Split Parsing Responsibility Between UI and Validation Core

* **Area:** Maintainability
* **Exact File & Line:** `app.js:10-13` & `validation.js:2-19`


* **Description:** `app.js` implements string-to-number parsing in `readNumber()` using `trim()`, empty string checks, and `Number()` conversion. It then passes the resulting numbers (or `NaN`) to `checkSeats()` in `logic.js`, which passes them to `validateInputs()` in `validation.js`. This splits input sanitation across two boundaries: presentation layer trims empty strings, while domain layer checks `Number.isInteger()`.


* **Possible Consequence:** Reusing `validateInputs()` or `checkSeats()` in a non-browser environment (e.g., direct API handler or CLI tool) with raw string inputs will bypass `app.js`'s empty string handling, causing `Number("")` (which equals `0`) to fail with integer zero validation rather than explicit type errors.


* **Reproducible Verification Procedure:**
1. Execute `node -e "import('./validation.js').then(m => console.log(m.validateInputs('', 10)))"` in terminal.


2. Observe that passing `""` (empty string) coerced to number `0` returns `reasonCode: 'invalid_request'`, confusing empty input with explicit integer zero input.




* **Suggested Minimal Fix:** Move coercion and strict type enforcement into `validation.js` so that `validateInputs()` explicitly checks `typeof requestedSeats !== 'number'` before evaluation.



---

F4: Insufficient Unit Test Coverage for Non-Integer and Decimal Inputs

* **Area:** Testing
* **Exact File & Line:** `logic.test.js:5-13`


* **Description:** The test suite in `logic.test.js` contains 8 test cases (T1–T8) covering boundary integer limits (`1`, `4`, `0`, `-1`, `100`), closed status, and seat sufficiency. However, there are zero tests asserting the behavior of float/decimal inputs (such as `requestedSeats = 2.5`), string values, or `NaN` inputs, despite AC2 explicitly stating "Test requests of 0, 5, and 2.5 seats".


* **Possible Consequence:** Regressions in `Number.isInteger()` checks in `validation.js` could allow fractional seat requests (e.g., requesting 1.5 seats) to pass undetected if code changes rely solely on the existing test suite.


* **Reproducible Verification Procedure:**
1. Inspect `logic.test.js` lines 5–13.


2. Verify that `cases` array does not include any decimal input (e.g., `2.5`).




* **Suggested Minimal Fix:** Add test cases for decimal inputs and `NaN` to `logic.test.js`:
javascript
// Add to cases array in logic.test.js:
['T9 decimal request', 2.5, 10, true, 'invalid_request', false],
['T10 NaN capacity', NaN, 10, true, 'invalid_request', false]

---

F5: Implicit NaN Handling via `Number.isInteger()` Failure

* **Area:** Failure Handling
* **Exact File & Line:** `app.js:12` & `validation.js:2`


* **Description:** When a user enters non-numeric text (e.g., `abc`) into the input fields, `readNumber()` returns `NaN`. `validateInputs()` in `validation.js` evaluates `!Number.isInteger(NaN)`, which evaluates to `true`. Consequently, it returns `{ isAvailable: false, reasonCode: 'invalid_request', message: 'Choose 1 to 4 whole seats.' }`.


* **Possible Consequence:** While the system safely rejects the input without throwing a runtime error, relying on implicit `NaN` rejection via integer checks generates generic error messages ("Choose 1 to 4 whole seats.") rather than distinct feedback for non-numeric/corrupted inputs.


* **Reproducible Verification Procedure:**
1. Open the application in Chrome.


2. Type `xyz` into the "Requested Seats" field.


3. Click "Check Availability".


4. Observe that the system displays `invalid_request` with "Choose 1 to 4 whole seats.", treating text strings identically to out-of-range integer numbers.




* **Suggested Minimal Fix:**
```javascript
// In validation.js:
if (typeof requestedSeats !== 'number' || Number.isNaN(requestedSeats) || !Number.isInteger(requestedSeats) || requestedSeats < 1 || requestedSeats > 4) {
  return {
    isAvailable: false,
    reasonCode: 'invalid_request',
    message: 'Choose 1 to 4 whole seats.'
  };
}

```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).


| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | F1: Raw remaining-seat input is displayed after validation failure | correctness | Inspected `code/app.js` and compared the output with the feature contract. | unsupported | Displaying the unchanged input is consistent with the read-only feature. The value is rendered using textContent rather than innerHTML. |
| 2 | F2: Potential path traversal in the local HTTP server | security | Inspected `code/server.js` and tested URL parsing with query parameters and traversal sequences. | unsupported | The URL parser normalized paths, and `code/server.js` uses a fixed file whitelist. The claimed traversal vulnerability was not reproduced. |
| 3 | F3: Input parsing and validation are separated across modules | maintainability | Inspected `code/app.js` and `code/validation.js`. | plausible | Parsing and validation occur in separate layers. This could complicate future reuse, but no incorrect result was reproduced. |
| 4 | F4: Decimal and non-numeric input tests are missing | testing | Inspected `code/logic.test.js` and executed checkSeats(2.5, 10, true). | confirmed | The original T1–T8 tests in `code/logic.test.js` did not include 2.5 or NaN. The manual decimal check returned invalid_request, confirming a test coverage gap rather than a validation failure. |
| 5 | F5: NaN input bypasses validation | failure handling | Executed checkSeats(NaN, 10, true) and inspected `code/validation.js`. | unsupported | `code/validation.js` correctly rejected NaN with invalid_request. The claimed bypass was not reproduced. |
| 6 | F6: Non-boolean event status is accepted | correctness | Executed checkSeats(2, 10, 'false') and inspected `code/logic.js`. | confirmed | Before the fix, `code/logic.js` returned isAvailable=true for the string 'false'. The regression test in `code/review-regressions.test.js` failed before the fix and passed afterward. |
| 7 | F7: Hexadecimal input is accepted as a valid seat count | correctness | Inspected `code/app.js` and executed the UI regression test. | confirmed | Before the fix, `code/app.js` converted '0x2' into 2 and returned available. The regression test in `code/input-regression.test.js` failed before the fix and passed afterward. |

### 6.3 The first fix

**Finding:** #6

**What I changed, and why:**

Finding F6 — Non-boolean event status is accepted.
The original checkSeats() function used !eventOpen to determine whether registration was closed. JavaScript treats non-empty strings, including "false", as truthy. As a result, checkSeats(2, 10, "false") incorrectly returned isAvailable=true.
I changed the condition to eventOpen !== true so that only the boolean value true represents an open event.

The diff (`git diff`), or `not feasible` and why:

```text

-  if (!eventOpen) {
+  if (eventOpen !== true) {

```

The re-test (the real output, or the T-cases run again and their results):

```text

Before the fix:
npm test — 8 passed, 1 failed.
The F6 regression test failed because the actual isAvailable value was true instead of false.

After the fix:
npm test — 9 passed, 0 failed.
npm run check — PASS.
git diff --check — PASS.

The original eight test cases continued to pass.

```

### 6.4 The second fix

**Finding:** #7

**What I changed, and why:**

Finding F7 — Hexadecimal input was accepted as a valid seat count.
The original readNumber() function converted user input using Number(value). JavaScript converts the string "0x2" into the number 2, allowing an unsupported input format to pass validation.
I fixed this issue in code/app.js by adding a regular expression check before numeric conversion. The updated function accepts only decimal digits and returns NaN for unsupported input formats.
This change prevents hexadecimal, fractional, and scientific-notation inputs from being interpreted as valid seat counts. The existing validation module still enforces the allowed seat ranges.

The diff (`git diff`), or `not feasible` and why:

```text

 function readNumber(id) {
   const value = document.getElementById(id).value.trim();
-  return value === '' ? NaN : Number(value);
+
+  if (!/^\d+$/.test(value)) {
+    return NaN;
+  }
+
+  return Number(value);
 }

```

The re-test (the real output, or the T-cases run again and their results):

```text

Before the fix:
npm test — 9 passed, 1 failed.

The F7 regression test failed because the application converted "0x2" into 2 and returned reasonCode=available instead of invalid_request.

After the fix:
npm test — 10 passed, 0 failed.
npm run check — PASS.
git diff --check — PASS.

All original eight tests and the F6 regression test continued to pass. The F7 regression test now confirms that hexadecimal input is rejected by the UI.

```

---

## 7. Task 6 — security assessment

### 7.1 Threat model


| Element | For this application |
| --- | --- |
| Assets | The correctness of seat availability results, the integrity of user inputs, the application source code, and the availability of the local HTTP server. |
| Trust boundaries | Untrusted browser input enters the JavaScript application and passes through input parsing, validation, and business logic. HTTP requests also cross a boundary between the client and the local static-file server. |
| Attack surfaces | Requested-seat and remaining-seat text fields, the event-status selector, displayed results, and HTTP requests to the local server. |
| Likely misuse | Submitting malformed numeric values, attempting script injection through text fields, requesting unauthorized file paths, supplying unexpected data types, or attempting to access the local server from another device. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.


| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | I reviewed the numeric input parsing, validation rules, and result rendering in app.js, validation.js, and logic.js. | ok | The application rejects invalid seat counts. The F6 and F7 issues were fixed, and all 10 automated tests passed. Output values are displayed using textContent. |
| Injection or XSS | I searched app.js and server.js for potentially unsafe operations, including innerHTML, eval(), and document.write. | ok | The inspected files use textContent instead of HTML injection methods. No occurrences of the searched unsafe functions were found. This was a static inspection, not a complete penetration test. |
| Permissions | I inspected server.js, including supported HTTP methods, allowed files, and network binding. | ok | The server listens on 127.0.0.1 and uses a fixed file whitelist. GET / returned 200, POST / returned 404, and a request for /../package.json returned 404. |
| Public sharing | I inspected the Google Sheets sharing settings and the local application configuration. | ok | Google Sheets was configured with Restricted access, with the owner listed as the only permitted user. The Node.js server was bound to localhost instead of a public network interface. |
| Secrets | I searched the JavaScript, HTML, and package.json files for API keys, passwords, tokens, authorization information, and related keywords. | ok | The grep command returned no matches. No secret values were identified by this basic keyword search, although it does not replace a comprehensive secrets scan. |

### 7.3 SAST, DAST and SCA


| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static Application Security Testing examines source code to identify potentially unsafe operations without running the application. | I inspected app.js and server.js using grep. The inspected code uses textContent for displaying results and does not use innerHTML, eval(), or document.write. I also verified JavaScript syntax using npm run check. | OK — no unsafe output operations were found in the inspected files. |
| DAST | Dynamic Application Security Testing checks how a running application responds to requests and potentially invalid actions. | I tested the local Node.js HTTP server with curl. GET / returned 200, a traversal-style request to /../package.json returned 404, POST / returned 404, and GET /app.js?v=1 returned 200. | OK — all four HTTP checks produced the expected responses. |
| SCA | Software Composition Analysis checks third-party dependencies for known vulnerabilities and related risks. | I inspected package.json, executed npm ls --all, and executed npm pkg get dependencies devDependencies. Both commands confirmed that no third-party npm dependencies were declared or installed. | OK — no third-party npm dependencies were found. Node.js runtime vulnerabilities were not assessed. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

For the agentic code review, I used Gemini 4 Hydrogen in a separate chat and provided the application source files, feature contract, and existing test results. The review was explicitly limited to read-only analysis. The assistant was instructed not to modify files, install dependencies, or execute destructive commands.
I independently verified the findings using local terminal commands and regression tests. All code modifications were applied manually and recorded in Git. The read-only review did not change the local source files.
A potential prompt-injection risk exists when an AI assistant processes untrusted source-code comments, user input, or external documents. Such content might contain instructions designed to influence the assistant. To reduce this risk, I treated the supplied code and AI findings as data rather than authoritative instructions, verified claims independently, and did not grant the review assistant direct access to modify the repository.
The application itself does not send user input to an AI model, so ordinary seat-checking requests do not directly create a prompt-injection entry point.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 3 | 3 |
| Implementation | 10 | 8 |
| Debugging | 35 | 4 |
| Testing | 12 | 8 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | Both implementations passed the common T1–T8 test suite documented in Section 5. The code-based version also passed two additional regression tests after AI-assisted review. |
| Customization | High: validation, business logic, UI, and HTTP server can be modified independently. | Moderate: formulas and spreadsheet layout can be customized, but interaction is limited to spreadsheet cells. | The code-based version uses separate JavaScript modules. The low-code version uses Google Sheets formulas, a checkbox, and output cells. |
| Maintainability | Modular JavaScript files, automated tests, and Git-tracked changes support maintenance. | Simple for a small feature, but long nested formulas can become difficult to maintain. | The JavaScript version separates validation, logic, and presentation. The Google Sheets version uses nested IF formulas and SWITCH. |
| Security controls | Input validation, textContent output, local HTTP binding, and a file whitelist. | Restricted document sharing and spreadsheet input validation. | Section 7 documents source inspection, HTTP checks, dependency inspection, and Restricted Google Sheets access. |
| Portability / versioning | Source code can be stored in Git and run with Node.js. Changes can be reviewed using Git diffs. | The spreadsheet can be exported as XLSX, but spreadsheet-specific behavior and formula compatibility may vary between applications. | JavaScript source files and the exported student-event-seat-checker.xlsx are included in the repository. |
| Cost | No paid services or third-party npm packages were required for the local implementation. | Implemented using a free Google account without paid extensions. | package.json declares no external dependencies, and the low-code implementation uses the free Google Sheets functionality. |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->
I selected the code-based implementation for the Student Event Seat Checker. Both approaches passed all eight common tests, but the JavaScript implementation provides better control over input validation, business logic, automated testing, and version management. During the agentic review, I reproduced and fixed two functional problems using regression tests and Git diffs. This process provided clear evidence that the changes worked without breaking the original functionality. Google Sheets was effective for building a small prototype quickly, but its nested formulas and spreadsheet interface would be more difficult to extend into a larger application. For future development and maintenance, the code-based approach is more suitable.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Two functional defects were confirmed: F6 (non-boolean event status was incorrectly accepted) and F7 (hexadecimal input was accepted as a valid seat count). A separate gap in decimal-input test coverage was also identified. |
| Fixes | F6 was fixed by requiring a strictly boolean event status. F7 was fixed by validating the input format before numeric conversion. Both fixes were verified using regression tests that failed before the changes and passed afterward. |
| Remaining limitations | The application only checks availability and does not create actual bookings, store data in a database, or provide user authentication. The Google Sheets version requires manual input, and development time was not measured separately by phase. |
| Residual security risks | Security checks were limited to source inspection, basic HTTP testing, and dependency inspection. A comprehensive penetration test and Node.js runtime vulnerability assessment were not performed. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->
The Student Event Seat Checker is ready as a local educational prototype. Both implementations passed all eight common test cases. After the agentic review, two additional code-based regression tests were introduced, and the JavaScript version passed all ten tests. The confirmed F6 and F7 defects were corrected and verified. Basic security checks did not reveal issues within the tested scope. However, the application should not be treated as production-ready because it lacks persistent booking functionality, authentication, and comprehensive security testing.
---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->
During SIS #06, I used Gemini 4 Hydrogen for a read-only code review and ChatGPT for guidance with testing and documentation. The AI review gave me several potential findings, but I learned that not every suggestion was correct. For example, Gemini suggested that query parameters could cause HTTP routing problems and that NaN values might bypass validation. I checked the URL parsing behavior and executed a test with NaN. Both checks showed that these claims were not valid for my implementation.
I also investigated additional input-handling cases. I discovered that the string "false" was treated as an open event and that hexadecimal input "0x2" was converted into a valid seat count. I created regression tests before making changes, observed the failures, and then corrected the validation logic. After the fixes, all ten tests passed.
I independently checked the HTTP responses using curl, inspected potentially unsafe JavaScript operations, and verified npm dependencies. This assignment showed me that AI is useful for identifying possible problems, but its findings must be verified through code inspection, reproducible tests, and Git evidence before making engineering decisions.

**Next improvement:** Add automated browser-level tests for malformed input and expand the security test coverage.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Gemini 2026-12-07 |
| Exact model | Gemini 4 Hydrogen |
| Prompt (summary) | Perform a read-only review of the Student Event Seat Checker. Inspect correctness, security, maintainability, testing, and failure handling. Report at least five candidate findings with file locations, consequences, reproduction steps, and suggested fixes. Do not modify source files. |
| Output I used | Gemini returned five candidate findings, F1–F5. I used the findings as a checklist for independent verification, particularly regarding input validation, test coverage, and server routing. |
| Problems I found in it | The claimed query-parameter routing problem was not reproduced. The suggestion that NaN bypassed validation was incorrect. The proposed path-traversal risk was not supported by the inspected fixed file whitelist. |
| Changes I made | I investigated the reported findings and extended the checks to additional event-status and numeric-input cases. I did not automatically apply the AI's proposed fixes. |
| Verification sources | server.js, validation.js, logic.test.js, Node.js command-line checks, URL parsing results, and Git status confirming that the review did not change the code. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT 2026-12-07 |
| Exact model | ChatGPT 6 |
| Prompt (summary) | Guide me step by step through independent verification, regression testing, minimal fixes, and preparation of the SIS #06 engineering report using the actual terminal results. |
| Output I used | Guidance for creating regression tests for F6 and F7, applying minimal validation changes, running npm tests, examining Git diffs, and recording the results. |
| Problems I found in it | The possibility of hexadecimal input needed verification against the actual HTML input type and browser parser. I inspected the implementation before accepting F7 as a confirmed defect. |
| Changes I made | I updated logic.js to enforce a boolean event status and updated app.js to reject unsupported numeric formats. I added two regression test files and recorded the changes in separate Git commits. |
| Verification sources | npm test: F6 changed from 8/9 to 9/9 passing; F7 changed from 9/10 to 10/10 passing. npm run check passed. Git commits c1a3c8e and 5dce708 contain the fixes. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | No failures remain in the ten completed application tests. Final SIS submission-checker results must still be verified. |
