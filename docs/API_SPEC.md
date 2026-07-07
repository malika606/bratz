# BRATZ — API Specification

## 1. Цель документа

Этот документ описывает API BRATZ MVP.

API должен связать:

* Telegram bot;
* Telegram mini app;
* backend;
* database;
* training engine;
* AI Coach;
* notification system;
* progress storage.

Главная задача API — поддержать основной цикл продукта:

> onboarding → недельный план → проверка состояния → адаптация → тренировка → логирование → итог → белок → прогресс.

API не должен быть случайным набором endpoints. Он должен отражать продуктовую логику BRATZ.

---

## 2. Архитектурный принцип API

Главный принцип:

> Frontend показывает и отправляет действия. Backend принимает решения.

Frontend не должен самостоятельно:

* решать safety status;
* адаптировать тренировку;
* блокировать или разрешать тяжёлую нагрузку;
* пересчитывать streak как источник истины;
* решать, какие упражнения заменить;
* доверять user_id с клиента;
* генерировать AI-сообщения напрямую.

Backend должен:

* проверять Telegram identity;
* определять user_id;
* сохранять данные;
* запускать training rules;
* создавать planned workouts;
* адаптировать тренировки;
* считать progress;
* создавать notification logs;
* вызывать AI Coach;
* возвращать готовые данные для UI.

---

## 3. Общие правила API

## 3.1 Base URL

Для MVP:

```text id="mj8k66"
https://api.brat-z.app
```

Локально:

```text id="2munbq"
http://localhost:3000/api
```

Если используется Next.js App Router, endpoints могут быть реализованы как:

```text id="fbuxwm"
/api/...
```

## 3.2 API style

Рекомендуемый стиль:

* REST-like endpoints;
* JSON request / response;
* server-side validation;
* typed DTO;
* predictable error format;
* no business logic in frontend.

## 3.3 Content type

Все запросы:

```text id="n9rcd6"
Content-Type: application/json
```

Исключение:

* загрузка фото прогресса может использовать `multipart/form-data` или signed upload URL.

## 3.4 Versioning

Для MVP можно использовать:

```text id="bqqcmt"
/api/v1
```

Если проект маленький, допустимо начать без `/v1`, но лучше заложить версионирование сразу.

Recommended:

```text id="b5ed5h"
/api/v1/users/me
/api/v1/workouts/today
```

## 3.5 Timezone

Пользовательский timezone в MVP:

* хранить в profile optional;
* по умолчанию использовать timezone Telegram / client;
* если недоступно — использовать server default, но явно сохранять.

Все timestamps в базе:

```text id="9yxt8h"
UTC
```

Даты тренировок:

```text id="jqyvx7"
YYYY-MM-DD
```

---

## 4. Auth через Telegram

## 4.1 Основной принцип

Telegram mini app передаёт `initData`.

Backend должен:

1. получить `initData`;
2. проверить подпись Telegram;
3. достать Telegram user;
4. найти или создать internal `user_id`;
5. использовать internal `user_id` во всех запросах.

Frontend не должен сам передавать `user_id` как источник истины.

## 4.2 Auth header

Рекомендуемый вариант:

```text id="ksews5"
Authorization: TelegramInitData <initData>
```

Альтернатива:

```json id="79j0n8"
{
  "telegram_init_data": "..."
}
```

Лучше использовать header, чтобы не дублировать auth в body.

## 4.3 Session endpoint

После проверки Telegram можно выдать app session token.

MVP-варианты:

1. Проверять Telegram initData на каждый запрос.
2. Проверить initData один раз и выдать short-lived JWT.

Для простоты MVP:

* можно начать с проверки initData на каждый защищённый запрос;
* позже добавить JWT session.

## 4.4 Auth failure

Если Telegram auth не прошёл:

HTTP status:

```text id="9l1ip5"
401 Unauthorized
```

Response:

```json id="qxmyrl"
{
  "ok": false,
  "error": {
    "code": "AUTH_INVALID",
    "message": "Не удалось подтвердить Telegram-пользователя.",
    "details": null
  }
}
```

---

## 5. Формат успешного ответа

Все успешные ответы должны иметь единый формат.

```json id="e64pfl"
{
  "ok": true,
  "data": {},
  "meta": {}
}
```

Если meta не нужен:

```json id="o8d730"
{
  "ok": true,
  "data": {}
}
```

Для списков:

```json id="c0pr05"
{
  "ok": true,
  "data": [
    {}
  ],
  "meta": {
    "count": 1
  }
}
```

---

## 6. Формат ошибки

Все ошибки должны иметь единый формат.

```json id="un9b60"
{
  "ok": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Проверь данные и попробуй ещё раз.",
    "details": {
      "field": "energy_level",
      "issue": "must be between 1 and 10"
    }
  }
}
```

## 6.1 Common error codes

| Code             | HTTP | Meaning                              |
| ---------------- | ---: | ------------------------------------ |
| AUTH_REQUIRED    |  401 | Нет auth                             |
| AUTH_INVALID     |  401 | Telegram auth invalid                |
| FORBIDDEN        |  403 | Нет доступа                          |
| NOT_FOUND        |  404 | Сущность не найдена                  |
| VALIDATION_ERROR |  400 | Ошибка в данных                      |
| SAFETY_BLOCKED   |  409 | Действие заблокировано safety rules  |
| CONFLICT         |  409 | Конфликт состояния                   |
| RATE_LIMITED     |  429 | Слишком много запросов               |
| INTERNAL_ERROR   |  500 | Ошибка сервера                       |
| AI_UNAVAILABLE   |  503 | AI недоступен, fallback используется |

---

## 7. Основные сущности API

## 7.1 User

```json id="gf67zm"
{
  "id": "uuid",
  "telegram_user_id": 123456789,
  "telegram_username": "username",
  "display_name": "Малика",
  "onboarding_completed": true,
  "created_at": "2026-07-07T12:00:00Z"
}
```

## 7.2 Profile

