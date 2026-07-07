# BRATZ — Database Schema

## 1. Цель документа

Этот документ описывает структуру базы данных BRATZ MVP.

База должна поддерживать полный продуктовый цикл:

1. пользователь;
2. onboarding;
3. параметры тела;
4. расписание;
5. недельный план;
6. проверка состояния;
7. адаптированная тренировка;
8. упражнения;
9. логирование подходов;
10. итог тренировки;
11. белковая проверка;
12. streak;
13. достижения;
14. уведомления;
15. AI-сообщения;
16. аналитику;
17. приватные фото прогресса.

Важно:

**Первая версия создаётся для одного пользователя, но база сразу проектируется как мультипользовательская.**

Нельзя делать структуру, которая работает только через хардкод одного пользователя.

---

## 2. Главные принципы базы данных

## 2.1 Всё привязано к user_id

Все пользовательские данные должны быть связаны с `user_id`.

Это касается:

* параметров;
* замеров;
* фото;
* расписания;
* недельных планов;
* тренировок;
* подходов;
* белковых отметок;
* streak;
* AI-сообщений;
* уведомлений;
* событий аналитики.

## 2.2 История не перетирается

Данные прогресса нельзя просто перезаписывать.

Например:

* вес;
* замеры;
* фото;
* тренировки;
* подходы;
* check-in;
* protein check-in.

Должны сохраняться исторические записи.

## 2.3 Тренировочная логика не живёт только в ИИ

База должна хранить:

* шаблоны тренировок;
* библиотеку упражнений;
* planned workout;
* адаптацию;
* reason codes;
* safety status.

ИИ может писать объяснения, но не должен быть единственным местом, где существует логика.

## 2.4 Фото прогресса приватные

Фото прогресса должны храниться приватно.

Никаких публичных URL без контроля доступа.

## 2.5 MVP без лишней сложности

В P0 не нужны:

* подписки;
* платежи;
* социальные связи;
* тренерские кабинеты;
* nutrition diary;
* calorie tracking;
* admin panel.

---

## 3. Рекомендуемая база и подход

## 3.1 Database

Рекомендуется:

* Supabase;
* PostgreSQL;
* Supabase Storage для фото;
* Row Level Security;
* UUID primary keys;
* JSONB для structured context, где это оправдано.

## 3.2 Почему Supabase подходит

Supabase даёт:

* PostgreSQL;
* auth;
* storage;
* RLS;
* edge functions optional;
* быстрый старт для MVP;
* нормальную расширяемость.

## 3.3 Подход к схеме

Для MVP использовать гибрид:

* structured tables для основных сущностей;
* JSONB для контекста AI, reason codes, metadata;
* seed data для упражнений и шаблонов;
* без сложной admin-системы.

---

## 4. Naming conventions

## 4.1 Таблицы

Таблицы называются в snake_case:

* `users`
* `user_profiles`
* `workout_sessions`
* `readiness_checkins`

## 4.2 Поля

Поля называются в snake_case:

* `created_at`
* `updated_at`
* `telegram_user_id`
* `workout_type`

## 4.3 Primary keys

Primary key:

* `id uuid primary key`

Исключение:

* справочники могут иметь `id text`, если удобнее для seed data.

## 4.4 Time fields

В каждой важной таблице:

* `created_at`
* `updated_at`

Для событий:

* `created_at`

Для тренировок:

* `started_at`
* `completed_at`

## 4.5 Language

Технические значения можно хранить на английском.

Пользовательский интерфейс переводит их на русский.

Пример:

Internal:

* `lower_glutes`
* `completed`
* `mini_day`

UI:

* “Ноги и ягодицы”
* “Выполнено”
* “Мини-день”

---

## 5. Core entity map

Основные связи:

```text id="yulbjm"
users
  → user_profiles
  → body_parameters
  → body_measurements
  → progress_photos
  → training_schedules
  → weekly_plans
      → planned_workouts
          → planned_workout_exercises
              → workout_sessions
                  → workout_session_exercises
                      → workout_sets
  → readiness_checkins
  → protein_checkins
  → streaks
  → user_exercise_preferences
  → user_achievements
  → notification_logs
  → ai_coach_messages
  → analytics_events
```

Справочные таблицы:

```text id="u9zqla"
exercise_library
workout_templates
workout_template_exercises
achievements
```

---

## 6. Enum / status values

Для MVP можно использовать text fields с documented allowed values. Позже можно заменить на PostgreSQL enums.

## 6.1 workout_type

Allowed values:

* `lower_glutes`
* `upper_body`
* `full_body`
* `recovery`
* `mini_day`

UI labels:

* Ноги и ягодицы
* Верх тела
* Всё тело
* Восстановление
* Мини-день

## 6.2 workout_status

Allowed values:

* `planned`
* `in_progress`
* `completed`
* `rescheduled`
* `skipped`
* `replaced_by_mini_day`
* `cancelled`

UI labels:

* Запланировано
* В процессе
* Выполнено
* Перенесено
* Пропущено
* Заменено мини-днём
* Отменено

## 6.3 readiness_level

Allowed values:

* `green`
* `yellow`
* `orange`
* `red`

Meaning:

* green — можно по плану;
* yellow — можно, но аккуратно;
* orange — рискованно, нужна адаптация;
* red — тяжёлая тренировка небезопасна.

## 6.4 safety_status

Allowed values:

* `safe`
* `caution`
* `blocked`

