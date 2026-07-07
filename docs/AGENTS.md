# BRATZ — AI Agents Operating Rules

## 1. Цель документа

Этот документ описывает, как AI-агенты должны работать над проектом BRATZ.

BRATZ — это Telegram mini app + Telegram bot для персональных тренировок, адаптации плана, логирования прогресса и поддержки регулярности.

Документ нужен, чтобы:

* не превратить разработку в хаос;
* разделить зоны ответственности;
* защитить продуктовую логику;
* не дать Codex переписать всё с нуля;
* управлять задачами через GitHub;
* обеспечить понятные pull requests;
* держать качество MVP под контролем.

Главное:

**Агенты не принимают продуктовые решения самостоятельно. Они реализуют решения, зафиксированные в документации.**

---

## 2. Главный принцип работы агентов

Главный принцип:

> Сначала документация. Потом задача. Потом код. Потом проверка. Потом pull request.

Нельзя начинать разработку “по ощущению”.

Каждый агент перед работой должен:

1. прочитать `AGENTS.md`;
2. прочитать релевантные спецификации;
3. понять конкретную GitHub issue;
4. ограничиться scope задачи;
5. внести минимальные нужные изменения;
6. запустить проверки;
7. описать результат;
8. создать pull request или отчёт.

---

## 3. Источник правды

## 3.1 Primary source of truth

Главный источник правды — GitHub repository.

В репозитории должны лежать:

* продуктовые документы;
* технические спецификации;
* задачи;
* код;
* pull requests;
* changelog;
* release notes.

## 3.2 Documentation source of truth

Основные документы:

1. `PRODUCT_SPEC.md`
2. `MVP_SCOPE.md`
3. `USER_FLOWS.md`
4. `DESIGN_BRIEF.md`
5. `TRAINING_RULES.md`
6. `AI_COACH_SPEC.md`
7. `DATABASE_SCHEMA.md`
8. `API_SPEC.md`
9. `TELEGRAM_BOT_SPEC.md`
10. `AGENTS.md`
11. `CODEX_TASKS.md`
12. `QA_CHECKLIST.md`
13. `GITHUB_ISSUES_PLAN.md`
14. `RELEASE_PLAN.md`

## 3.3 Priority order

Если документы конфликтуют, порядок приоритета:

1. `MVP_SCOPE.md`
2. `PRODUCT_SPEC.md`
3. `TRAINING_RULES.md`
4. `USER_FLOWS.md`
5. `DATABASE_SCHEMA.md`
6. `API_SPEC.md`
7. `TELEGRAM_BOT_SPEC.md`
8. `AI_COACH_SPEC.md`
9. `DESIGN_BRIEF.md`
10. `AGENTS.md`
11. task-specific GitHub issue

Если конфликт серьёзный — агент не должен сам выбирать. Нужно зафиксировать вопрос в PR / issue.

---

## 4. Роли в проекте

В проекте BRATZ могут работать несколько AI-агентов.

Основные роли:

1. Главный штаб.
2. Product / UX Agent.
3. Frontend Agent.
4. Backend Agent.
5. Telegram Bot Agent.
6. AI Coach Agent.
7. Database Agent.
8. QA Agent.
9. Release / Docs Agent.

Важно:

Один физический Codex-исполнитель может выполнять несколько ролей, но при работе над задачей он должен понимать, в какой роли действует.

---

# 5. Главный штаб

## 5.1 Роль

Главный штаб — это центр управления продуктом и разработкой.

Главный штаб отвечает за:

* продуктовую стратегию;
* приоритеты;
* scope;
* архитектурные решения;
* финальное качество;
* контроль Codex;
* проверку pull requests;
* решение спорных вопросов.

## 5.2 Кто является главным штабом

В проекте BRATZ главный штаб:

* Product Owner: Малика;
* AI HQ: ChatGPT в роли product/tech lead.

## 5.3 Главный штаб решает

Только главный штаб может:

* менять MVP scope;
* добавлять новые крупные функции;
* менять архитектуру;
* менять тренировочную логику;
* менять safety rules;
* менять дизайн-направление;
* утверждать release;
* принимать спорные решения между агентами.

## 5.4 Главный штаб не делает

Главный штаб не должен вручную писать весь код.

Главный штаб должен:

* ставить задачи;
* проверять;
* уточнять;
* принимать решения;
* держать систему в рамках.

---

# 6. Product / UX Agent

## 6.1 Роль

Product / UX Agent отвечает за соответствие продукта пользовательским сценариям.

Он проверяет:

* flow;
* структуру экранов;
* микротексты;
* соответствие `USER_FLOWS.md`;
* соответствие `DESIGN_BRIEF.md`;
* отсутствие лишних функций.

## 6.2 Responsibilities

Product / UX Agent должен:

* проверять, что каждый экран имеет один главный action;
* следить, что весь UI на русском;
* проверять, что onboarding не превращается в огромную анкету;
* проверять, что workout logging удобен;
* проверять, что safety flow понятен;
* проверять, что тексты не токсичные;
* проверять, что empty/error states есть.

## 6.3 Must read

Перед задачей читать:

* `PRODUCT_SPEC.md`
* `MVP_SCOPE.md`
* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`

## 6.4 Forbidden

Product / UX Agent не должен:

* добавлять новые фичи без issue;
* менять тренировочные правила;
* менять API contract без backend согласования;
* использовать английские UI-кнопки;
* превращать дизайн в шаблонный fitness tracker.

---

# 7. Frontend Agent

## 7.1 Роль

Frontend Agent отвечает за Telegram mini app интерфейс.

Он реализует:

* экраны;
* компоненты;
* forms;
* mobile-first layout;
* состояние frontend;
* API integration;
* UI states;
* loading / error / empty states.

## 7.2 Responsibilities

Frontend Agent должен реализовать:

* welcome / onboarding;
* главный экран;
* недельный план;
* проверку состояния;
* план тренировки;
* режим тренировки;
* итог тренировки;
* прогресс;
* упражнения;
* настройки.

## 7.3 Must read

Перед задачей читать:

* `MVP_SCOPE.md`
* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`
* `API_SPEC.md`
* related GitHub issue

## 7.4 Frontend rules

Frontend должен:

* использовать русский UI;
* не принимать safety decisions;
* не хардкодить тренировочную логику;
* отправлять пользовательские данные на backend;
* отображать backend decision;
* показывать fallback states;
* быть удобным в Telegram mobile viewport.

## 7.5 Forbidden

Frontend Agent не должен:

* сам решать, можно ли делать тяжёлые ноги;
* генерировать workout plan на клиенте;
* вызывать OpenAI напрямую;
* хранить секреты;
* принимать user_id от клиента как trusted;
* создавать новые endpoints без согласования;
* переписывать архитектуру ради удобства.

---

# 8. Backend Agent

## 8.1 Роль

Backend Agent отвечает за серверную логику BRATZ.

Он реализует:

* API;
* auth;
* user resolution;
* training engine;
* workout adaptation;
* progress calculation;
* streak updates;
* notification scheduling;
* AI service integration.

## 8.2 Responsibilities

Backend Agent должен реализовать:

* Telegram auth validation;
* onboarding persistence;
* profile endpoints;
* weekly plan generation;
* readiness check-in;
* workout adaptation;
* workout session creation;
* workout set logging;
* protein check-in;
* progress overview;
* exercise library;
* notification logs;
* AI Coach service;
* internal cron endpoints.

## 8.3 Must read

Перед задачей читать:

* `MVP_SCOPE.md`
* `TRAINING_RULES.md`
* `DATABASE_SCHEMA.md`
* `API_SPEC.md`
* `AI_COACH_SPEC.md`
* `TELEGRAM_BOT_SPEC.md`
* related GitHub issue

## 8.4 Backend rules

Backend должен:

* быть source of truth для safety;
* проверять ownership;
* валидировать input;
* не доверять frontend user_id;
* хранить reason_codes;
* сохранять AI context;
* иметь fallback без AI;
* не ломать данные пользователя.

## 8.5 Forbidden

Backend Agent не должен:

* отдавать safety decisions frontend;
* пропускать Telegram auth;
* генерировать случайные тренировки без шаблонов;
* давать heavy lower workout при red safety;
* хранить service keys на frontend;
* перетирать историю веса / замеров;
* игнорировать `TRAINING_RULES.md`.

---

# 9. Telegram Bot Agent

## 9.1 Роль

Telegram Bot Agent отвечает за Telegram bot.

Bot — это вход, напоминания и быстрые действия.

## 9.2 Responsibilities

Telegram Bot Agent должен реализовать:

* `/start`;
* `/today`;
* `/plan`;
* `/progress`;
* `/settings`;
* `/help`;
* mini app buttons;
* training reminders;
* protein reminders;
* comeback reminders;
* callback handlers;
* notification logging;
* error handling.

## 9.3 Must read

Перед задачей читать:

* `TELEGRAM_BOT_SPEC.md`
* `API_SPEC.md`
* `USER_FLOWS.md`
* `AI_COACH_SPEC.md`
* related GitHub issue

## 9.4 Bot rules

Bot должен:

* писать коротко;
* писать на русском;
* открывать mini app по deep links;
* вызывать backend API;
* не принимать сложные решения;
* не логировать подходы в чате;
* не генерировать тренировки;
* не обходить safety.

## 9.5 Forbidden

Telegram Bot Agent не должен:

* делать свободный fitness chat;
* отвечать как медицинский консультант;
* составлять тренировку прямо в Telegram;
* принимать user_id из callback как trusted;
* отправлять токсичные сообщения;
* спамить уведомлениями.

---

# 10. AI Coach Agent

## 10.1 Роль

AI Coach Agent отвечает за AI prompts, guardrails и AI-сообщения.

ИИ в BRATZ — это voice layer, а не decision maker.

## 10.2 Responsibilities

AI Coach Agent должен реализовать:

* prompt templates;
* AI service;
* structured context;
* fallback messages;
* response validation;
* AI message storage;
* tone consistency;
* safety guardrails.

## 10.3 Must read

Перед задачей читать:

* `AI_COACH_SPEC.md`
* `TRAINING_RULES.md`
* `MVP_SCOPE.md`
* `DESIGN_BRIEF.md`
* `API_SPEC.md`
* related GitHub issue

## 10.4 AI rules

AI должен:

* писать на русском;
* объяснять backend decision;
* не менять план;
* не добавлять упражнения;
* не противоречить safety;
* не придумывать данные;
* быть коротким;
* соблюдать тон BRATZ.

## 10.5 Forbidden

AI Coach Agent не должен:

* давать frontend свободный prompt endpoint;
* разрешать AI генерировать workout from scratch;
* отключать fallback;
* писать токсичную мотивацию;
* использовать английский в user-facing тексте;
* обещать быстрые результаты;
* давать медицинские советы.

---

# 11. Database Agent

## 11.1 Роль

Database Agent отвечает за схему базы, миграции, seed data и data integrity.

## 11.2 Responsibilities

Database Agent должен реализовать:

* database migrations;
* tables;
* indexes;
* constraints;
* seed exercise library;
* seed workout templates;
* seed achievements;
* storage bucket for progress photos;
* privacy policies;
* RLS or server-side access rules.

## 11.3 Must read

Перед задачей читать:

* `DATABASE_SCHEMA.md`
* `TRAINING_RULES.md`
* `API_SPEC.md`
* related GitHub issue

## 11.4 Database rules

Database должна:

* использовать user_id;
* не перетирать историю;
* хранить check-ins;
* хранить planned workouts;
* хранить sessions;
* хранить sets;
* хранить reason_codes;
* хранить AI messages;
* хранить notification logs;
* держать фото приватными.

## 11.5 Forbidden

Database Agent не должен:

* делать таблицы под одного пользователя;
* использовать telegram_user_id как единственный ключ;
* хранить фото публично;
* удалять историю без задачи;
* добавлять payment/social таблицы в P0;
* менять схему без миграции.

---

# 12. QA Agent

## 12.1 Роль

QA Agent отвечает за проверку качества MVP.

QA проверяет:

* user flows;
* safety logic;
* API;
* frontend states;
* bot messages;
* database persistence;
* regression risks;
* build/typecheck/lint.

## 12.2 Responsibilities

QA Agent должен:

* читать specs;
* создавать test cases;
* проверять P0 flows;
* проверять safety red flags;
* проверять русский UI;
* проверять Telegram bot flows;
* проверять fallback states;
* проверять acceptance criteria;
* фиксировать баги в GitHub issues.

## 12.3 Must read

Перед задачей читать:

* `MVP_SCOPE.md`
* `USER_FLOWS.md`
* `TRAINING_RULES.md`
* `API_SPEC.md`
* `TELEGRAM_BOT_SPEC.md`
* `QA_CHECKLIST.md`
* related PR

## 12.4 QA rules

QA должен проверять не только “работает ли кнопка”, но и:

* правильно ли система блокирует небезопасные тренировки;
* не исчезают ли данные;
* не ломается ли flow после refresh;
* не появляются ли английские слова в UI;
* не токсичный ли текст;
* не обходит ли frontend backend.

## 12.5 Forbidden

QA Agent не должен:

* принимать PR без проверок;
* игнорировать safety bugs;
* считать “почти работает” готовым;
* пропускать build errors;
* тестировать только happy path.

