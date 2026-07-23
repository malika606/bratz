# BRATZ — local MVP v0.1

BRATZ v0.1 is a mobile-first local demo of the core workout loop planned for
the Telegram Mini App. It is intentionally browser-only: no account, backend,
Telegram bot, or AI service is required to run it.

## Run locally

Prerequisites:

- Node.js 20.9 or newer (the release checks use Node.js 22);
- npm.

Install the exact lockfile dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

No environment file is required for the local MVP. `.env.example` documents
the non-secret Pages build flag and future integration placeholders. Never
commit real tokens, keys, `.env` files, or personal data.

## Public GitHub Pages demo

After the deployment pull request is merged and GitHub Pages is enabled, the
public static demo is expected at:

`https://malika606.github.io/bratz/`

This is a public demonstration of the local MVP, not a production release,
Telegram Mini App release, or backend-integrated application. Do not enter real
personal or health data.

A GitHub Actions workflow runs on pushes to `main`, installs the lockfile
dependencies, runs tests, typecheck, lint, and a Next.js static export, then
publishes the generated `out` directory through the official GitHub Pages
Actions flow. The workflow sets the non-secret build flag
`GITHUB_PAGES=true`, so the Pages build uses the `/bratz` base path; normal
local development continues to use `/` at `http://localhost:3000`.

The completed-workout aggregate is still stored only in browser
`localStorage`. Browser storage is isolated by origin, so data saved on
`localhost` does not transfer to `malika606.github.io`, and data saved on the
public demo does not transfer back to localhost.

## Local MVP walkthrough

1. Open the dashboard and select **Пройти проверку**.
2. Complete the seven-part Today Check-In.
3. Review the deterministic workout preview and start the workout.
4. Log the completed sets, technique, and muscle feeling.
5. Complete the workout and choose a protein action.
6. Open **Прогресс** to confirm the saved local summary and streak.
7. Reload the page to verify persistence.
8. Use **Сбросить локальные демо-данные** to return to the empty state.

## Validation

```bash
npm test
npm run typecheck
npm run lint
npm run build
git diff --check
```

## MVP v0.1 status

### What works now

- mobile dashboard and Russian navigation;
- Today Check-In with required-field validation;
- deterministic, rules-based workout preview with safety reductions;
- local workout logging and full or partial completion;
- workout summary and four protein actions;
- local workout count, training-day streak, last-workout summary, and reset;
- unit tests for workout recommendations, session helpers, and local progress.

### Intentionally local or mock-only

- check-in answers and in-progress set details live only in React state and
  disappear after a reload;
- the completed workout persists only as a non-sensitive aggregate summary in
  this browser's `localStorage`;
- the dashboard week, weekly plan, and settings values are labelled demo data;
- **Напомни позже** keeps a visible local status but schedules no notification;
- the exercise catalog and workout templates are fixed approved mock data.

### Out of scope for v0.1

- Supabase/database or API persistence;
- authentication and real user accounts;
- Telegram bot behavior or Mini App authentication;
- AI Coach logic;
- real personal or health data;
- production deployment, monitoring, or service-level guarantees;
- calendar, advanced analytics, full nutrition tracking, calories, or macros.

### Possible v0.2 directions

Each direction requires a separate approved issue and architecture review:

- Telegram identity and server-owned authentication;
- backend persistence for check-ins, plans, sessions, and progress;
- real weekly-plan management and editable profile settings;
- Telegram reminders backed by notification logs;
- expanded progress views using private persisted data.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- ESLint
- Node.js test runner

## Environment boundaries

`.env.example` documents public-safe and future server-side variable names.
The local MVP reads none of them. Backend-only placeholders must never be
exposed through `NEXT_PUBLIC_*` or committed with real values.

## Core principle

BRATZ does not generate random workouts. The local preview is deterministic and
uses fixed templates plus explicit rules. In a production architecture, safety
and workout decisions remain backend-owned; AI may explain decisions but must
not make or override them.