## 6.5 adaptation_action

Allowed values:

* `keep_plan`
* `reduce_volume`
* `reduce_intensity`
* `shorten_workout`
* `replace_exercises`
* `change_focus_upper`
* `change_focus_recovery`
* `mini_day`
* `reschedule_heavy_lower`
* `block_heavy_training`

## 6.6 exercise_session_status

Allowed values:

* `planned`
* `completed`
* `skipped`
* `replaced`
* `added_by_user`

## 6.7 protein_status

Allowed values:

* `protein_drink`
* `protein_food`
* `remind_later`
* `skipped`

UI labels:

* Выпила протеин
* Поела белок
* Напомни позже
* Сегодня пропущу

## 6.8 motivation_style

Allowed values:

* `soft`
* `standard`
* `harder`

UI labels:

* Мягко
* Стандартно
* Жёстче, но без токсичности

---

# 7. Таблица users

## 7.1 Purpose

Хранит базовую identity пользователя.

## 7.2 Fields

| Field               | Type      | Required | Notes                   |
| ------------------- | --------- | -------: | ----------------------- |
| id                  | uuid      |       Да | Primary key             |
| telegram_user_id    | bigint    |       Да | Unique Telegram user ID |
| telegram_username   | text      |      Нет | Username из Telegram    |
| telegram_first_name | text      |      Нет | Имя из Telegram         |
| telegram_last_name  | text      |      Нет | Фамилия из Telegram     |
| language_code       | text      |      Нет | Telegram language       |
| is_active           | boolean   |       Да | default true            |
| created_at          | timestamp |       Да | default now             |
| updated_at          | timestamp |       Да | auto update             |
| last_seen_at        | timestamp |      Нет | последняя активность    |

## 7.3 Constraints

* `telegram_user_id` unique.
* `id` используется как основной FK во всех таблицах.

## 7.4 Notes

Не использовать `telegram_user_id` как primary key. Лучше держать внутренний `uuid`, чтобы позже можно было добавить другие auth-провайдеры.

---

# 8. Таблица user_profiles

## 8.1 Purpose

Хранит onboarding и пользовательские предпочтения.

## 8.2 Fields

| Field                        | Type      | Required | Notes                                         |
| ---------------------------- | --------- | -------: | --------------------------------------------- |
| id                           | uuid      |       Да | Primary key                                   |
| user_id                      | uuid      |       Да | FK users.id                                   |
| display_name                 | text      |       Да | Как обращаться                                |
| age                          | integer   |       Да | Возраст                                       |
| goal_body                    | text      |       Да | Основная цель тела                            |
| experience_level             | text      |       Да | beginner / returning / occasional / confident |
| usual_workout_minutes        | integer   |       Да | 30 / 45 / 60 / 75 / 90                        |
| available_equipment          | jsonb     |       Да | список оборудования                           |
| limitations                  | jsonb     |      Нет | травмы, ограничения, боль                     |
| safety_history               | jsonb     |      Нет | слабость, головокружение, холодный пот        |
| outside_activity_level       | text      |      Нет | low / medium / high                           |
| dairy_protein_tolerance      | text      |      Нет | нормально / не очень / не отслеживать         |
| drinks_protein_after_workout | boolean   |      Нет | пьёт ли протеин                               |
| track_progress_photos        | boolean   |       Да | default false                                 |
| track_measurements           | boolean   |       Да | default true                                  |
| motivation_style             | text      |       Да | soft / standard / harder                      |
| onboarding_completed_at      | timestamp |      Нет | completion                                    |
| created_at                   | timestamp |       Да | default now                                   |
| updated_at                   | timestamp |       Да | auto update                                   |

## 8.3 Constraints

* unique `user_id`.

## 8.4 MVP notes

`goal_body` в MVP может быть:

* `balanced_toned_body`

Но поле лучше оставить text, чтобы позже поддержать другие цели.

---

# 9. Таблица body_parameters

## 9.1 Purpose

Хранит текущие базовые параметры пользователя и историю обновлений.

## 9.2 Fields

| Field       | Type      | Required | Notes                               |
| ----------- | --------- | -------: | ----------------------------------- |
| id          | uuid      |       Да | Primary key                         |
| user_id     | uuid      |       Да | FK users.id                         |
| height_cm   | numeric   |      Нет | Рост                                |
| weight_kg   | numeric   |      Нет | Вес                                 |
| source      | text      |       Да | onboarding / settings / measurement |
| recorded_at | timestamp |       Да | когда записано                      |
| notes       | text      |      Нет | комментарий                         |
| created_at  | timestamp |       Да | default now                         |

## 9.3 Notes

Вес не должен просто перетираться в `user_profiles`.

Каждое изменение веса создаёт новую запись.

---

# 10. Таблица body_measurements

## 10.1 Purpose

Хранит замеры тела.

## 10.2 Fields

| Field       | Type      | Required | Notes       |
| ----------- | --------- | -------: | ----------- |
| id          | uuid      |       Да | Primary key |
| user_id     | uuid      |       Да | FK users.id |
| measured_at | date      |       Да | Дата замера |
| weight_kg   | numeric   |      Нет | Вес         |
| waist_cm    | numeric   |      Нет | Талия       |
| hips_cm     | numeric   |      Нет | Бёдра       |
| glutes_cm   | numeric   |      Нет | Ягодицы     |
| thigh_cm    | numeric   |      Нет | Бедро       |
| arm_cm      | numeric   |      Нет | Рука        |
| notes       | text      |      Нет | Заметка     |
| created_at  | timestamp |       Да | default now |
| updated_at  | timestamp |       Да | auto update |

