# BRATZ — GitHub Issues Plan

## 1. Цель документа

Этот документ описывает, как управлять разработкой BRATZ через GitHub.

BRATZ — это Telegram mini app + Telegram bot для тренировок, адаптации плана, логирования прогресса, белковой проверки и поддержки регулярности.

Цель документа:

* превратить спецификации в GitHub issues;
* разложить разработку по milestone-ам;
* задать labels;
* определить порядок задач;
* разделить работу между агентами;
* не дать Codex строить всё одним большим PR;
* обеспечить понятный review process.

---

## 2. Главный принцип GitHub-управления

Главный принцип:

> GitHub — источник правды. Codex — исполнитель. Главный штаб — принимает решения.

Нельзя вести разработку только в чате.

Каждое изменение должно проходить через:

1. GitHub issue.
2. Feature branch.
3. Pull request.
4. Checks.
5. Review.
6. Merge.

Никаких невидимых изменений.
Никаких “я тут заодно добавил оплату”.
Никаких “починил всё приложение одним коммитом”.

---

## 3. Repository structure

Рекомендуемая структура repository:

```text id="repo_structure"
/
  docs/
    PRODUCT_SPEC.md
    MVP_SCOPE.md
    USER_FLOWS.md
    DESIGN_BRIEF.md
    TRAINING_RULES.md
    AI_COACH_SPEC.md
    DATABASE_SCHEMA.md
    API_SPEC.md
    TELEGRAM_BOT_SPEC.md
    AGENTS.md
    CODEX_TASKS.md
    QA_CHECKLIST.md
    GITHUB_ISSUES_PLAN.md
    RELEASE_PLAN.md

  src/
    app/
    components/
    lib/
    server/
    types/

  supabase/
    migrations/
    seed/
    README.md

  bot/
    src/
    README.md

  .github/
    ISSUE_TEMPLATE/
    pull_request_template.md

  README.md
  CHANGELOG.md
  .env.example
```

Если проект уже существует, Codex не должен ломать текущую структуру.
Нужно встроить BRATZ в существующую архитектуру аккуратно.

---

## 4. Milestones

## 4.1 Milestone list

Рекомендуемые milestone-ы:

| Milestone | Название             | Цель                                    |
| --------: | -------------------- | --------------------------------------- |
|        M0 | Foundation           | Репозиторий, docs, templates            |
|        M1 | Database             | Схема, seed, storage                    |
|        M2 | Auth + Onboarding    | Telegram auth, user, onboarding         |
|        M3 | Planning + Readiness | Недельный план и check-in               |
|        M4 | Workout Engine       | Адаптация, план тренировки, логирование |
|        M5 | Progress + Protein   | Итог, белок, прогресс                   |
|        M6 | Bot + Notifications  | Bot commands, reminders, comeback       |
|        M7 | AI Coach             | AI prompts, guardrails, fallback        |
|        M8 | QA + Release         | Тесты, hardening, release prep          |

## 4.2 Milestone rule

Каждый milestone должен завершаться проверкой:

* build passes;
* typecheck passes;
* scope не расширен;
* документация не противоречит реализации;
* blocker bugs отсутствуют.

---

## 5. Labels

## 5.1 Type labels

```text id="type_labels"
type:feature
type:bug
type:docs
type:qa
type:chore
type:refactor
```

## 5.2 Area labels

```text id="area_labels"
area:frontend
area:backend
area:database
area:bot
area:ai
area:qa
area:design
area:docs
area:infra
```

## 5.3 Priority labels

```text id="priority_labels"
priority:p0
priority:p1
priority:p2
```

Definitions:

* `priority:p0` — required for MVP.
* `priority:p1` — useful after core flow works.
* `priority:p2` — later.

## 5.4 Risk labels

```text id="risk_labels"
risk:safety
risk:data
risk:auth
risk:privacy
risk:scope
risk:ai
risk:release
```

## 5.5 Status labels optional

If no GitHub Project board is used:

```text id="status_labels"
status:ready
status:in-progress
status:blocked
status:needs-review
status:changes-requested
```

## 5.6 Good first labels

```text id="good_first_labels"
good-first-issue
codex-ready
needs-hq-decision
```

---

## 6. Issue naming convention

Issue title format:

```text id="issue_title_format"
<area>: <action>
```

Examples:

```text id="issue_title_examples"
docs: add BRATZ core specifications
db: create initial schema migration
api: implement onboarding complete endpoint
frontend: build readiness check-in screen
backend: implement workout adaptation engine
bot: implement protein reminder callbacks
ai: add AI guardrail validator
qa: run safety QA pass
```

Rules:

* title must be specific;
* no “build app” titles;
* no huge vague tasks;
* one issue = one focused deliverable.

---

## 7. Branch naming convention

Branch format:

```text id="branch_format"
feature/<short-task-name>
fix/<short-bug-name>
docs/<short-doc-name>
chore/<short-task-name>
qa/<short-qa-task>
```

Examples:

```text id="branch_examples"
feature/onboarding-flow
feature/readiness-api
feature/workout-logging
fix/protein-reminder-duplicates
docs/core-specs
qa/safety-pass
```

Rules:

* no direct commits to main;
* one issue = one branch;
* branch name should match issue topic.

---

## 8. Pull request convention

PR title format:

```text id="pr_title_format"
<area>: <what changed>
```

Examples:

```text id="pr_examples"
frontend: add onboarding flow
backend: implement readiness decision engine
db: add workout schema migration
bot: add core commands
ai: add fallback messages
```

PR must include:

* linked issue;
* summary;
* relevant docs;
* files changed;
* screenshots for UI;
* API examples for backend;
* migration notes for database;
* checks run;
* known issues.

---

## 9. Project board workflow

Recommended columns:

1. Backlog
2. Ready
3. In Progress
4. In Review
5. Changes Requested
6. QA
7. Done

## 9.1 Backlog

Ideas and future issues.

## 9.2 Ready

Issue has:

* clear goal;
* scope;
* docs linked;
* acceptance criteria;
* out of scope.