```json id="dcy9k7"
{
  "display_name": "Малика",
  "age": 24,
  "goal_body": "balanced_toned_body",
  "experience_level": "occasional",
  "usual_workout_minutes": 60,
  "available_equipment": ["dumbbells", "smith", "machines", "cables"],
  "motivation_style": "standard",
  "track_progress_photos": true,
  "track_measurements": true
}
```

## 7.3 Planned workout

```json id="s62344"
{
  "id": "uuid",
  "scheduled_date": "2026-07-08",
  "original_workout_type": "lower_glutes",
  "final_workout_type": "lower_glutes",
  "status": "planned",
  "planned_duration_minutes": 60,
  "final_duration_minutes": null,
  "readiness_level": null,
  "safety_status": null,
  "adaptation_action": null,
  "reason_codes": []
}
```

## 7.4 Readiness check-in

```json id="yvcr0x"
{
  "energy_level": 6,
  "available_minutes": 45,
  "soreness": {
    "legs": "light",
    "glutes": "strong",
    "back": "none",
    "arms": "none",
    "shoulders": "none",
    "core": "none"
  },
  "sleep_quality": "normal",
  "wellbeing": {
    "status": "normal",
    "weakness": false,
    "dizziness": false,
    "pain": false,
    "cold_sweat": false,
    "near_fainting": false
  },
  "food_status": "ate_little",
  "desired_focus": "lower_glutes"
}
```

---

# 8. Auth / current user endpoints

## 8.1 POST /api/v1/auth/telegram

Проверяет Telegram initData и создаёт пользователя, если его ещё нет.

### Request

```json id="2t6pkq"
{
  "telegram_init_data": "query_id=..."
}
```

### Response

```json id="1lo59j"
{
  "ok": true,
  "data": {
    "user": {
      "id": "uuid",
      "telegram_user_id": 123456789,
      "telegram_username": "username",
      "display_name": "Малика",
      "onboarding_completed": false
    },
    "session": {
      "token": "optional-jwt-token",
      "expires_at": "2026-07-07T14:00:00Z"
    }
  }
}
```

MVP note:

* если JWT не используется, `session` можно не возвращать.

---

## 8.2 GET /api/v1/users/me

Возвращает текущего пользователя и базовый profile state.

### Response

```json id="ip3q7w"
{
  "ok": true,
  "data": {
    "user": {
      "id": "uuid",
      "telegram_user_id": 123456789,
      "telegram_username": "username",
      "display_name": "Малика",
      "onboarding_completed": true
    },
    "profile": {
      "goal_body": "balanced_toned_body",
      "experience_level": "occasional",
      "motivation_style": "standard"
    }
  }
}
```

---

# 9. Onboarding endpoints

## 9.1 GET /api/v1/onboarding/status

Показывает, завершён ли onboarding.

### Response

```json id="8dgdz7"
{
  "ok": true,
  "data": {
    "completed": false,
    "current_step": "basic_parameters",
    "missing_fields": ["age", "height_cm", "weight_kg", "training_days"]
  }
}
```

---

## 9.2 POST /api/v1/onboarding/complete

Сохраняет onboarding целиком.

### Request

```json id="az9507"
{
  "display_name": "Малика",
  "age": 24,
  "height_cm": 165,
  "weight_kg": 55,
  "goal_body": "balanced_toned_body",
  "experience_level": "occasional",
  "training_days": [1, 3, 5],
  "usual_workout_minutes": 60,
  "available_equipment": ["dumbbells", "smith", "machines", "cables"],
  "limitations": {
    "knees": false,
    "lower_back": false,
    "shoulders": false,
    "neck": false,
    "wrists": false,
    "other": null
  },
  "safety_history": {
    "weakness_dizziness_cold_sweat": "rarely"
  },
  "outside_activity_level": "medium",
  "dairy_protein_tolerance": "ok",
  "drinks_protein_after_workout": true,
  "track_progress_photos": true,
  "track_measurements": true,
  "motivation_style": "standard"
}
```

### Response

```json id="n1398s"
{
  "ok": true,
  "data": {
    "profile": {
      "display_name": "Малика",
      "onboarding_completed": true
    },
    "weekly_plan": {
      "id": "uuid",
      "week_start_date": "2026-07-06",
      "planned_workouts_count": 3
    },
    "next_workout": {
      "id": "uuid",
      "scheduled_date": "2026-07-08",
      "original_workout_type": "lower_glutes",
      "status": "planned"
    }
  }
}
```

### Backend actions

Backend должен:

1. создать / обновить user_profile;
2. создать body_parameters;
3. создать training_schedules;
4. создать weekly_plan;
5. создать planned_workouts;
6. вернуть следующий workout.

---

# 10. Profile / settings endpoints

## 10.1 GET /api/v1/profile

Возвращает профиль пользователя.

### Response

```json id="vjdb75"
{
  "ok": true,
  "data": {
    "display_name": "Малика",
    "age": 24,
    "goal_body": "balanced_toned_body",
    "experience_level": "occasional",
    "usual_workout_minutes": 60,
    "available_equipment": ["dumbbells", "smith", "machines", "cables"],
    "limitations": {},
    "safety_history": {},
    "motivation_style": "standard",
    "track_progress_photos": true,
    "track_measurements": true
  }
}
```

---

## 10.2 PATCH /api/v1/profile

Обновляет профиль.

### Request

```json id="cu366z"
{
  "display_name": "Малика",
  "usual_workout_minutes": 75,
  "motivation_style": "harder",
  "available_equipment": ["dumbbells", "machines", "cables"]
}
```

### Response

```json id="93tv3s"
{
  "ok": true,
  "data": {
    "profile": {
      "display_name": "Малика",
      "usual_workout_minutes": 75,
      "motivation_style": "harder"
    }
  }
}
```

### Rules

* Если меняется расписание — использовать schedule endpoints.
* Если меняется вес — использовать body parameters / measurements endpoints.
* Не перетирать историю прогресса.

---

# 11. Body parameters endpoints

## 11.1 GET /api/v1/body/parameters/latest

Возвращает последние параметры.

### Response