## 10.3 Rules

* `measured_at` обязателен.
* Остальные поля могут быть nullable.
* Не требовать все замеры сразу.

---

# 11. Таблица progress_photos

## 11.1 Purpose

Хранит metadata приватных фото прогресса.

Файлы хранятся в Supabase Storage, таблица хранит ссылки и данные.

## 11.2 Fields

| Field          | Type      | Required | Notes                |
| -------------- | --------- | -------: | -------------------- |
| id             | uuid      |       Да | Primary key          |
| user_id        | uuid      |       Да | FK users.id          |
| photo_type     | text      |       Да | front / side / back  |
| storage_bucket | text      |       Да | e.g. progress-photos |
| storage_path   | text      |       Да | private file path    |
| taken_at       | date      |       Да | дата фото            |
| notes          | text      |      Нет | заметка              |
| is_private     | boolean   |       Да | default true         |
| created_at     | timestamp |       Да | default now          |
| updated_at     | timestamp |       Да | auto update          |

## 11.3 photo_type values

* `front`
* `side`
* `back`

UI labels:

* Спереди
* Сбоку
* Сзади

## 11.4 Privacy rules

* `is_private` всегда true в MVP.
* Никаких public sharing fields.
* Никаких social visibility settings в P0.

---

# 12. Таблица training_schedules

## 12.1 Purpose

Хранит обычное расписание тренировок пользователя.

## 12.2 Fields

| Field                  | Type      | Required | Notes                   |
| ---------------------- | --------- | -------: | ----------------------- |
| id                     | uuid      |       Да | Primary key             |
| user_id                | uuid      |       Да | FK users.id             |
| day_of_week            | integer   |       Да | 1–7                     |
| preferred_time         | time      |      Нет | preferred training time |
| usual_duration_minutes | integer   |       Да | 30 / 45 / 60 / 75 / 90  |
| is_active              | boolean   |       Да | default true            |
| created_at             | timestamp |       Да | default now             |
| updated_at             | timestamp |       Да | auto update             |

## 12.3 day_of_week

Use ISO:

* 1 — Monday;
* 2 — Tuesday;
* 3 — Wednesday;
* 4 — Thursday;
* 5 — Friday;
* 6 — Saturday;
* 7 — Sunday.

UI переводит на русский.

---

# 13. Таблица weekly_plans

## 13.1 Purpose

Хранит план на конкретную неделю.

## 13.2 Fields

| Field                    | Type      | Required | Notes                                 |
| ------------------------ | --------- | -------: | ------------------------------------- |
| id                       | uuid      |       Да | Primary key                           |
| user_id                  | uuid      |       Да | FK users.id                           |
| week_start_date          | date      |       Да | начало недели                         |
| week_end_date            | date      |       Да | конец недели                          |
| status                   | text      |       Да | active / completed / archived         |
| planned_workouts_count   | integer   |       Да | сколько запланировано                 |
| completed_workouts_count | integer   |       Да | default 0                             |
| mini_days_count          | integer   |       Да | default 0                             |
| skipped_workouts_count   | integer   |       Да | default 0                             |
| generated_from           | text      |       Да | onboarding / schedule_update / manual |
| notes                    | text      |      Нет | internal                              |
| created_at               | timestamp |       Да | default now                           |
| updated_at               | timestamp |       Да | auto update                           |

## 13.3 Constraints

* unique `user_id + week_start_date`.

---

# 14. Таблица workout_templates

## 14.1 Purpose

Хранит шаблоны тренировок.

Шаблоны — основа планирования. Система не должна каждый раз выдумывать тренировку с нуля.

## 14.2 Fields

| Field                    | Type      | Required | Notes                                                       |
| ------------------------ | --------- | -------: | ----------------------------------------------------------- |
| id                       | text      |       Да | e.g. lower_glutes_standard                                  |
| workout_type             | text      |       Да | lower_glutes / upper_body / full_body / recovery / mini_day |
| template_level           | text      |       Да | standard / light / short / mini / recovery                  |
| title_ru                 | text      |       Да | Название для UI                                             |
| goal_ru                  | text      |       Да | Цель тренировки                                             |
| default_duration_minutes | integer   |       Да | estimate                                                    |
| intensity_level          | integer   |       Да | 1–5                                                         |
| is_active                | boolean   |       Да | default true                                                |
| created_at               | timestamp |       Да | default now                                                 |
| updated_at               | timestamp |       Да | auto update                                                 |

## 14.3 Example templates

* `lower_glutes_standard`
* `lower_glutes_light`
* `lower_glutes_short_30`
* `upper_body_standard`
* `upper_body_light`
* `full_body_standard`
* `full_body_short`
* `recovery_mobility`
* `mini_day_glute_activation`

---

# 15. Таблица workout_template_exercises

## 15.1 Purpose

Связывает шаблон тренировки с упражнениями.

## 15.2 Fields

