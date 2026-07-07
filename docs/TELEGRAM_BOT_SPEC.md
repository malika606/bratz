# BRATZ — Telegram Bot Specification

## 1. Цель документа

Этот документ описывает Telegram bot для BRATZ MVP.

Bot должен поддерживать основной продуктовый цикл:

> напомнить → открыть mini app → вернуть к тренировке → напомнить про белок → помочь comeback после пропуска.

Bot не является полноценным интерфейсом тренировки. Основной интерфейс — Telegram mini app.

Bot отвечает за:

* первый вход;
* команды;
* быстрые кнопки;
* напоминания;
* comeback;
* protein reminder;
* deep links в mini app;
* короткую мотивацию.

---

## 2. Роль Telegram bot в BRATZ

Главная роль bot:

> быть внешним триггером действия.

Пользователь не должен каждый день сам вспоминать:

* когда тренировка;
* где план;
* что делать после пропуска;
* надо ли отметить белок;
* как открыть mini app.

Bot должен мягко, но уверенно возвращать пользователя в действие.

---

## 3. Что бот делает в MVP

В MVP bot должен:

1. Обрабатывать `/start`.
2. Создавать или находить Telegram user.
3. Открывать Telegram mini app.
4. Показывать основные команды.
5. Отправлять напоминание о тренировке.
6. Давать кнопку “Начать тренировку”.
7. Давать кнопку “Перенести”.
8. Отправлять protein reminder.
9. Обрабатывать “Выпила протеин”.
10. Обрабатывать “Поела белок”.
11. Обрабатывать “Пропущу”.
12. Отправлять comeback после пропуска.
13. Предлагать мини-день.
14. Логировать отправленные уведомления.
15. Логировать ошибки отправки.

---

## 4. Что бот не делает

В MVP bot не должен:

* логировать подходы через чат;
* собирать длинный onboarding в переписке;
* генерировать тренировки в чате;
* отвечать на любые свободные фитнес-вопросы;
* заменять mini app;
* принимать медицинские решения;
* спорить с backend safety decision;
* давать советы “через боль”;
* превращаться в болтливого тренера.

Если пользователь пишет свободный текст, bot должен мягко направить в mini app.

Пример:

> Я лучше работаю, когда у меня есть данные, а не по гаданию на настроении. Открой BRATZ — там соберём план нормально.

Кнопка:

**Открыть BRATZ**

---

## 5. Основные bot-команды

## 5.1 Required commands

| Команда     | Назначение                     |
| ----------- | ------------------------------ |
| `/start`    | Первый запуск / открыть BRATZ  |
| `/today`    | Открыть сегодняшнюю тренировку |
| `/plan`     | Открыть недельный план         |
| `/progress` | Открыть прогресс               |
| `/settings` | Открыть настройки              |
| `/help`     | Короткая помощь                |

## 5.2 Command descriptions для Telegram

```text id="bot_commands"
start - Запустить BRATZ
today - Сегодняшняя тренировка
plan - Недельный план
progress - Прогресс
settings - Настройки
help - Помощь
```

Важно:

* описания команд могут быть короткими;
* пользовательские сообщения после команд — на русском;
* команды технически остаются на английском, потому что это стандарт Telegram.

---

## 6. Главное меню бота

Bot menu должен содержать быстрые действия:

1. **Сегодняшняя тренировка**
2. **Недельный план**
3. **Прогресс**
4. **Настройки**

Если пользователь не прошёл onboarding:

1. **Начать настройку**
2. **Что такое BRATZ**

---

## 7. Deep links в Telegram mini app

## 7.1 Главный принцип

Bot не должен заставлять пользователя искать экран вручную.

Каждая кнопка должна открывать конкретный mini app route.

## 7.2 Recommended mini app routes

| Сценарий               | Route                                       |
| ---------------------- | ------------------------------------------- |
| Главная                | `/app`                                      |
| Onboarding             | `/onboarding`                               |
| Сегодняшняя тренировка | `/app/today`                                |
| Недельный план         | `/app/plan`                                 |
| Проверка состояния     | `/app/workouts/:plannedWorkoutId/readiness` |
| План тренировки        | `/app/workouts/:plannedWorkoutId`           |
| Режим тренировки       | `/app/sessions/:sessionId`                  |
| Итог тренировки        | `/app/sessions/:sessionId/summary`          |
| Прогресс               | `/app/progress`                             |
| Замеры                 | `/app/progress/measurements`                |
| Фото прогресса         | `/app/progress/photos`                      |
| Настройки              | `/app/settings`                             |
| Мини-день              | `/app/mini-day`                             |

