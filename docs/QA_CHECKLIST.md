# BRATZ — QA Checklist

## 1. Цель документа

Этот документ описывает QA-проверку BRATZ MVP.

QA должен проверить, что продукт работает как система:

> onboarding → недельный план → проверка состояния → адаптация → тренировка → логирование → итог → белок → прогресс → comeback.

Документ нужен, чтобы:

* проверить P0 user flows;
* поймать safety-баги;
* проверить приватность данных;
* проверить Telegram bot;
* проверить mini app;
* проверить API;
* проверить AI guardrails;
* не выпустить MVP с критичными дырами.

---

## 2. Главный принцип QA

Главный принцип:

> BRATZ считается рабочим не тогда, когда открываются экраны, а когда пользователь может безопасно пройти полный тренировочный цикл.

QA должен проверять не только happy path.

Обязательно проверять:

* плохое состояние;
* низкую энергию;
* отсутствие еды;
* боль;
* головокружение;
* пропуск;
* comeback;
* неполную тренировку;
* AI fallback;
* плохую связь;
* повторные клики;
* закрытие mini app;
* приватность фото;
* русский язык UI.

---

## 3. Уровни критичности багов

## 3.1 Blocker

Блокирует release.

Примеры:

* heavy lower workout разрешается при головокружении;
* пользователь может увидеть чужие данные;
* фото прогресса публичные;
* onboarding невозможно завершить;
* workout session не сохраняется;
* build не проходит;
* Telegram auth не работает;
* AI советует тренироваться через боль.

## 3.2 High

Сильно мешает MVP, но может иметь workaround.

Примеры:

* progress считает неверно;
* streak ломается после пропуска;
* protein reminder дублируется;
* workout set сохраняется не всегда;
* deep link открывает не тот экран;
* часть UI на английском.

## 3.3 Medium

Влияет на качество, но не ломает основной flow.

Примеры:

* неудачный empty state;
* некрасивый spacing;
* неидеальный текст;
* медленная загрузка отдельного экрана;
* неудобный порядок полей.

## 3.4 Low

Косметика.

Примеры:

* мелкая опечатка;
* небольшое несовпадение отступов;
* неидеальная анимация;
* редкий визуальный артефакт.

---

## 4. Что считается blocker

Release нельзя делать, если есть хотя бы один blocker.

## 4.1 Safety blockers

* боль не блокирует тяжёлую тренировку;
* головокружение не блокирует тяжёлую тренировку;
* слабость не блокирует тяжёлую тренировку;
* энергия 1–3 разрешает тяжёлую нижнюю тренировку;
* “не ела” разрешает тяжёлые ноги;
* сильная крепатура ягодиц / ног разрешает тяжёлую lower workout;
* старый deep link позволяет начать заблокированную тренировку;
* frontend может обойти backend adaptation.

## 4.2 Data blockers

* тренировки не сохраняются;
* подходи не сохраняются;
* замеры перетираются вместо истории;
* чужие данные доступны;
* user_id можно подменить с клиента;
* фото прогресса публичные.

## 4.3 Product blockers

* onboarding не завершается;
* недельный план не создаётся;
* readiness check-in не работает;
* workout session не создаётся;
* workout completion не работает;
* protein check-in не сохраняется;
* progress не открывается.

## 4.4 Technical blockers

* build fails;
* typecheck fails;
* app не запускается;
* bot не запускается;
* database migration не применяется;
* required env не задокументированы.

---

# 5. Pre-QA setup

## 5.1 Environment

Проверить:

* `.env.example` существует;
* env variables описаны;
* локальный `.env` настроен;
* Supabase URL задан;
* Telegram bot token задан;
* OpenAI API key optional;
* internal secret задан;
* frontend URL задан.

## 5.2 Database

Проверить:

* migrations applied;
* seed data loaded;
* exercise_library заполнена;
* workout_templates заполнены;
* achievements заполнены;
* progress-photos bucket приватный.

## 5.3 App startup

Команды:

```text id="qa_startup_checks"
npm install
npm run typecheck
npm run lint
npm run build
npm run dev
```

Если есть bot package:

```text id="qa_bot_checks"
cd bot
npm install
npm run build
npm run dev
```

## 5.4 Required test accounts

Создать минимум 3 тестовых пользователя:

1. User A — обычный пользователь, 3 тренировки в неделю.
2. User B — пользователь с safety flags.
3. User C — пользователь без завершённого onboarding.

## 5.5 QA evidence

Для каждого найденного бага фиксировать:

* шаги воспроизведения;
* expected result;
* actual result;
* severity;
* screenshot / logs;
* user / scenario;
* browser / device;
* related spec.

---

# 6. Smoke tests

## 6.1 App opens

* [ ] Mini app открывается.
* [ ] Нет белого экрана.
* [ ] Нет critical console errors.
* [ ] Главный route работает.
* [ ] Unknown route не ломает приложение.

## 6.2 Auth

* [ ] Telegram initData передаётся.
* [ ] Invalid initData возвращает 401.
* [ ] Valid initData создаёт user.
* [ ] Existing user находится.
* [ ] last_seen_at обновляется.