| Field            | Type      | Required | Notes                     |
| ---------------- | --------- | -------: | ------------------------- |
| id               | uuid      |       Да | Primary key               |
| template_id      | text      |       Да | FK workout_templates.id   |
| exercise_id      | text      |       Да | FK exercise_library.id    |
| order_index      | integer   |       Да | порядок                   |
| planned_sets     | integer   |       Да | подходы                   |
| rep_min          | integer   |      Нет | минимум повторов          |
| rep_max          | integer   |      Нет | максимум повторов         |
| duration_seconds | integer   |      Нет | для timed exercises       |
| intensity_hint   | text      |      Нет | light / moderate / strong |
| is_optional      | boolean   |       Да | default false             |
| notes_ru         | text      |      Нет | подсказка                 |
| created_at       | timestamp |       Да | default now               |

## 15.3 Notes

Для MVP достаточно подходов и диапазона повторений.

---

# 16. Таблица exercise_library

## 16.1 Purpose

Хранит библиотеку упражнений.

## 16.2 Fields

| Field                     | Type      | Required | Notes                                     |
| ------------------------- | --------- | -------: | ----------------------------------------- |
| id                        | text      |       Да | e.g. hip_thrust                           |
| name_ru                   | text      |       Да | Название в UI                             |
| category                  | text      |       Да | strength / mobility / cardio / activation |
| primary_zones             | jsonb     |       Да | основные зоны                             |
| secondary_zones           | jsonb     |      Нет | дополнительные зоны                       |
| equipment                 | jsonb     |       Да | оборудование                              |
| difficulty_level          | integer   |       Да | 1–5                                       |
| technique_tips_ru         | jsonb     |      Нет | список подсказок                          |
| common_mistakes_ru        | jsonb     |      Нет | список ошибок                             |
| contraindication_notes_ru | text      |      Нет | осторожность                              |
| alternatives              | jsonb     |      Нет | список exercise_id                        |
| is_active                 | boolean   |       Да | default true                              |
| created_at                | timestamp |       Да | default now                               |
| updated_at                | timestamp |       Да | auto update                               |

## 16.3 primary_zones values

Allowed values:

* `legs`
* `glutes`
* `hamstrings`
* `back`
* `arms`
* `shoulders`
* `core`
* `cardio`
* `mobility`

## 16.4 MVP seed examples

Lower / glutes:

* hip thrust;
* glute bridge;
* Romanian deadlift;
* leg press;
* cable kickback;
* hip abduction;
* lying leg curl;
* split squat;
* goblet squat.

Upper body:

* lat pulldown;
* seated row;
* chest-supported row;
* face pull;
* lateral raise;
* shoulder press light;
* biceps curl;
* triceps rope pushdown.

Full body / recovery:

* plank;
* dead bug;
* treadmill walk;
* mobility flow;
* band glute activation.

---

# 17. Таблица user_exercise_preferences

## 17.1 Purpose

Хранит персональные предпочтения пользователя по упражнениям.

## 17.2 Fields

| Field       | Type      | Required | Notes                  |
| ----------- | --------- | -------: | ---------------------- |
| id          | uuid      |       Да | Primary key            |
| user_id     | uuid      |       Да | FK users.id            |
| exercise_id | text      |       Да | FK exercise_library.id |
| likes       | boolean   |      Нет | нравится               |
| dislikes    | boolean   |      Нет | не нравится            |
| works_well  | boolean   |      Нет | работает хорошо        |
| notes       | text      |      Нет | комментарий            |
| created_at  | timestamp |       Да | default now            |
| updated_at  | timestamp |       Да | auto update            |

## 17.3 Constraints

* unique `user_id + exercise_id`.

## 17.4 Rules

* Если `works_well = true`, система может использовать упражнение чаще.
* Если `dislikes = true`, система не должна злоупотреблять упражнением.
* Если техника по упражнению часто низкая, preference не должен заставлять систему повышать нагрузку.

---

# 18. Таблица readiness_checkins

## 18.1 Purpose

Хранит проверку состояния перед тренировкой.

## 18.2 Fields

| Field              | Type      | Required | Notes                                                               |
| ------------------ | --------- | -------: | ------------------------------------------------------------------- |
| id                 | uuid      |       Да | Primary key                                                         |
| user_id            | uuid      |       Да | FK users.id                                                         |
| planned_workout_id | uuid      |      Нет | FK planned_workouts.id                                              |
| energy_level       | integer   |       Да | 1–10                                                                |
| available_minutes  | integer   |       Да | 30 / 45 / 60 / 75 / 90                                              |
| soreness           | jsonb     |       Да | zones + levels                                                      |
| sleep_quality      | text      |       Да | poor / normal / good                                                |
| wellbeing          | jsonb     |       Да | normal / weakness / dizziness / pain etc                            |
| food_status        | text      |       Да | ate_normal / ate_little / did_not_eat                               |
| desired_focus      | text      |       Да | planned / lower_glutes / upper_body / full_body / recovery / custom |
| readiness_level    | text      |       Да | green / yellow / orange / red                                       |
| safety_status      | text      |       Да | safe / caution / blocked                                            |
| reason_codes       | jsonb     |       Да | array                                                               |
| created_at         | timestamp |       Да | default now                                                         |

## 18.3 soreness JSON example

```json id="iwfoyd"
{
  "legs": "none",
  "glutes": "strong",
  "back": "none",
  "arms": "light",
  "shoulders": "none",
  "core": "none"
}
```

## 18.4 wellbeing JSON example

```json id="jylxsq"
{
  "status": "normal",
  "weakness": false,
  "dizziness": false,
  "pain": false,
  "cold_sweat": false,
  "near_fainting": false,
  "notes": null
}
```