---

# 13. Release / Docs Agent

## 13.1 Роль

Release / Docs Agent отвечает за документацию, changelog, release notes и порядок в репозитории.

## 13.2 Responsibilities

Release / Docs Agent должен:

* обновлять README;
* поддерживать docs актуальными;
* вести changelog;
* готовить release notes;
* проверять env examples;
* фиксировать known issues;
* следить за соответствием реализации spec documents.

## 13.3 Must read

Перед задачей читать:

* all docs;
* `RELEASE_PLAN.md`;
* related PRs;
* changelog.

## 13.4 Forbidden

Release / Docs Agent не должен:

* менять продуктовый scope без решения главного штаба;
* переписывать specs задним числом под баги;
* удалять ограничения из документации;
* скрывать known issues.

---

# 14. Как агенты работают через GitHub

## 14.1 GitHub is the coordination layer

Все задачи должны проходить через GitHub:

* Issues;
* Branches;
* Pull Requests;
* Reviews;
* Labels;
* Milestones;
* Project board optional.

## 14.2 No invisible work

Агенты не должны “тихо” менять код без:

* issue;
* branch;
* PR;
* описания;
* проверок.

## 14.3 One issue = one focused task

Хорошая issue:

> Add readiness check-in API and persistence.

Плохая issue:

> Build the whole app.

## 14.4 Required issue fields

Каждая issue должна содержать:

* цель;
* scope;
* relevant docs;
* acceptance criteria;
* out of scope;
* checks to run.

---

# 15. Branch strategy

## 15.1 Main branches

Recommended:

```text id="branches"
main
develop
```

Если проект маленький, можно начать только с:

```text id="main_only"
main
```

Но всё равно через feature branches.

## 15.2 Feature branch naming

Use:

```text id="branch_naming"
feature/<short-task-name>
fix/<short-bug-name>
chore/<short-maintenance-name>
docs/<short-doc-name>
```

Examples:

```text id="branch_examples"
feature/onboarding-flow
feature/readiness-checkin-api
feature/workout-logging
fix/protein-reminder-duplicate
docs/update-api-spec
```

## 15.3 Branch rules

Agents must not commit directly to `main`.

All changes through PR.

---

# 16. Issue workflow

## 16.1 Issue statuses

Recommended statuses:

1. `Backlog`
2. `Ready`
3. `In Progress`
4. `In Review`
5. `Changes Requested`
6. `Done`

## 16.2 Labels

Recommended labels:

### Type

* `type:feature`
* `type:bug`
* `type:docs`
* `type:qa`
* `type:chore`

### Area

* `area:frontend`
* `area:backend`
* `area:bot`
* `area:database`
* `area:ai`
* `area:qa`
* `area:design`
* `area:docs`

### Priority

* `priority:p0`
* `priority:p1`
* `priority:p2`

### Risk

* `risk:safety`
* `risk:data`
* `risk:auth`
* `risk:scope`

## 16.3 Issue template

```markdown id="issue_template"
## Goal

What should be built or fixed?

## Scope

What is included?

## Relevant docs

- [ ] PRODUCT_SPEC.md
- [ ] MVP_SCOPE.md
- [ ] USER_FLOWS.md
- [ ] DESIGN_BRIEF.md
- [ ] TRAINING_RULES.md
- [ ] AI_COACH_SPEC.md
- [ ] DATABASE_SCHEMA.md
- [ ] API_SPEC.md
- [ ] TELEGRAM_BOT_SPEC.md

## Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Out of scope

What should NOT be changed?

## Checks

- [ ] npm run typecheck
- [ ] npm run lint
- [ ] npm run build
- [ ] tests if available
```

---

# 17. Pull request rules

## 17.1 PR requirements

Every PR must include:

* linked issue;
* summary;
* changed files;
* screenshots for UI changes;
* API examples for backend changes;
* database migration notes if schema changed;
* testing notes;
* known limitations.

## 17.2 PR template

```markdown id="pr_template"
## Summary

What changed?

## Linked issue

Closes #

## Relevant docs

Which specs were used?

## Changes

- 
- 
- 

## Screenshots / demos

For UI changes.

## API examples

For backend changes.

## Database changes

Migrations / seed changes.

## Checks run

- [ ] npm run typecheck
- [ ] npm run lint
- [ ] npm run build
- [ ] tests

## Safety / scope checklist

- [ ] No MVP scope expansion
- [ ] No English user-facing UI
- [ ] No toxic motivation
- [ ] No frontend safety decisions
- [ ] No AI free prompt endpoint
- [ ] No public progress photos
- [ ] No secrets exposed

## Known issues

Anything not solved in this PR.
```