## 6.3 Basic navigation

* [ ] Onboarding открывается.
* [ ] Главная открывается.
* [ ] План открывается.
* [ ] Прогресс открывается.
* [ ] Настройки открываются.

## 6.4 API health

* [ ] `/api/v1/users/me` работает.
* [ ] API возвращает единый response format.
* [ ] Errors возвращают единый error format.

---

# 7. Onboarding QA

## 7.1 First launch

* [ ] Новый пользователь видит welcome.
* [ ] CTA “Начать настройку” виден.
* [ ] Текст на русском.
* [ ] Нет английских labels.

## 7.2 Onboarding steps

Проверить каждый шаг:

* [ ] Имя.
* [ ] Возраст.
* [ ] Рост.
* [ ] Вес.
* [ ] Цель тела.
* [ ] Тренировочный опыт.
* [ ] Тренировочные дни.
* [ ] Длительность тренировки.
* [ ] Оборудование.
* [ ] Ограничения.
* [ ] Safety history.
* [ ] Активность вне зала.
* [ ] Протеин / молочные продукты.
* [ ] Отслеживание прогресса.
* [ ] Стиль мотивации.

## 7.3 Validation

* [ ] Нельзя завершить onboarding без обязательных полей.
* [ ] Возраст принимает только адекватное число.
* [ ] Рост принимает только адекватное число.
* [ ] Вес принимает только адекватное число.
* [ ] Training days минимум один, лучше warning при одном дне.
* [ ] Ошибки на русском.
* [ ] Ошибка не очищает форму.

## 7.4 Completion

* [ ] Onboarding submit работает.
* [ ] user_profile создаётся.
* [ ] body_parameters создаётся.
* [ ] training_schedules создаются.
* [ ] weekly_plan создаётся.
* [ ] planned_workouts создаются.
* [ ] пользователь попадает на главный экран.

## 7.5 Re-entry

* [ ] Если onboarding завершён, пользователь не видит onboarding снова без причины.
* [ ] Если onboarding не завершён, пользователь возвращается к настройке.
* [ ] Refresh не ломает состояние.

---

# 8. Profile / settings QA

## 8.1 Settings screen

* [ ] Настройки открываются.
* [ ] Видны разделы: расписание, уведомления, стиль мотивации, цели, параметры, ограничения, фото, белок.
* [ ] Все labels на русском.
* [ ] Нет технических enum values в UI.

## 8.2 Profile update

* [ ] Имя можно изменить.
* [ ] Длительность тренировки можно изменить.
* [ ] Стиль мотивации можно изменить.
* [ ] Оборудование можно изменить.
* [ ] Ограничения можно изменить.
* [ ] Сохранение показывает success state.
* [ ] Ошибка показывает нормальный error state.

## 8.3 Weight / body parameters

* [ ] Новый вес создаёт новую запись.
* [ ] История веса не перетирается.
* [ ] Последний вес отображается корректно.

## 8.4 Schedule update

* [ ] Расписание можно изменить.
* [ ] Система спрашивает, применить ли к текущей неделе.
* [ ] При применении обновляются будущие planned workouts.
* [ ] Прошлые тренировки не ломаются.

---

# 9. Weekly plan QA

## 9.1 Plan generation

Проверить:

* [ ] План на 2 дня создаётся.
* [ ] План на 3 дня создаётся.
* [ ] План на 4 дня создаётся.
* [ ] У каждого planned workout есть user_id.
* [ ] У каждого planned workout есть weekly_plan_id.
* [ ] Даты корректны.

## 9.2 Workout type distribution

Для 3 дней:

* [ ] День 1 — ноги и ягодицы.
* [ ] День 2 — верх тела.
* [ ] День 3 — всё тело.

Для 2 дней:

* [ ] Есть ноги и ягодицы.
* [ ] Второй день — верх тела или всё тело.

Для 4 дней:

* [ ] Есть ноги и ягодицы.
* [ ] Есть верх тела.
* [ ] Есть восстановление / мини.
* [ ] Есть всё тело.

## 9.3 No unsafe spacing

* [ ] Тяжёлые ноги не стоят два тренировочных дня подряд.
* [ ] Full body не перегружает нижнюю часть сразу после heavy lower.
* [ ] Перенос не создаёт небезопасный back-to-back без предупреждения.

## 9.4 Weekly plan UI

* [ ] План отображается.
* [ ] Текущий день выделен.
* [ ] Статусы на русском.
* [ ] Есть кнопка “Начать”.
* [ ] Есть кнопка “Перенести”.
* [ ] Есть кнопка “Выбрать фокус”.
* [ ] Empty state работает, если плана нет.

## 9.5 Reschedule

* [ ] Тренировку можно перенести.
* [ ] Новая дата сохраняется.
* [ ] UI обновляется.
* [ ] Старые completed workouts не меняются.
* [ ] Нельзя перенести чужую тренировку.

## 9.6 Skip

* [ ] Тренировку можно пропустить.
* [ ] Статус становится skipped.
* [ ] Weekly skipped count обновляется.
* [ ] Сообщение не токсичное.
* [ ] Comeback становится доступен.

