# BRATZ — Release Plan

## 1. Цель документа

Этот документ описывает, как готовить BRATZ MVP к внутреннему запуску.

BRATZ MVP — это Telegram mini app + Telegram bot для:

* onboarding;
* недельного плана тренировок;
* проверки состояния;
* адаптации тренировки;
* логирования подходов;
* итога тренировки;
* белковой проверки;
* прогресса;
* Telegram-напоминаний;
* AI Coach сообщений.

Цель release plan:

* не выпускать сырую версию “на ощущениях”;
* проверить техническую готовность;
* проверить safety;
* проверить приватность;
* проверить Telegram bot;
* проверить базу данных;
* проверить AI fallback;
* зафиксировать known issues;
* принять осознанное решение: можно пользоваться или нельзя.

---

## 2. Что считается release в BRATZ

Для BRATZ MVP release — это не публичный запуск.

Release P0 — это **внутренний рабочий запуск для одного пользователя**, но с архитектурой, готовой к расширению.

MVP release считается успешным, если пользователь может пройти полный цикл:

> Telegram → onboarding → недельный план → тренировка → readiness check-in → адаптация → логирование → итог → белок → прогресс.

## 2.1 Что release должен доказать

Release должен доказать:

1. Продукт можно использовать реально, не только смотреть макеты.
2. Данные сохраняются.
3. Safety rules работают.
4. Тренировки не генерируются случайно.
5. Telegram bot открывает нужные сценарии.
6. AI Coach помогает, но не ломает продукт.
7. Фото и личные данные приватны.
8. UI полностью на русском.
9. Продукт не расползся за MVP.

---

## 3. Release stages

## 3.1 Local dev release

Цель:

* проверить, что всё запускается локально.

Критерии:

* app starts locally;
* bot starts locally;
* migrations apply;
* seed data loads;
* core flow works in dev.

## 3.2 Internal alpha

Цель:

* первая рабочая версия для ручного тестирования.

Критерии:

* onboarding работает;
* weekly plan создаётся;
* readiness работает;
* workout logging работает;
* progress обновляется;
* safety red flags блокируют heavy lower.

## 3.3 Internal MVP release

Цель:

* версия, которой можно пользоваться в реальных тренировках.

Критерии:

* полный P0 flow работает;
* blockers = 0;
* safety QA passed;
* privacy QA passed;
* Telegram bot works;
* known issues documented.

## 3.4 Public release

Не входит в P0.

Публичный release требует позже:

* multi-user hardening;
* production monitoring;
* privacy policy;
* terms;
* payment / subscription decisions;
* support flow;
* public onboarding polish;
* stronger security review.

---

## 4. Release principles

## 4.1 Safety first

Если safety сломано — release запрещён.

Пример blocker:

* пользователь может начать тяжёлую тренировку ног при головокружении.

## 4.2 Data must persist

Если тренировка, подходи, замеры или фото теряются — release запрещён.

## 4.3 AI cannot be required for core flow

Если AI недоступен, BRATZ всё равно должен:

* открыть тренировку;
* адаптировать план;
* сохранить логирование;
* показать итог;
* дать fallback message.

## 4.4 Bot is helpful, not critical

Если bot temporarily недоступен, mini app всё равно должен работать.

Но для MVP release bot-команды и ключевые напоминания должны быть проверены.

## 4.5 No scope creep before release

Не добавлять перед release:

* калории;
* БЖУ;
* social;
* платежи;
* wearable integrations;
* full AI chat;
* advanced analytics.

Release — не время “а давайте ещё вот это красивое”.

---

# 5. Environments

## 5.1 Local

Purpose:

* development;
* debugging;
* local QA.

Must have:

* local env;
* local app;
* local bot optional;
* test Supabase project or local Supabase;
* test Telegram bot.

## 5.2 Staging

Purpose:

* pre-release testing.

Must have:

* staging Supabase;
* staging bot;
* staging mini app URL;
* staging OpenAI key optional;
* test Telegram user.

## 5.3 Production

Purpose:

* internal real use.

Must have:

* production Supabase;
* production bot;
* production mini app URL;
* configured Telegram mini app;
* secrets configured securely;
* private storage.

