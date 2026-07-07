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
