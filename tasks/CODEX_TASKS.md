# BRATZ — Codex Task Backlog

## 1. Цель документа

Этот документ превращает спецификации BRATZ в пошаговый backlog для Codex.

BRATZ — это Telegram mini app + Telegram bot для тренировок, адаптации плана, логирования прогресса, белковой проверки и поддержки регулярности.

Цель документа:

* дать Codex понятный порядок разработки;
* разбить продукт на маленькие задачи;
* не позволить строить всё приложение одним хаотичным PR;
* сохранить MVP scope;
* защитить safety logic;
* обеспечить проверяемые pull requests;
* связать задачи с документацией.

---

## 2. Главный принцип задач для Codex

Главный принцип:

> Codex не строит “всё приложение”. Codex выполняет одну маленькую задачу за раз.

Каждая задача должна иметь:

* цель;
* scope;
* релевантные документы;
* acceptance criteria;
* out of scope;
* checks.

Плохая задача:

> Сделай BRATZ.

Хорошая задача:

> Реализуй readiness check-in API: сохранение ответов, расчёт readiness_level, safety_status и reason_codes.

---

## 3. Как использовать этот документ

Этот документ используется для создания GitHub issues.

Каждая задача ниже может стать отдельной issue.

Рекомендуемый процесс:

1. Главный штаб выбирает следующую задачу.
2. Создаёт GitHub issue.
3. Указывает relevant docs.
4. Назначает Codex / agent.
5. Codex создаёт branch.
6. Codex выполняет задачу.
7. Codex запускает проверки.
8. Codex создаёт PR.
9. Главный штаб ревьюит.
10. После approval PR merge.

---

## 4. Общие правила выполнения задач

## 4.1 Codex обязан перед каждой задачей

1. Прочитать `AGENTS.md`.
2. Прочитать документы, указанные в задаче.
3. Проверить существующую структуру проекта.
4. Не пересоздавать проект с нуля.
5. Не расширять scope.
6. Не менять архитектуру без причины.
7. Запустить проверки перед завершением.
8. Написать отчёт.

## 4.2 Обязательные проверки

Если проект использует Node / Next.js:

```text id="checks"
npm run typecheck
npm run lint
npm run build
```

Если тесты уже есть:

```text id="tests"
npm test
```

Если конкретная команда отсутствует, Codex должен:

* указать это в отчёте;
* не выдумывать, что проверка прошла.

## 4.3 Codex не должен

Codex не должен:

* писать код без issue;
* коммитить напрямую в main;
* делать огромный PR;
* менять MVP scope;
* использовать английский в UI;
* добавлять AI free prompt endpoint;
* делать калории / БЖУ;
* делать social features;
* делать payments;
* хранить секреты в коде;
* обходить backend safety;
* генерировать тренировки без rules и templates.

---

# 5. Этап 0 — Repository foundation

## Task 0.1 — Inspect existing repository

### Goal

Проверить, есть ли уже существующий проект, и описать его структуру.

### Scope

Codex должен:

* открыть repository;
* изучить `package.json`;
* изучить структуру папок;
* определить stack;
* найти существующие routes;
* найти components;
* найти backend / API;
* найти env examples;
* найти tests;
* проверить scripts.

### Relevant docs

* `AGENTS.md`

### Acceptance criteria

* создан короткий отчёт о структуре;
* указаны scripts;
* указаны потенциальные проблемы;
* ничего не переписано;
* код не изменён, если задача только inspect.

### Out of scope

* не создавать новые features;
* не менять архитектуру;
* не устанавливать новые библиотеки без задачи.

---

## Task 0.2 — Create repository foundation if empty

### Goal

Если repository пустой, создать базовую структуру проекта.

### Scope

Создать foundation для:

* Next.js;
* TypeScript;
* Tailwind CSS;
* API routes;
* Telegram mini app frontend;
* shared types;
* docs folder.

Recommended structure:

```text id="repo_structure"
/
  docs/
  src/
    app/
    components/
    lib/
    server/
    types/
  supabase/
    migrations/
    seed/
  bot/
  .env.example
  README.md
```

### Relevant docs

* `AGENTS.md`
* `MVP_SCOPE.md`
* `DESIGN_BRIEF.md`
* `API_SPEC.md`

### Acceptance criteria

* project starts locally;
* TypeScript enabled;
* Tailwind installed;
* basic app route exists;
* docs folder exists;
* `.env.example` exists;
* `npm run build` passes.

### Out of scope

* no product features yet;
* no database schema yet;
* no bot implementation yet.

---

## Task 0.3 — Add environment documentation

### Goal

Добавить `.env.example` и README section для env variables.

### Scope

Document variables:

```text id="env_vars"
NEXT_PUBLIC_TELEGRAM_BOT_USERNAME=
NEXT_PUBLIC_WEB_APP_URL=
TELEGRAM_BOT_TOKEN=
TELEGRAM_WEB_APP_URL=
API_BASE_URL=
OPENAI_API_KEY=
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
INTERNAL_API_SECRET=
```

### Relevant docs

* `AGENTS.md`
* `API_SPEC.md`
* `TELEGRAM_BOT_SPEC.md`
* `AI_COACH_SPEC.md`

### Acceptance criteria

* `.env.example` exists;
* secrets are not committed;
* README explains local setup;
* frontend-only and backend-only variables are separated.

### Out of scope

* no real secrets;
* no deployment setup yet.

---

# 6. Этап 1 — Documentation setup

## Task 1.1 — Add docs folder and core specs

### Goal

Добавить все core spec documents в repository.

### Scope

Create:

```text id="docs_files"
docs/PRODUCT_SPEC.md
docs/MVP_SCOPE.md
docs/USER_FLOWS.md
docs/DESIGN_BRIEF.md
docs/TRAINING_RULES.md
docs/AI_COACH_SPEC.md
docs/DATABASE_SCHEMA.md
docs/API_SPEC.md
docs/TELEGRAM_BOT_SPEC.md
docs/AGENTS.md
docs/CODEX_TASKS.md
docs/QA_CHECKLIST.md
docs/GITHUB_ISSUES_PLAN.md
docs/RELEASE_PLAN.md
```

### Relevant docs

* all current specs

### Acceptance criteria

* docs exist in repository;
* README links to docs;
* no docs are empty;
* docs are in markdown.

### Out of scope

* no implementation.

---

## Task 1.2 — Add PR and issue templates

### Goal

Добавить GitHub templates.

### Scope

Create:

```text id="github_templates"
.github/ISSUE_TEMPLATE/feature.md
.github/ISSUE_TEMPLATE/bug.md
.github/pull_request_template.md
```

Include:

* goal;
* scope;
* relevant docs;
* acceptance criteria;
* out of scope;
* checks;
* safety checklist.

### Relevant docs

* `AGENTS.md`

### Acceptance criteria

* templates exist;
* PR template includes safety / scope checklist;
* issue template includes relevant docs checklist.

### Out of scope

* no GitHub Actions yet unless requested.

---

# 7. Этап 2 — Database foundation

## Task 2.1 — Add Supabase project structure

### Goal

Подготовить структуру для Supabase migrations and seed data.

### Scope

Create:

```text id="supabase_structure"
supabase/
  migrations/
  seed/
  README.md
```

Add local instructions.

### Relevant docs

* `DATABASE_SCHEMA.md`
* `AGENTS.md`

### Acceptance criteria

* folder exists;
* README explains how to apply migrations;
* no real credentials committed.

---

## Task 2.2 — Create initial database migration

### Goal

Создать основную схему базы данных.

### Scope

Create tables:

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

* migration creates all P0 tables;
* primary keys exist;
* foreign keys exist where appropriate;
* timestamps exist;
* user_id is present on user-owned tables;
* migration can run cleanly.

### Out of scope

* no advanced RLS yet;
* no production data.

---

## Task 2.3 — Add database indexes

### Goal

Добавить индексы для основных запросов.

### Scope

Add indexes for:

* users.telegram_user_id;
* user_profiles.user_id;
* body_measurements user/date;
* progress_photos user/date;
* training_schedules user/day;
* weekly_plans user/week;
* planned_workouts user/date/status;
* readiness_checkins user/planned_workout;
* workout_sessions user/status/completed_at;
* protein_checkins user/workout;
* notification_logs user/status/scheduled_for;
* ai_coach_messages user/type/date;
* analytics_events user/event/date.

### Relevant docs

* `DATABASE_SCHEMA.md`

### Acceptance criteria

* migration includes indexes;
* no duplicate index names;
* common queries are covered.

---

## Task 2.4 — Add exercise library seed data

### Goal

Добавить базовую библиотеку упражнений для MVP.

### Scope

Seed exercises:

Lower / glutes:

* hip_thrust;
* glute_bridge;
* romanian_deadlift;
* leg_press;
* hip_abduction;
* cable_kickback;
* lying_leg_curl;
* split_squat;
* goblet_squat.

Upper:

* lat_pulldown;
* seated_row;
* chest_supported_row;
* face_pull;
* lateral_raise;
* light_shoulder_press;
* biceps_curl;
* triceps_rope_pushdown.

Recovery / core:

* plank;
* dead_bug;
* treadmill_walk;
* mobility_flow;
* band_glute_activation.

### Relevant docs

* `DATABASE_SCHEMA.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* exercises have Russian names;
* primary_zones set;
* equipment set;
* technique_tips_ru present for key exercises;
* alternatives present where possible.

### Out of scope

* no 500-exercise library;
* no videos.

---

## Task 2.5 — Add workout templates seed data

### Goal

Добавить шаблоны тренировок MVP.

### Scope

Create templates:

* lower_glutes_standard;
* lower_glutes_light;
* lower_glutes_short_30;
* upper_body_standard;
* upper_body_light;
* full_body_standard;
* full_body_short_30;
* recovery_mobility;
* mini_day_glute_activation.

Add template exercises.

### Relevant docs

* `TRAINING_RULES.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* each template has exercises;
* exercise order exists;
* planned_sets and reps exist;
* Russian title and goal exist;
* no unsafe heavy template used as default.

---

## Task 2.6 — Add achievements seed data

### Goal

Добавить достижения MVP.

### Scope

Seed achievements:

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

* achievements have title_ru;
* achievements have description_ru;
* condition_key exists;
* seed can run repeatedly safely.

---

## Task 2.7 — Configure progress photos storage docs

### Goal

Описать и подготовить storage bucket для фото прогресса.

### Scope

Document:

* bucket name: `progress-photos`;
* private access;
* path convention;
* signed URL behavior.

Optional if Supabase CLI supports:

* add storage setup script.

### Relevant docs

* `DATABASE_SCHEMA.md`

### Acceptance criteria

* README explains setup;
* no public bucket;
* path convention documented.

---

# 8. Этап 3 — Auth и Telegram user

## Task 3.1 — Add Telegram initData validation utility

### Goal

Реализовать проверку Telegram mini app initData на backend.

### Scope

Create utility:

* parse initData;
* validate Telegram signature;
* extract Telegram user;
* return safe user object.