```json id="alum1n"
{
  "ok": true,
  "data": {
    "height_cm": 165,
    "weight_kg": 55,
    "recorded_at": "2026-07-07T12:00:00Z",
    "source": "onboarding"
  }
}
```

---

## 11.2 POST /api/v1/body/parameters

Добавляет новую запись параметров.

### Request

```json id="owule7"
{
  "height_cm": 165,
  "weight_kg": 54.5,
  "source": "settings",
  "notes": "Обновила вес"
}
```

### Response

```json id="wikdkz"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "height_cm": 165,
    "weight_kg": 54.5,
    "recorded_at": "2026-07-07T12:30:00Z"
  }
}
```

---

# 12. Measurements endpoints

## 12.1 GET /api/v1/measurements

Возвращает историю замеров.

### Query params

```text id="3xisov"
?limit=20
```

### Response

```json id="cowq2c"
{
  "ok": true,
  "data": [
    {
      "id": "uuid",
      "measured_at": "2026-07-07",
      "weight_kg": 54.5,
      "waist_cm": 66,
      "hips_cm": 92,
      "glutes_cm": 94,
      "thigh_cm": 52,
      "arm_cm": 26,
      "notes": null
    }
  ]
}
```

---

## 12.2 POST /api/v1/measurements

Создаёт новый замер.

### Request

```json id="7hyhab"
{
  "measured_at": "2026-07-07",
  "weight_kg": 54.5,
  "waist_cm": 66,
  "hips_cm": 92,
  "glutes_cm": 94,
  "thigh_cm": 52,
  "arm_cm": 26,
  "notes": "Первый замер"
}
```

### Response

```json id="ke8xwz"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "measured_at": "2026-07-07"
  }
}
```

---

## 12.3 DELETE /api/v1/measurements/:measurementId

Удаляет замер пользователя.

### Response

```json id="jg83nn"
{
  "ok": true,
  "data": {
    "deleted": true
  }
}
```

---

# 13. Progress photos endpoints

## 13.1 GET /api/v1/progress-photos

Возвращает список фото metadata.

### Response

```json id="iiyha9"
{
  "ok": true,
  "data": [
    {
      "id": "uuid",
      "photo_type": "front",
      "taken_at": "2026-07-07",
      "notes": "Первое фото",
      "signed_url": "temporary-signed-url",
      "expires_at": "2026-07-07T13:00:00Z"
    }
  ]
}
```

## 13.2 POST /api/v1/progress-photos/upload-url

Создаёт signed upload URL.

### Request

```json id="6zyl87"
{
  "photo_type": "front",
  "file_extension": "jpg"
}
```

### Response

```json id="4k0abd"
{
  "ok": true,
  "data": {
    "photo_id": "uuid",
    "upload_url": "signed-upload-url",
    "storage_path": "progress-photos/user_uuid/photo_uuid_front.jpg"
  }
}
```

---

## 13.3 POST /api/v1/progress-photos

Сохраняет metadata после загрузки.

### Request

```json id="ngz8xz"
{
  "photo_id": "uuid",
  "photo_type": "front",
  "storage_path": "progress-photos/user_uuid/photo_uuid_front.jpg",
  "taken_at": "2026-07-07",
  "notes": "Первое фото"
}
```

### Response

```json id="w1mfu5"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "photo_type": "front",
    "taken_at": "2026-07-07"
  }
}
```

---

## 13.4 DELETE /api/v1/progress-photos/:photoId

Удаляет фото metadata и файл из storage.

### Response

```json id="xszmag"
{
  "ok": true,
  "data": {
    "deleted": true
  }
}
```

---

# 14. Training schedule endpoints

## 14.1 GET /api/v1/training-schedule

Возвращает активное расписание пользователя.

### Response

```json id="9gwl59"
{
  "ok": true,
  "data": [
    {
      "id": "uuid",
      "day_of_week": 1,
      "preferred_time": "18:00",
      "usual_duration_minutes": 60,
      "is_active": true
    },
    {
      "id": "uuid",
      "day_of_week": 3,
      "preferred_time": "18:00",
      "usual_duration_minutes": 60,
      "is_active": true
    }
  ]
}
```

---

## 14.2 PUT /api/v1/training-schedule

Заменяет активное расписание.

### Request

```json id="tpyx8x"
{
  "days": [
    {
      "day_of_week": 1,
      "preferred_time": "18:00",
      "usual_duration_minutes": 60
    },
    {
      "day_of_week": 3,
      "preferred_time": "18:00",
      "usual_duration_minutes": 60
    },
    {
      "day_of_week": 5,
      "preferred_time": "18:00",
      "usual_duration_minutes": 60
    }
  ],
  "apply_to_current_week": true
}
```

### Response

```json id="oxt3js"
{
  "ok": true,
  "data": {
    "schedule_updated": true,
    "weekly_plan_updated": true,
    "weekly_plan_id": "uuid"
  }
}
```

### Rules

* minimum recommended: 2 days;
* if 1 day selected, allow but return warning;
* if `apply_to_current_week = true`, regenerate future planned workouts for current week.

---

# 15. Weekly plan endpoints

## 15.1 GET /api/v1/weekly-plans/current

Возвращает текущий недельный план.

### Response

```json id="0yixse"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "week_start_date": "2026-07-06",
    "week_end_date": "2026-07-12",
    "status": "active",
    "planned_workouts_count": 3,
    "completed_workouts_count": 1,
    "mini_days_count": 0,
    "skipped_workouts_count": 0,
    "workouts": [
      {
        "id": "uuid",
        "scheduled_date": "2026-07-08",
        "original_workout_type": "lower_glutes",
        "final_workout_type": null,
        "status": "planned",
        "planned_duration_minutes": 60
      }
    ]
  }
}
```

---

## 15.2 POST /api/v1/weekly-plans/generate

Создаёт или пересобирает план на неделю.

### Request

```json id="p6xaxz"
{
  "week_start_date": "2026-07-06",
  "source": "manual",
  "overwrite_future_workouts": true
}
```

### Response