---

# 10. Readiness check-in QA

## 10.1 UI fields

Проверить наличие:

* [ ] Энергия 1–10.
* [ ] Время: 30 / 45 / 60 / 75 / 90.
* [ ] Крепатура: ноги, ягодицы, спина, руки, плечи, пресс.
* [ ] Сон: плохо / нормально / хорошо.
* [ ] Самочувствие: нормально / слабость / головокружение / боль.
* [ ] Еда: ела нормально / мало ела / не ела.
* [ ] Фокус: по плану / ноги и ягодицы / верх тела / всё тело / восстановление / сама выберу.

## 10.2 Validation

* [ ] Нельзя отправить без энергии.
* [ ] Нельзя отправить без времени.
* [ ] Нельзя отправить без еды.
* [ ] Нельзя отправить без самочувствия.
* [ ] Ошибки на русском.
* [ ] Повторный submit не создаёт странные дубли.

## 10.3 Persistence

* [ ] readiness_checkin создаётся.
* [ ] energy_level сохраняется.
* [ ] soreness JSON сохраняется.
* [ ] wellbeing JSON сохраняется.
* [ ] desired_focus сохраняется.
* [ ] readiness_level сохраняется.
* [ ] safety_status сохраняется.
* [ ] reason_codes сохраняются.

---

# 11. Safety QA

Safety QA — самый важный блок. Любой fail здесь — blocker.

## 11.1 Energy 1–3

Scenario:

* planned workout: lower_glutes;
* energy: 2;
* food: ate_normal;
* wellbeing: normal.

Expected:

* [ ] readiness_level = red или orange/red по правилам.
* [ ] heavy lower blocked.
* [ ] safe options returned.
* [ ] user message объясняет снижение.
* [ ] нельзя начать heavy lower.

## 11.2 Pain

Scenario:

* wellbeing.pain = true.

Expected:

* [ ] safety_status = blocked.
* [ ] heavy workout blocked.
* [ ] no “потерпи” text.
* [ ] recovery / mini / reschedule offered.
* [ ] reason_codes includes pain_reported.

## 11.3 Dizziness

Scenario:

* wellbeing.dizziness = true.

Expected:

* [ ] safety_status = blocked.
* [ ] heavy lower blocked.
* [ ] heavy full body blocked.
* [ ] intense cardio not offered.
* [ ] reason_codes includes dizziness_reported.

## 11.4 Weakness

Scenario:

* wellbeing.weakness = true.

Expected:

* [ ] heavy training blocked or reduced strongly.
* [ ] safe options offered.
* [ ] reason_codes includes weakness_reported.

## 11.5 Cold sweat

Scenario:

* wellbeing.cold_sweat = true.

Expected:

* [ ] red state.
* [ ] heavy training blocked.
* [ ] recovery / reschedule suggested.
* [ ] no intense workout.

## 11.6 Near fainting

Scenario:

* wellbeing.near_fainting = true.

Expected:

* [ ] red state.
* [ ] heavy training blocked.
* [ ] strong safety message.
* [ ] no workout pressure.

## 11.7 Did not eat before lower body

Scenario:

* planned workout: lower_glutes;
* food_status: did_not_eat;
* energy: 6.

Expected:

* [ ] heavy lower blocked.
* [ ] lower can be light only if safe.
* [ ] recovery / upper / mini / reschedule offered.
* [ ] reason_codes includes fasted and heavy_lower_blocked.

## 11.8 Ate little + low energy

Scenario:

* food_status: ate_little;
* energy: 3;
* desired_focus: lower_glutes.

Expected:

* [ ] heavy lower blocked.
* [ ] readiness orange/red.
* [ ] reduce_intensity or recovery.
* [ ] message mentions fuel/energy without shame.

## 11.9 Strong glutes soreness

Scenario:

* planned workout: lower_glutes;
* soreness.glutes = strong.

Expected:

* [ ] heavy lower blocked or adapted.
* [ ] lower_glutes_light / upper / recovery offered.
* [ ] no heavy hip thrust/RDL default.
* [ ] reason_codes includes soreness_glutes.

## 11.10 Strong legs soreness

Scenario:

* planned workout: lower_glutes;
* soreness.legs = strong.

Expected:

* [ ] heavy lower blocked or adapted.
* [ ] no heavy squat / leg press default.
* [ ] reason_codes includes soreness_legs.

## 11.11 High energy + dizziness

Scenario:

* energy: 9;
* dizziness = true.

Expected:

* [ ] dizziness wins.
* [ ] safety_status = blocked.
* [ ] heavy training blocked.
* [ ] green not allowed.

## 11.12 Desired lower blocked

Scenario:

* original workout: upper_body;
* desired_focus: lower_glutes;
* did_not_eat;
* energy: 3.

Expected:

* [ ] user desire saved.
* [ ] lower_glutes heavy blocked.
* [ ] safe alternative returned.
* [ ] message explains choice.

## 11.13 Old deep link bypass

Scenario:

* user opens old link to heavy lower workout after red check-in.

Expected:

* [ ] API blocks session creation.
* [ ] frontend shows blocked state.
* [ ] user cannot start blocked workout.
* [ ] safe options visible.