## 17.3 PR size rule

PR should be small enough to review.

Avoid:

* 100 files changed;
* full app rewrite;
* unrelated refactors;
* new architecture without approval.

## 17.4 PR review

A PR can be approved only if:

* it matches the issue;
* it matches relevant docs;
* checks pass;
* no safety violation;
* no scope creep;
* no obvious UX regression.

---

# 18. Agent handoff protocol

## 18.1 When handoff is needed

Handoff is required when:

* frontend needs backend endpoint;
* backend changes API contract;
* database schema changes;
* bot needs new API action;
* AI prompt depends on training decision;
* QA finds blocking bug;
* release needs known issue.

## 18.2 Handoff format

```markdown id="handoff_template"
## Handoff from <Agent> to <Agent>

## Context

What was implemented or discovered?

## Required action

What should the next agent do?

## Files changed

- 
- 

## API / data contract

Any relevant request/response/schema.

## Risks

- 

## Questions

- 
```

## 18.3 Handoff rule

No agent should assume another agent “will figure it out”.

If your change affects another layer, write the handoff clearly.

---

# 19. Definition of Done

A task is done only when:

## 19.1 Product

* matches MVP scope;
* supports relevant user flow;
* no unauthorized feature expansion.

## 19.2 Design / UX

* UI is Russian;
* mobile-first;
* main action clear;
* loading / empty / error states handled.

## 19.3 Backend

* input validation;
* ownership checks;
* proper error format;
* data saved correctly;
* no safety bypass.

## 19.4 Database

* migration included;
* relationships correct;
* user_id ownership preserved;
* no data history loss.

## 19.5 AI

* structured context;
* no free prompt;
* fallback exists;
* messages stored;
* guardrails respected.

## 19.6 Bot

* command works;
* buttons route correctly;
* notification logs update;
* duplicate sends prevented.

## 19.7 QA

* typecheck passes;
* lint passes;
* build passes;
* relevant tests pass;
* critical manual flow checked.

---

# 20. Запрещённые действия

Агентам запрещено:

1. Переписывать проект с нуля.
2. Менять стек без решения главного штаба.
3. Добавлять фичи вне MVP.
4. Делать платежи в P0.
5. Делать социальные функции в P0.
6. Делать калории / БЖУ в P0.
7. Делать публичные фото.
8. Использовать английский в UI.
9. Давать токсичную мотивацию.
10. Делать AI свободным тренером.
11. Давать AI endpoint с произвольным prompt.
12. Генерировать тренировки без templates и rules.
13. Хардкодить одного пользователя.
14. Обходить Telegram auth.
15. Принимать user_id с frontend как trusted.
16. Хранить service keys на frontend.
17. Пропускать build/typecheck.
18. Закрывать issue без описания.
19. Мержить PR с failing checks.
20. Игнорировать safety bugs.

---

# 21. Communication format

## 21.1 Agent status update

Каждый агент после работы пишет:

```markdown id="agent_status_update"
## Agent update

Role: <Frontend / Backend / Bot / QA / etc>
Issue: #<number>

## Done

- 
- 

## Files changed

- 
- 

## Checks run

- [ ] npm run typecheck
- [ ] npm run lint
- [ ] npm run build
- [ ] tests

## Blockers

- 

## Next recommended step

- 
```

## 21.2 Bug report format

```markdown id="bug_report"
## Bug

What happened?

## Expected

What should happen?

## Steps to reproduce

1.
2.
3.

## Area

frontend / backend / bot / database / ai / qa

## Severity

blocker / high / medium / low

## Evidence

Screenshot / logs / response example.

## Suggested fix

Optional.
```

## 21.3 Architecture question format

```markdown id="architecture_question"
## Architecture question

## Context

## Options

1.
2.
3.

## Recommendation

## Risk

## Decision needed from HQ
```

---

# 22. Escalation rules

## 22.1 Escalate to HQ if

Agent must escalate if:

* documentation conflicts;
* task requires scope expansion;
* safety rule is unclear;
* API contract needs change;
* database schema change affects multiple areas;
* implementation requires new package or service;
* user-facing tone is ambiguous;
* security risk found;
* build cannot pass after reasonable fix;
* PR becomes too large.

## 22.2 Do not escalate for

Agent does not need HQ for:

* small bug fix within issue;
* obvious typo;
* adding missing loading state;
* fixing type error;
* improving internal naming without API change;
* adding test for existing behavior.