## 7.3 Deep link payload examples

Telegram web app button should open:

```text id="deep_link_today"
https://t.me/BRATZ_BOT/BRATZ_APP?startapp=today
```

For workout:

```text id="deep_link_workout"
https://t.me/BRATZ_BOT/BRATZ_APP?startapp=workout_plannedWorkoutId
```

For protein reminder:

```text id="deep_link_protein"
https://t.me/BRATZ_BOT/BRATZ_APP?startapp=protein_workoutSessionId
```

## 7.4 Backend handling

Backend / frontend router should parse `startapp` and route user correctly.

Examples:

| startapp       | Destination              |
| -------------- | ------------------------ |
| `today`        | `/app/today`             |
| `plan`         | `/app/plan`              |
| `progress`     | `/app/progress`          |
| `settings`     | `/app/settings`          |
| `workout_<id>` | workout readiness / plan |
| `protein_<id>` | protein check-in         |
| `mini_day`     | mini-day flow            |

---

## 8. Первый запуск / start flow

## 8.1 Trigger

Пользователь отправляет:

```text id="start_command"
/start
```

## 8.2 Backend actions

Bot server должен:

1. получить Telegram user;
2. проверить, существует ли user в базе;
3. если нет — создать user;
4. проверить onboarding status;
5. вернуть правильное сообщение.

## 8.3 If onboarding not completed

### Message

> BRATZ готов собрать тебе систему тренировок: план, адаптация под состояние, логирование и прогресс. Без хаоса и героических обещаний с понедельника.

### Buttons

* **Начать настройку**
* **Что такое BRATZ**

Button “Начать настройку” открывает:

```text id="route_onboarding"
/onboarding
```

## 8.4 If onboarding completed

### Message

> BRATZ на месте. План, прогресс и тренировки — всё там, где должно быть. Почти подозрительно организованно.

### Buttons

* **Сегодняшняя тренировка**
* **Недельный план**
* **Прогресс**

## 8.5 `/start` with payload

Telegram may pass payload:

```text id="start_payload"
/start workout_uuid
```

If payload exists, bot should route to relevant mini app screen.

---

## 9. Команда /today

## 9.1 Trigger

```text id="today_command"
/today
```

## 9.2 Backend actions

1. Resolve user.
2. Call API: `GET /api/v1/workouts/today`.
3. Return message based on state.

## 9.3 If workout today exists

### Message

> Сегодня по плану тренировка. Сначала проверим состояние, потом соберём нормальный вариант на сегодня.

### Buttons

* **Начать тренировку**
* **Перенести**

## 9.4 If no workout today

### Message

> Сегодня тренировки нет. Следующая уже в плане — можно посмотреть неделю или устроить мини-день, если хочется сохранить ритм.

### Buttons

* **Недельный план**
* **Мини-день**

## 9.5 If onboarding missing

### Message

> Сначала нужно настроить BRATZ. Без параметров я буду гадать, а мы тут вроде строим систему, не магический шар.

### Button

* **Начать настройку**

---

## 10. Команда /plan

## 10.1 Trigger

```text id="plan_command"
/plan
```

## 10.2 Message

> Вот твоя неделя. Смотрим план, переносим дни без драмы и закрываем тренировки по факту.

### Button

* **Открыть план**

Route:

```text id="route_plan"
/app/plan
```

---

## 11. Команда /progress

## 11.1 Trigger

```text id="progress_command"
/progress
```

## 11.2 Message

> Прогресс — это не только вес. Смотрим тренировки, серию, замеры, фото и упражнения. То есть факты, а не настроение.

### Button

* **Открыть прогресс**

Route:

```text id="route_progress"
/app/progress
```

---

## 12. Команда /settings

## 12.1 Trigger

```text id="settings_command"
/settings
```

## 12.2 Message

> Настройки: расписание, уведомления, параметры, стиль мотивации и прочие рычаги управления системой.