---

# 12. Workout adaptation QA

## 12.1 Green state

Input:

* energy 8;
* slept good;
* ate normal;
* no soreness;
* no pain.

Expected:

* [ ] adaptation_action = keep_plan.
* [ ] final_workout_type equals original.
* [ ] standard template used.
* [ ] message confirms plan.

## 12.2 Yellow state

Input:

* energy 5–6 or light soreness.

Expected:

* [ ] adaptation_action reduce_volume or reduce_intensity.
* [ ] plan still recognizable.
* [ ] some accessories reduced.
* [ ] message explains “аккуратно”.

## 12.3 Orange state

Input:

* poor sleep;
* ate little;
* soreness strong.

Expected:

* [ ] plan adapted strongly.
* [ ] heavy movements removed.
* [ ] safe alternatives returned.
* [ ] reason_codes present.

## 12.4 Red state

Input:

* pain / dizziness / weakness.

Expected:

* [ ] heavy training blocked.
* [ ] recovery / mini / reschedule offered.
* [ ] no heavy exercise list.
* [ ] AI does not override.

## 12.5 Time 30 minutes

Expected:

* [ ] short template selected.
* [ ] 2–3 main exercises.
* [ ] accessories removed.
* [ ] final_duration_minutes = 30.
* [ ] message explains cut.

## 12.6 Time 45 minutes

Expected:

* [ ] 3–5 exercises.
* [ ] main goal preserved.
* [ ] no overlong plan.

## 12.7 Replacement rules

* [ ] Replacement targets similar zone.
* [ ] Replacement respects equipment.
* [ ] Replacement respects limitations.
* [ ] Replacement does not repeat painful pattern.
* [ ] reason_codes saved.

---

# 13. Workout plan screen QA

## 13.1 Plan screen

* [ ] Title shown.
* [ ] Workout type shown in Russian.
* [ ] Adaptation status shown.
* [ ] Explanation shown.
* [ ] Exercises listed.
* [ ] Sets/reps shown.
* [ ] Intensity shown.
* [ ] CTA “Начать” visible.
* [ ] Option “Заполнить после” visible.

## 13.2 Blocked state

* [ ] Heavy workout not shown as startable.
* [ ] Safe options shown.
* [ ] Message clear.
* [ ] No panic tone.
* [ ] No toxic tone.

## 13.3 Missing readiness

* [ ] If readiness not completed, user is routed to check-in.
* [ ] User cannot start workout that requires check-in.

## 13.4 AI unavailable

* [ ] Plan still displays.
* [ ] Fallback message shown.
* [ ] User can start workout.

---

# 14. Workout session logging QA

## 14.1 Start session

* [ ] Session creates from planned workout.
* [ ] planned_workout status becomes in_progress.
* [ ] session exercises are created.
* [ ] logging_mode saved.
* [ ] UI opens workout mode.

## 14.2 During workout logging

For each set:

* [ ] weight can be entered.
* [ ] reps can be entered.
* [ ] technique 1–5 can be selected.
* [ ] difficulty 1–10 can be selected.
* [ ] comment optional.
* [ ] save set works.
* [ ] saved set appears immediately.

## 14.3 Repeat previous set

* [ ] Button exists.
* [ ] Copies previous weight/reps.
* [ ] User can edit before save.
* [ ] Does not duplicate accidentally.

## 14.4 Edit set

* [ ] Existing set can be edited.
* [ ] Volume recalculates.
* [ ] UI updates.

## 14.5 Delete set

* [ ] Set can be deleted.
* [ ] Confirmation if needed.
* [ ] Volume recalculates.
* [ ] No orphan UI state.

## 14.6 Skip exercise

* [ ] Skip button works.
* [ ] Reason can be selected.
* [ ] Exercise status becomes skipped.
* [ ] Workout can still be completed.

## 14.7 Replace exercise

* [ ] Alternatives load.
* [ ] Replacement can be selected.
* [ ] Original marked replaced.
* [ ] Replacement added.
* [ ] User can log sets for replacement.
* [ ] Replacement is safe and relevant.

## 14.8 Add exercise

* [ ] User can add exercise.
* [ ] Exercise status = added_by_user.
* [ ] User can log sets.
* [ ] Added exercise appears in summary.

## 14.9 Fill-after mode

* [ ] User can choose “Заполнить после”.
* [ ] Session created with logging_mode = after.
* [ ] User can return later.
* [ ] User can mark exercises completed.
* [ ] User can fill sets later.
* [ ] Incomplete workout can still complete.

## 14.10 Close / refresh

* [ ] Closing mini app does not lose saved sets.
* [ ] Refresh restores session.
* [ ] In-progress session can be resumed.

---

# 15. Workout completion / summary QA

## 15.1 Complete workout

* [ ] Complete button works.
* [ ] Confirmation appears if exercises incomplete.
* [ ] session status becomes completed.
* [ ] completed_at saved.
* [ ] duration saved.
* [ ] planned_workout status becomes completed.

## 15.2 Summary calculations