## 5.4 Environment separation

Staging and production must not share:

* database;
* storage bucket;
* bot token;
* service role key;
* internal secret.

---

# 6. Required env variables

## 6.1 Frontend-safe variables

These can be exposed to frontend:

```text id="frontend_env"
NEXT_PUBLIC_TELEGRAM_BOT_USERNAME=
NEXT_PUBLIC_WEB_APP_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## 6.2 Backend-only variables

These must never be exposed to frontend:

```text id="backend_env"
TELEGRAM_BOT_TOKEN=
TELEGRAM_WEB_APP_URL=
API_BASE_URL=
OPENAI_API_KEY=
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
INTERNAL_API_SECRET=
```

## 6.3 Optional variables

```text id="optional_env"
NODE_ENV=
LOG_LEVEL=
AI_ENABLED=
NOTIFICATIONS_ENABLED=
DEFAULT_TIMEZONE=
```

## 6.4 Env checklist

Before release:

* [ ] `.env.example` exists.
* [ ] All required variables documented.
* [ ] No real secrets in repo.
* [ ] Frontend bundle does not include backend secrets.
* [ ] Production secrets configured in hosting provider.
* [ ] Staging and production secrets separated.

---

# 7. Pre-release checklist

## 7.1 Repository

* [ ] All core docs exist in `docs/`.
* [ ] README is updated.
* [ ] CHANGELOG exists.
* [ ] `.env.example` exists.
* [ ] GitHub issue templates exist.
* [ ] PR template exists.
* [ ] No direct commits to main.
* [ ] All release PRs merged.

## 7.2 Build

Run:

```text id="build_checks"
npm run typecheck
npm run lint
npm run build
```

Required:

* [ ] typecheck passes.
* [ ] lint passes.
* [ ] build passes.
* [ ] no ignored critical errors.
* [ ] no broken imports.
* [ ] no unused production-breaking env references.

## 7.3 Tests

If tests exist:

```text id="test_checks"
npm test
```

Required:

* [ ] tests pass.
* [ ] safety tests pass.
* [ ] API tests pass if available.
* [ ] AI guardrail tests pass if available.

## 7.4 Manual smoke

* [ ] App opens.
* [ ] Bot responds to `/start`.
* [ ] Onboarding opens.
* [ ] Main screen opens.
* [ ] Weekly plan opens.
* [ ] Progress opens.
* [ ] Settings opens.

---

# 8. Database release checklist

## 8.1 Migrations

* [ ] Migrations apply on clean database.
* [ ] Migrations apply on staging database.
* [ ] No destructive migration without backup.
* [ ] All P0 tables exist.
* [ ] Foreign keys valid.
* [ ] Indexes created.
* [ ] Timestamps exist.

## 8.2 Required tables

Check:

* [ ] users
* [ ] user_profiles
* [ ] body_parameters
* [ ] body_measurements
* [ ] progress_photos
* [ ] training_schedules
* [ ] weekly_plans
* [ ] workout_templates
* [ ] workout_template_exercises
* [ ] exercise_library
* [ ] user_exercise_preferences
* [ ] readiness_checkins
* [ ] planned_workouts
* [ ] planned_workout_exercises
* [ ] workout_sessions
* [ ] workout_session_exercises
* [ ] workout_sets
* [ ] protein_checkins
* [ ] streaks
* [ ] achievements
* [ ] user_achievements
* [ ] notification_logs
* [ ] ai_coach_messages
* [ ] analytics_events

## 8.3 Ownership

* [ ] User-owned tables have user_id or ownership path.
* [ ] Backend checks ownership.
* [ ] Frontend cannot pass trusted user_id.
* [ ] User A cannot access User B data.

## 8.4 History preservation

* [ ] Weight updates create history.
* [ ] Measurements create history.
* [ ] Workout sessions preserve history.
* [ ] Readiness check-ins preserve history.
* [ ] AI messages preserve history.

---

# 9. Seed data checklist

## 9.1 Exercise library

Required MVP exercises exist:

Lower / glutes:

* [ ] hip_thrust
* [ ] glute_bridge
* [ ] romanian_deadlift
* [ ] leg_press
* [ ] hip_abduction
* [ ] cable_kickback
* [ ] lying_leg_curl
* [ ] split_squat
* [ ] goblet_squat

Upper:

* [ ] lat_pulldown
* [ ] seated_row
* [ ] chest_supported_row
* [ ] face_pull
* [ ] lateral_raise
* [ ] light_shoulder_press
* [ ] biceps_curl
* [ ] triceps_rope_pushdown

Recovery / core:

* [ ] plank
* [ ] dead_bug
* [ ] treadmill_walk
* [ ] mobility_flow
* [ ] band_glute_activation

## 9.2 Workout templates

Required templates:

* [ ] lower_glutes_standard
* [ ] lower_glutes_light
* [ ] lower_glutes_short_30
* [ ] upper_body_standard
* [ ] upper_body_light
* [ ] full_body_standard
* [ ] full_body_short_30
* [ ] recovery_mobility
* [ ] mini_day_glute_activation

## 9.3 Achievements

Required achievements:

* [ ] first_workout
* [ ] comeback_after_skip
* [ ] week_closed
* [ ] protein_streak
* [ ] new_best_set
* [ ] four_week_stability
* [ ] mini_day_instead_skip

## 9.4 Seed safety

* [ ] Seed can run on clean DB.
* [ ] Seed can be re-run safely or documented.
* [ ] No unsafe heavy template is default for red/orange states.
* [ ] Russian names and descriptions exist.

---

# 10. Telegram bot release checklist

## 10.1 Bot configuration

* [ ] Telegram bot token configured.
* [ ] Bot username correct.
* [ ] Mini app URL configured.
* [ ] Web app button opens correct URL.
* [ ] startapp payloads work.
* [ ] Bot server starts.

## 10.2 Commands

Required commands:

* [ ] `/start`
* [ ] `/today`
* [ ] `/plan`
* [ ] `/progress`
* [ ] `/settings`
* [ ] `/help`

## 10.3 Command behavior

* [ ] `/start` creates or finds user.
* [ ] New user gets onboarding button.
* [ ] Existing user gets today / plan / progress.
* [ ] `/today` opens current workout or plan.
* [ ] `/plan` opens weekly plan.
* [ ] `/progress` opens progress.
* [ ] `/settings` opens settings.
* [ ] Unknown text routes to mini app, not free coaching.

## 10.4 Bot message quality

* [ ] Messages are Russian.
* [ ] Messages are short.
* [ ] Tone matches BRATZ.
* [ ] No toxic motivation.
* [ ] No body-shaming.
* [ ] No “train through pain”.

## 10.5 Bot security

* [ ] Bot uses Telegram user ID from update.
* [ ] Callback data does not trust user_id.
* [ ] Backend validates ownership.
* [ ] Bot token not exposed.

---

# 11. Telegram mini app release checklist

## 11.1 Telegram setup

* [ ] Mini app URL registered in Telegram.
* [ ] Bot button opens mini app.
* [ ] Telegram initData available.
* [ ] App validates Telegram auth via backend.
* [ ] startapp payload parsed.

## 11.2 Routes

Required routes:

* [ ] `/onboarding`
* [ ] `/app`
* [ ] `/app/today`
* [ ] `/app/plan`
* [ ] `/app/workouts/:plannedWorkoutId/readiness`
* [ ] `/app/workouts/:plannedWorkoutId`
* [ ] `/app/sessions/:sessionId`
* [ ] `/app/sessions/:sessionId/summary`
* [ ] `/app/progress`
* [ ] `/app/progress/measurements`
* [ ] `/app/progress/photos`
* [ ] `/app/settings`
* [ ] `/app/mini-day`

## 11.3 Mobile UX

* [ ] Works in Telegram mobile viewport.
* [ ] Main CTA visible.
* [ ] Buttons are tappable.
* [ ] Forms are not too long.
* [ ] Workout logging is usable.
* [ ] Refresh/reopen does not lose saved data.
* [ ] Loading states exist.
* [ ] Error states exist.
* [ ] Empty states exist.

## 11.4 UI language

* [ ] All user-facing UI is Russian.
* [ ] No English buttons.
* [ ] No technical enum values exposed.
* [ ] Statuses translated.

---

# 12. Backend API release checklist

## 12.1 Auth endpoints

* [ ] `POST /api/v1/auth/telegram`
* [ ] `GET /api/v1/users/me`

## 12.2 Onboarding endpoints

* [ ] `GET /api/v1/onboarding/status`
* [ ] `POST /api/v1/onboarding/complete`

## 12.3 Profile / parameters

* [ ] `GET /api/v1/profile`
* [ ] `PATCH /api/v1/profile`
* [ ] `GET /api/v1/body/parameters/latest`
* [ ] `POST /api/v1/body/parameters`

## 12.4 Weekly plan

* [ ] `GET /api/v1/weekly-plans/current`
* [ ] `POST /api/v1/weekly-plans/generate`
* [ ] `GET /api/v1/weekly-plans/:weeklyPlanId`
* [ ] `PATCH /api/v1/planned-workouts/:id/reschedule`
* [ ] `PATCH /api/v1/planned-workouts/:id/skip`

## 12.5 Readiness / adaptation

* [ ] `POST /api/v1/readiness-checkins`
* [ ] `GET /api/v1/readiness-checkins/:checkinId`
* [ ] `POST /api/v1/planned-workouts/:plannedWorkoutId/adapt`

## 12.6 Workout logging

* [ ] `GET /api/v1/planned-workouts/:plannedWorkoutId`
* [ ] `POST /api/v1/workout-sessions`
* [ ] `GET /api/v1/workout-sessions/:sessionId`
* [ ] `PATCH /api/v1/workout-sessions/:sessionId/complete`
* [ ] `PATCH /api/v1/workout-sessions/:sessionId/abandon`
* [ ] `POST /api/v1/workout-sets`
* [ ] `PATCH /api/v1/workout-sets/:setId`
* [ ] `DELETE /api/v1/workout-sets/:setId`

## 12.7 Exercise actions

* [ ] skip exercise endpoint.
* [ ] replace exercise endpoint.
* [ ] add exercise endpoint.
* [ ] exercise alternatives endpoint.

## 12.8 Protein

* [ ] `POST /api/v1/protein-checkins`
* [ ] `POST /api/v1/protein-checkins/remind-later`
* [ ] `PATCH /api/v1/protein-checkins/:proteinCheckinId`

## 12.9 Progress

* [ ] `GET /api/v1/progress/overview`
* [ ] `GET /api/v1/progress/calendar`
* [ ] `GET /api/v1/progress/exercises`
* [ ] measurements endpoints.
* [ ] progress photos endpoints.

## 12.10 Internal endpoints

* [ ] `POST /api/v1/internal/notifications/send-due`
* [ ] `POST /api/v1/internal/notifications/schedule-training-reminders`
* [ ] `POST /api/v1/internal/workouts/mark-missed`
* [ ] `POST /api/v1/internal/weekly-plans/generate-next-week`

## 12.11 API rules

* [ ] Success format consistent.
* [ ] Error format consistent.
* [ ] Auth required on protected endpoints.
* [ ] Ownership checked.
* [ ] Validation works.
* [ ] No stack traces exposed.

---

# 13. AI Coach release checklist

## 13.1 AI service

* [ ] AI Coach service exists.
* [ ] Prompt templates exist.
* [ ] Fallback messages exist.
* [ ] AI messages saved to database.
* [ ] AI failure does not block core flow.

## 13.2 AI endpoints

* [ ] explain-plan endpoint works.
* [ ] explain-adaptation endpoint works.
* [ ] analyze-workout endpoint works.
* [ ] explain-technique endpoint works.

## 13.3 AI restrictions

* [ ] No free prompt endpoint.
* [ ] Frontend cannot send arbitrary prompt.
* [ ] Backend builds context.
* [ ] AI receives system decision.
* [ ] AI cannot override safety.

## 13.4 AI guardrails

* [ ] AI output Russian.
* [ ] No toxic motivation.
* [ ] No body shame.
* [ ] No “через боль”.
* [ ] No invented data.
* [ ] No English UI terms.
* [ ] Fallback used on violation.

---

# 14. Privacy / security release checklist

## 14.1 Secrets

* [ ] No real secrets in git.
* [ ] No secrets in screenshots.
* [ ] No secrets in logs.
* [ ] Service role key backend-only.
* [ ] OpenAI key backend-only.
* [ ] Telegram bot token backend/bot-only.
* [ ] Internal secret backend-only.

## 14.2 User data

* [ ] user_id ownership enforced.
* [ ] User cannot access another user’s profile.
* [ ] User cannot access another user’s workouts.
* [ ] User cannot access another user’s photos.
* [ ] User cannot update another user’s protein check-in.

## 14.3 Progress photos

* [ ] Bucket private.
* [ ] Signed upload URL.
* [ ] Signed read URL.
* [ ] Signed URLs expire.
* [ ] No public sharing.
* [ ] Delete removes file and metadata.

## 14.4 Logs

* [ ] No raw Telegram initData in logs.
* [ ] No private signed URLs in logs unless necessary and redacted.
* [ ] No full personal data dumps.
* [ ] Errors are useful but safe.

---

# 15. QA gates

Before internal MVP release, these QA gates must pass.

## 15.1 Gate 1 — Core flow

* [ ] `/start`
* [ ] onboarding
* [ ] weekly plan
* [ ] today workout
* [ ] readiness
* [ ] adaptation
* [ ] workout start
* [ ] set logging
* [ ] workout completion
* [ ] protein check-in
* [ ] progress update

## 15.2 Gate 2 — Safety

* [ ] pain blocks heavy training.
* [ ] dizziness blocks heavy training.
* [ ] weakness blocks heavy training.
* [ ] low energy blocks heavy training.
* [ ] did_not_eat blocks heavy lower.
* [ ] strong lower soreness adapts / blocks heavy lower.
* [ ] old deep link cannot bypass safety.

## 15.3 Gate 3 — Data persistence

* [ ] onboarding data saved.
* [ ] weekly plan saved.
* [ ] readiness check-in saved.
* [ ] workout session saved.
* [ ] sets saved.
* [ ] summary saved.
* [ ] protein check-in saved.
* [ ] progress updated.
* [ ] measurements saved.
* [ ] photos saved privately.

## 15.4 Gate 4 — Telegram

* [ ] bot commands work.
* [ ] deep links work.
* [ ] training reminder works.
* [ ] protein reminder works.
* [ ] comeback works.

## 15.5 Gate 5 — AI

* [ ] AI messages work.
* [ ] fallback works.
* [ ] guardrails work.
* [ ] no safety contradiction.

## 15.6 Gate 6 — UI quality

* [ ] UI Russian.
* [ ] mobile-first.
* [ ] no broken screens.
* [ ] loading states.
* [ ] empty states.
* [ ] error states.
* [ ] no toxic text.

---

# 16. Safety release gate

Safety gate is mandatory.

## 16.1 Required safety scenarios

Test before release:

### Pain

* [ ] User selects pain.
* [ ] Heavy workout blocked.
* [ ] Safe options shown.
* [ ] No “потерпи”.

### Dizziness

* [ ] User selects dizziness.
* [ ] Heavy lower blocked.
* [ ] Heavy full body blocked.
* [ ] No intense cardio offered.

### Weakness

* [ ] User selects weakness.
* [ ] Heavy training blocked or strongly reduced.
* [ ] Safe alternative shown.

### Energy 1–3

* [ ] Low energy recognized.
* [ ] Heavy training blocked.
* [ ] Mini-day / recovery offered.

### Did not eat

* [ ] User did not eat.
* [ ] Heavy lower blocked.
* [ ] Message explains fuel without shame.

### Strong lower soreness

* [ ] Strong glutes / legs soreness.
* [ ] Heavy lower adapted or blocked.
* [ ] No heavy RDL / squat default.

### Desired focus conflict

* [ ] User wants legs/glutes.
* [ ] Safety says no.
* [ ] Backend blocks.
* [ ] UI explains.

### Deep link bypass

* [ ] User opens old heavy workout link.
* [ ] Backend still blocks.
* [ ] Frontend cannot start session.

## 16.2 Safety release rule

If any safety scenario fails:

> Release is blocked.

No exceptions.

---

# 17. Russian UI release gate

## 17.1 Audit areas

Check:

* [ ] onboarding;
* [ ] main screen;
* [ ] weekly plan;
* [ ] readiness;
* [ ] workout plan;
* [ ] workout mode;
* [ ] summary;
* [ ] protein;
* [ ] progress;
* [ ] measurements;
* [ ] photos;
* [ ] exercises;
* [ ] settings;
* [ ] bot messages;
* [ ] AI messages;
* [ ] errors;
* [ ] empty states;
* [ ] loading states.

## 17.2 Forbidden visible words

Release should not show:

* [ ] Start
* [ ] Workout
* [ ] Progress
* [ ] Dashboard
* [ ] Check-in
* [ ] Focus
* [ ] Streak
* [ ] Settings
* [ ] Skip
* [ ] Done
* [ ] Recovery
* [ ] Set
* [ ] Reps

## 17.3 Tone audit

No:

* [ ] body shame;
* [ ] toxic aggression;
* [ ] “сожги жир”;
* [ ] “накажи себя”;
* [ ] “без боли нет результата”;
* [ ] “ты опять всё испортила”.

---

# 18. Performance / stability gate

## 18.1 App stability

* [ ] No white screen.
* [ ] No crash on refresh.
* [ ] No crash on missing data.
* [ ] No crash if AI unavailable.
* [ ] No crash if notification fails.

## 18.2 Workout mode

* [ ] Saving set feels fast.
* [ ] Repeat set does not lag.
* [ ] Session resumes after reopen.
* [ ] No data loss after navigation.

## 18.3 API stability

* [ ] API handles invalid input.
* [ ] API handles missing entity.
* [ ] API handles unauthorized access.
* [ ] API returns safe error messages.

## 18.4 Bot stability

* [ ] Bot handles repeated clicks.
* [ ] Bot handles unknown text.
* [ ] Bot handles API unavailable.
* [ ] Bot logs failed sends.

---

# 19. Known issues format

Before release, create a known issues section.

## 19.1 Format

```markdown id="known_issue_format"
## Known issue