```json id="u9neot"
{
  "ok": true,
  "data": {
    "weekly_plan": {
      "id": "uuid",
      "week_start_date": "2026-07-06",
      "planned_workouts_count": 3
    },
    "workouts": [
      {
        "id": "uuid",
        "scheduled_date": "2026-07-08",
        "original_workout_type": "lower_glutes",
        "status": "planned"
      }
    ]
  }
}
```

### Backend actions

* read training schedule;
* apply planning rules;
* create weekly_plan;
* create planned_workouts;
* avoid heavy lower body back-to-back.

---

## 15.3 GET /api/v1/weekly-plans/:weeklyPlanId

Возвращает конкретную неделю.

---

# 16. Planned workout endpoints

## 16.1 GET /api/v1/workouts/today

Возвращает сегодняшнюю тренировку или ближайший action.

### Response if workout exists

```json id="7g9in6"
{
  "ok": true,
  "data": {
    "state": "planned_workout_found",
    "workout": {
      "id": "uuid",
      "scheduled_date": "2026-07-07",
      "original_workout_type": "upper_body",
      "status": "planned",
      "planned_duration_minutes": 60
    },
    "primary_action": "start_readiness_checkin"
  }
}
```

### Response if no workout today

```json id="3t9b9s"
{
  "ok": true,
  "data": {
    "state": "no_workout_today",
    "next_workout": {
      "id": "uuid",
      "scheduled_date": "2026-07-09",
      "original_workout_type": "lower_glutes"
    },
    "primary_action": "view_weekly_plan"
  }
}
```

---

## 16.2 GET /api/v1/planned-workouts/:plannedWorkoutId

Возвращает planned workout с упражнениями, если они уже выбраны.

### Response

```json id="bforrr"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "scheduled_date": "2026-07-07",
    "original_workout_type": "lower_glutes",
    "final_workout_type": "lower_glutes",
    "status": "planned",
    "planned_duration_minutes": 60,
    "final_duration_minutes": 45,
    "adaptation_action": "reduce_intensity",
    "readiness_level": "orange",
    "safety_status": "caution",
    "reason_codes": ["underfed", "soreness_glutes"],
    "user_message": "Можно поработать на ягодицы, но без геройства.",
    "exercises": [
      {
        "id": "uuid",
        "exercise_id": "hip_thrust",
        "name_ru": "Ягодичный мост / hip thrust",
        "order_index": 1,
        "planned_sets": 3,
        "rep_min": 10,
        "rep_max": 12,
        "intensity_hint": "moderate"
      }
    ]
  }
}
```

---

## 16.3 PATCH /api/v1/planned-workouts/:plannedWorkoutId/reschedule

Переносит тренировку.

### Request

```json id="v5cb90"
{
  "new_date": "2026-07-09"
}
```

### Response

```json id="54zq5w"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "scheduled_date": "2026-07-09",
    "status": "rescheduled"
  }
}
```

---

## 16.4 PATCH /api/v1/planned-workouts/:plannedWorkoutId/skip

Отмечает тренировку как пропущенную.

### Request

```json id="vxuydl"
{
  "reason": "not_today"
}
```

### Response

```json id="n0ccv5"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "status": "skipped",
    "comeback_available": true
  }
}
```

---

# 17. Readiness check-in endpoints

## 17.1 POST /api/v1/readiness-checkins

Создаёт проверку состояния и возвращает preliminary decision.

### Request

```json id="cd81mg"
{
  "planned_workout_id": "uuid",
  "energy_level": 5,
  "available_minutes": 45,
  "soreness": {
    "legs": "light",
    "glutes": "strong",
    "back": "none",
    "arms": "none",
    "shoulders": "none",
    "core": "none"
  },
  "sleep_quality": "poor",
  "wellbeing": {
    "status": "normal",
    "weakness": false,
    "dizziness": false,
    "pain": false,
    "cold_sweat": false,
    "near_fainting": false
  },
  "food_status": "ate_little",
  "desired_focus": "lower_glutes"
}
```

### Response

```json id="q2m16z"
{
  "ok": true,
  "data": {
    "readiness_checkin": {
      "id": "uuid",
      "readiness_level": "orange",
      "safety_status": "caution",
      "reason_codes": ["poor_sleep", "underfed", "soreness_glutes"]
    },
    "recommended_action": "adapt_workout",
    "blocked_workout_types": ["heavy_lower"],
    "allowed_workout_types": ["upper_body", "recovery", "mini_day", "lower_glutes_light"]
  }
}
```

### Backend actions

* validate input;
* run readiness decision model;
* save check-in;
* return readiness decision.

---

## 17.2 GET /api/v1/readiness-checkins/:checkinId

Возвращает конкретный check-in.

---

# 18. Workout adaptation endpoints

## 18.1 POST /api/v1/planned-workouts/:plannedWorkoutId/adapt

Адаптирует тренировку после readiness check-in.

### Request

```json id="3ah2p8"
{
  "readiness_checkin_id": "uuid"
}
```

### Response

```json id="ijh0s0"
{
  "ok": true,
  "data": {
    "planned_workout": {
      "id": "uuid",
      "original_workout_type": "lower_glutes",
      "final_workout_type": "lower_glutes",
      "adaptation_action": "reduce_intensity",
      "readiness_level": "orange",
      "safety_status": "caution",
      "reason_codes": ["poor_sleep", "underfed", "soreness_glutes"],
      "final_duration_minutes": 45,
      "user_message": "Можно поработать на ягодицы, но без геройства. Сегодня больше контроля, меньше тяжёлых тяг и приседаний."
    },
    "exercises": [
      {
        "id": "uuid",
        "exercise_id": "glute_bridge",
        "name_ru": "Ягодичный мост",
        "planned_sets": 3,
        "rep_min": 10,
        "rep_max": 12,
        "intensity_hint": "moderate",
        "notes_ru": "Контроль в верхней точке, без прогиба поясницы."
      }
    ],
    "ai_message": {
      "id": "uuid",
      "message": "План облегчён: энергии мало и ягодицы уже забиты. Делаем умный вариант — меньше тяжёлых тяг, больше контроля."
    }
  }
}
```