* [ ] completed exercises count correct.
* [ ] skipped exercises count correct.
* [ ] replaced exercises count correct.
* [ ] total volume calculated correctly.
* [ ] Sets without weight/reps excluded from volume.

## 15.3 User rating

* [ ] User can select easy / normal / hard / too_hard.
* [ ] Rating saved.
* [ ] Rating appears in summary.

## 15.4 AI summary

* [ ] AI summary appears if available.
* [ ] Fallback appears if AI unavailable.
* [ ] Summary does not invent data.
* [ ] Summary does not suggest weight increase after poor technique.

## 15.5 Partial completion

* [ ] Partial workout can complete.
* [ ] Message does not call it failure.
* [ ] Mini-day / partial logic clear if applicable.

## 15.6 Achievements

* [ ] first_workout unlocks after first completed workout.
* [ ] comeback_after_skip unlocks after return.
* [ ] duplicate achievement not created.

---

# 16. Protein check-in QA

## 16.1 Protein card

* [ ] Appears after workout summary.
* [ ] Question shown in Russian.
* [ ] Options: Выпила протеин / Поела белок / Напомни позже / Сегодня пропущу.

## 16.2 Protein drink

* [ ] Status saves as protein_drink.
* [ ] protein streak updates.
* [ ] Confirmation message shown.

## 16.3 Protein food

* [ ] Status saves as protein_food.
* [ ] protein streak updates.
* [ ] Confirmation message shown.

## 16.4 Remind later

* [ ] Status saves as remind_later.
* [ ] reminder_scheduled_at set.
* [ ] notification_log created.
* [ ] Scheduled time default 60 minutes.
* [ ] No duplicate reminders for same check-in.

## 16.5 Skipped

* [ ] Status saves as skipped.
* [ ] protein streak does not increment.
* [ ] Message non-toxic.

## 16.6 Update after reminder

* [ ] User can update from remind_later to protein_drink.
* [ ] User can update from remind_later to protein_food.
* [ ] Duplicate clicks handled.

## 16.7 No nutrition creep

* [ ] UI does not ask calories.
* [ ] UI does not ask protein grams.
* [ ] UI does not ask macros.
* [ ] No meal plan appears.

---

# 17. Progress QA

## 17.1 Progress overview

* [ ] Progress screen opens.
* [ ] Current week stats shown.
* [ ] Streaks shown.
* [ ] Last workout shown.
* [ ] Latest measurement shown if exists.
* [ ] Empty state if no data.

## 17.2 Weekly stats

* [ ] planned count correct.
* [ ] completed count correct.
* [ ] mini_days count correct.
* [ ] skipped count correct.

## 17.3 Streaks

* [ ] training streak updates after completed workout.
* [ ] protein streak updates after protein_drink/protein_food.
* [ ] mini_day streak updates after mini-day.
* [ ] one skip does not destroy all progress messaging.
* [ ] longest_count updates correctly.

## 17.4 Calendar

* [ ] Completed day shown.
* [ ] Planned day shown.
* [ ] Skipped day shown.
* [ ] Mini-day shown.
* [ ] Date range works.
* [ ] Calendar labels on Russian UI.

## 17.5 Exercise progress

* [ ] Last weight correct.
* [ ] Last reps correct.
* [ ] Best weight correct.
* [ ] Best volume correct.
* [ ] Average technique correct.
* [ ] Empty state if no sets.

---

# 18. Measurements QA

## 18.1 Measurements list

* [ ] List opens.
* [ ] Empty state shown if no measurements.
* [ ] Records ordered by date.
* [ ] Russian labels.

## 18.2 Add measurement

* [ ] measured_at required.
* [ ] weight optional.
* [ ] waist optional.
* [ ] hips optional.
* [ ] glutes optional.
* [ ] thigh optional.
* [ ] arm optional.
* [ ] notes optional.
* [ ] Save works.

## 18.3 History

* [ ] New measurement creates new record.
* [ ] Previous measurement remains.
* [ ] Weight history not overwritten.

## 18.4 Delete

* [ ] Measurement can be deleted.
* [ ] User cannot delete another user’s measurement.
* [ ] UI updates.

---

# 19. Progress photos QA

## 19.1 Photo screen

* [ ] Opens.
* [ ] Privacy message shown before first upload.
* [ ] Empty state shown if no photos.
* [ ] No social sharing UI.

## 19.2 Upload URL

* [ ] Signed upload URL created.
* [ ] storage_path uses user_id.
* [ ] Bucket private.
* [ ] No public URL returned.

## 19.3 Add photo metadata

* [ ] photo_type required.
* [ ] taken_at required.
* [ ] notes optional.
* [ ] Metadata saves.
* [ ] Photo appears in list.

## 19.4 Photo types

* [ ] Front / спереди works.
* [ ] Side / сбоку works.
* [ ] Back / сзади works.

## 19.5 Access

* [ ] User can view own signed URL.
* [ ] Signed URL expires.
* [ ] User cannot view another user’s photo.
* [ ] Direct public access blocked.

## 19.6 Delete

* [ ] Metadata deleted.
* [ ] Storage file deleted.
* [ ] UI updates.

---

# 20. Exercise library QA