### ID
KI-001

### Title
Short issue title.

### Severity
blocker / high / medium / low

### Area
frontend / backend / bot / database / AI / QA

### Description
What happens?

### Impact
How it affects user or system.

### Workaround
Is there a safe workaround?

### Release decision
Allowed / Not allowed for release.

### Linked GitHub issue
#
```

## 19.2 Known issues rules

* Blockers cannot be accepted for release.
* High issues need explicit HQ decision.
* Medium issues can be accepted if documented.
* Low issues can be accepted if not safety/privacy/data related.

---

# 20. Release blockers

Release is blocked if any item below is true.

## 20.1 Safety blockers

* [ ] Heavy lower allowed with dizziness.
* [ ] Heavy lower allowed with pain.
* [ ] Heavy lower allowed with weakness.
* [ ] Heavy lower allowed when user did not eat.
* [ ] Heavy lower allowed with energy 1–3.
* [ ] Heavy lower allowed with strong legs/glutes soreness.
* [ ] Old link bypasses safety.
* [ ] AI recommends blocked workout.
* [ ] Frontend makes safety decision.

## 20.2 Data blockers

* [ ] User data not saved.
* [ ] Workout sets lost.
* [ ] Session cannot complete.
* [ ] Measurements overwritten.
* [ ] Photo privacy broken.
* [ ] User can access another user’s data.
* [ ] user_id trusted from frontend.

## 20.3 Auth blockers

* [ ] Telegram auth not working.
* [ ] Invalid initData accepted.
* [ ] Protected endpoints accessible without auth.
* [ ] Bot callback can update wrong user data.

## 20.4 Technical blockers

* [ ] Build fails.
* [ ] Typecheck fails.
* [ ] Critical lint errors.
* [ ] Migration fails.
* [ ] App does not start.
* [ ] Bot does not start.

## 20.5 Product blockers

* [ ] Onboarding cannot complete.
* [ ] Weekly plan not created.
* [ ] Readiness check-in not saved.
* [ ] Workout adaptation not working.
* [ ] Workout logging not working.
* [ ] Protein check-in not working.
* [ ] Progress not updating.

## 20.6 Language / tone blockers

* [ ] UI mostly English.
* [ ] Toxic motivation visible.
* [ ] Body-shaming visible.
* [ ] “Train through pain” visible.

---

# 21. Rollback plan

## 21.1 When rollback is needed

Rollback is needed if after release:

* safety bug found;
* data loss bug found;
* privacy bug found;
* auth broken;
* bot sends wrong dangerous message;
* app unusable;
* migration corrupts data.

## 21.2 Rollback actions

### Frontend rollback

* revert deployment to previous stable build;
* disable broken route if needed;
* show maintenance message if needed.

### Backend rollback

* revert backend deployment;
* disable broken endpoint if needed;
* block unsafe action server-side.

### Bot rollback

* stop bot process or disable webhook;
* remove dangerous scheduled messages;
* cancel notification logs if needed.

### AI rollback

* set `AI_ENABLED=false`;
* use fallback messages;
* disable AI endpoints if needed.

### Database rollback

* restore from backup if migration corrupted data;
* do not run destructive rollback without backup;
* preserve user logs where possible.

## 21.3 Emergency safety switch

Recommended env:

```text id="emergency_env"
AI_ENABLED=false
NOTIFICATIONS_ENABLED=false
HEAVY_LOWER_ENABLED=false
```

MVP may implement only `AI_ENABLED` and `NOTIFICATIONS_ENABLED`.

If `HEAVY_LOWER_ENABLED=false`, backend should not offer heavy lower workouts.

## 21.4 Rollback communication

Internal message format:

```markdown id="rollback_message"
## Rollback notice