### Backend actions

1. load planned workout;
2. load readiness check-in;
3. run training rules;
4. select template;
5. select exercises;
6. save planned_workout updates;
7. save planned_workout_exercises;
8. call AI explain_adaptation optional;
9. return full plan.

---

## 18.2 Safety blocked response

If heavy training blocked:

HTTP status may still be 200 if a safe alternative is returned.

```json id="9y7y93"
{
  "ok": true,
  "data": {
    "planned_workout": {
      "id": "uuid",
      "original_workout_type": "lower_glutes",
      "final_workout_type": "recovery",
      "adaptation_action": "block_heavy_training",
      "safety_status": "blocked",
      "reason_codes": ["dizziness_reported", "heavy_lower_blocked"]
    },
    "blocked_workout_types": ["heavy_lower", "heavy_full_body"],
    "safe_options": ["recovery", "mini_day", "reschedule"],
    "user_message": "Сегодня тяжёлую нижнюю тренировку не ставим. Сигналы тела не игнорируем — выбираем восстановление или перенос."
  }
}
```

---

# 19. Workout session endpoints

## 19.1 POST /api/v1/workout-sessions

Создаёт workout session.

### Request

```json id="ls4j3a"
{
  "planned_workout_id": "uuid",
  "logging_mode": "during"
}
```

### Response

```json id="pykx1a"
{
  "ok": true,
  "data": {
    "session": {
      "id": "uuid",
      "planned_workout_id": "uuid",
      "workout_type": "lower_glutes",
      "title_ru": "Ягодицы легче",
      "status": "in_progress",
      "logging_mode": "during",
      "started_at": "2026-07-07T12:00:00Z"
    },
    "exercises": [
      {
        "id": "uuid",
        "exercise_id": "glute_bridge",
        "name_ru": "Ягодичный мост",
        "order_index": 1,
        "status": "planned",
        "planned_sets": 3,
        "rep_min": 10,
        "rep_max": 12
      }
    ]
  }
}
```

### Backend actions

* create workout_session;
* create workout_session_exercises from planned_workout_exercises;
* set planned_workout status to `in_progress`.

---

## 19.2 GET /api/v1/workout-sessions/:sessionId

Возвращает workout session, упражнения и подходы.

---

## 19.3 PATCH /api/v1/workout-sessions/:sessionId/complete

Завершает тренировку.

### Request

```json id="pkna88"
{
  "duration_minutes": 58,
  "user_rating": "normal",
  "notes": "Нормально зашла тренировка"
}
```

### Response

```json id="d5f7sz"
{
  "ok": true,
  "data": {
    "session": {
      "id": "uuid",
      "status": "completed",
      "completed_at": "2026-07-07T13:00:00Z",
      "duration_minutes": 58,
      "total_volume": 5420,
      "user_rating": "normal"
    },
    "summary": {
      "completed_exercises_count": 5,
      "skipped_exercises_count": 1,
      "replaced_exercises_count": 0,
      "achievement_unlocked": ["first_workout"]
    },
    "ai_summary": {
      "message": "Тренировка закрыта хорошо: основные упражнения выполнены, сложность рабочая. В следующий раз не спешим повышать вес, если техника проседает."
    },
    "next_action": "protein_checkin"
  }
}
```

### Backend actions

* calculate total volume;
* complete session;
* update planned workout;
* update weekly plan;
* update streaks;
* check achievements;
* call AI analyze_workout optional;
* return summary.

---

## 19.4 PATCH /api/v1/workout-sessions/:sessionId/abandon

Завершает тренировку как abandoned.

### Request

```json id="06nx7m"
{
  "reason": "felt_unwell"
}
```

### Response

```json id="dpv946"
{
  "ok": true,
  "data": {
    "session": {
      "id": "uuid",
      "status": "abandoned"
    },
    "safe_message": "Тренировка остановлена. Если самочувствие просело, это правильное решение."
  }
}
```

---

# 20. Workout exercise endpoints

## 20.1 PATCH /api/v1/workout-session-exercises/:sessionExerciseId/skip

Пропускает упражнение.

### Request

```json id="kx3yty"
{
  "skip_reason": "time",
  "user_notes": "Не успела"
}
```

### Response

```json id="0w5wuh"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "status": "skipped",
    "skip_reason": "time"
  }
}
```

---

## 20.2 PATCH /api/v1/workout-session-exercises/:sessionExerciseId/replace

Заменяет упражнение.

### Request

```json id="2l3d8c"
{
  "replacement_exercise_id": "lying_leg_curl",
  "reason": "back_discomfort"
}
```

### Response

```json id="qro3l6"
{
  "ok": true,
  "data": {
    "original": {
      "exercise_id": "romanian_deadlift",
      "status": "replaced"
    },
    "replacement": {
      "id": "uuid",
      "exercise_id": "lying_leg_curl",
      "name_ru": "Сгибание ног лёжа",
      "status": "added_by_user"
    },
    "ai_message": {
      "message": "Заменяем тягу на сгибание ног. Заднюю поверхность бедра нагрузим, а спину сегодня не просим о подвигах."
    }
  }
}
```

---

## 20.3 POST /api/v1/workout-sessions/:sessionId/exercises

Добавляет упражнение пользователем.

### Request

```json id="po70ts"
{
  "exercise_id": "hip_abduction",
  "order_index": 6
}
```

### Response

```json id="x1luxv"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "exercise_id": "hip_abduction",
    "name_ru": "Отведение бедра",
    "status": "added_by_user"
  }
}
```

---

# 21. Workout sets endpoints

## 21.1 POST /api/v1/workout-sets

Создаёт подход.

### Request

```json id="49rnjj"
{
  "workout_session_id": "uuid",
  "workout_session_exercise_id": "uuid",
  "exercise_id": "hip_thrust",
  "set_index": 1,
  "weight_kg": 40,
  "reps": 12,
  "technique_rating": 4,
  "difficulty_rating": 7,
  "comment": "Нормально",
  "is_warmup": false
}
```