---

# 19. Таблица planned_workouts

## 19.1 Purpose

Хранит конкретные запланированные тренировки пользователя.

Это не просто шаблон. Это тренировка, выбранная на конкретный день.

## 19.2 Fields

| Field                    | Type      | Required | Notes                                             |
| ------------------------ | --------- | -------: | ------------------------------------------------- |
| id                       | uuid      |       Да | Primary key                                       |
| user_id                  | uuid      |       Да | FK users.id                                       |
| weekly_plan_id           | uuid      |       Да | FK weekly_plans.id                                |
| scheduled_date           | date      |       Да | дата                                              |
| original_workout_type    | text      |       Да | что было запланировано                            |
| final_workout_type       | text      |      Нет | после адаптации                                   |
| template_id              | text      |      Нет | FK workout_templates.id                           |
| status                   | text      |       Да | planned / completed / rescheduled / skipped / etc |
| planned_duration_minutes | integer   |       Да | план                                              |
| final_duration_minutes   | integer   |      Нет | после check-in                                    |
| readiness_checkin_id     | uuid      |      Нет | FK readiness_checkins.id                          |
| adaptation_action        | text      |      Нет | adaptation action                                 |
| readiness_level          | text      |      Нет | green / yellow / orange / red                     |
| safety_status            | text      |      Нет | safe / caution / blocked                          |
| reason_codes             | jsonb     |      Нет | reasons                                           |
| user_message             | text      |      Нет | explanation shown to user                         |
| rescheduled_from_id      | uuid      |      Нет | self FK                                           |
| created_at               | timestamp |       Да | default now                                       |
| updated_at               | timestamp |       Да | auto update                                       |

## 19.3 Notes

`original_workout_type` сохраняет исходный план.
`final_workout_type` сохраняет итог после адаптации.

Так можно потом анализировать, как часто тренировки менялись.

---

# 20. Таблица planned_workout_exercises

## 20.1 Purpose

Хранит упражнения, выбранные для конкретной запланированной тренировки.

## 20.2 Fields

| Field              | Type      | Required | Notes                        |
| ------------------ | --------- | -------: | ---------------------------- |
| id                 | uuid      |       Да | Primary key                  |
| planned_workout_id | uuid      |       Да | FK planned_workouts.id       |
| exercise_id        | text      |       Да | FK exercise_library.id       |
| order_index        | integer   |       Да | порядок                      |
| planned_sets       | integer   |       Да | подходы                      |
| rep_min            | integer   |      Нет | минимум                      |
| rep_max            | integer   |      Нет | максимум                     |
| planned_weight_kg  | numeric   |      Нет | если система предлагает      |
| intensity_hint     | text      |      Нет | light / moderate / strong    |
| status             | text      |       Да | planned / removed / replaced |
| replacement_for_id | uuid      |      Нет | если замена                  |
| reason_codes       | jsonb     |      Нет | почему выбрано / заменено    |
| notes_ru           | text      |      Нет | подсказка                    |
| created_at         | timestamp |       Да | default now                  |
| updated_at         | timestamp |       Да | auto update                  |

## 20.3 Notes

Нужна отдельная таблица, потому что план после check-in может отличаться от template.

---

# 21. Таблица workout_sessions

## 21.1 Purpose

Хранит факт начатой / выполненной тренировки.

## 21.2 Fields

| Field              | Type      | Required | Notes                               |
| ------------------ | --------- | -------: | ----------------------------------- |
| id                 | uuid      |       Да | Primary key                         |
| user_id            | uuid      |       Да | FK users.id                         |
| planned_workout_id | uuid      |      Нет | FK planned_workouts.id              |
| workout_type       | text      |       Да | final type                          |
| title_ru           | text      |       Да | shown title                         |
| status             | text      |       Да | in_progress / completed / abandoned |
| logging_mode       | text      |       Да | during / after                      |
| started_at         | timestamp |      Нет | старт                               |
| completed_at       | timestamp |      Нет | завершение                          |
| duration_minutes   | integer   |      Нет | фактическая длительность            |
| total_volume       | numeric   |      Нет | sum weight * reps                   |
| user_rating        | text      |      Нет | easy / normal / hard / too_hard     |
| ai_summary         | text      |      Нет | итоговый анализ                     |
| notes              | text      |      Нет | комментарий пользователя            |
| created_at         | timestamp |       Да | default now                         |
| updated_at         | timestamp |       Да | auto update                         |

## 21.3 logging_mode

Allowed values:

* `during`
* `after`

UI labels:

* Во время тренировки
* Заполнить после

---

# 22. Таблица workout_session_exercises

## 22.1 Purpose

Хранит выполнение упражнений внутри конкретной тренировки.

## 22.2 Fields

| Field                       | Type      | Required | Notes                                          |
| --------------------------- | --------- | -------: | ---------------------------------------------- |
| id                          | uuid      |       Да | Primary key                                    |
| workout_session_id          | uuid      |       Да | FK workout_sessions.id                         |
| planned_workout_exercise_id | uuid      |      Нет | FK planned_workout_exercises.id                |
| exercise_id                 | text      |       Да | FK exercise_library.id                         |
| order_index                 | integer   |       Да | порядок                                        |
| status                      | text      |       Да | completed / skipped / replaced / added_by_user |
| skip_reason                 | text      |      Нет | equipment / pain / time / did_not_want / other |
| replaced_by_exercise_id     | text      |      Нет | FK exercise_library.id                         |
| user_notes                  | text      |      Нет | комментарий                                    |
| created_at                  | timestamp |       Да | default now                                    |
| updated_at                  | timestamp |       Да | auto update                                    |