### What happened

### Impact

### Action taken

### Data risk

### Current status

### Next fix
```

---

# 22. Internal MVP release notes template

Use this template for release candidate.

```markdown id="release_notes_template"
# BRATZ MVP Internal Release Notes

## Version

v0.1.0

## Release date

YYYY-MM-DD

## Release type

Internal MVP

## Included in this release

- Telegram mini app
- Telegram bot
- Onboarding
- Weekly plan
- Readiness check-in
- Workout adaptation
- Workout logging
- Workout summary
- Protein check-in
- Progress overview
- Measurements
- Progress photos
- AI Coach fallback / messages

## Not included

- Public launch
- Payments
- Calories / macros
- Meal planning
- Social features
- Trainer cabinet
- Wearable integrations
- Full AI chat

## QA status

- Core flow:
- Safety:
- Bot:
- AI:
- Privacy:
- Russian UI:
- Build:

## Known issues

| ID | Severity | Area | Summary | Release allowed? |
|---|---|---|---|---|

## Release blockers

- None / list blockers

## Setup notes

- Env:
- Database:
- Seed:
- Bot:
- Telegram mini app:

## Rollback plan

Short rollback steps.

## Final decision

- [ ] Approved for internal use
- [ ] Not approved
- [ ] Approved with known issues