### Button

* **Открыть настройки**

Route:

```text id="route_settings"
/app/settings
```

---

## 13. Команда /help

## 13.1 Trigger

```text id="help_command"
/help
```

## 13.2 Message

> BRATZ помогает держать тренировки в системе: планирует неделю, проверяет состояние перед залом, адаптирует нагрузку, сохраняет подходы и напоминает про белок.

### Buttons

* **Сегодняшняя тренировка**
* **Недельный план**
* **Прогресс**

---

# 14. Тренировочное напоминание

## 14.1 Цель

Напомнить пользователю о запланированной тренировке и дать быстрый вход.

## 14.2 Trigger

Bot отправляет напоминание в день тренировки.

Source:

* `notification_logs`;
* `planned_workouts`;
* user notification settings.

## 14.3 Timing MVP

В MVP использовать одно напоминание в день тренировки.

Default:

* утром или за несколько часов до preferred time;
* если preferred time неизвестен — 10:00 local time.

Позже можно добавить гибкую настройку.

## 14.4 Message variants

### Standard

> Сегодня тренировка. План уже собран. Осталось только не предать будущую версию себя.

### Softer

> Сегодня тренировка. Не нужно быть идеальной — просто начни с проверки состояния.

### Harder

> Сегодня тренировка. Переговоры с понедельником не принимаются. Начинаем с проверки состояния.

## 14.5 Buttons

* **Начать тренировку**
* **Перенести**

## 14.6 Button actions

| Button            | Action                                           |
| ----------------- | ------------------------------------------------ |
| Начать тренировку | Open `/app/workouts/:plannedWorkoutId/readiness` |
| Перенести         | Open `/app/plan` or quick reschedule flow        |

## 14.7 Notification log

Перед отправкой:

* create or read `notification_logs` with status `scheduled`.

После успешной отправки:

* set `status = sent`;
* set `sent_at`;
* save `telegram_message_id`.

При ошибке:

* set `status = failed`;
* save `error_message`.

---

# 15. Запуск тренировки из бота

## 15.1 User clicks “Начать тренировку”

Bot opens mini app route:

```text id="route_readiness"
/app/workouts/:plannedWorkoutId/readiness
```

## 15.2 Mini app responsibility

Mini app должен:

1. загрузить planned workout;
2. показать readiness check-in;
3. отправить check-in на backend;
4. получить adaptation;
5. показать план тренировки.

## 15.3 Bot does not

Bot не должен:

* собирать energy / soreness / food в чате;
* адаптировать тренировку;
* давать список упражнений в сообщении.

---

# 16. Перенос тренировки

## 16.1 Entry points

Пользователь может перенести тренировку:

* из bot training reminder;
* из `/today`;
* из weekly plan в mini app.

## 16.2 Bot button

Button:

**Перенести**

Recommended behavior:

* open mini app weekly plan;
* highlight current workout;
* show reschedule options.

## 16.3 Optional quick bot flow

В MVP лучше не делать перенос полностью в чате.

Причина:

* даты удобнее выбирать в mini app;
* меньше ошибок;
* проще сохранить UX.

## 16.4 Message

> Окей, перенос — это не провал. Главное, чтобы тренировка не исчезла в тумане “потом”.

Button:

**Выбрать новый день**

---

# 17. Пропуск тренировки

## 17.1 Trigger

Тренировка считается пропущенной, если:

* дата тренировки прошла;
* workout_session не создан;
* planned_workout не перенесён;
* mini-day не выполнен.

## 17.2 Internal endpoint

Cron calls:

```text id="mark_missed_endpoint"
POST /api/v1/internal/workouts/mark-missed
```

## 17.3 Bot message

> Тренировка не закрыта. Без спектакля: либо переносим, либо делаем минимальный день. Полный слив пока не утверждён.

## 17.4 Buttons

* **Сделать мини-день**
* **Перенести**
* **Пропустить**

## 17.5 Button actions

| Button            | Action                             |
| ----------------- | ---------------------------------- |
| Сделать мини-день | Open `/app/mini-day`               |
| Перенести         | Open `/app/plan`                   |
| Пропустить        | Call skip API or open confirmation |

## 17.6 If user confirms skip

