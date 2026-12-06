
# AGENTS.md — Smart Campus Room Availability Checker

## 1. Purpose

This project is a React and TypeScript application that checks whether a fictional campus room is available for a requested booking time.

The application uses local fictional data. It does not require authentication, a database, or external services.

## 2. Architecture

- `src/main.tsx` — React application entry point.
- `src/App.tsx` — main application interface.
- `src/booking.ts` — original booking validation rules.
- `src/utils/availability.ts` — availability checking and reason codes.
- `src/components/` — reusable interface components.
- `src/data/rooms.ts` — fictional room data.
- `src/booking.test.ts` — original booking tests.
- `src/utils/availability.test.ts` — additional availability tests.
- `package.json` — scripts and dependencies.
- `package-lock.json` — dependency lockfile.

Keep business logic separate from UI components.

## 3. Setup

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

The application runs locally using Vite.

## 4. Safe Commands

The following commands are permitted:

```bash
npm test
npm run lint
npm run typecheck
npm run build
npm run dev
npm audit
```

Review command output and report any failures or warnings.

Do not claim that a command passed without running it.

## 5. Coding Conventions

- Use TypeScript and React.
- Follow the existing project structure and naming conventions.
- Keep changes small and focused.
- Preserve existing booking rules and reason codes.
- Do not modify fictional booking data to make tests pass.
- Avoid unnecessary dependencies and unrelated refactoring.
- Use clear types and readable functions.

## 6. Test Expectations

Before accepting changes:

1. Run the existing automated tests using `npm test`.
2. Run ESLint using `npm run lint`.
3. Run TypeScript checking using `npm run typecheck`.
4. Verify the production build using `npm run build`.
5. Review the Git diff.

Preserve these acceptance criteria:

- AC1: Reject invalid or past booking times.
- AC2: Reject bookings longer than 120 minutes.
- AC3: Reject blocked rooms.
- AC4: Reject overlapping bookings and allow touching endpoints.
- AC5: Do not modify existing booking data.

The baseline contains 32 passing tests. New tests must not break existing behaviour.

## 7. Forbidden Actions

The coding agent must never:

1. Commit or expose secrets, passwords, tokens, credentials, or personal data.
2. Deploy the application to production or external hosting.
3. Execute destructive commands such as `rm -rf`, `git reset --hard`, or destructive database operations.
4. Add, remove, or upgrade dependencies without explicit human review and approval.

Additional restrictions:

- Never modify another student's files.
- Never commit `node_modules/`, `.env`, or generated build artifacts.
- Never change booking requirements only to make tests pass.
- Never merge a pull request without human approval.
- Never invent test results, security findings, or verification evidence.

All changes must be reviewed before they are committed.