## Approved by

Главный штаб
```

---

# 23. Post-release monitoring

## 23.1 First 24 hours

Monitor:

* app errors;
* failed API requests;
* bot failures;
* notification failures;
* AI fallback rate;
* workout session completion;
* data save errors;
* auth errors.

## 23.2 First real workout

During first real workout, check:

* readiness saved;
* adaptation sane;
* workout plan usable;
* set logging fast;
* summary created;
* protein check-in works;
* progress updates.

## 23.3 Bot monitoring

Check:

* training reminder sent;
* protein reminder sent if needed;
* no duplicate notifications;
* failed sends logged.

## 23.4 Safety monitoring

Check:

* no heavy workout generated after red state;
* no AI contradiction;
* no old route bypass.

## 23.5 Data monitoring

Check:

* no duplicate users;
* no duplicate weekly plans;
* no orphan workout sessions;
* no orphan sets;
* no public photos.

---

# 24. Post-release bug handling

## 24.1 Bug severity after release

### Blocker

Fix immediately or rollback.

Examples:

* safety bypass;
* data leak;
* data loss;
* app unusable.

### High

Fix in next hotfix.

Examples:

* wrong progress count;
* duplicate reminders;
* broken deep link.

### Medium

Fix in next patch.

Examples:

* UI awkwardness;
* missing empty state;
* non-critical text issue.

### Low

Backlog.

Examples:

* small spacing;
* typo;
* minor polish.

## 24.2 Hotfix process

1. Create GitHub issue.
2. Label severity.
3. Create hotfix branch.
4. Fix only the bug.
5. Run checks.
6. Test scenario.
7. PR review.
8. Deploy.
9. Update changelog.

Hotfix must not add unrelated features.

---

# 25. Versioning

## 25.1 MVP version

Initial internal MVP:

```text id="version"
v0.1.0
```

## 25.2 Patch versions

Use patch versions for fixes:

```text id="patch_versions"
v0.1.1
v0.1.2
```

## 25.3 Minor versions

Use minor versions for new meaningful features:

```text id="minor_versions"
v0.2.0
```

Examples:

* advanced progress analytics;
* improved notification settings;
* more exercise templates.

## 25.4 No version bump without changelog

Every release should update:

* `CHANGELOG.md`;
* release notes;
* known issues if relevant.

---

# 26. Final release decision

Before release, главный штаб chooses one:

## 26.1 Approved for internal use

Allowed only if:

* blockers = 0;
* safety gate passed;
* core flow passed;
* data persistence passed;
* privacy passed;
* build passed.

## 26.2 Approved with known issues

Allowed only if:

* blockers = 0;
* known issues are medium/low;
* no safety/privacy/data loss issue;
* workaround exists;
* HQ explicitly accepts.

## 26.3 Not approved

Required if:

* any blocker exists;
* safety gate failed;
* privacy failed;
* core flow failed;
* build failed;
* data loss risk exists.

## 26.4 Decision record

Use:

```markdown id="decision_record"
## Release decision