### Response

```json id="oikm2v"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "set_index": 1,
    "weight_kg": 40,
    "reps": 12,
    "technique_rating": 4,
    "difficulty_rating": 7,
    "volume": 480
  }
}
```

---

## 21.2 PATCH /api/v1/workout-sets/:setId

Обновляет подход.

### Request

```json id="00g87v"
{
  "weight_kg": 42.5,
  "reps": 10,
  "technique_rating": 4,
  "difficulty_rating": 8
}
```

### Response

```json id="fq6tiw"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "weight_kg": 42.5,
    "reps": 10,
    "volume": 425
  }
}
```

---

## 21.3 DELETE /api/v1/workout-sets/:setId

Удаляет подход.

### Response

```json id="mouzp1"
{
  "ok": true,
  "data": {
    "deleted": true
  }
}
```

---

## 21.4 GET /api/v1/exercises/:exerciseId/last-sets

Возвращает последние подходы по упражнению.

### Query params

```text id="c7xglm"
?limit=3
```

### Response

```json id="ve7ikf"
{
  "ok": true,
  "data": [
    {
      "workout_date": "2026-07-01",
      "weight_kg": 40,
      "reps": 12,
      "technique_rating": 4,
      "difficulty_rating": 7
    }
  ]
}
```

---

# 22. Protein check-in endpoints

## 22.1 POST /api/v1/protein-checkins

Создаёт белковую отметку.

### Request

```json id="n1079m"
{
  "workout_session_id": "uuid",
  "status": "protein_drink"
}
```

### Response

```json id="8l80hy"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "status": "protein_drink",
    "checked_at": "2026-07-07T13:20:00Z",
    "protein_streak": {
      "current_count": 3,
      "longest_count": 3
    },
    "message": "Отлично. Мышцы получили материал, BRATZ получил галочку. Все при деле."
  }
}
```

---

## 22.2 POST /api/v1/protein-checkins/remind-later

Создаёт protein check-in со статусом remind_later и notification log.

### Request

```json id="5dp6sd"
{
  "workout_session_id": "uuid",
  "remind_in_minutes": 60
}
```

### Response

```json id="qm2lzv"
{
  "ok": true,
  "data": {
    "protein_checkin": {
      "id": "uuid",
      "status": "remind_later",
      "reminder_scheduled_at": "2026-07-07T14:20:00Z"
    },
    "notification": {
      "id": "uuid",
      "status": "scheduled",
      "notification_type": "protein_reminder"
    }
  }
}
```

---

## 22.3 PATCH /api/v1/protein-checkins/:proteinCheckinId

Обновляет статус после напоминания.

### Request

```json id="c16t6u"
{
  "status": "protein_food"
}
```

### Response

```json id="lerpsx"
{
  "ok": true,
  "data": {
    "id": "uuid",
    "status": "protein_food",
    "checked_at": "2026-07-07T14:10:00Z"
  }
}
```

---

# 23. Progress endpoints

## 23.1 GET /api/v1/progress/overview

Возвращает общий progress overview.

### Response

```json id="x5stcb"
{
  "ok": true,
  "data": {
    "week": {
      "planned": 3,
      "completed": 2,
      "mini_days": 1,
      "skipped": 0
    },
    "streaks": {
      "training": {
        "current_count": 2,
        "longest_count": 5
      },
      "protein": {
        "current_count": 3,
        "longest_count": 3
      },
      "mini_day": {
        "current_count": 1,
        "longest_count": 2
      }
    },
    "last_workout": {
      "id": "uuid",
      "completed_at": "2026-07-07T13:00:00Z",
      "workout_type": "upper_body",
      "title_ru": "Верх тела"
    },
    "latest_measurement": {
      "measured_at": "2026-07-07",
      "weight_kg": 54.5,
      "waist_cm": 66
    }
  }
}
```

---

## 23.2 GET /api/v1/progress/calendar

Возвращает календарь тренировок.

### Query params

```text id="x65kvn"
?from=2026-07-01&to=2026-07-31
```

### Response

```json id="zdyhep"
{
  "ok": true,
  "data": [
    {
      "date": "2026-07-07",
      "state": "completed",
      "workout_type": "upper_body",
      "workout_session_id": "uuid"
    },
    {
      "date": "2026-07-09",
      "state": "planned",
      "workout_type": "lower_glutes",
      "planned_workout_id": "uuid"
    }
  ]
}
```

---

## 23.3 GET /api/v1/progress/exercises

Возвращает прогресс по упражнениям.

### Response

```json id="vv7q8x"
{
  "ok": true,
  "data": [
    {
      "exercise_id": "hip_thrust",
      "name_ru": "Ягодичный мост / hip thrust",
      "last_weight_kg": 40,
      "last_reps": 12,
      "best_weight_kg": 45,
      "best_volume": 540,
      "average_technique": 4,
      "average_difficulty": 7
    }
  ]
}
```

---

## 23.4 GET /api/v1/progress/weekly-summary

Возвращает недельный вывод.

### Query params

```text id="7lp2o7"
?week_start_date=2026-07-06
```

### Response

```json id="4x0xlk"
{
  "ok": true,
  "data": {
    "week_start_date": "2026-07-06",
    "planned": 3,
    "completed": 2,
    "mini_days": 1,
    "skipped": 0,
    "protein_checkins": 2,
    "ai_summary": "Неделя закрыта на 2 из 3 тренировок плюс мини-день. Это уже стабильность, а не случайный всплеск энтузиазма."
  }
}
```

---

# 24. Exercise library endpoints

## 24.1 GET /api/v1/exercises

Возвращает библиотеку упражнений.

### Query params

```text id="lthc9p"
?zone=glutes&equipment=machines
```

### Response