### Relevant docs

* `API_SPEC.md`
* `TELEGRAM_BOT_SPEC.md`

### Acceptance criteria

* invalid initData returns auth error;
* valid initData returns Telegram user;
* no bot token exposed to frontend;
* unit tests if test setup exists.

### Out of scope

* no UI;
* no onboarding.

---

## Task 3.2 — Add current user resolver

### Goal

Создать backend helper, который превращает Telegram user в internal user.

### Scope

Helper should:

* find user by telegram_user_id;
* create user if missing;
* update last_seen_at;
* return internal user_id;
* never trust user_id from frontend.

### Relevant docs

* `DATABASE_SCHEMA.md`
* `API_SPEC.md`

### Acceptance criteria

* user created on first auth;
* existing user returned on repeated auth;
* last_seen_at updates;
* all protected endpoints can use resolver.

---

## Task 3.3 — Implement auth endpoints

### Goal

Реализовать auth API.

### Scope

Endpoints:

* `POST /api/v1/auth/telegram`
* `GET /api/v1/users/me`

### Relevant docs

* `API_SPEC.md`

### Acceptance criteria

* auth endpoint validates initData;
* user/me returns user and profile state;
* response format matches API spec;
* error format matches API spec.

---

# 9. Этап 4 — Onboarding

## Task 4.1 — Build onboarding frontend flow

### Goal

Реализовать onboarding screens в mini app.

### Scope

Screens / steps:

* welcome;
* name;
* age / height / weight;
* goal;
* experience;
* training days;
* duration;
* equipment;
* limitations;
* safety history;
* activity;
* protein tolerance;
* progress tracking;
* motivation style;
* completion.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`
* `API_SPEC.md`

### Acceptance criteria

* one main question per step;
* UI fully Russian;
* progress indicator exists;
* values collected in state;
* final submit calls onboarding API;
* mobile-friendly.

### Out of scope

* no advanced animations;
* no nutrition diary.

---

## Task 4.2 — Implement onboarding API

### Goal

Сохранить onboarding and create initial plan.

### Scope

Endpoint:

* `POST /api/v1/onboarding/complete`
* `GET /api/v1/onboarding/status`

Backend actions:

* create / update user_profile;
* create body_parameters;
* create training_schedules;
* generate current weekly_plan;
* create planned_workouts;
* return next workout.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* onboarding saves profile;
* body parameters history created;
* training schedule created;
* weekly plan generated;
* response includes next workout;
* validation errors handled.

---

## Task 4.3 — Add onboarding empty / error states

### Goal

Добавить состояния загрузки и ошибок.

### Scope

Handle:

* auth missing;
* failed submit;
* validation error;
* network error;
* retry.

### Relevant docs

* `DESIGN_BRIEF.md`
* `USER_FLOWS.md`

### Acceptance criteria

* user sees Russian error messages;
* failed submit does not lose form state;
* retry possible;
* no generic English errors.

---

# 10. Этап 5 — Weekly planning

## Task 5.1 — Implement weekly plan generator

### Goal

Создать rule-based генератор недельного плана.

### Scope

Function should:

* read training schedule;
* generate plan for 2, 3, or 4 days;
* assign workout types;
* avoid heavy lower back-to-back;
* save weekly_plan;
* save planned_workouts.

### Relevant docs

* `TRAINING_RULES.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* 2-day plan works;
* 3-day plan works;
* 4-day plan works;
* lower_glutes not placed back-to-back with heavy full body;
* all created records linked to user_id.

---

## Task 5.2 — Implement weekly plan API

### Goal

Добавить endpoints weekly plan.

### Scope

Endpoints:

* `GET /api/v1/weekly-plans/current`
* `POST /api/v1/weekly-plans/generate`
* `GET /api/v1/weekly-plans/:weeklyPlanId`

### Relevant docs

* `API_SPEC.md`

### Acceptance criteria

* current week returned;
* workouts included;
* ownership checked;
* regenerate works with overwrite_future_workouts;
* response matches spec.

---

## Task 5.3 — Build weekly plan screen

### Goal

Показать недельный план в mini app.

### Scope

Screen should show:

* week dates;
* planned workouts;
* workout type;
* status;
* start action;
* reschedule action;
* choose focus action.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`
* `API_SPEC.md`

### Acceptance criteria

* current day highlighted;
* statuses shown in Russian;
* primary action clear;
* empty state if no plan;
* loading and error states.

---

## Task 5.4 — Implement reschedule planned workout

### Goal

Позволить переносить тренировку.

### Scope

Endpoint:

* `PATCH /api/v1/planned-workouts/:plannedWorkoutId/reschedule`

Frontend:

* reschedule UI in weekly plan.

### Relevant docs

* `API_SPEC.md`
* `USER_FLOWS.md`

### Acceptance criteria

* workout date changes;
* status updated;
* old date preserved if needed;
* weekly plan UI updates;
* ownership checked.

---

## Task 5.5 — Implement skip planned workout

### Goal

Позволить отметить тренировку как пропущенную.

### Scope

Endpoint:

* `PATCH /api/v1/planned-workouts/:plannedWorkoutId/skip`

Frontend:

* confirmation state;
* non-toxic message.

### Relevant docs

* `API_SPEC.md`
* `USER_FLOWS.md`

### Acceptance criteria

* workout status becomes skipped;
* weekly plan count updates;
* comeback available flag returned;
* UI does not shame user.

---

# 11. Этап 6 — Readiness check-in

## Task 6.1 — Build readiness check-in UI

### Goal

Создать экран проверки состояния перед тренировкой.

### Scope

Fields:

* energy 1–10;
* available time;
* soreness by zones;
* sleep;
* wellbeing;
* food;
* desired focus.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* all fields present;
* UI Russian;
* fast mobile interaction;
* safety selections visible;
* submit calls readiness API.

---

## Task 6.2 — Implement readiness decision function

### Goal

Реализовать rule-based readiness decision.

### Scope

Function takes check-in input and planned workout.

Returns:

* readiness_level;
* safety_status;
* reason_codes;
* blocked_workout_types;
* allowed_workout_types;
* recommended_action.

### Relevant docs

* `TRAINING_RULES.md`

### Acceptance criteria

* green state works;
* yellow state works;
* orange state works;
* red state works;
* pain produces blocked;
* dizziness produces blocked;
* weakness produces blocked;
* no food before lower blocks heavy lower;
* strong soreness lower blocks heavy lower.

---

## Task 6.3 — Implement readiness check-in API

### Goal

Сохранять readiness check-in and decision.

### Scope

Endpoint:

* `POST /api/v1/readiness-checkins`
* `GET /api/v1/readiness-checkins/:checkinId`

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* check-in saved;
* decision saved;
* reason_codes saved;
* response matches API spec;
* ownership checked.

---

## Task 6.4 — Add safety test cases

### Goal

Добавить tests для safety scenarios.

### Scope

Test cases:

* energy 1–3;
* pain true;
* dizziness true;
* weakness true;
* did_not_eat + lower_glutes;
* strong soreness glutes + lower_glutes;
* desired_focus lower but blocked;
* high energy + dizziness still red.

### Relevant docs

* `TRAINING_RULES.md`
* `QA_CHECKLIST.md`

### Acceptance criteria

* tests pass;
* unsafe heavy lower cannot pass;
* reason codes correct.

---

# 12. Этап 7 — Workout adaptation engine

## Task 7.1 — Implement workout adaptation function

### Goal

Реализовать адаптацию тренировки после check-in.

### Scope

Function should:

* load planned workout;
* read readiness decision;
* choose final_workout_type;
* choose adaptation_action;
* select template;
* select exercises;
* apply duration rules;
* apply safety rules;
* return user-facing explanation placeholder.

### Relevant docs

* `TRAINING_RULES.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* keep_plan works;
* reduce_volume works;
* reduce_intensity works;
* shorten_workout works;
* change_focus_upper works;
* recovery works;
* mini_day works;
* block_heavy_training works.

---

## Task 7.2 — Implement adaptation API

### Goal

Добавить endpoint адаптации.

### Scope

Endpoint:

* `POST /api/v1/planned-workouts/:plannedWorkoutId/adapt`

Backend actions:

* run adaptation function;
* update planned_workout;
* create planned_workout_exercises;
* save reason codes;
* optionally call AI explain_adaptation;
* return full plan.

### Relevant docs

* `API_SPEC.md`
* `AI_COACH_SPEC.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* response includes final workout;
* exercises returned;
* blocked state returns safe options;
* user_message returned;
* no frontend safety decision.

---

## Task 7.3 — Add adaptation regression tests

### Goal

Проверить ключевые adaptation scenarios.

### Scope

Tests:

* lower_glutes + did_not_eat → no heavy lower;
* lower_glutes + strong glutes soreness → light/recovery;
* upper body + shoulder pain → avoid shoulder heavy;
* 30 minutes → short template;
* desired lower but red → blocked;
* green + standard plan → keep_plan.

### Relevant docs

* `TRAINING_RULES.md`

### Acceptance criteria

* tests pass;
* adaptation_action correct;
* reason_codes correct.

---

# 13. Этап 8 — Workout plan UI

## Task 8.1 — Build workout plan screen

### Goal

Показать адаптированную тренировку перед стартом.

### Scope

Screen shows:

* title;
* adaptation status;
* explanation;
* exercise list;
* sets / reps;
* intensity;
* alternatives;
* start button;
* fill-after option.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`
* `API_SPEC.md`

### Acceptance criteria

* user understands why plan selected;
* status is Russian;
* start CTA clear;
* fill-after mode available;
* safe blocked state shown properly.

---

## Task 8.2 — Implement planned workout detail API

### Goal

Вернуть planned workout with exercises.

### Scope

Endpoint:

* `GET /api/v1/planned-workouts/:plannedWorkoutId`

### Relevant docs

* `API_SPEC.md`

### Acceptance criteria

* planned workout returned;
* exercises included if adapted;
* no cross-user access;
* missing workout handled.

---

## Task 8.3 — Add workout plan empty / blocked states

### Goal

Покрыть states where no plan, no exercises, or safety blocked.

### Scope

States:

* no adapted plan yet;
* readiness required;
* safety blocked;
* AI unavailable;
* template missing.

### Relevant docs

* `DESIGN_BRIEF.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* Russian messages;
* user gets next action;
* no dead ends.

---

# 14. Этап 9 — Workout session logging

## Task 9.1 — Implement workout session creation API

### Goal

Создать workout session from planned workout.

### Scope

Endpoint:

* `POST /api/v1/workout-sessions`

Backend actions:

* create session;
* create session exercises;
* set planned workout in_progress;
* return session and exercises.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* session created;
* exercises copied from planned workout;
* logging_mode saved;
* status in_progress;
* ownership checked.

---

## Task 9.2 — Build workout mode UI

### Goal

Создать интерфейс логирования тренировки.

### Scope

UI includes:

* current exercise;
* planned sets/reps;
* weight;
* reps;
* technique rating;
* difficulty rating;
* comment optional;
* save set;
* repeat last set;
* skip;
* replace;
* add exercise;
* finish workout.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`