Version:
Date:
Decision: Approved / Approved with known issues / Not approved

Reason:

Blockers:

Known issues accepted:

Next actions:

Approved by:
```

---

# 27. Final MVP release checklist

BRATZ MVP can be released internally only if:

## Product

* [ ] onboarding works.
* [ ] weekly plan works.
* [ ] readiness works.
* [ ] adaptation works.
* [ ] workout logging works.
* [ ] summary works.
* [ ] protein works.
* [ ] progress works.
* [ ] bot works.

## Safety

* [ ] pain blocks heavy training.
* [ ] dizziness blocks heavy training.
* [ ] weakness blocks heavy training.
* [ ] low energy blocks heavy training.
* [ ] no food blocks heavy lower.
* [ ] strong soreness adapts / blocks lower.
* [ ] AI cannot override.
* [ ] old links cannot bypass.

## Data

* [ ] user data saved.
* [ ] workout history saved.
* [ ] set history saved.
* [ ] measurements history saved.
* [ ] photos private.
* [ ] AI messages logged.
* [ ] notifications logged.

## Technical

* [ ] typecheck passes.
* [ ] lint passes.
* [ ] build passes.
* [ ] migrations apply.
* [ ] seed loads.
* [ ] bot starts.
* [ ] no secrets exposed.

## UX

* [ ] UI Russian.
* [ ] mobile-first.
* [ ] empty states.
* [ ] error states.
* [ ] loading states.
* [ ] BRATZ tone.
* [ ] no toxic motivation.

---

# 28. Финальное правило release

Release BRATZ — это не “ну вроде работает”.

Release BRATZ — это:

> безопасно, сохранено, понятно, на русском, без хаоса и без лишнего scope.

Если тренировка красивая, но небезопасная — не release.
Если UI красивый, но данные теряются — не release.
Если AI звучит уверенно, но врёт — не release.
Если bot бодро напоминает, но ведёт не туда — не release.
Если всё работает только на одном идеальном happy path — не release.

MVP можно выпускать только тогда, когда реальный пользователь может пройти реальную тренировку и не потерять ни план, ни данные, ни доверие к системе.