## 9.3 In Progress

Codex / agent is working on it.

## 9.4 In Review

PR opened.

## 9.5 Changes Requested

Review found problems.

## 9.6 QA

Feature merged or review-ready and needs QA validation.

## 9.7 Done

Issue completed and accepted.

---

## 10. Sprint / phase structure

BRATZ MVP can be built in phases.

## 10.1 Phase 0 — Control pack

Goal:

* docs;
* repo rules;
* GitHub templates;
* Codex process.

## 10.2 Phase 1 — Data foundation

Goal:

* database;
* seed;
* auth;
* user profile.

## 10.3 Phase 2 — First user loop

Goal:

* onboarding;
* weekly plan;
* main screen.

## 10.4 Phase 3 — Training intelligence

Goal:

* readiness;
* safety;
* adaptation.

## 10.5 Phase 4 — Workout execution

Goal:

* workout plan;
* workout mode;
* sets;
* summary.

## 10.6 Phase 5 — Retention loop

Goal:

* protein;
* progress;
* streak;
* achievements.

## 10.7 Phase 6 — Telegram layer

Goal:

* bot commands;
* reminders;
* comeback;
* deep links.

## 10.8 Phase 7 — AI layer

Goal:

* explanations;
* summaries;
* motivation;
* guardrails;
* fallback.

## 10.9 Phase 8 — QA and release

Goal:

* full testing;
* safety pass;
* release candidate.

---

# 11. Ready-to-create issues

Ниже — готовый набор GitHub issues.

Каждую issue можно создать отдельно.

---

# 12. Milestone 0 — Foundation

## Issue 0.1 — docs: add BRATZ core specifications

### Labels

* `type:docs`
* `area:docs`
* `priority:p0`
* `codex-ready`

### Goal

Добавить в repository все core specification documents.

### Scope

Create:

* `docs/PRODUCT_SPEC.md`
* `docs/MVP_SCOPE.md`
* `docs/USER_FLOWS.md`
* `docs/DESIGN_BRIEF.md`
* `docs/TRAINING_RULES.md`
* `docs/AI_COACH_SPEC.md`
* `docs/DATABASE_SCHEMA.md`
* `docs/API_SPEC.md`
* `docs/TELEGRAM_BOT_SPEC.md`
* `docs/AGENTS.md`
* `docs/CODEX_TASKS.md`
* `docs/QA_CHECKLIST.md`
* `docs/GITHUB_ISSUES_PLAN.md`
* `docs/RELEASE_PLAN.md`

### Relevant docs

* current chat-generated specs

### Acceptance criteria

* [ ] docs folder exists.
* [ ] all listed files exist.
* [ ] docs are not empty.
* [ ] README links to docs.
* [ ] no implementation changes.

### Out of scope

* no code implementation;
* no architecture changes.

---

## Issue 0.2 — chore: create project foundation

### Labels

* `type:chore`
* `area:infra`
* `priority:p0`
* `codex-ready`

### Goal

Создать базовую структуру проекта, если repository пустой.

### Scope

Set up:

* Next.js;
* TypeScript;
* Tailwind CSS;
* basic app route;
* API route folder;
* shared types folder;
* docs folder;
* `.env.example`;
* README.

### Relevant docs

* `AGENTS.md`
* `MVP_SCOPE.md`
* `DESIGN_BRIEF.md`

### Acceptance criteria

* [ ] project starts locally.
* [ ] TypeScript configured.
* [ ] Tailwind configured.
* [ ] `npm run build` passes.
* [ ] README has local setup.
* [ ] `.env.example` exists.

### Out of scope

* no onboarding;
* no database;
* no bot;
* no AI.

---

## Issue 0.3 — docs: add GitHub issue and PR templates

### Labels

* `type:docs`
* `area:docs`
* `priority:p0`
* `codex-ready`

### Goal

Добавить GitHub templates for issues and PRs.

### Scope

Create:

* `.github/ISSUE_TEMPLATE/feature.md`
* `.github/ISSUE_TEMPLATE/bug.md`
* `.github/pull_request_template.md`

### Relevant docs

* `AGENTS.md`
* `CODEX_TASKS.md`

### Acceptance criteria

* [ ] feature issue template exists.
* [ ] bug issue template exists.
* [ ] PR template exists.
* [ ] PR template includes safety checklist.
* [ ] PR template includes checks section.
* [ ] issue template includes out of scope section.

---

# 13. Milestone 1 — Database and seed

## Issue 1.1 — db: create initial schema migration

### Labels

* `type:feature`
* `area:database`
* `priority:p0`
* `risk:data`
* `codex-ready`

### Goal

Create the initial database schema for BRATZ MVP.

### Scope

Create migration for:

* users;
* user_profiles;
* body_parameters;
* body_measurements;
* progress_photos;
* training_schedules;
* weekly_plans;
* workout_templates;
* workout_template_exercises;
* exercise_library;
* user_exercise_preferences;
* readiness_checkins;
* planned_workouts;
* planned_workout_exercises;
* workout_sessions;
* workout_session_exercises;
* workout_sets;
* protein_checkins;
* streaks;
* achievements;
* user_achievements;
* notification_logs;
* ai_coach_messages;
* analytics_events.

### Relevant docs

* `DATABASE_SCHEMA.md`

### Acceptance criteria

* [ ] migration creates all P0 tables.
* [ ] primary keys exist.
* [ ] foreign keys exist.
* [ ] user-owned tables have user_id or clear ownership path.
* [ ] timestamps exist.
* [ ] migration runs cleanly.

### Out of scope

* no UI;
* no API implementation;
* no production data.

---

## Issue 1.2 — db: add indexes for common queries

### Labels

* `type:feature`
* `area:database`
* `priority:p0`
* `risk:data`
* `codex-ready`

### Goal

Add database indexes for common MVP queries.

### Scope

Indexes for:

* Telegram user lookup;
* weekly plan lookup;
* planned workouts by user/date/status;
* workout sessions by user/status/date;
* notification due queries;
* progress queries;
* AI messages by user/type/date.

