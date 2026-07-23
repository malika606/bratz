---
name: Bug report
about: Зафиксировать воспроизводимый дефект BRATZ
title: "fix: "
labels: ""
assignees: ""
---

## Bug

Что произошло?

## Expected

Что должно было произойти?

## Steps to reproduce

1. <!-- Step -->
2. <!-- Step -->
3. <!-- Step -->

## Area

frontend / backend / bot / database / ai / qa / docs

## Severity

blocker / high / medium / low

## Evidence

Скриншот, логи или пример request/response без секретов и персональных данных.

## Relevant documents

- [ ] `docs/MVP_SCOPE.md`
- [ ] `docs/USER_FLOWS.md`
- [ ] `docs/TRAINING_RULES.md`
- [ ] `docs/API_SPEC.md`
- [ ] `docs/TELEGRAM_BOT_SPEC.md`
- [ ] `docs/QA_CHECKLIST.md`
- [ ] Другие: <!-- path -->

## Scope

- <!-- Scope item -->

## Acceptance criteria

- [ ] Дефект воспроизводится до исправления
- [ ] Ожидаемое поведение восстановлено
- [ ] Добавлена подходящая regression-проверка

## Out of scope

- <!-- Out-of-scope item -->

## Required validation

- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] Relevant automated tests
- [ ] `git diff --check`
- [ ] Reproduction steps repeated after the fix

## Safety, security, and privacy impact

- [ ] Дефект не позволяет обойти safety-правила
- [ ] Исправление не переносит safety decisions на frontend или AI
- [ ] Логи и evidence не содержат секретов или персональных данных
- [ ] User-facing текст остаётся русским и нетоксичным
