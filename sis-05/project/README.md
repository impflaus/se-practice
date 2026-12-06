
# Smart Campus Room Availability Checker

## Project Overview

Smart Campus Room Availability Checker is a React and TypeScript application for checking the availability of fictional campus rooms.

The application validates booking requests using existing booking data and returns an availability result with a reason code.

No authentication, database, or external API is required.

## Technology Stack

- React 18
- TypeScript
- Vite
- Vitest
- ESLint
- Tailwind CSS

## Project Structure

- `src/main.tsx` — application entry point.
- `src/App.tsx` — main user interface.
- `src/booking.ts` — original booking validation logic.
- `src/utils/availability.ts` — availability checking and reason codes.
- `src/components/` — UI components.
- `src/data/rooms.ts` — fictional room data.
- `src/booking.test.ts` — original booking tests.
- `src/utils/availability.test.ts` — additional availability tests.
- `AGENTS.md` — instructions and restrictions for coding agents.

## Installation

Requirements: Node.js and npm.

Install dependencies:

    npm ci

## Running the Application

Start the development server:

    npm run dev

Open the local URL displayed by Vite.

## Testing

Run automated tests:

    npm test

Run ESLint:

    npm run lint

Run the TypeScript checker:

    npm run typecheck

Build the application:

    npm run build

The baseline contains 32 passing Vitest tests across two test files.

## Acceptance Criteria

- AC1: Reject invalid and past booking times.
- AC2: Reject booking durations longer than 120 minutes.
- AC3: Reject blocked rooms.
- AC4: Reject overlapping bookings while allowing touching endpoints.
- AC5: Preserve existing booking data after availability checks.

## Security and Limitations

The project uses fictional data and runs locally.

The baseline dependency audit reported 24 vulnerabilities. Dependency changes require review and approval.

Do not commit credentials, `.env` files, `node_modules/`, or generated build artifacts.

See `AGENTS.md` for coding-agent restrictions.