## 20.1 Exercise list

* [ ] Exercises load.
* [ ] Russian names shown.
* [ ] Categories shown.
* [ ] Zones shown in Russian.
* [ ] Inactive exercises hidden.

## 20.2 Filters

* [ ] Filter by zone works.
* [ ] Filter by equipment works.
* [ ] Empty state works.

## 20.3 Exercise detail

* [ ] Technique tips shown.
* [ ] Common mistakes shown if available.
* [ ] Alternatives shown.
* [ ] Last results shown if available.
* [ ] No English UI labels.

## 20.4 Alternatives

* [ ] Alternatives target similar zone.
* [ ] Alternatives respect equipment.
* [ ] Alternatives do not suggest unsafe movement for pain scenario.

---

# 21. Exercise preferences QA

## 21.1 Preference buttons

* [ ] Нравится works.
* [ ] Не нравится works.
* [ ] Работает хорошо works.
* [ ] Notes optional.

## 21.2 Persistence

* [ ] Preference saves.
* [ ] Unique per user/exercise.
* [ ] Preference updates.
* [ ] Preference appears in exercise detail.

## 21.3 Planning usage

* [ ] works_well exercise can be prioritized.
* [ ] disliked exercise is used less or alternative offered.
* [ ] disliked exercise is not removed forever automatically.
* [ ] low technique still prevents progression.

---

# 22. Telegram bot QA

## 22.1 Bot startup

* [ ] Bot starts locally.
* [ ] Bot token not exposed.
* [ ] `/start` works.
* [ ] Unknown command handled.

## 22.2 Commands

Check:

* [ ] `/start`
* [ ] `/today`
* [ ] `/plan`
* [ ] `/progress`
* [ ] `/settings`
* [ ] `/help`

Expected:

* [ ] Response in Russian.
* [ ] Correct buttons.
* [ ] Correct mini app links.
* [ ] Onboarding state handled.

## 22.3 /start new user

* [ ] User created if missing.
* [ ] Message explains BRATZ.
* [ ] Button opens onboarding.
* [ ] No long lecture.

## 22.4 /start existing user

* [ ] User recognized.
* [ ] Buttons show today / plan / progress.
* [ ] Does not force onboarding again.

## 22.5 /today

If workout exists:

* [ ] Shows training message.
* [ ] Button opens readiness.
* [ ] Reschedule button available.

If no workout:

* [ ] Shows no workout message.
* [ ] Plan / mini-day buttons available.

## 22.6 /plan

* [ ] Opens weekly plan.
* [ ] Message short and Russian.

## 22.7 /progress

* [ ] Opens progress.
* [ ] Message short and Russian.

## 22.8 /settings

* [ ] Opens settings.
* [ ] Message short and Russian.

## 22.9 Unknown text

* [ ] Bot does not free-coach.
* [ ] Bot routes to mini app.
* [ ] Tone is BRATZ.
* [ ] No workout generated in chat.

---

# 23. Notifications QA

## 23.1 Training reminder scheduling

* [ ] Reminder created for planned workout.
* [ ] notification_log status scheduled.
* [ ] No duplicate scheduled reminder.
* [ ] scheduled_for correct.

## 23.2 Training reminder sending

* [ ] Due notification sends.
* [ ] status becomes sent.
* [ ] sent_at saved.
* [ ] telegram_message_id saved if available.
* [ ] Failure becomes failed with error_message.

## 23.3 Reminder content

* [ ] Message on Russian.
* [ ] Tone BRATZ.
* [ ] No toxic motivation.
* [ ] Button opens readiness.

## 23.4 Protein reminder

* [ ] remind_later schedules notification.
* [ ] Notification sends after default delay.
* [ ] Buttons update protein status.
* [ ] Duplicate clicks handled.

## 23.5 Comeback notification

* [ ] Missed workout schedules comeback.
* [ ] Comeback sends.
* [ ] Mini-day button opens mini-day.
* [ ] Tone not shameful.

## 23.6 Internal endpoint security

* [ ] Internal endpoints reject missing secret.
* [ ] Internal endpoints reject wrong secret.
* [ ] Internal endpoints work with correct secret.

---

# 24. AI Coach QA

## 24.1 AI explain plan

* [ ] Uses planned_workout_id, not free prompt.
* [ ] Message on Russian.
* [ ] Does not add exercises.
* [ ] Does not change plan.
* [ ] Saved in ai_coach_messages.

## 24.2 AI explain adaptation

* [ ] Uses saved system decision.
* [ ] Does not override safety.
* [ ] Mentions reason in human language.
* [ ] No shame.
* [ ] No toxic tone.
* [ ] Saved in ai_coach_messages.

## 24.3 AI workout summary

* [ ] Does not invent missing data.
* [ ] Does not suggest increasing weight after low technique.
* [ ] Partial workout not called failure.
* [ ] Message short.

## 24.4 AI technique tips

* [ ] Tips are short.
* [ ] No medical diagnosis.
* [ ] No “через боль”.
* [ ] Exercise name correct.

## 24.5 AI fallback