### Acceptance criteria

* mobile-friendly;
* fast set logging;
* fields large enough;
* Russian UI;
* user sees saved sets;
* accidental finish protected.

---

## Task 9.3 — Implement workout sets API

### Goal

Добавить CRUD для подходов.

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

* set saved;
* set updated;
* set deleted;
* volume calculated;
* last sets returned;
* ownership checked.

---

## Task 9.4 — Implement skip exercise API

### Goal

Позволить пропустить упражнение.

### Scope

Endpoint:

* `PATCH /api/v1/workout-session-exercises/:sessionExerciseId/skip`

### Relevant docs

* `API_SPEC.md`

### Acceptance criteria

* status becomes skipped;
* skip_reason saved;
* UI updates;
* session still completable.

---

## Task 9.5 — Implement replace exercise API

### Goal

Позволить заменить упражнение.

### Scope

Endpoint:

* `PATCH /api/v1/workout-session-exercises/:sessionExerciseId/replace`

Backend actions:

* mark original as replaced;
* create replacement exercise row;
* validate alternative;
* optionally call AI replacement text.

### Relevant docs

* `API_SPEC.md`
* `TRAINING_RULES.md`
* `AI_COACH_SPEC.md`

### Acceptance criteria

* replacement saved;
* original marked replaced;
* replacement trains similar zone;
* unsafe replacement rejected;
* UI updates.

---

## Task 9.6 — Implement add exercise API

### Goal

Позволить пользователю добавить упражнение.

### Scope

Endpoint:

* `POST /api/v1/workout-sessions/:sessionId/exercises`

### Relevant docs

* `API_SPEC.md`

### Acceptance criteria

* exercise added;
* status added_by_user;
* order_index set;
* user can log sets for added exercise.

---

## Task 9.7 — Build fill-after logging mode

### Goal

Добавить сценарий “Заполнить после”.

### Scope

Frontend:

* button “Заполнить после”;
* session created with logging_mode = after;
* simplified completion form.

Backend:

* supports logging_mode after.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`

### Acceptance criteria

* user can start without logging sets immediately;
* user can return and fill later;
* incomplete data can still complete session.

---

# 15. Этап 10 — Workout summary

## Task 10.1 — Implement workout completion API

### Goal

Завершить тренировку and calculate summary.

### Scope

Endpoint:

* `PATCH /api/v1/workout-sessions/:sessionId/complete`

Backend actions:

* calculate total_volume;
* set completed_at;
* update session status;
* update planned_workout;
* update weekly_plan counts;
* update streaks;
* unlock achievements;
* call AI summary optional.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `AI_COACH_SPEC.md`

### Acceptance criteria

* session completed;
* volume calculated;
* counts updated;
* streak updated;
* achievements checked;
* summary returned.

---

## Task 10.2 — Build workout summary screen

### Goal

Показать итог тренировки.

### Scope

Screen shows:

* title;
* duration;
* completed exercises;
* skipped exercises;
* replacements;
* total volume;
* rating;
* BRATZ analysis;
* protein check-in card.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`

### Acceptance criteria

* partial completion not shown as failure;
* protein prompt visible;
* AI unavailable fallback works;
* Russian text.

---

## Task 10.3 — Implement abandon workout API

### Goal

Позволить остановить тренировку.

### Scope

Endpoint:

* `PATCH /api/v1/workout-sessions/:sessionId/abandon`

### Relevant docs

* `API_SPEC.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* session status abandoned;
* safe message returned;
* no streak awarded as completed;
* data saved.

---

# 16. Этап 11 — Protein check-in

## Task 11.1 — Build protein check-in UI

### Goal

Добавить белковую проверку после тренировки.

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

* appears after workout completion;
* buttons Russian;
* user can select status;
* status saved;
* feedback shown.

---

## Task 11.2 — Implement protein check-in API

### Goal

Сохранить protein check-in.

### Scope

Endpoints:

* `POST /api/v1/protein-checkins`
* `POST /api/v1/protein-checkins/remind-later`
* `PATCH /api/v1/protein-checkins/:proteinCheckinId`

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* status saved;
* protein streak updated;
* remind later creates notification_log;
* no calories/macros stored.

---

## Task 11.3 — Add protein streak logic

### Goal

Считать protein streak.

### Scope

Update streak when:

* protein_drink;
* protein_food.

Do not increment when:

* skipped;
* remind_later until final response.

### Relevant docs

* `MVP_SCOPE.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* current_count updates;
* longest_count updates;
* last_activity_date updates;
* duplicate check-in does not double count.

---

# 17. Этап 12 — Progress

## Task 12.1 — Implement progress overview API

### Goal

Вернуть общий progress overview.

### Scope

Endpoint:

* `GET /api/v1/progress/overview`

Return:

* current week stats;
* streaks;
* last workout;
* latest measurement.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* overview returns;
* empty state works;
* counts correct;
* no cross-user data.

---

## Task 12.2 — Build progress screen

### Goal

Показать прогресс в mini app.

### Scope

Sections:

* calendar;
* streak;
* weekly stability;
* last workouts;
* measurements;
* photos;
* exercise progress.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`

### Acceptance criteria

* screen mobile-friendly;
* not overloaded;
* Russian labels;
* empty states present.

---

## Task 12.3 — Implement progress calendar API

### Goal

Вернуть календарь тренировок.

### Scope

Endpoint:

* `GET /api/v1/progress/calendar`

### Relevant docs

* `API_SPEC.md`

### Acceptance criteria

* completed states;
* planned states;
* skipped states;
* mini_day states;
* date range supported.

---

## Task 12.4 — Implement measurements API and UI

### Goal

Добавить замеры.

### Scope

API:

* `GET /api/v1/measurements`
* `POST /api/v1/measurements`
* `DELETE /api/v1/measurements/:measurementId`

UI:

* list;
* add form;
* empty state.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `USER_FLOWS.md`

### Acceptance criteria

* measurement saved;
* nullable fields allowed;
* history shown;
* delete works;
* no history overwritten.

---

## Task 12.5 — Implement progress photos metadata and upload flow

### Goal

Добавить приватные фото прогресса.

### Scope

API:

* `GET /api/v1/progress-photos`
* `POST /api/v1/progress-photos/upload-url`
* `POST /api/v1/progress-photos`
* `DELETE /api/v1/progress-photos/:photoId`

UI:

* add photo;
* photo type;
* date;
* note;
* privacy message.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `USER_FLOWS.md`

### Acceptance criteria

* signed upload URL created;
* metadata saved;
* private signed URL returned;
* delete removes metadata and file;
* no public sharing.

---

## Task 12.6 — Implement exercise progress API

### Goal

Показать прогресс по упражнениям.

### Scope

Endpoint:

* `GET /api/v1/progress/exercises`

Return:

* last weight;
* last reps;
* best weight;
* best volume;
* average technique;
* average difficulty.

### Relevant docs

* `API_SPEC.md`

### Acceptance criteria

* exercise stats calculated;
* empty state works;
* no false progress if data missing.

---

# 18. Этап 13 — Exercise library and preferences

## Task 13.1 — Build exercise library screen

### Goal

Показать упражнения и историю.

### Scope

Screen includes:

* list;
* filters by zone;
* exercise details;
* technique tips;
* last results;
* alternatives.

### Relevant docs

* `USER_FLOWS.md`
* `DESIGN_BRIEF.md`

### Acceptance criteria

* Russian names;
* filters work;
* exercise detail opens;
* technique tips visible.

---

## Task 13.2 — Implement exercise library API

### Goal

Вернуть exercises and alternatives.

### Scope

Endpoints:

* `GET /api/v1/exercises`
* `GET /api/v1/exercises/:exerciseId`
* `GET /api/v1/exercises/:exerciseId/alternatives`

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`

### Acceptance criteria

* list returned;
* filters supported;
* alternatives returned;
* inactive exercises hidden.

---

## Task 13.3 — Implement exercise preferences

### Goal

Сохранять likes/dislikes/works_well.

### Scope

API:

* `GET /api/v1/exercise-preferences`
* `PUT /api/v1/exercise-preferences/:exerciseId`

UI:

* preference buttons.

### Relevant docs

* `API_SPEC.md`
* `DATABASE_SCHEMA.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* preference saved;
* unique user + exercise;
* UI updates;
* planning can read preferences later.

---

# 19. Этап 14 — Telegram bot

## Task 14.1 — Create bot project foundation

### Goal

Создать структуру Telegram bot.

### Scope

Add:

```text id="bot_structure"
bot/
  src/
  package.json
  README.md
