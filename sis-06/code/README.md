
# Student Event Seat Checker — Code-Based Version

## Overview

A small JavaScript application that checks whether a student event seat request can be accepted.

The application uses fictional data and does not create actual reservations.

## Technology Stack

- HTML5
- CSS3
- JavaScript (ES Modules)
- Node.js 24
- Node.js built-in test runner

No third-party packages are required.

## Project Structure

- `validation.js` — validates requested and remaining seats.
- `logic.js` — applies event availability rules.
- `app.js` — reads input and displays results.
- `index.html` — user interface.
- `styles.css` — styling.
- `server.js` — local HTTP server.
- `logic.test.js` — automated test cases T1–T8.

## How to Run

Requirements: Node.js 24 or a compatible version.

From the `sis-06/code/` directory, run:

```bash
npm start
```

Open the application in your browser:

```text
http://127.0.0.1:3000
```

Stop the server using Ctrl+C.

## Testing

Run all eight automated tests:

```bash
npm test
```

Check JavaScript syntax:

```bash
npm run check
node --check server.js
```

## Feature Contract

Inputs:

- Requested seats: integer from 1 to 4.
- Remaining seats: integer from 0 to 100.
- Event status: open or closed.

Outputs:

- `isAvailable`
- `reasonCode`
- `message`

The application checks availability without changing the remaining seat count.

## Limitations

- No real bookings or database.
- No authentication or payment processing.
- Fictional event information only.
- Local demonstration only.