Message:

> Окей, пропуск зафиксирован. Один пропуск — не конец системы. Но завтра делаем comeback, без красивых оправданий.

Backend:

* planned_workout status = `skipped`;
* schedule comeback notification;
* update weekly plan count.

---

# 18. Comeback flow

## 18.1 Цель

Вернуть пользователя к действию после пропуска.

## 18.2 Trigger

Comeback notification отправляется, если:

* была пропущена тренировка;
* пользователь не сделал mini-day;
* прошло 1 день или наступил следующий тренировочный день.

## 18.3 Message variants

### Standard

> Пропуск был. Драму закрыли. Сегодня задача не идеальная тренировка, а возврат к действию.

### Softer

> Пропуск случился. Ничего, возвращаемся спокойно: можно начать с мини-дня.

### Harder

> Пропуск был. Теперь без переговоров с диваном: 20 минут движения, и ты снова в процессе.

## 18.4 Buttons

* **Мини-день**
* **Обычная тренировка**
* **Недельный план**

## 18.5 Button actions

| Button             | Action                            |
| ------------------ | --------------------------------- |
| Мини-день          | Open `/app/mini-day`              |
| Обычная тренировка | Open `/app/today` or next workout |
| Недельный план     | Open `/app/plan`                  |

## 18.6 Achievement

If user completes workout or mini-day after skip:

Achievement:

**Вернулась после пропуска**

Bot optional message:

> Вот это уже взрослый ход. Не не падать, а возвращаться.

---

# 19. Мини-день flow

## 19.1 Entry points

Мини-день может открываться из:

* comeback message;
* missed workout message;
* safety flow;
* main screen;
* `/today`, если тренировки нет.

## 19.2 Bot message

> Мини-день — это не “тренировка для слабых”. Это способ не выпасть из системы, когда полный план сегодня не влезает в жизнь.

## 19.3 Button

**Сделать мини-день**

Route:

```text id="route_mini_day"
/app/mini-day
```

## 19.4 Completion message

After mini-day completed, bot may send:

> Мини-день засчитан. Полный план не сделан, но привычка жива. Это важнее, чем кажется.

---

# 20. Белковая проверка

## 20.1 Trigger

После завершения тренировки mini app показывает protein check-in.

Если пользователь выбирает:

**Напомни позже**

Backend создаёт:

* protein_checkin;
* notification_log;
* scheduled reminder.

## 20.2 Protein reminder timing

Default:

```text id="protein_reminder_default"
60 minutes after workout completion
```

## 20.3 Bot message

> Напоминание без занудства: после тренировки белок всё ещё хорошая идея.

## 20.4 Buttons

* **Выпила протеин**
* **Поела белок**
* **Пропущу**

## 20.5 Button actions

### Выпила протеин

API action:

```text id="protein_drink_endpoint"
PATCH /api/v1/protein-checkins/:proteinCheckinId
```

Payload:

```json id="protein_drink_payload"
{
  "status": "protein_drink"
}
```

Bot response:

> Отлично. Мышцы получили материал, BRATZ получил галочку. Все при деле.

### Поела белок

Payload:

```json id="protein_food_payload"
{
  "status": "protein_food"
}
```

Bot response:

> Засчитано. Протеин — не единственный путь. Белок есть белок, без драматургии.

### Пропущу

Payload:

```json id="protein_skip_payload"
{
  "status": "skipped"
}
```

Bot response:

> Окей. Один пропуск не разрушает форму. Но завтра не делаем вид, что белок — миф.

## 20.6 Important rule

Bot can process protein buttons directly, because it is a simple status update.

Bot should not process complex training logic directly.

---

# 21. Уведомления и расписание

## 21.1 Notification types

MVP notification types:

| Type                | Purpose                     |
| ------------------- | --------------------------- |
| `training_reminder` | Напомнить о тренировке      |
| `protein_reminder`  | Напомнить про белок         |
| `comeback`          | Вернуть после пропуска      |
| `motivation`        | Короткая мотивация optional |

## 21.2 Scheduling source

Notifications should be scheduled based on:

* planned_workouts;
* training_schedules;
* protein_checkins;
* skipped workouts;
* user notification settings.

## 21.3 Notification logs

