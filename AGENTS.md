# AGENTS.md

This repository is developed with ChatGPT Architect HQ and Codex.

## Product

BRATZ is a private personal Telegram mini app and bot for adaptive gym planning, workout tracking, streaks, progress logging, and AI coaching.

## Working rules for Codex

1. Do not rewrite the project from scratch unless explicitly instructed.
2. Do not change architecture without explaining why.
3. Work in small, reviewable tasks.
4. Use TypeScript.
5. Keep user-facing interface text in Russian only.
6. Internal code, file names, variables, and technical identifiers may use English.
7. Do not hardcode private user data.
8. Do not commit secrets, tokens, API keys, or environment files.
9. Do not add unnecessary complexity before MVP.
10. Run checks before reporting completion.

## Required checks

When applicable, run:

```bash
npm run lint
npm run typecheck
npm run build
```

If a command does not exist yet, report that clearly and do not pretend it passed.

Product constraints

BRATZ must use a rules-first approach.

Workout generation should not be random AI output. It should be based on:

training templates;
readiness check;
safety rules;
user preferences;
workout history.

AI may explain, motivate, analyze, and personalize language, but should not override safety logic.

User-facing language

All user-facing UI text must be Russian.

Avoid English words in:

buttons;
screens;
notifications;
bot messages;
workout explanations;
user-visible errors.
Safety rules

If the user reports pain, dizziness, weakness, cold sweat, very low energy, or not eating before a heavy lower-body workout, the system must not recommend a heavy legs/glutes session.

Offer:

lighter workout;
upper-body workout;
recovery;
mini-workout;
rescheduling;
food/water reminder.
Review guidelines

When reviewing code, check:

Does the implementation match the product spec?
Is user-facing text fully Russian?
Is the workout logic rules-based?
Are safety constraints respected?
Are components reasonably small and reusable?
Are types clear?
Are there no secrets committed?
Does build/typecheck/lint pass?
Did the task stay inside MVP scope?