## 22.3 Notes

Эта таблица нужна, чтобы отличать:

* упражнение было в плане;
* упражнение выполнено;
* упражнение пропущено;
* упражнение заменено;
* упражнение добавлено пользователем.

---

# 23. Таблица workout_sets

## 23.1 Purpose

Хранит подходы по упражнениям.

## 23.2 Fields

| Field                       | Type      | Required | Notes                           |
| --------------------------- | --------- | -------: | ------------------------------- |
| id                          | uuid      |       Да | Primary key                     |
| workout_session_id          | uuid      |       Да | FK workout_sessions.id          |
| workout_session_exercise_id | uuid      |       Да | FK workout_session_exercises.id |
| exercise_id                 | text      |       Да | FK exercise_library.id          |
| set_index                   | integer   |       Да | номер подхода                   |
| weight_kg                   | numeric   |      Нет | вес                             |
| reps                        | integer   |      Нет | повторы                         |
| duration_seconds            | integer   |      Нет | для timed exercises             |
| technique_rating            | integer   |      Нет | 1–5                             |
| difficulty_rating           | integer   |      Нет | 1–10                            |
| comment                     | text      |      Нет | комментарий                     |
| is_warmup                   | boolean   |       Да | default false                   |
| created_at                  | timestamp |       Да | default now                     |
| updated_at                  | timestamp |       Да | auto update                     |

## 23.3 Rules

* `weight_kg` может быть null.
* `reps` может быть null для timed exercises.
* `technique_rating` optional, но желательно.
* `difficulty_rating` optional, но желательно.

## 23.4 Volume calculation

Для MVP:

```text id="bb6012"
volume = weight_kg * reps
```

Если weight или reps отсутствуют, подход не входит в volume.

---

# 24. Таблица protein_checkins

## 24.1 Purpose

Хранит белковую проверку после тренировки.

## 24.2 Fields

| Field                 | Type      | Required | Notes                                                 |
| --------------------- | --------- | -------: | ----------------------------------------------------- |
| id                    | uuid      |       Да | Primary key                                           |
| user_id               | uuid      |       Да | FK users.id                                           |
| workout_session_id    | uuid      |       Да | FK workout_sessions.id                                |
| status                | text      |       Да | protein_drink / protein_food / remind_later / skipped |
| checked_at            | timestamp |       Да | when user responded                                   |
| reminder_scheduled_at | timestamp |      Нет | если remind_later                                     |
| reminder_sent_at      | timestamp |      Нет | если отправлено                                       |
| created_at            | timestamp |       Да | default now                                           |
| updated_at            | timestamp |       Да | auto update                                           |

## 24.3 Notes

В MVP не хранить:

* граммы белка;
* калории;
* тип еды;
* БЖУ.

Только простая отметка.

---

# 25. Таблица streaks

## 25.1 Purpose

Хранит streak и регулярность.

## 25.2 Fields

| Field              | Type      | Required | Notes                                                       |
| ------------------ | --------- | -------: | ----------------------------------------------------------- |
| id                 | uuid      |       Да | Primary key                                                 |
| user_id            | uuid      |       Да | FK users.id                                                 |
| streak_type        | text      |       Да | training / weekly_stability / protein / comeback / mini_day |
| current_count      | integer   |       Да | default 0                                                   |
| longest_count      | integer   |       Да | default 0                                                   |
| last_activity_date | date      |      Нет | last update                                                 |
| metadata           | jsonb     |      Нет | details                                                     |
| created_at         | timestamp |       Да | default now                                                 |
| updated_at         | timestamp |       Да | auto update                                                 |

## 25.3 streak_type values

* `training`
* `weekly_stability`
* `protein`
* `comeback`
* `mini_day`

## 25.4 Notes

Не делать один хрупкий streak.

Разные streak-и помогают не ломать мотивацию после одного пропуска.

---

# 26. Таблица achievements

## 26.1 Purpose

Справочник достижений.

## 26.2 Fields

| Field            | Type      | Required | Notes                                      |
| ---------------- | --------- | -------: | ------------------------------------------ |
| id               | text      |       Да | e.g. first_workout                         |
| title_ru         | text      |       Да | название                                   |
| description_ru   | text      |       Да | описание                                   |
| achievement_type | text      |       Да | workout / protein / comeback / consistency |
| condition_key    | text      |       Да | internal condition                         |
| is_active        | boolean   |       Да | default true                               |
| created_at       | timestamp |       Да | default now                                |

## 26.3 MVP achievements

* `first_workout`
* `comeback_after_skip`
* `week_closed`
* `protein_streak`
* `new_best_set`
* `four_week_stability`
* `mini_day_instead_skip`

---

# 27. Таблица user_achievements

## 27.1 Purpose

Хранит достижения пользователя.

## 27.2 Fields

| Field               | Type      | Required | Notes                    |
| ------------------- | --------- | -------: | ------------------------ |
| id                  | uuid      |       Да | Primary key              |
| user_id             | uuid      |       Да | FK users.id              |
| achievement_id      | text      |       Да | FK achievements.id       |
| unlocked_at         | timestamp |       Да | default now              |
| related_entity_type | text      |      Нет | workout / week / protein |
| related_entity_id   | uuid/text |      Нет | optional                 |
| metadata            | jsonb     |      Нет | details                  |
| created_at          | timestamp |       Да | default now              |