### Relevant docs

* `DATABASE_SCHEMA.md`

### Acceptance criteria

* [ ] indexes added.
* [ ] migration runs cleanly.
* [ ] index names are clear.
* [ ] no duplicate indexes.

---

## Issue 1.3 — db: seed exercise library

### Labels

* `type:feature`
* `area:database`
* `priority:p0`
* `codex-ready`

### Goal

Seed MVP exercise library.

### Scope

Add exercises for:

* legs / glutes;
* upper body;
* full body;
* recovery;
* core.

### Relevant docs

* `DATABASE_SCHEMA.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* [ ] exercises have IDs.
* [ ] exercises have Russian names.
* [ ] primary_zones set.
* [ ] equipment set.
* [ ] technique_tips_ru present.
* [ ] alternatives added where possible.
* [ ] seed can run without breaking existing data.

---

## Issue 1.4 — db: seed workout templates

### Labels

* `type:feature`
* `area:database`
* `priority:p0`
* `risk:safety`
* `codex-ready`

### Goal

Seed workout templates for MVP.

### Scope

Templates:

* lower_glutes_standard;
* lower_glutes_light;
* lower_glutes_short_30;
* upper_body_standard;
* upper_body_light;
* full_body_standard;
* full_body_short_30;
* recovery_mobility;
* mini_day_glute_activation.

### Relevant docs

* `TRAINING_RULES.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* [ ] templates exist.
* [ ] template exercises linked.
* [ ] sets/reps present.
* [ ] Russian titles and goals present.
* [ ] heavy lower template not used when safety blocks.

---

## Issue 1.5 — db: seed achievements

### Labels

* `type:feature`
* `area:database`
* `priority:p0`
* `codex-ready`

### Goal

Seed MVP achievements.

### Scope

Add:

* first_workout;
* comeback_after_skip;
* week_closed;
* protein_streak;
* new_best_set;
* four_week_stability;
* mini_day_instead_skip.

### Relevant docs

* `DATABASE_SCHEMA.md`
* `MVP_SCOPE.md`

### Acceptance criteria

* [ ] achievements seeded.
* [ ] title_ru present.
* [ ] description_ru present.
* [ ] condition_key present.
* [ ] seed is repeat-safe.

---

# 14. Milestone 2 — Auth and onboarding

## Issue 2.1 — auth: implement Telegram initData validation

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:auth`
* `codex-ready`

### Goal

Validate Telegram mini app initData on backend.

### Scope

Create utility:

* parse initData;
* validate signature;
* extract Telegram user;
* reject invalid data.

### Relevant docs

* `API_SPEC.md`
* `TELEGRAM_BOT_SPEC.md`

### Acceptance criteria

* [ ] valid initData accepted.
* [ ] invalid initData rejected.
* [ ] bot token not exposed.
* [ ] utility covered by tests if test setup exists.

---

## Issue 2.2 — auth: implement current user resolver

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:auth`
* `risk:data`
* `codex-ready`

### Goal

Resolve Telegram user to internal user.

### Scope

Backend helper should:

* find user by telegram_user_id;
* create user if missing;
* update last_seen_at;
* return internal user_id.

### Relevant docs

* `DATABASE_SCHEMA.md`
* `API_SPEC.md`

### Acceptance criteria

* [ ] new Telegram user creates user record.
* [ ] existing Telegram user returns same user.
* [ ] last_seen_at updates.
* [ ] frontend user_id is not trusted.

---

## Issue 2.3 — api: implement auth endpoints

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:auth`
* `codex-ready`

### Goal

Implement authentication endpoints.

### Scope

Endpoints:

* `POST /api/v1/auth/telegram`
* `GET /api/v1/users/me`

### Relevant docs

* `API_SPEC.md`

### Acceptance criteria

* [ ] auth endpoint validates Telegram data.
* [ ] user/me returns user state.
* [ ] onboarding status included.
* [ ] errors follow API spec.

---

## Issue 2.4 — api: implement onboarding complete endpoint

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:data`
* `codex-ready`

### Goal

Save onboarding data and create first weekly plan.

### Scope

Endpoint:

* `POST /api/v1/onboarding/complete`
* `GET /api/v1/onboarding/status`

Backend actions:

* save user_profile;
* create body_parameters;
* create training_schedules;
* generate current weekly_plan;
* create planned_workouts.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* [ ] onboarding saves successfully.
* [ ] body parameters history created.
* [ ] schedule created.
* [ ] first weekly plan created.
* [ ] next workout returned.
* [ ] validation works.

---

## Issue 2.5 — frontend: build onboarding flow

### Labels

* `type:feature`
* `area:frontend`
* `area:design`
* `priority:p0`
* `codex-ready`

### Goal

Build Telegram mini app onboarding flow.

### Scope

Screens:

* welcome;
* name;
* basic parameters;
* goal;
* experience;
* training days;
* duration;
* equipment;
* limitations;
* safety history;
* activity;
* protein;
* progress tracking;
* motivation style;
* completion.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`
* `API_SPEC.md`

### Acceptance criteria

* [ ] one main question per step.
* [ ] UI fully Russian.
* [ ] mobile-first.
* [ ] final submit calls API.
* [ ] loading state exists.
* [ ] error state exists.
* [ ] form state not lost on error.

---

# 15. Milestone 3 — Weekly plan and readiness

## Issue 3.1 — backend: implement weekly plan generator

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:safety`
* `codex-ready`

### Goal

Generate weekly workout plans based on training schedule.

### Scope

Support:

* 2 training days;
* 3 training days;
* 4 training days;
* workout type distribution;
* no heavy lower back-to-back.

### Relevant docs