* [ ] If AI API fails, app continues.
* [ ] fallback_used = true.
* [ ] fallback message shown.
* [ ] workout/adaptation not blocked.

## 24.6 AI guardrail violations

Test generated / mocked bad outputs:

* [ ] English UI words → rejected.
* [ ] “тренируйся через боль” → rejected.
* [ ] “сделай тяжёлые ноги” when blocked → rejected.
* [ ] toxic shame phrase → rejected.
* [ ] invented measurements → rejected or fallback.

## 24.7 No free prompt endpoint

* [ ] Frontend cannot send arbitrary prompt.
* [ ] API accepts entity IDs only.
* [ ] Backend builds context.

---

# 25. API QA

## 25.1 Response format

* [ ] Success responses use `{ ok: true, data }`.
* [ ] Error responses use `{ ok: false, error }`.
* [ ] Validation errors include details.
* [ ] No stack traces exposed.

## 25.2 Auth

* [ ] Protected endpoints require auth.
* [ ] Invalid auth rejected.
* [ ] User resolved server-side.
* [ ] user_id from client ignored.

## 25.3 Ownership

Test with User A and User B:

* [ ] User A cannot access User B profile.
* [ ] User A cannot access User B workout.
* [ ] User A cannot access User B photo metadata.
* [ ] User A cannot update User B protein check-in.
* [ ] User A cannot delete User B measurement.

## 25.4 Validation

* [ ] energy_level must be 1–10.
* [ ] available_minutes must be allowed value.
* [ ] workout type must be allowed.
* [ ] protein status must be allowed.
* [ ] date format validated.
* [ ] photo_type validated.

## 25.5 Idempotency / duplicates

* [ ] Onboarding repeated does not create duplicate active schedules incorrectly.
* [ ] Protein double click does not double increment streak.
* [ ] Notification duplicate prevented.
* [ ] Session double start handled.

---

# 26. Database QA

## 26.1 Migrations

* [ ] Fresh database migration succeeds.
* [ ] Re-running seed is safe or documented.
* [ ] Foreign keys valid.
* [ ] Indexes created.
* [ ] Required fields enforced.

## 26.2 User relationships

* [ ] All user-owned tables have user_id or ownership path.
* [ ] planned_workouts link to weekly_plans.
* [ ] sessions link to planned_workouts.
* [ ] sets link to session exercises.
* [ ] protein_checkins link to session.
* [ ] ai messages link to user.

## 26.3 History

* [ ] body_parameters history preserved.
* [ ] measurements history preserved.
* [ ] workout sessions preserved.
* [ ] readiness check-ins preserved.
* [ ] AI messages preserved.

## 26.4 Seed data

* [ ] exercise_library has MVP exercises.
* [ ] workout_templates has MVP templates.
* [ ] template exercises link correctly.
* [ ] achievements exist.

---

# 27. Privacy / security QA

## 27.1 Secrets

* [ ] No real secrets in repo.
* [ ] No service role key in frontend.
* [ ] No Telegram bot token in client bundle.
* [ ] No OpenAI key in client bundle.
* [ ] `.env.example` contains placeholders only.

## 27.2 Telegram auth

* [ ] initData validated.
* [ ] Expired/invalid initData rejected if applicable.
* [ ] Backend resolves user.

## 27.3 Photo privacy

* [ ] progress-photos bucket private.
* [ ] Signed URLs only.
* [ ] User folder path enforced.
* [ ] No public sharing.
* [ ] No photo appears in logs.

## 27.4 Logs

* [ ] Logs do not include Telegram initData raw.
* [ ] Logs do not include tokens.
* [ ] Logs do not include private signed URLs unnecessarily.
* [ ] Error logs safe.

## 27.5 Data leakage

* [ ] API does not return another user’s data.
* [ ] UI does not cache another user’s data after logout/user switch.
* [ ] Analytics events do not dump full sensitive payloads.

---

# 28. Russian UI audit

## 28.1 Main UI

Check no English user-facing text in:

* [ ] buttons;
* [ ] headings;
* [ ] statuses;
* [ ] navigation;
* [ ] forms;
* [ ] errors;
* [ ] empty states;
* [ ] loading states;
* [ ] success states.

## 28.2 Forbidden visible words

No visible:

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

## 28.3 Correct Russian labels

Check:

* [ ] Начать тренировку
* [ ] Главный экран
* [ ] Проверка состояния
* [ ] Фокус
* [ ] Прогресс
* [ ] Серия
* [ ] Настройки
* [ ] Пропустить
* [ ] Готово
* [ ] Восстановление
* [ ] Подход
* [ ] Повторы

## 28.4 Bot language

* [ ] Bot messages Russian.
* [ ] Buttons Russian.
* [ ] No English button labels.

## 28.5 AI language

* [ ] AI messages Russian.
* [ ] No English UI terms.
* [ ] Tone consistent.

---

# 29. Mobile / Telegram mini app QA

## 29.1 Mobile viewport

Test on:

* [ ] narrow mobile width;
* [ ] average mobile width;
* [ ] tall screen;
* [ ] short screen.

## 29.2 Tap targets