## 27.3 Constraints

* unique `user_id + achievement_id` for one-time achievements.
* For repeatable achievements, use metadata or allow multiple records later.

MVP decision:

* achievements are mostly one-time.

---

# 28. Таблица notification_logs

## 28.1 Purpose

Хранит все уведомления Telegram bot.

## 28.2 Fields

| Field               | Type      | Required | Notes                                                        |
| ------------------- | --------- | -------: | ------------------------------------------------------------ |
| id                  | uuid      |       Да | Primary key                                                  |
| user_id             | uuid      |       Да | FK users.id                                                  |
| notification_type   | text      |       Да | training_reminder / protein_reminder / comeback / motivation |
| related_entity_type | text      |      Нет | workout / protein_checkin / weekly_plan                      |
| related_entity_id   | uuid/text |      Нет | optional                                                     |
| message_text        | text      |      Нет | sent text                                                    |
| scheduled_for       | timestamp |      Нет | planned time                                                 |
| sent_at             | timestamp |      Нет | actual send time                                             |
| status              | text      |       Да | scheduled / sent / failed / cancelled                        |
| error_message       | text      |      Нет | failure reason                                               |
| telegram_message_id | text      |      Нет | message id if available                                      |
| created_at          | timestamp |       Да | default now                                                  |
| updated_at          | timestamp |       Да | auto update                                                  |

## 28.3 notification_type values

* `training_reminder`
* `protein_reminder`
* `comeback`
* `motivation`

## 28.4 status values

* `scheduled`
* `sent`
* `failed`
* `cancelled`

---

# 29. Таблица ai_coach_messages

## 29.1 Purpose

Хранит AI-сообщения, контекст и ответы.

## 29.2 Fields

| Field               | Type      | Required | Notes                                                     |
| ------------------- | --------- | -------: | --------------------------------------------------------- |
| id                  | uuid      |       Да | Primary key                                               |
| user_id             | uuid      |       Да | FK users.id                                               |
| message_type        | text      |       Да | explain_plan / explain_adaptation / analyze_workout / etc |
| related_entity_type | text      |      Нет | workout / exercise / protein / week                       |
| related_entity_id   | uuid/text |      Нет | optional                                                  |
| input_context       | jsonb     |       Да | context sent to AI                                        |
| system_decision     | jsonb     |      Нет | rule-based decision                                       |
| response_text       | text      |       Да | final message                                             |
| model               | text      |      Нет | AI model                                                  |
| safety_status       | text      |       Да | safe / blocked / fallback                                 |
| language            | text      |       Да | ru                                                        |
| tokens_used         | integer   |      Нет | optional                                                  |
| fallback_used       | boolean   |       Да | default false                                             |
| created_at          | timestamp |       Да | default now                                               |

## 29.3 message_type values

* `explain_plan`
* `explain_adaptation`
* `analyze_workout`
* `suggest_replacement_text`
* `explain_technique`
* `write_motivation`
* `write_protein_reminder`
* `weekly_progress_summary`

---

# 30. Таблица analytics_events

## 30.1 Purpose

Хранит продуктовые события.

## 30.2 Fields

| Field      | Type      | Required | Notes                         |
| ---------- | --------- | -------: | ----------------------------- |
| id         | uuid      |       Да | Primary key                   |
| user_id    | uuid      |      Нет | nullable for anonymous events |
| session_id | text      |      Нет | client session                |
| event_name | text      |       Да | event                         |
| properties | jsonb     |      Нет | event payload                 |
| created_at | timestamp |       Да | default now                   |

## 30.3 MVP events

Onboarding:

* `onboarding_started`
* `onboarding_step_completed`
* `onboarding_completed`

Planning:

* `weekly_plan_generated`
* `planned_workout_rescheduled`

Workout:

* `workout_started`
* `readiness_checkin_completed`
* `workout_adapted`
* `exercise_logged`
* `set_logged`
* `exercise_skipped`
* `exercise_replaced`
* `workout_completed`

Protein:

* `protein_checkin_completed`
* `protein_reminder_scheduled`
* `protein_reminder_sent`

Progress:

* `measurement_added`
* `progress_photo_added`
* `progress_viewed`

Retention:

* `workout_skipped`
* `comeback_prompt_sent`
* `mini_day_completed`

AI:

* `ai_message_generated`
* `ai_fallback_used`

---

# 31. Storage для фото прогресса

## 31.1 Bucket

Bucket:

```text id="e1z2v9"
progress-photos
```

## 31.2 Storage path convention

```text id="2m2nnm"
progress-photos/{user_id}/{photo_id}_{photo_type}.jpg
```

Example:

```text id="c94dky"
progress-photos/USER_UUID/PHOTO_UUID_front.jpg
```

## 31.3 Privacy

* bucket private;
* access only through authenticated signed URL;
* RLS or storage policy must check user ownership;
* no public sharing in MVP.

## 31.4 Metadata

Photo metadata stored in `progress_photos`.

---

# 32. Индексы

## 32.1 Required indexes

Add indexes for common queries.

### users

* `telegram_user_id`

### user_profiles

* `user_id`

### body_parameters

* `user_id`
* `recorded_at`