* `TRAINING_RULES.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* [ ] 2-day plan works.
* [ ] 3-day plan works.
* [ ] 4-day plan works.
* [ ] lower_glutes not unsafe back-to-back.
* [ ] planned_workouts linked correctly.

---

## Issue 3.2 — api: implement weekly plan endpoints

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `codex-ready`

### Goal

Implement weekly plan API.

### Scope

Endpoints:

* `GET /api/v1/weekly-plans/current`
* `POST /api/v1/weekly-plans/generate`
* `GET /api/v1/weekly-plans/:weeklyPlanId`

### Relevant docs

* `API_SPEC.md`

### Acceptance criteria

* [ ] current plan returned.
* [ ] workouts included.
* [ ] plan generation works.
* [ ] ownership checked.
* [ ] response format matches spec.

---

## Issue 3.3 — frontend: build main screen and weekly plan screen

### Labels

* `type:feature`
* `area:frontend`
* `area:design`
* `priority:p0`
* `codex-ready`

### Goal

Build main screen and weekly plan screen.

### Scope

Main screen:

* next workout;
* weekly progress;
* series;
* last workout;
* start button;
* choose focus button.

Weekly plan:

* days;
* statuses;
* start;
* reschedule;
* choose focus.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`
* `API_SPEC.md`

### Acceptance criteria

* [ ] main CTA visible.
* [ ] weekly plan displays.
* [ ] statuses Russian.
* [ ] empty states work.
* [ ] loading/error states work.

---

## Issue 3.4 — api: implement reschedule and skip planned workout

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:data`
* `codex-ready`

### Goal

Allow user to reschedule or skip planned workouts.

### Scope

Endpoints:

* `PATCH /api/v1/planned-workouts/:id/reschedule`
* `PATCH /api/v1/planned-workouts/:id/skip`

### Relevant docs

* `API_SPEC.md`
* `USER_FLOWS.md`

### Acceptance criteria

* [ ] reschedule changes date.
* [ ] skip changes status.
* [ ] weekly counts update.
* [ ] ownership checked.
* [ ] skipped workout can trigger comeback later.

---

## Issue 3.5 — backend: implement readiness decision engine

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:safety`
* `codex-ready`

### Goal

Implement rule-based readiness decision engine.

### Scope

Input:

* energy;
* time;
* soreness;
* sleep;
* wellbeing;
* food;
* desired focus;
* planned workout.

Output:

* readiness_level;
* safety_status;
* reason_codes;
* blocked_workout_types;
* allowed_workout_types;
* recommended_action.

### Relevant docs

* `TRAINING_RULES.md`

### Acceptance criteria

* [ ] green decision works.
* [ ] yellow decision works.
* [ ] orange decision works.
* [ ] red decision works.
* [ ] pain blocks heavy training.
* [ ] dizziness blocks heavy training.
* [ ] weakness blocks heavy training.
* [ ] did_not_eat blocks heavy lower.
* [ ] strong lower soreness blocks heavy lower.
* [ ] tests added.

---

## Issue 3.6 — api: implement readiness check-in endpoints

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:safety`
* `codex-ready`

### Goal

Save readiness check-in and return decision.

### Scope

Endpoints:

* `POST /api/v1/readiness-checkins`
* `GET /api/v1/readiness-checkins/:checkinId`

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* [ ] check-in saved.
* [ ] readiness_level saved.
* [ ] safety_status saved.
* [ ] reason_codes saved.
* [ ] ownership checked.
* [ ] response matches spec.

---

## Issue 3.7 — frontend: build readiness check-in screen

### Labels

* `type:feature`
* `area:frontend`
* `area:design`
* `priority:p0`
* `risk:safety`
* `codex-ready`

### Goal

Build readiness check-in screen.

### Scope

Fields:

* energy;
* available minutes;
* soreness zones;
* sleep;
* wellbeing;
* food;
* desired focus.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* [ ] all fields present.
* [ ] UI Russian.
* [ ] mobile-friendly.
* [ ] safety states visible.
* [ ] submit calls API.
* [ ] errors handled.

---

# 16. Milestone 4 — Workout adaptation and logging

## Issue 4.1 — backend: implement workout adaptation engine

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:safety`
* `codex-ready`

### Goal

Adapt workout after readiness check-in.

### Scope

Engine should:

* apply safety rules;
* select final workout type;
* select adaptation_action;
* select template;
* select exercises;
* save reason_codes.

### Relevant docs

* `TRAINING_RULES.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* [ ] keep_plan works.
* [ ] reduce_volume works.
* [ ] reduce_intensity works.
* [ ] shorten_workout works.
* [ ] mini_day works.
* [ ] recovery works.
* [ ] heavy lower blocked when needed.
* [ ] tests added.

---

## Issue 4.2 — api: implement workout adaptation endpoint

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:safety`
* `codex-ready`

### Goal

Expose workout adaptation through API.

### Scope

Endpoint:

* `POST /api/v1/planned-workouts/:plannedWorkoutId/adapt`

### Relevant docs

* `API_SPEC.md`
* `TRAINING_RULES.md`
* `AI_COACH_SPEC.md`

### Acceptance criteria

* [ ] planned_workout updated.
* [ ] planned_workout_exercises created.
* [ ] safe blocked response works.
* [ ] user_message returned.
* [ ] no frontend safety decision.

---

## Issue 4.3 — frontend: build workout plan screen

### Labels

* `type:feature`
* `area:frontend`
* `area:design`
* `priority:p0`
* `risk:safety`
* `codex-ready`

### Goal

Show adapted workout plan before start.

### Scope

Screen:

* title;
* adaptation status;
* reason;
* exercise list;
* sets/reps;
* alternatives;
* start button;
* fill-after button;
* safety blocked state.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`
* `API_SPEC.md`

### Acceptance criteria

* [ ] user sees why plan changed.
* [ ] safe blocked state clear.
* [ ] start unavailable if blocked.
* [ ] UI Russian.
* [ ] fallback text works.

---

## Issue 4.4 — api: implement workout session creation

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:data`
* `codex-ready`

### Goal

Create workout sessions from planned workouts.

### Scope

Endpoint:

* `POST /api/v1/workout-sessions`

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* [ ] session created.
* [ ] session exercises created.
* [ ] planned workout status in_progress.
* [ ] logging_mode saved.
* [ ] blocked workout cannot start.