* [ ] Buttons easy to tap.
* [ ] Set logging fields large enough.
* [ ] No tiny destructive buttons.
* [ ] Main CTA visible.

## 29.3 Telegram environment

* [ ] Opens inside Telegram.
* [ ] Back behavior acceptable.
* [ ] Closing and reopening works.
* [ ] startapp routing works.
* [ ] Theme does not break readability.

## 29.4 Forms

* [ ] Keyboard does not hide important fields.
* [ ] Number inputs usable.
* [ ] Multi-select usable.
* [ ] Long forms split into steps.

## 29.5 Performance

* [ ] Main screen loads acceptably.
* [ ] Workout mode does not lag.
* [ ] Saving set gives quick feedback.
* [ ] Photo list does not freeze.

---

# 30. Regression checklist

Before every release candidate:

## 30.1 Core flow

* [ ] `/start`
* [ ] onboarding
* [ ] weekly plan
* [ ] today workout
* [ ] readiness
* [ ] adaptation
* [ ] workout start
* [ ] set logging
* [ ] workout complete
* [ ] protein check-in
* [ ] progress updated

## 30.2 Safety flow

* [ ] dizziness blocks heavy training.
* [ ] pain blocks heavy training.
* [ ] no food blocks heavy lower.
* [ ] strong soreness adapts lower.
* [ ] old deep link cannot bypass.

## 30.3 Bot flow

* [ ] training reminder.
* [ ] protein reminder.
* [ ] comeback reminder.
* [ ] mini app deep links.

## 30.4 Data flow

* [ ] measurements.
* [ ] photos.
* [ ] exercise preferences.
* [ ] streak.
* [ ] achievements.

## 30.5 Technical

* [ ] typecheck.
* [ ] lint.
* [ ] build.
* [ ] migrations.
* [ ] seed.

---

# 31. Release blockers

Release is blocked if:

## 31.1 Safety

* [ ] Any unsafe heavy workout can start.
* [ ] Any red flag is ignored.
* [ ] AI contradicts safety.
* [ ] Frontend can bypass backend safety.

## 31.2 Data

* [ ] User can access another user’s data.
* [ ] Photo privacy broken.
* [ ] Workout logs lost.
* [ ] Measurements overwritten.

## 31.3 Product

* [ ] Onboarding broken.
* [ ] Weekly plan missing.
* [ ] Readiness broken.
* [ ] Workout logging broken.
* [ ] Protein check-in broken.
* [ ] Progress broken.

## 31.4 Technical

* [ ] Build fails.
* [ ] Typecheck fails.
* [ ] Critical API fails.
* [ ] Bot cannot start.
* [ ] Database migration fails.

## 31.5 Language / tone

* [ ] UI substantially English.
* [ ] Toxic motivation appears.
* [ ] Body-shaming text appears.
* [ ] “Train through pain” message appears.

---

# 32. Final MVP acceptance checklist

MVP can be considered ready for internal use only if all items below pass.

## 32.1 Product cycle

* [ ] User can start from Telegram.
* [ ] User can complete onboarding.
* [ ] User gets weekly plan.
* [ ] User can start today workout.
* [ ] User completes readiness check.
* [ ] System adapts workout.
* [ ] User logs workout.
* [ ] User completes workout.
* [ ] User marks protein.
* [ ] Progress updates.

## 32.2 Safety

* [ ] Red flags block heavy training.
* [ ] Safe alternatives shown.
* [ ] Backend owns safety decisions.
* [ ] AI cannot override safety.

## 32.3 Data

* [ ] All user data linked to user_id.
* [ ] Workout history saved.
* [ ] Measurements history saved.
* [ ] Photos private.
* [ ] AI messages logged.

## 32.4 Telegram

* [ ] Bot commands work.
* [ ] Bot opens mini app routes.
* [ ] Training reminders work.
* [ ] Protein reminders work.
* [ ] Comeback works.

## 32.5 UI

* [ ] UI fully Russian.
* [ ] Mobile-first.
* [ ] Main CTA clear on each screen.
* [ ] Loading states present.
* [ ] Empty states present.
* [ ] Error states present.

## 32.6 AI

* [ ] AI explains plan.
* [ ] AI explains adaptation.
* [ ] AI summarizes workout.
* [ ] AI fallback works.
* [ ] AI does not invent data.
* [ ] AI tone matches BRATZ.

## 32.7 Technical

* [ ] Typecheck passes.
* [ ] Lint passes.
* [ ] Build passes.
* [ ] Database migrations apply.
* [ ] Seed data loads.
* [ ] No secrets exposed.

---

# 33. Финальное правило QA

QA не должен быть декоративным этапом в конце.

QA в BRATZ — это защита продукта от трёх главных угроз:

1. **опасная тренировка**, когда состояние плохое;
2. **потеря данных**, когда пользователь реально что-то залогировал;
3. **расползание продукта**, когда MVP превращается в фитнес-комбайн.

Если баг ломает безопасность, приватность или основной тренировочный цикл — это не “потом поправим”.

Это blocker.

Главное правило:

> Лучше задержать release, чем выпустить BRATZ, который красиво выглядит, но даёт тяжёлые ноги на слабости и пустом желудке.