### body_measurements

* `user_id`
* `measured_at`

### progress_photos

* `user_id`
* `taken_at`
* `photo_type`

### training_schedules

* `user_id`
* `day_of_week`

### weekly_plans

* `user_id`
* `week_start_date`

### planned_workouts

* `user_id`
* `scheduled_date`
* `weekly_plan_id`
* `status`

### readiness_checkins

* `user_id`
* `planned_workout_id`
* `created_at`

### workout_sessions

* `user_id`
* `planned_workout_id`
* `completed_at`
* `status`

### workout_sets

* `user_id` cannot be direct unless denormalized.
  Recommended query via `workout_session_id`.

Optional denormalization later:

* add `user_id` to `workout_sets` for easier RLS and analytics.

### protein_checkins

* `user_id`
* `workout_session_id`
* `checked_at`

### notification_logs

* `user_id`
* `notification_type`
* `status`
* `scheduled_for`

### ai_coach_messages

* `user_id`
* `message_type`
* `created_at`

### analytics_events

* `user_id`
* `event_name`
* `created_at`

---

# 33. Row Level Security

## 33.1 Main rule

A user can only access rows where:

```text id="osdh1t"
row.user_id = auth.uid()
```

But if Telegram auth is custom, backend should map Telegram identity to internal user and enforce access server-side.

## 33.2 P0 practical decision

Because Telegram mini app auth may be custom:

* API routes should validate Telegram initData;
* backend resolves `user_id`;
* all DB queries use resolved `user_id`;
* client should not be trusted to pass arbitrary `user_id`.

## 33.3 Storage RLS

Progress photos:

* user can upload only into own folder;
* user can read only own files;
* no public bucket access.

## 33.4 Service role

Only server-side jobs can use elevated permissions for:

* sending notifications;
* scheduled reminders;
* maintenance;
* analytics aggregation.

Never expose service role key to frontend.

---

# 34. Seed data для MVP

MVP должен иметь seed data.

## 34.1 Required seed groups

1. Exercise library.
2. Workout templates.
3. Workout template exercises.
4. Achievements.
5. Default motivation messages optional.
6. Default fallback AI messages optional.

## 34.2 Minimum exercise seed

Lower / glutes:

* hip thrust;
* glute bridge;
* Romanian deadlift;
* leg press;
* hip abduction;
* cable kickback;
* lying leg curl.

Upper:

* lat pulldown;
* seated row;
* face pull;
* lateral raise;
* biceps curl;
* triceps rope pushdown.

Full / recovery:

* plank;
* dead bug;
* treadmill walk;
* mobility flow;
* band glute activation.

## 34.3 Minimum workout templates

* lower_glutes_standard;
* lower_glutes_light;
* lower_glutes_short_30;
* upper_body_standard;
* upper_body_light;
* full_body_standard;
* full_body_short_30;
* recovery_mobility;
* mini_day_glute_activation.

---

# 35. Что не хранить в P0

В P0 не хранить:

* калории;
* белки в граммах;
* жиры;
* углеводы;
* детальный дневник питания;
* публичные профили;
* друзей;
* комментарии других пользователей;
* платежи;
* подписки;
* тренерские аккаунты;
* медицинские диагнозы;
* реабилитационные протоколы.

---

# 36. Acceptance criteria

DATABASE_SCHEMA считается готовой, если:

## 36.1 User and profile

* пользователь создаётся через Telegram;
* profile хранит onboarding;
* параметры можно обновлять;
* история веса не теряется.

## 36.2 Planning

* можно создать расписание;
* можно создать weekly plan;
* можно создать planned workouts;
* можно сохранить адаптацию.

## 36.3 Readiness

* check-in сохраняет все ответы;
* readiness_level сохраняется;
* safety_status сохраняется;
* reason_codes сохраняются.

## 36.4 Workout logging

* workout_session создаётся;
* упражнения сессии сохраняются;
* подходи сохраняются;
* пропуски и замены сохраняются;
* общий объём можно рассчитать.

## 36.5 Progress

* замеры сохраняются;
* фото сохраняются приватно;
* история тренировок доступна;
* предпочтения упражнений сохраняются;
* достижения сохраняются.

## 36.6 Protein

* protein_checkin создаётся;
* remind_later создаёт notification log;
* protein streak можно обновить.

## 36.7 AI

* AI context сохраняется;
* AI response сохраняется;
* fallback_used сохраняется;
* safety_status сохраняется.

## 36.8 Telegram notifications

* уведомления логируются;
* ошибки отправки сохраняются;
* scheduled / sent / failed статусы работают.

## 36.9 Privacy and security

* все пользовательские данные связаны с user_id;
* фото приватные;
* пользователь не может получить чужие данные;
* service role не попадает на frontend.

---

# 37. Финальное решение для MVP

В MVP BRATZ использует PostgreSQL / Supabase schema с чёткими доменами:

1. пользователь;
2. профиль;
3. параметры;
4. расписание;
5. недельный план;
6. шаблоны тренировок;
7. упражнения;
8. проверка состояния;
9. planned workout;
10. workout session;
11. workout sets;
12. protein check-in;
13. streak;
14. achievements;
15. notifications;
16. AI messages;
17. analytics.

Схема должна быть достаточно простой для первой версии, но не одноразовой.

Главное правило:

> Даже если BRATZ сейчас только для одного пользователя, база должна вести себя так, будто завтра появится второй.