```json id="gzfgal"
{
  "ok": true,
  "data": [
    {
      "id": "hip_thrust",
      "name_ru": "Ягодичный мост / hip thrust",
      "category": "strength",
      "primary_zones": ["glutes"],
      "secondary_zones": ["hamstrings"],
      "equipment": ["barbell", "smith", "machine"],
      "difficulty_level": 3,
      "technique_tips_ru": [
        "Держи рёбра собранными.",
        "Толкай пол пятками.",
        "Не прогибай поясницу в верхней точке."
      ]
    }
  ]
}
```

---

## 24.2 GET /api/v1/exercises/:exerciseId

Возвращает упражнение детально.

---

## 24.3 GET /api/v1/exercises/:exerciseId/alternatives

Возвращает альтернативы упражнения.

### Query params

```text id="ydv4tg"
?reason=equipment
```

### Response

```json id="8vh9aj"
{
  "ok": true,
  "data": [
    {
      "id": "glute_bridge",
      "name_ru": "Ягодичный мост",
      "primary_zones": ["glutes"],
      "equipment": ["bodyweight", "dumbbell"],
      "reason": "Похожая зона, проще по оборудованию."
    }
  ]
}
```

---

# 25. Exercise preferences endpoints

## 25.1 GET /api/v1/exercise-preferences

Возвращает предпочтения пользователя.

### Response

```json id="w74t2p"
{
  "ok": true,
  "data": [
    {
      "exercise_id": "hip_thrust",
      "likes": true,
      "dislikes": false,
      "works_well": true,
      "notes": "Хорошо чувствую ягодицы"
    }
  ]
}
```

---

## 25.2 PUT /api/v1/exercise-preferences/:exerciseId

Создаёт или обновляет preference.

### Request

```json id="kzif9m"
{
  "likes": true,
  "dislikes": false,
  "works_well": true,
  "notes": "Хорошо чувствую ягодицы"
}
```

### Response

```json id="077x5d"
{
  "ok": true,
  "data": {
    "exercise_id": "hip_thrust",
    "likes": true,
    "dislikes": false,
    "works_well": true
  }
}
```

---

# 26. Achievements endpoints

## 26.1 GET /api/v1/achievements

Возвращает достижения пользователя.

### Response

```json id="gpptfu"
{
  "ok": true,
  "data": [
    {
      "achievement_id": "first_workout",
      "title_ru": "Первая тренировка",
      "description_ru": "Ты закрыла первую тренировку в BRATZ.",
      "unlocked_at": "2026-07-07T13:00:00Z"
    }
  ]
}
```

---

# 27. Notification endpoints

## 27.1 GET /api/v1/notifications

Возвращает notification logs.

### Query params

```text id="2d2fhp"
?limit=20
```

### Response

```json id="cwwvjq"
{
  "ok": true,
  "data": [
    {
      "id": "uuid",
      "notification_type": "training_reminder",
      "status": "sent",
      "scheduled_for": "2026-07-07T09:00:00Z",
      "sent_at": "2026-07-07T09:00:05Z"
    }
  ]
}
```

---

## 27.2 PATCH /api/v1/notification-settings

Обновляет настройки уведомлений.

### Request

```json id="oomel5"
{
  "training_reminders_enabled": true,
  "protein_reminders_enabled": true,
  "comeback_reminders_enabled": true,
  "preferred_training_reminder_time": "10:00"
}
```

### Response

```json id="m47eow"
{
  "ok": true,
  "data": {
    "training_reminders_enabled": true,
    "protein_reminders_enabled": true,
    "comeback_reminders_enabled": true
  }
}
```

MVP note:

* если отдельной таблицы notification settings нет, можно хранить настройки в `user_profiles` или отдельной таблице позже.

---

# 28. AI Coach endpoints

## 28.1 POST /api/v1/ai/explain-plan

Генерирует объяснение плана.

### Request

```json id="x8ok8t"
{
  "planned_workout_id": "uuid"
}
```

### Response

```json id="njrigx"
{
  "ok": true,
  "data": {
    "message_id": "uuid",
    "message": "Сегодня верх тела: спина, руки и осанка. Это балансирует нижние тренировки и помогает телу выглядеть собраннее.",
    "fallback_used": false
  }
}
```

---

## 28.2 POST /api/v1/ai/explain-adaptation

Генерирует объяснение адаптации.

### Request

```json id="gwhk3i"
{
  "planned_workout_id": "uuid",
  "readiness_checkin_id": "uuid"
}
```

### Response

```json id="08s011"
{
  "ok": true,
  "data": {
    "message_id": "uuid",
    "message": "План облегчён: энергии мало и еды было недостаточно, поэтому тяжёлые ноги сегодня не ставим. Делаем безопасный вариант и сохраняем ритм.",
    "fallback_used": false
  }
}
```

---

## 28.3 POST /api/v1/ai/analyze-workout

Генерирует анализ тренировки.

### Request

```json id="bq00qq"
{
  "workout_session_id": "uuid"
}
```

### Response

```json id="l1fe6b"
{
  "ok": true,
  "data": {
    "message_id": "uuid",
    "message": "Тренировка закрыта хорошо: основные упражнения выполнены, техника в рабочем диапазоне. Сложность высокая, поэтому в следующий раз не спешим повышать вес.",
    "fallback_used": false
  }
}
```

---

## 28.4 POST /api/v1/ai/explain-technique

Генерирует подсказку по технике.

### Request

```json id="z7c7sv"
{
  "exercise_id": "hip_thrust",
  "context": {
    "recent_technique_rating": 3
  }
}
```

### Response

```json id="a8x216"
{
  "ok": true,
  "data": {
    "message_id": "uuid",
    "title": "Техника: ягодичный мост",
    "tips": [
      "Держи рёбра собранными, не прогибай поясницу.",
      "Толкай пол пятками.",
      "Вверху сожми ягодицы и остановись на секунду."
    ],
    "fallback_used": false
  }
}
```

---

## 28.5 Important AI rule

Frontend не должен отправлять свободный prompt.

Запрещено:

```json id="cg6upe"
{
  "prompt": "Составь мне тренировку"
}
```

Разрешено:

```json id="9lq17w"
{
  "planned_workout_id": "uuid",
  "readiness_checkin_id": "uuid"
}
```