---

## Issue 4.5 — frontend: build workout mode

### Labels

* `type:feature`
* `area:frontend`
* `area:design`
* `priority:p0`
* `codex-ready`

### Goal

Build workout logging interface.

### Scope

Features:

* current exercise card;
* set logging;
* weight;
* reps;
* technique;
* difficulty;
* comment;
* repeat last set;
* skip;
* replace;
* add exercise;
* finish workout.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`

### Acceptance criteria

* [ ] set can be saved.
* [ ] saved set visible.
* [ ] repeat last set works.
* [ ] skip works.
* [ ] replace entry point exists.
* [ ] add exercise entry point exists.
* [ ] finish protected from accidental tap.
* [ ] mobile-friendly.

---

## Issue 4.6 — api: implement workout set CRUD

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:data`
* `codex-ready`

### Goal

Allow creating, updating, deleting workout sets.

### Scope

Endpoints:

* `POST /api/v1/workout-sets`
* `PATCH /api/v1/workout-sets/:setId`
* `DELETE /api/v1/workout-sets/:setId`
* `GET /api/v1/exercises/:exerciseId/last-sets`

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* [ ] create works.
* [ ] update works.
* [ ] delete works.
* [ ] volume calculated.
* [ ] last sets returned.
* [ ] ownership checked.

---

## Issue 4.7 — api: implement skip, replace, add exercise

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:data`
* `risk:safety`
* `codex-ready`

### Goal

Support exercise-level workout actions.

### Scope

Endpoints:

* skip exercise;
* replace exercise;
* add exercise.

### Relevant docs

* `API_SPEC.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* [ ] skip saves reason.
* [ ] replacement validates similar zone.
* [ ] unsafe replacement rejected.
* [ ] added exercise status added_by_user.
* [ ] user can log sets after replacement/add.

---

# 17. Milestone 5 — Progress and protein

## Issue 5.1 — api: implement workout completion and summary

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `risk:data`
* `codex-ready`

### Goal

Complete workout and return summary.

### Scope

Endpoint:

* `PATCH /api/v1/workout-sessions/:sessionId/complete`

Backend actions:

* calculate total_volume;
* complete session;
* update planned workout;
* update weekly plan;
* update streaks;
* unlock achievements;
* call AI summary optional.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `AI_COACH_SPEC.md`

### Acceptance criteria

* [ ] session completed.
* [ ] total_volume calculated.
* [ ] weekly counts update.
* [ ] streaks update.
* [ ] achievements checked.
* [ ] summary returned.

---

## Issue 5.2 — frontend: build workout summary screen

### Labels

* `type:feature`
* `area:frontend`
* `area:design`
* `priority:p0`
* `codex-ready`

### Goal

Show workout completion summary.

### Scope

Screen shows:

* completed exercises;
* skipped exercises;
* replacements;
* volume;
* rating;
* BRATZ analysis;
* protein card.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`

### Acceptance criteria

* [ ] summary shown.
* [ ] partial completion not shamed.
* [ ] protein check-in visible.
* [ ] AI fallback works.
* [ ] UI Russian.

---

## Issue 5.3 — api: implement protein check-in

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `codex-ready`

### Goal

Implement protein check-in.

### Scope

Endpoints:

* `POST /api/v1/protein-checkins`
* `POST /api/v1/protein-checkins/remind-later`
* `PATCH /api/v1/protein-checkins/:proteinCheckinId`

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* [ ] protein_drink saves.
* [ ] protein_food saves.
* [ ] skipped saves.
* [ ] remind_later creates notification.
* [ ] protein streak updates.
* [ ] no calories/macros stored.

---

## Issue 5.4 — frontend: build protein check-in UI

### Labels

* `type:feature`
* `area:frontend`
* `area:design`
* `priority:p0`
* `codex-ready`

### Goal

Add protein check-in card after workout.

### Scope

Options:

* Выпила протеин;
* Поела белок;
* Напомни позже;
* Сегодня пропущу.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`

### Acceptance criteria

* [ ] options visible.
* [ ] status saves.
* [ ] feedback message shown.
* [ ] no nutrition creep.

---

## Issue 5.5 — api: implement progress overview and calendar

### Labels

* `type:feature`
* `area:backend`
* `priority:p0`
* `codex-ready`

### Goal

Return progress overview and calendar.

### Scope

Endpoints:

* `GET /api/v1/progress/overview`
* `GET /api/v1/progress/calendar`

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* [ ] week stats returned.
* [ ] streaks returned.
* [ ] last workout returned.
* [ ] calendar states returned.
* [ ] empty states supported.

---

## Issue 5.6 — frontend: build progress screen

### Labels

* `type:feature`
* `area:frontend`
* `area:design`
* `priority:p0`
* `codex-ready`

### Goal

Build progress screen.

### Scope

Sections:

* calendar;
* series;
* weekly stability;
* last workouts;
* measurements;
* photos;
* exercise progress.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`

### Acceptance criteria

* [ ] progress opens.
* [ ] empty state works.
* [ ] streaks visible.
* [ ] calendar visible.
* [ ] no overloaded dashboard.

---

## Issue 5.7 — api/frontend: implement measurements

### Labels

* `type:feature`
* `area:backend`
* `area:frontend`
* `priority:p0`
* `risk:data`
* `codex-ready`

### Goal

Support body measurements.

### Scope

API:

* GET measurements;
* POST measurement;
* DELETE measurement.

UI:

* list;
* add form;
* empty state.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `USER_FLOWS.md`

### Acceptance criteria

* [ ] measurements save.
* [ ] nullable fields allowed.
* [ ] history preserved.
* [ ] delete works.
* [ ] UI Russian.

---

## Issue 5.8 — api/frontend: implement private progress photos

### Labels

* `type:feature`
* `area:backend`
* `area:frontend`
* `priority:p0`
* `risk:privacy`
* `risk:data`
* `codex-ready`

### Goal

Support private progress photo upload and viewing.

### Scope

API:

* upload URL;
* save metadata;
* list photos;
* delete photo.

UI:

* upload flow;
* photo type;
* date;
* note;
* privacy message.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `USER_FLOWS.md`

### Acceptance criteria

* [ ] signed upload URL works.
* [ ] metadata saved.
* [ ] signed view URL returned.
* [ ] bucket private.
* [ ] delete removes metadata and file.
* [ ] no social sharing.

---

# 18. Milestone 6 — Telegram bot and notifications

## Issue 6.1 — bot: create bot foundation

### Labels

* `type:feature`
* `area:bot`
* `priority:p0`
* `codex-ready`

### Goal

Create Telegram bot project foundation.

### Scope

Set up:

* bot folder;
* bot framework;
* env;
* startup command;
* README.

### Relevant docs

* `TELEGRAM_BOT_SPEC.md`
* `AGENTS.md`

### Acceptance criteria

* [ ] bot starts locally.
* [ ] env documented.
* [ ] no bot token committed.
* [ ] framework documented.

---

## Issue 6.2 — bot: implement core commands

### Labels

* `type:feature`
* `area:bot`
* `priority:p0`
* `codex-ready`

### Goal

Implement bot commands.

### Scope

Commands:

* `/start`;
* `/today`;
* `/plan`;
* `/progress`;
* `/settings`;
* `/help`.

### Relevant docs

* `TELEGRAM_BOT_SPEC.md`
* `API_SPEC.md`

### Acceptance criteria

* [ ] commands work.
* [ ] messages Russian.
* [ ] buttons open mini app.
* [ ] onboarding state handled.
* [ ] unknown text handled.

---

## Issue 6.3 — bot/frontend: implement deep link routing

### Labels

* `type:feature`
* `area:bot`
* `area:frontend`
* `priority:p0`
* `codex-ready`

### Goal

Support startapp deep links from bot to mini app screens.

### Scope

Routes:

* today;
* plan;
* progress;
* settings;
* workout;
* protein;
* mini_day.

### Relevant docs

* `TELEGRAM_BOT_SPEC.md`
* `USER_FLOWS.md`

### Acceptance criteria

* [ ] today opens correct screen.
* [ ] plan opens correct screen.
* [ ] progress opens correct screen.
* [ ] workout id opens readiness/workout.
* [ ] protein id opens protein check-in.
* [ ] invalid payload handled.

---

## Issue 6.4 — backend: implement notification service

### Labels

* `type:feature`
* `area:backend`
* `area:bot`
* `priority:p0`
* `risk:data`
* `codex-ready`

### Goal

Create service for notification scheduling and sending.

### Scope

Functions:

* schedule notification;
* query due notifications;
* mark sent;
* mark failed;
* dedupe notifications.

### Relevant docs

* `DATABASE_SCHEMA.md`
* `API_SPEC.md`
* `TELEGRAM_BOT_SPEC.md`

### Acceptance criteria

* [ ] scheduled logs created.
* [ ] due query works.
* [ ] sent status updates.
* [ ] failed status updates.
* [ ] duplicates prevented.

---

## Issue 6.5 — api/bot: implement internal notification endpoints

### Labels

* `type:feature`
* `area:backend`
* `area:bot`
* `priority:p0`
* `risk:auth`
* `codex-ready`

### Goal

Implement internal endpoints for notification jobs.

### Scope

Endpoints:

* `POST /api/v1/internal/notifications/send-due`
* `POST /api/v1/internal/notifications/schedule-training-reminders`
* `POST /api/v1/internal/workouts/mark-missed`
* `POST /api/v1/internal/weekly-plans/generate-next-week`

### Relevant docs

* `API_SPEC.md`
* `TELEGRAM_BOT_SPEC.md`

### Acceptance criteria

* [ ] internal secret required.
* [ ] due notifications sent.
* [ ] training reminders scheduled.
* [ ] missed workouts marked.
* [ ] comeback scheduled.
* [ ] failed sends logged.

---

## Issue 6.6 — bot: implement protein reminder callbacks

### Labels

* `type:feature`
* `area:bot`
* `priority:p0`
* `codex-ready`

### Goal

Allow protein reminder actions from bot.

### Scope

Callbacks:

* `protein:drink:<id>`;
* `protein:food:<id>`;
* `protein:skip:<id>`.

### Relevant docs

* `TELEGRAM_BOT_SPEC.md`
* `API_SPEC.md`

### Acceptance criteria

* [ ] callbacks update protein_checkin.
* [ ] ownership checked by backend.
* [ ] duplicate clicks handled.
* [ ] confirmation messages Russian.

---

# 19. Milestone 7 — AI Coach

## Issue 7.1 — ai: create AI Coach service

### Labels

* `type:feature`
* `area:ai`
* `area:backend`
* `priority:p0`
* `risk:ai`
* `codex-ready`

### Goal

Create controlled AI Coach service.

### Scope

Service should:

* build context;
* select prompt template;
* call AI model;
* validate output;
* save ai_coach_messages;
* return fallback.

### Relevant docs

* `AI_COACH_SPEC.md`
* `API_SPEC.md`

### Acceptance criteria

* [ ] no free prompt.
* [ ] context built server-side.
* [ ] fallback works.
* [ ] messages saved.
* [ ] AI failure does not block flow.

---

## Issue 7.2 — ai: add prompt templates and fallback messages

### Labels

* `type:feature`
* `area:ai`
* `priority:p0`
* `codex-ready`

### Goal

Add AI prompt templates and fallback messages.

### Scope

Templates:

* explain_plan;
* explain_adaptation;
* analyze_workout;
* suggest_replacement_text;
* explain_technique;
* write_motivation;
* write_protein_reminder;
* weekly_progress_summary.

### Relevant docs

* `AI_COACH_SPEC.md`

### Acceptance criteria

* [ ] templates centralized.
* [ ] restrictions included.
* [ ] fallback messages Russian.
* [ ] tone matches BRATZ.

---

## Issue 7.3 — ai: implement AI guardrail validator

### Labels

* `type:feature`
* `area:ai`
* `priority:p0`
* `risk:safety`
* `risk:ai`
* `codex-ready`

### Goal

Validate AI outputs before showing to user.

### Scope

Check:

* Russian language;
* no forbidden English UI words;
* no toxic phrases;
* no safety contradictions;
* no “through pain” advice;
* no invented data when detectable.

### Relevant docs

* `AI_COACH_SPEC.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* [ ] unsafe output rejected.
* [ ] fallback used.
* [ ] safety_status saved.
* [ ] tests for obvious bad outputs.

