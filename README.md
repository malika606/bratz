# BRATZ

BRATZ is a private personal MVP for a Telegram mini app and bot for adaptive gym planning, workout tracking, streaks, progress logging, and AI coaching.

This repository currently contains the project foundation only. Product features, Telegram bot logic, database logic, workout generation, authentication, and AI coach behavior are intentionally out of scope for this first setup.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file if needed:

```bash
cp .env.example .env
```

3. Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

## Environment

`.env.example` documents placeholder variables only. Do not commit real Telegram tokens, OpenAI keys, Supabase keys, internal secrets, `.env` files, or personal data.

Public browser-safe variables:

- `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME`
- `NEXT_PUBLIC_WEB_APP_URL`

Server-side placeholders for future work:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_WEB_APP_URL`
- `API_BASE_URL`
- `OPENAI_API_KEY`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `INTERNAL_API_SECRET`

## Project Structure

```text
src/
  app/
    api/
  components/
  lib/
  server/
  types/
bot/
supabase/
  migrations/
  seed/
docs/
```

The empty `api`, `components`, `server`, `bot`, `migrations`, and `seed` areas are reserved for future focused issues. This PR does not implement backend routes, Telegram bot behavior, database access, AI calls, or workout logic.

## Core Principle

BRATZ must not generate random workouts from scratch. Workout decisions should be based on product rules, user state, safety constraints, and backend-owned logic.

AI is planned only as an explanation and motivation layer, not as the source of safety or workout decisions.