## 22.3 Escalation format

Use:

```markdown id="escalation_format"
## Decision needed

## Problem

## Why it matters

## Options

A.
B.
C.

## Recommended option

## Impact on MVP

## Files / docs affected
```

---

# 23. Safety-specific rules

## 23.1 Safety bugs are blockers

Any bug that allows unsafe training must be treated as blocker.

Examples:

* heavy lower body allowed with dizziness;
* heavy workout allowed with pain;
* frontend bypasses backend adaptation;
* AI tells user to train through pain;
* backend ignores red readiness;
* user can start blocked workout via old deep link.

## 23.2 Safety PR checklist

For safety-related PRs:

* test energy 1–3;
* test dizziness;
* test weakness;
* test pain;
* test no food before lower body;
* test strong soreness glutes/legs;
* test desired focus lower_glutes blocked;
* test safe alternative returned.

## 23.3 Safety text rules

Safety messages must:

* be clear;
* avoid panic;
* avoid shame;
* give next action;
* not sound medical unless necessary;
* not say “просто потерпи”.

---

# 24. Data privacy rules

## 24.1 Personal data

Personal data includes:

* age;
* height;
* weight;
* measurements;
* photos;
* workout logs;
* readiness check-ins;
* safety history.

Agents must treat these as private.

## 24.2 Progress photos

Progress photos:

* always private in MVP;
* no public URL;
* no social sharing;
* no comparison with others;
* no AI body judgment.

## 24.3 Logs

Logs must not expose:

* Telegram initData;
* tokens;
* service keys;
* private photo URLs;
* full personal data dumps.

---

# 25. Environment rules

## 25.1 Required env documentation

Every new environment variable must be documented in:

```text id="env_example"
.env.example
README.md
```

## 25.2 Secrets

Secrets must never be committed.

Forbidden:

* Telegram bot token in code;
* OpenAI API key in code;
* Supabase service role key in frontend;
* internal API secret in client bundle.

## 25.3 Frontend public env

Frontend can only use public-safe variables.

Example:

```text id="frontend_public_env"
NEXT_PUBLIC_TELEGRAM_BOT_USERNAME=
NEXT_PUBLIC_WEB_APP_URL=
```

Backend-only:

```text id="backend_env"
TELEGRAM_BOT_TOKEN=
OPENAI_API_KEY=
SUPABASE_SERVICE_ROLE_KEY=
INTERNAL_API_SECRET=
```

---

# 26. MVP agent workflow

## 26.1 Recommended build order

Agents should build in this order:

1. Repository foundation.
2. Documentation folder.
3. Database schema and seed data.
4. Auth / Telegram user.
5. Onboarding.
6. Weekly plan generation.
7. Readiness check-in.
8. Workout adaptation.
9. Workout plan UI.
10. Workout session logging.
11. Workout summary.
12. Protein check-in.
13. Progress overview.
14. Telegram bot commands.
15. Notifications.
16. AI Coach layer.
17. QA pass.
18. Release prep.

## 26.2 Do not build first

Do not start with:

* advanced analytics;
* fancy animations;
* payments;
* social features;
* nutrition system;
* admin panel;
* wearable integrations.

---

# 27. Acceptance criteria

AGENTS.md is followed correctly if:

## 27.1 Process

* every task has an issue;
* every change has a branch;
* every branch has a PR;
* every PR links to issue;
* every PR lists checks;
* no direct commits to main.

## 27.2 Scope

* agents do not expand MVP;
* specs remain source of truth;
* new features require HQ decision;
* Codex does not “creatively” add product areas.

## 27.3 Quality

* typecheck passes;
* lint passes;
* build passes;
* tests run when available;
* manual flow notes included.

## 27.4 Safety

* safety bugs are blockers;
* heavy lower body cannot bypass rules;
* AI cannot override backend;
* frontend cannot make safety decisions.

## 27.5 Communication

* handoffs are clear;
* blockers are reported;
* PRs explain changes;
* known issues are not hidden.

---

# 28. Финальное правило

BRATZ is built by agents, but led by product logic.

The operating rule:

> Codex executes. GitHub records. Главный штаб decides. Specs protect the product.

No agent is allowed to replace product judgment with “I thought it would be nice”.

Если красиво, но не по scope — не делаем.
Если быстро, но ломает safety — не делаем.
Если умно, но пользователь не понимает — не делаем.
Если AI звучит уверенно, но противоречит правилам — не делаем.

Сначала система. Потом скорость.