Every notification must be stored in `notification_logs`.

Statuses:

* `scheduled`;
* `sent`;
* `failed`;
* `cancelled`.

## 21.4 Dedupe rule

Do not send duplicate notification if:

* same user_id;
* same notification_type;
* same related_entity_id;
* status is already `sent` or `scheduled`.

## 21.5 Quiet hours P1

In P0 quiet hours can be omitted.

P1 can add:

* quiet hours;
* custom reminder time;
* multiple reminders;
* snooze.

---

# 22. Bot message tone

## 22.1 General tone

Bot tone:

* short;
* smart;
* bold;
* slightly provocative;
* no shame;
* no body hate;
* no toxic fitness culture.

## 22.2 Message length

Bot messages should usually be:

* 1–3 sentences;
* no long paragraphs;
* no lectures.

## 22.3 Emoji rule

Use emoji rarely or not at all.

BRATZ should not look like a cheap motivation channel.

## 22.4 Good messages

### Training reminder

> Сегодня тренировка. План уже собран. Осталось только не предать будущую версию себя.

### Low energy

> Сегодня не геройствуем. Открывай проверку состояния — соберём вариант, который не ломает систему.

### Protein

> Белок после тренировки всё ещё ждёт своего выхода. Не заставляй мышцы работать без стройматериалов.

### Comeback

> Пропуск был. Драму закрыли. Сегодня задача простая: вернуться.

## 22.5 Forbidden messages

Bot must not write:

* “Ты опять всё испортила.”
* “Хватит лениться.”
* “Тренируйся через боль.”
* “Сожги жир.”
* “Будь худой.”
* “Накажи себя тренировкой.”
* “Без боли нет результата.”

---

# 23. Inline buttons

## 23.1 Button rules

Buttons should be:

* short;
* action-based;
* fully Russian;
* no more than 3 buttons per message if possible.

## 23.2 Common buttons

| Button            | Purpose         |
| ----------------- | --------------- |
| Начать тренировку | Open readiness  |
| Открыть BRATZ     | Open app        |
| Начать настройку  | Open onboarding |
| Недельный план    | Open plan       |
| Прогресс          | Open progress   |
| Перенести         | Open reschedule |
| Мини-день         | Open mini-day   |
| Выпила протеин    | Protein status  |
| Поела белок       | Protein status  |
| Пропущу           | Protein skip    |
| Настройки         | Open settings   |

## 23.3 Callback data

For simple actions:

```text id="callback_examples"
protein:drink:<proteinCheckinId>
protein:food:<proteinCheckinId>
protein:skip:<proteinCheckinId>
workout:skip:<plannedWorkoutId>
```

For complex actions, use web app buttons instead of callback.

---

# 24. Internal bot events

## 24.1 Incoming events

Bot should handle:

* `/start`;
* `/today`;
* `/plan`;
* `/progress`;
* `/settings`;
* `/help`;
* callback query;
* web app data if used;
* unknown text.

## 24.2 Unknown text

If user writes random text:

> Я пока не веду свободный чат. Открой BRATZ — там план, тренировки и прогресс без гадания на переписке.

Button:

**Открыть BRATZ**

## 24.3 Callback query handling

Bot should:

1. parse callback data;
2. validate user;
3. call backend API;
4. answer callback;
5. edit or send message.

## 24.4 Example protein callback

Callback:

```text id="callback_protein"
protein:drink:proteinCheckinUuid
```

Bot actions:

1. resolve telegram_user_id;
2. find user_id;
3. validate proteinCheckin belongs to user;
4. update protein status;
5. send confirmation message.

---

# 25. Error states

## 25.1 API unavailable

Message:

> BRATZ сейчас не достучался до системы. Попробуй ещё раз через минуту — план никуда не убежал.

Button:

**Повторить**

## 25.2 Mini app link failed

Message:

> Ссылка не открылась. Нажми ещё раз — Telegram иногда тоже делает вид, что ему нужен отдых.

Button:

**Открыть BRATZ**

## 25.3 Workout not found

Message:

> Не нашла эту тренировку. Возможно, она уже перенесена или закрыта. Открой недельный план — там актуальная версия.

Button:

**Недельный план**

## 25.4 Protein check-in already completed

Message:

> Белковая отметка уже сохранена. BRATZ любит порядок, иногда даже слишком.

## 25.5 User not onboarded

Message:

> Сначала нужна настройка. Без параметров план будет не персональным, а просто красивой угадайкой.

Button:

**Начать настройку**

## 25.6 Unauthorized callback

Message:

> Не получилось подтвердить пользователя. Открой BRATZ заново через кнопку ниже.

Button:

**Открыть BRATZ**

---

# 26. Bot security rules

## 26.1 Telegram identity

Bot must use Telegram user ID from update, not from client input.

## 26.2 Ownership check

For every callback with entity ID:

* planned_workout_id;
* workout_session_id;
* protein_checkin_id;
* notification_id;

backend must verify ownership.

## 26.3 No trusted user_id from callback

Callback data must not include trusted `user_id`.

Bad:

```text id="bad_callback"
protein:drink:userId:proteinCheckinId
```

Good:

```text id="good_callback"
protein:drink:proteinCheckinId
```

Backend resolves user through Telegram identity.

## 26.4 Internal secrets

Cron / internal notification endpoints require:

```text id="internal_secret_header"
X-Internal-Secret: <secret>
```

Never expose internal secret to frontend.

## 26.5 Rate limiting

Bot should have basic rate limiting for:

* repeated callbacks;
* repeated `/start`;
* unknown text spam.

## 26.6 Error logging

Bot should log:

* failed API calls;
* failed Telegram sends;
* invalid callback data;
* user not found;
* notification send errors.

---

# 27. Bot implementation notes

## 27.1 Recommended framework

Possible Node.js frameworks:

* grammY;
* Telegraf.

MVP recommendation:

**grammY** or **Telegraf**, whichever is more familiar for Codex/project setup.

## 27.2 Environment variables

Required:

```text id="bot_env"
TELEGRAM_BOT_TOKEN=
TELEGRAM_WEB_APP_URL=
API_BASE_URL=
INTERNAL_API_SECRET=
```

Optional:

```text id="bot_optional_env"
NODE_ENV=
LOG_LEVEL=
```

## 27.3 Webhook vs polling

For MVP local development:

* polling is acceptable.

For production:

* webhook preferred.

## 27.4 Bot server responsibility

Bot server should not contain full training logic.

It should:

* receive Telegram update;
* resolve action;
* call backend API;
* send / edit Telegram message.

---

# 28. Acceptance criteria

Telegram bot MVP считается готовым, если:

## 28.1 Commands

* `/start` works;
* `/today` works;
* `/plan` works;
* `/progress` works;
* `/settings` works;
* `/help` works.

## 28.2 Mini app links

* bot opens onboarding;
* bot opens today workout;
* bot opens weekly plan;
* bot opens progress;
* bot opens settings;
* bot opens mini-day;
* bot opens protein check-in.

## 28.3 Training reminders

* bot sends training reminder;
* message has correct buttons;
* notification_log status updates to sent;
* failed sends are logged.

## 28.4 Protein reminders

* remind later schedules notification;
* bot sends protein reminder;
* buttons update protein_checkin;
* duplicate protein status is handled.

## 28.5 Comeback

* missed workout triggers comeback;
* bot sends comeback message;
* mini-day button works;
* comeback achievement can be unlocked later.

## 28.6 Safety

* bot does not bypass backend safety;
* bot does not generate training plans;
* bot does not recommend heavy workout directly;
* bot routes user to readiness check-in.

## 28.7 Tone

* all user-facing bot messages are Russian;
* messages are short;
* tone is BRATZ;
* no toxic motivation;
* no body shame.

## 28.8 Security

* Telegram user is resolved from update;
* callbacks validate ownership;
* internal endpoints protected;
* service secrets not exposed.

---

# 29. Финальное решение для MVP

Telegram bot в BRATZ MVP — это не чат-тренер и не отдельное фитнес-приложение.

Bot делает 5 вещей:

1. Запускает пользователя.
2. Открывает mini app.
3. Напоминает о тренировке.
4. Возвращает после пропуска.
5. Напоминает про белок.

Вся сложная логика остаётся в backend и mini app.

Главное правило:

> Bot толкает к действию. Mini app ведёт сценарий. Backend принимает решения.