Backend сам собирает context и вызывает AI.

---

# 29. Analytics endpoints

## 29.1 POST /api/v1/analytics/events

Логирует событие.

### Request

```json id="p0kawe"
{
  "event_name": "workout_started",
  "properties": {
    "planned_workout_id": "uuid",
    "workout_type": "upper_body"
  }
}
```

### Response

```json id="o5v58i"
{
  "ok": true,
  "data": {
    "logged": true
  }
}
```

## 29.2 Rule

Analytics endpoint не должен ломать пользовательский flow.

Если analytics не сохранилась, тренировка всё равно продолжается.

---

# 30. Internal bot / cron endpoints

Эти endpoints не вызываются frontend напрямую.

Они используются Telegram bot server, scheduler или cron job.

## 30.1 POST /api/v1/internal/notifications/send-due

Отправляет запланированные уведомления.

### Auth

Internal secret header:

```text id="p7aej4"
X-Internal-Secret: <secret>
```

### Request

```json id="wtn05o"
{
  "limit": 50
}
```

### Response

```json id="o2a4gw"
{
  "ok": true,
  "data": {
    "processed": 10,
    "sent": 9,
    "failed": 1
  }
}
```

---

## 30.2 POST /api/v1/internal/notifications/schedule-training-reminders

Создаёт training reminders по активным planned workouts.

### Request

```json id="tbzund"
{
  "date": "2026-07-07"
}
```

### Response

```json id="czvmi5"
{
  "ok": true,
  "data": {
    "scheduled": 3
  }
}
```

---

## 30.3 POST /api/v1/internal/workouts/mark-missed

Отмечает пропущенные тренировки и создаёт comeback notifications.

### Request

```json id="4fmndk"
{
  "date": "2026-07-07"
}
```

### Response

```json id="03bv9a"
{
  "ok": true,
  "data": {
    "missed_workouts": 1,
    "comeback_notifications_scheduled": 1
  }
}
```

---

## 30.4 POST /api/v1/internal/weekly-plans/generate-next-week

Создаёт планы на следующую неделю.

### Request

```json id="yidpki"
{
  "week_start_date": "2026-07-13"
}
```

### Response

```json id="gf8u58"
{
  "ok": true,
  "data": {
    "users_processed": 1,
    "weekly_plans_created": 1
  }
}
```

---

# 31. API safety rules

## 31.1 Backend owns safety

Safety нельзя отдавать frontend.

Frontend может отправить:

* энергию;
* еду;
* сон;
* боль;
* желаемый фокус.

Backend должен вернуть:

* readiness_level;
* safety_status;
* blocked_workout_types;
* allowed_workout_types;
* final workout.

## 31.2 User cannot bypass blocked workout

Если safety_status = `blocked`, API не должен позволять начать тяжёлую заблокированную тренировку.

Пример:

Если heavy lower blocked, запрос на создание сессии по original heavy lower должен вернуть safe alternative или ошибку.

### Error example

```json id="av4oh3"
{
  "ok": false,
  "error": {
    "code": "SAFETY_BLOCKED",
    "message": "Тяжёлая нижняя тренировка сегодня заблокирована. Выбери безопасный вариант.",
    "details": {
      "blocked_workout_types": ["heavy_lower"],
      "safe_options": ["recovery", "mini_day", "reschedule"]
    }
  }
}
```

## 31.3 AI cannot bypass safety

AI endpoints должны использовать saved system decision.

AI не должен принимать prompt от frontend.

## 31.4 Data ownership

Каждый endpoint должен:

* resolve current user;
* проверить ownership;
* не доверять ID без проверки;
* не возвращать чужие данные.

## 31.5 Photo privacy

Progress photo endpoints должны:

* создавать signed URL только для владельца;
* не возвращать public URL;
* удалять файл при удалении metadata.

---

# 32. MVP acceptance criteria

API считается готовым для MVP, если:

## 32.1 Auth

* Telegram initData проверяется;
* user создаётся автоматически;
* current user определяется на backend;
* frontend не управляет user_id.

## 32.2 Onboarding

* onboarding сохраняется;
* параметры тела сохраняются;
* расписание создаётся;
* первая неделя создаётся.

## 32.3 Weekly plan

* текущий недельный план возвращается;
* план можно сгенерировать;
* тренировки можно переносить;
* тренировки можно пропускать.

## 32.4 Readiness and adaptation

* check-in сохраняется;
* readiness_level считается;
* safety_status считается;
* адаптация создаёт final workout;
* exercises сохраняются;
* blocked workout types учитываются.

## 32.5 Workout logging

* session создаётся;
* упражнения сессии создаются;
* подходи создаются;
* подходи редактируются;
* упражнения можно пропустить;
* упражнения можно заменить;
* тренировку можно завершить.

## 32.6 Protein

* protein check-in создаётся;
* remind later создаёт notification log;
* protein streak обновляется.

## 32.7 Progress

* overview возвращается;
* calendar возвращается;
* exercise progress возвращается;
* замеры сохраняются;
* фото progress работают через private storage.

## 32.8 AI

* AI получает structured context;
* свободные prompts с frontend запрещены;
* AI messages сохраняются;
* fallback работает.

## 32.9 Notifications

* due notifications отправляются;
* sent / failed statuses сохраняются;
* comeback notifications создаются после пропуска.

## 32.10 Security

* все endpoints проверяют ownership;
* service secret не доступен frontend;
* фото приватные;
* user_id не принимается как trusted input.

---

# 33. Финальное API-решение для MVP

BRATZ MVP использует REST-like API с backend-first логикой.

Frontend отвечает за:

* формы;
* экраны;
* отправку пользовательских действий;
* отображение готовых решений.

Backend отвечает за:

* auth;
* данные;
* safety;
* тренировочные решения;
* адаптацию;
* progress;
* streak;
* notifications;
* AI context.

Главное правило:

> Пользователь может выбрать фокус. Frontend может отправить выбор. Но только backend решает, безопасно ли сегодня делать эту тренировку.
