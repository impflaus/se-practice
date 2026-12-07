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

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