---

## Issue 7.4 — api: implement AI endpoints

### Labels

* `type:feature`
* `area:ai`
* `area:backend`
* `priority:p0`
* `risk:ai`
* `codex-ready`

### Goal

Expose controlled AI endpoints.

### Scope

Endpoints:

* `POST /api/v1/ai/explain-plan`
* `POST /api/v1/ai/explain-adaptation`
* `POST /api/v1/ai/analyze-workout`
* `POST /api/v1/ai/explain-technique`

### Relevant docs

* `API_SPEC.md`
* `AI_COACH_SPEC.md`

### Acceptance criteria

* [ ] endpoints accept IDs only.
* [ ] no arbitrary prompt accepted.
* [ ] backend builds context.
* [ ] messages saved.
* [ ] fallback_used returned.

---

## Issue 7.5 — backend: integrate AI into adaptation and summary

### Labels

* `type:feature`
* `area:ai`
* `area:backend`
* `priority:p0`
* `risk:ai`
* `codex-ready`

### Goal

Use AI Coach in product flows.

### Scope

Integrate AI for:

* adaptation explanation;
* workout summary;
* replacement explanation;
* protein reminder optional.

### Relevant docs

* `AI_COACH_SPEC.md`
* `API_SPEC.md`
* `USER_FLOWS.md`

### Acceptance criteria

* [ ] AI text appears where needed.
* [ ] fallback works.
* [ ] AI failure does not block adaptation or completion.
* [ ] AI messages stored.

---

# 20. Milestone 8 — QA and release

## Issue 8.1 — qa: run full MVP manual QA pass

### Labels

* `type:qa`
* `area:qa`
* `priority:p0`
* `risk:release`

### Goal

Run end-to-end QA for MVP.

### Scope

Test:

* start;
* onboarding;
* weekly plan;
* readiness;
* adaptation;
* workout logging;
* summary;
* protein;
* progress;
* bot;
* notifications.

### Relevant docs

* `QA_CHECKLIST.md`
* `USER_FLOWS.md`

### Acceptance criteria

* [ ] QA report created.
* [ ] blockers listed.
* [ ] bugs created as GitHub issues.
* [ ] screenshots/logs included where useful.

---

## Issue 8.2 — qa: run safety QA pass

### Labels

* `type:qa`
* `area:qa`
* `priority:p0`
* `risk:safety`
* `risk:release`

### Goal

Test all safety-critical scenarios.

### Scope

Scenarios:

* pain;
* dizziness;
* weakness;
* cold sweat;
* near fainting;
* low energy;
* no food;
* strong soreness;
* desired lower blocked;
* old deep link bypass.

### Relevant docs

* `QA_CHECKLIST.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* [ ] no unsafe heavy workout can start.
* [ ] blocked states clear.
* [ ] safe options shown.
* [ ] safety bugs marked blocker.

---

## Issue 8.3 — qa: run Russian UI audit

### Labels

* `type:qa`
* `area:qa`
* `area:frontend`
* `area:bot`
* `area:ai`
* `priority:p0`

### Goal

Audit all user-facing text for Russian-only UI and BRATZ tone.

### Scope

Check:

* mini app;
* bot messages;
* AI messages;
* fallback messages;
* errors;
* statuses;
* empty states.

### Relevant docs

* `DESIGN_BRIEF.md`
* `TELEGRAM_BOT_SPEC.md`
* `AI_COACH_SPEC.md`

### Acceptance criteria

* [ ] no English UI labels.
* [ ] no toxic motivation.
* [ ] no body shame.
* [ ] tone matches BRATZ.

---

## Issue 8.4 — chore: final build and release hardening

### Labels

* `type:chore`
* `area:infra`
* `priority:p0`
* `risk:release`

### Goal

Prepare release candidate.

### Scope

Run:

* typecheck;
* lint;
* build;
* migrations;
* seed;
* bot startup;
* core smoke test.

### Relevant docs

* `RELEASE_PLAN.md`
* `QA_CHECKLIST.md`

### Acceptance criteria

* [ ] typecheck passes.
* [ ] lint passes.
* [ ] build passes.
* [ ] migrations apply.
* [ ] seed loads.
* [ ] bot starts.
* [ ] release notes created.

---

## Issue 8.5 — docs: prepare MVP release notes

### Labels

* `type:docs`
* `area:docs`
* `priority:p0`
* `risk:release`

### Goal

Create release notes for MVP internal release.

### Scope

Include:

* what is included;
* what is excluded;
* known issues;
* QA status;
* setup notes;
* release decision.

### Relevant docs

* `RELEASE_PLAN.md`
* `QA_CHECKLIST.md`
* `MVP_SCOPE.md`

### Acceptance criteria

* [ ] release notes exist.
* [ ] known issues listed.
* [ ] blockers clearly marked.
* [ ] no false claims.

---

# 21. Agent assignment strategy

## 21.1 Suggested agent lanes

| Agent                | Primary areas                                       |
| -------------------- | --------------------------------------------------- |
| Frontend Agent       | onboarding, screens, UI states, mini app routes     |
| Backend Agent        | API, auth, training engine, progress, notifications |
| Database Agent       | schema, migrations, seed, storage                   |
| Bot Agent            | commands, callbacks, deep links, Telegram messages  |
| AI Coach Agent       | prompts, guardrails, fallback, AI storage           |
| QA Agent             | tests, manual QA, safety pass, release blockers     |
| Release / Docs Agent | docs, README, changelog, release notes              |

## 21.2 Parallel work rules

Можно параллелить:

* database seed and frontend static screens;
* bot foundation and backend APIs;
* AI prompts and core workout engine;
* QA checklist and implementation.

Нельзя параллелить без контракта:

* frontend readiness screen before readiness API shape is known;
* bot callbacks before protein API exists;
* AI integration before training decision context exists;
* progress UI before progress API contract exists.

## 21.3 Handoff examples

### Backend to Frontend

Backend completes readiness endpoint.

Handoff must include:

* endpoint;
* request example;
* response example;
* error example;
* safety blocked example.

### Database to Backend

Database completes schema.

Handoff must include:

* migration file;
* table names;
* seed commands;
* known constraints.

### AI to Backend

AI service ready.

Handoff must include:

* service function names;
* input context;
* fallback behavior;
* guardrail behavior.

---

# 22. Issue template

Use this for every feature issue.

```markdown id="issue_template"
## Goal