```

Or integrate bot into existing monorepo.

### Relevant docs

* `TELEGRAM_BOT_SPEC.md`
* `AGENTS.md`

### Acceptance criteria

* bot can start locally;
* env documented;
* no token committed;
* framework chosen and documented.

---

## Task 14.2 — Implement bot commands

### Goal

Реализовать основные команды.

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

### Acceptance criteria

* commands respond in Russian;
* buttons open mini app;
* onboarding state handled;
* unknown user handled.

---

## Task 14.3 — Implement mini app deep links

### Goal

Настроить web app buttons and startapp routing.

### Scope

Bot:

* generate web app links.

Frontend:

* parse startapp;
* route to correct screen.

### Relevant docs

* `TELEGRAM_BOT_SPEC.md`
* `USER_FLOWS.md`

### Acceptance criteria

* today opens today;
* plan opens plan;
* progress opens progress;
* settings opens settings;
* workout id opens readiness / workout screen;
* protein id opens protein check-in.

---

## Task 14.4 — Implement protein callback handlers

### Goal

Позволить отмечать белок прямо из bot reminder.

### Scope

Callbacks:

* `protein:drink:<id>`;
* `protein:food:<id>`;
* `protein:skip:<id>`.

### Relevant docs

* `TELEGRAM_BOT_SPEC.md`
* `API_SPEC.md`

### Acceptance criteria

* callback resolves user;
* ownership checked by backend;
* protein status updated;
* duplicate handled;
* confirmation message sent.

---

## Task 14.5 — Handle unknown text

### Goal

Направлять свободный текст в mini app.

### Scope

If user sends random text:

* respond with BRATZ style;
* open app button.

### Relevant docs

* `TELEGRAM_BOT_SPEC.md`

### Acceptance criteria

* no free fitness coaching;
* no workout generated in chat;
* Russian response;
* app button present.

---

# 20. Этап 15 — Notifications

## Task 15.1 — Implement notification log service

### Goal

Создать service for scheduling and sending notifications.

### Scope

Functions:

* schedule notification;
* mark sent;
* mark failed;
* prevent duplicates;
* query due notifications.

### Relevant docs

* `DATABASE_SCHEMA.md`
* `API_SPEC.md`
* `TELEGRAM_BOT_SPEC.md`

### Acceptance criteria

* scheduled records created;
* duplicate prevention works;
* sent/failed statuses update.

---

## Task 15.2 — Implement internal send-due endpoint

### Goal

Отправлять due notifications.

### Scope

Endpoint:

* `POST /api/v1/internal/notifications/send-due`

Security:

* `X-Internal-Secret`.

### Relevant docs

* `API_SPEC.md`
* `TELEGRAM_BOT_SPEC.md`

### Acceptance criteria

* due notifications processed;
* Telegram send called;
* success and failure logged;
* internal secret required.

---

## Task 15.3 — Implement training reminder scheduler

### Goal

Создавать напоминания о тренировках.

### Scope

Endpoint:

* `POST /api/v1/internal/notifications/schedule-training-reminders`

### Relevant docs

* `API_SPEC.md`
* `TELEGRAM_BOT_SPEC.md`

### Acceptance criteria

* reminders created for planned workouts;
* no duplicates;
* default time works;
* notification_logs created.

---

## Task 15.4 — Implement missed workout marker and comeback scheduler

### Goal

Фиксировать пропуски and schedule comeback.

### Scope

Endpoint:

* `POST /api/v1/internal/workouts/mark-missed`

### Relevant docs

* `API_SPEC.md`
* `USER_FLOWS.md`
* `TELEGRAM_BOT_SPEC.md`

### Acceptance criteria

* missed workouts detected;
* status skipped;
* comeback notification scheduled;
* no duplicate comeback.

---

# 21. Этап 16 — AI Coach

## Task 16.1 — Create AI Coach service

### Goal

Создать backend AI service.

### Scope

Service should:

* accept message_type;
* build structured context;
* select prompt template;
* call AI model;
* validate response;
* save ai_coach_messages;
* return fallback if needed.

### Relevant docs

* `AI_COACH_SPEC.md`
* `API_SPEC.md`

### Acceptance criteria

* service exists;
* no free prompt endpoint;
* fallback works;
* messages saved;
* user-facing text Russian.

---

## Task 16.2 — Add AI prompt templates

### Goal

Добавить prompt templates.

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

* templates stored centrally;
* system prompt includes restrictions;
* no toxic tone;
* no English UI language.

---

## Task 16.3 — Implement AI endpoints

### Goal

Добавить AI endpoints.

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

* endpoints accept entity IDs, not free prompt;
* backend builds context;
* AI messages saved;
* fallback_used returned;
* ownership checked.

---

## Task 16.4 — Add AI guardrail validator

### Goal

Проверять AI output before showing user.

### Scope

Validator checks:

* language Russian;
* no forbidden English UI words;
* no toxic phrases;
* no safety contradiction;
* no training through pain;
* no invented data markers if detectable.

### Relevant docs

* `AI_COACH_SPEC.md`
* `TRAINING_RULES.md`

### Acceptance criteria

* invalid output rejected;
* fallback used;
* safety_status stored;
* tests for obvious violations.

---

## Task 16.5 — Integrate AI into adaptation and summary

### Goal

Подключить AI messages to product flows.

### Scope

Integrate:

* adaptation explanation;
* workout summary;
* technique explanation;
* protein reminder optional.

### Relevant docs

* `AI_COACH_SPEC.md`
* `API_SPEC.md`
* `USER_FLOWS.md`

### Acceptance criteria

* AI text appears where needed;
* fallback works;
* product flow not blocked by AI failure;
* no direct AI call from frontend.

---

# 22. Этап 17 — QA and hardening

## Task 17.1 — Create QA checklist document

### Goal

Добавить QA checklist in repository.

### Scope

Create:

```text id="qa_doc"
docs/QA_CHECKLIST.md
```

Include:

* onboarding tests;
* weekly plan tests;
* readiness tests;
* safety tests;
* workout logging tests;
* protein tests;
* progress tests;
* bot tests;
* AI tests;
* privacy tests.

### Relevant docs

* all specs

### Acceptance criteria

* checklist exists;
* safety tests marked blocker;
* manual and automated checks separated.

---

## Task 17.2 — Run full MVP manual QA pass

### Goal

Проверить основной flow end-to-end.

### Scope

Manual test:

1. /start;
2. onboarding;
3. weekly plan;
4. today workout;
5. readiness;
6. adaptation;
7. workout session;
8. set logging;
9. summary;
10. protein check-in;
11. progress;
12. bot reminder simulation.

### Relevant docs

* `QA_CHECKLIST.md`
* `USER_FLOWS.md`

### Acceptance criteria

* QA report created;
* blockers listed;
* screenshots if UI bugs;
* issues created for bugs.

---

## Task 17.3 — Safety QA pass

### Goal

Проверить safety logic отдельно.

### Scope

Test scenarios:

* pain;
* dizziness;
* weakness;
* no food;
* low energy;
* strong soreness;
* desired lower blocked;
* old deep link cannot bypass safety.

### Relevant docs

* `TRAINING_RULES.md`
* `QA_CHECKLIST.md`

### Acceptance criteria

* no unsafe heavy lower allowed;
* blocked state clear;
* safe options shown;
* safety bugs marked blocker.

---

## Task 17.4 — Russian UI audit

### Goal

Проверить, что пользовательский UI полностью на русском.

### Scope

Audit:

* buttons;
* headings;
* empty states;
* errors;
* statuses;
* bot messages;
* AI fallback messages.

### Relevant docs

* `DESIGN_BRIEF.md`
* `TELEGRAM_BOT_SPEC.md`
* `AI_COACH_SPEC.md`

### Acceptance criteria

* no English UI labels;
* internal technical text not exposed;
* all statuses translated.

---

## Task 17.5 — Build/type/lint hardening

### Goal

Убедиться, что проект собирается.

### Scope

Run:

```text id="hardening_checks"
npm run typecheck
npm run lint
npm run build
```

Fix errors.

### Relevant docs

* `AGENTS.md`

### Acceptance criteria

* typecheck passes;
* lint passes;
* build passes;
* no ignored critical errors.

---

# 23. Этап 18 — Release prep

## Task 18.1 — Create release plan document

### Goal

Добавить release checklist.

### Scope

Create:

```text id="release_doc"
docs/RELEASE_PLAN.md
```

Include:

* local setup;
* env check;
* database migration;
* seed data;
* Telegram bot config;
* mini app URL config;
* manual QA;
* known issues;
* release decision.

### Relevant docs

* all specs

### Acceptance criteria

* release checklist exists;
* no secrets included;
* deployment steps documented.

---

## Task 18.2 — Update README

### Goal

Сделать README полезным для разработки.

### Scope

README should include:

* product summary;
* stack;
* local setup;
* env variables;
* scripts;
* docs links;
* development workflow;
* safety warning for contributors.

### Relevant docs

* `AGENTS.md`
* `RELEASE_PLAN.md`

### Acceptance criteria

* README complete;
* commands accurate;
* docs linked;
* no false claims.

---

## Task 18.3 — Create changelog

### Goal

Добавить changelog.

### Scope

Create:

```text id="changelog"
CHANGELOG.md
```

Initial version:

* MVP docs added;
* foundation status;
* known pending items.

### Acceptance criteria

* changelog exists;
* first entry added;
* date included.

---

## Task 18.4 — Prepare MVP release candidate

### Goal

Подготовить MVP RC.

### Scope

Checklist:

* docs complete;
* migrations applied;
* seed data loaded;
* app builds;
* bot configured;
* primary flow tested;
* safety tested;
* known issues documented.

### Acceptance criteria

* release candidate notes created;
* blockers listed;
* HQ can make release decision.

---

# 24. Global Definition of Done

Любая Codex-задача считается готовой только если:

## 24.1 Scope

* реализовано только то, что в issue;
* MVP не расширен;
* нет случайных новых функций.

## 24.2 Code quality

* код типизирован;
* нет obvious dead code;
* нет секретов;
* нет огромных неподконтрольных файлов;
* структура понятная.

## 24.3 Product quality

* flow соответствует specs;
* UI на русском;
* действия понятные;
* нет токсичных сообщений.

## 24.4 Safety

* safety decisions на backend;
* frontend не обходит rules;
* AI не спорит с rules;
* heavy lower blocked when needed.

## 24.5 Data

* user_id ownership соблюдается;
* история не перетирается;
* фото приватные;
* cross-user data impossible.

## 24.6 Checks

* typecheck passed;
* lint passed;
* build passed;
* tests run if available;
* manual test notes included if UI.

## 24.7 Reporting

Codex must report:

* files changed;
* checks run;
* what works;
* what was not done;
* known risks;
* next recommended step.

---

# 25. Запрещённые shortcut-и для Codex

Codex не должен использовать следующие shortcut-и.

## 25.1 “Сделаю всё на frontend”

Запрещено.

Safety, adaptation, progress, streak, AI context должны быть на backend.

## 25.2 “Пока захардкожу одного пользователя”

Запрещено.

Даже personal MVP должен иметь user_id architecture.

## 25.3 “Пусть ИИ сам составит тренировку”

Запрещено.

ИИ объясняет. Training rules выбирают.

## 25.4 “Фото пока сделаю публичными”

Запрещено.

Progress photos private only.

## 25.5 “UI потом переведём”

Запрещено.

User-facing UI сразу на русском.

## 25.6 “Safety потом добавим”

Запрещено.

Safety is P0.

## 25.7 “Build не проходит, но UI работает”

Запрещено.

Build/typecheck/lint errors must be fixed or explicitly escalated.

## 25.8 “Добавлю калории, это полезно”

Запрещено.

Calories/macros out of P0.

## 25.9 “Добавлю social sharing, это красиво”

Запрещено.

Social out of P0.

## 25.10 “Сделаю один большой PR”

Запрещено.

Small PRs only.

---

# 26. Recommended first 10 GitHub issues

Если нужно быстро стартовать разработку, первые 10 issues:

1. `docs: add BRATZ core specifications`
2. `chore: create project foundation`
3. `db: create initial schema migration`
4. `db: add exercise and workout template seed data`
5. `auth: implement Telegram initData validation`
6. `api: implement onboarding complete endpoint`
7. `frontend: build onboarding flow`
8. `backend: implement weekly plan generator`
9. `frontend: build main screen and weekly plan screen`
10. `backend: implement readiness decision engine`

После них:

11. `api: implement readiness check-in endpoint`
12. `backend: implement workout adaptation engine`
13. `frontend: build readiness check-in screen`
14. `frontend: build workout plan screen`
15. `api: implement workout session and set logging`
16. `frontend: build workout mode`
17. `api: implement workout completion and summary`
18. `api: implement protein check-in`
19. `frontend: build progress screen`
20. `bot: implement core Telegram commands`

---

# 27. Финальное правило для Codex

Codex должен работать как дисциплинированный исполнитель, а не как творческий директор.

Главная формула:

> Маленькая задача. Чёткий scope. Проверки. PR. Ревью. Следующая задача.

BRATZ строится не скоростью хаоса, а управляемым прогрессом.

Если Codex не уверен — он не расширяет задачу.
Если Codex видит конфликт — он сообщает.
Если Codex хочет “улучшить” — он сначала спрашивает.
Если Codex ломает safety — PR не принимается.

Сначала система. Потом красота. Потом магия.