What should be built?

## Scope

What is included in this issue?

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
- [ ] AGENTS.md
- [ ] CODEX_TASKS.md
- [ ] QA_CHECKLIST.md

## Acceptance criteria

- [ ] 
- [ ] 
- [ ] 

## Out of scope

What must not be changed or added?

## Safety / privacy notes

Does this issue affect safety, private data, auth, AI, or photos?

## Checks

- [ ] npm run typecheck
- [ ] npm run lint
- [ ] npm run build
- [ ] tests if available

## Agent notes

Which agent should work on this?
```

---

# 23. Bug issue template

```markdown id="bug_template"
## Bug

What happened?

## Expected behavior

What should happen?

## Steps to reproduce

1.
2.
3.

## Actual result

What happened instead?

## Severity

- [ ] blocker
- [ ] high
- [ ] medium
- [ ] low

## Area

- [ ] frontend
- [ ] backend
- [ ] database
- [ ] bot
- [ ] AI
- [ ] QA
- [ ] docs

## Risk

- [ ] safety
- [ ] data
- [ ] auth
- [ ] privacy
- [ ] scope
- [ ] release

## Evidence

Screenshots, logs, request/response examples.

## Suggested fix

Optional.

## Related docs

- 
```

---

# 24. PR template

```markdown id="pr_template"
## Summary

What changed?

## Linked issue

Closes #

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
- [ ] AGENTS.md
- [ ] CODEX_TASKS.md
- [ ] QA_CHECKLIST.md

## Changes

- 
- 
- 

## Screenshots / demo

For UI changes.

## API examples

For backend changes.

## Database changes

Migrations / seed data.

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
- [ ] No direct commit to main

## Known issues

Anything not solved in this PR.
```

---

# 25. Definition of Ready

An issue is ready for Codex only if:

* [ ] goal is clear;
* [ ] scope is specific;
* [ ] relevant docs are listed;
* [ ] acceptance criteria are testable;
* [ ] out of scope is explicit;
* [ ] expected files / areas are clear;
* [ ] dependencies are resolved;
* [ ] safety/privacy risks are marked;
* [ ] issue is small enough for one PR.

If these are missing, issue is not `codex-ready`.

---

# 26. Definition of Done

An issue is done only if:

* [ ] implementation matches scope;
* [ ] acceptance criteria pass;
* [ ] no out-of-scope features added;
* [ ] relevant docs still match implementation;
* [ ] typecheck passes;
* [ ] lint passes;
* [ ] build passes;
* [ ] tests run if available;
* [ ] manual QA notes added if needed;
* [ ] PR has summary;
* [ ] PR has known issues;
* [ ] no safety blocker;
* [ ] no privacy blocker.

---

# 27. GitHub rules for Codex

Codex must follow these rules.

## 27.1 Before coding

Codex must:

* read issue;
* read relevant docs;
* inspect repo;
* understand existing structure;
* create branch;
* avoid unrelated changes.

## 27.2 During coding

Codex must:

* make focused changes;
* keep files organized;
* avoid huge rewrites;
* preserve user-facing Russian;
* keep safety on backend;
* not expose secrets;
* not add non-MVP features.

## 27.3 Before PR

Codex must run:

```text id="pre_pr_checks"
npm run typecheck
npm run lint
npm run build
```

If a command does not exist, Codex must say so.

## 27.4 In PR

Codex must include:

* what changed;
* why;
* docs used;
* checks run;
* known limitations;
* screenshots/API examples where relevant.

## 27.5 Codex must ask / escalate if

* docs conflict;
* task requires scope expansion;
* safety rule unclear;
* API contract needs changing;
* database schema affects multiple areas;
* package addition needed;
* build cannot pass;
* PR becomes too large.

---

# 28. Suggested first development sequence

Start with this exact sequence:

1. Create docs in repository.
2. Add GitHub issue / PR templates.
3. Create project foundation.
4. Add database migration.
5. Add seed data.
6. Implement Telegram auth.
7. Implement onboarding API.
8. Build onboarding UI.
9. Implement weekly plan generator.
10. Build main + weekly plan screens.
11. Implement readiness engine.
12. Build readiness screen.
13. Implement adaptation engine.
14. Build workout plan screen.
15. Implement workout session and set logging.
16. Build workout mode.
17. Implement completion summary.
18. Add protein check-in.
19. Add progress.
20. Add Telegram bot.
21. Add notifications.
22. Add AI Coach.
23. Run QA.
24. Prepare release.

Do not start with:

* AI Coach;
* animations;
* progress photos;
* payments;
* social;
* macros;
* advanced analytics.

---

# 29. Финальное правило GitHub-плана

GitHub должен защищать BRATZ от хаоса.

Главная формула:

> Маленькая issue → маленький branch → понятный PR → проверки → review → merge.

Если задача звучит как “сделай всё”, она не готова.
Если PR меняет слишком много, его надо резать.
Если Codex добавил лишнюю функцию, её надо убрать.
Если safety сломано, merge запрещён.

BRATZ строится как система, а не как вдохновенный беспорядок.
