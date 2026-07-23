import type { Exercise } from "../types/workout.ts";

export const mockExerciseCatalog = {
  band_glute_activation: {
    id: "band_glute_activation",
    nameRu: "Активация ягодиц с лентой",
    category: "activation",
    primaryZones: ["glutes"],
    block: "accessory",
    defaultSets: 2,
    repRange: "12–15",
    techniqueTipRu: "Двигайся подконтрольно и не разворачивай таз."
  },
  hip_thrust: {
    id: "hip_thrust",
    nameRu: "Ягодичный мост",
    category: "strength",
    primaryZones: ["glutes"],
    block: "main",
    defaultSets: 4,
    repRange: "8–12",
    techniqueTipRu: "Поднимай таз за счёт ягодиц, не перегибай поясницу."
  },
  romanian_deadlift: {
    id: "romanian_deadlift",
    nameRu: "Румынская тяга",
    category: "strength",
    primaryZones: ["legs", "glutes"],
    block: "main",
    defaultSets: 3,
    repRange: "8–10",
    techniqueTipRu: "Отводи таз назад и держи спину собранной."
  },
  leg_press: {
    id: "leg_press",
    nameRu: "Жим ногами",
    category: "strength",
    primaryZones: ["legs", "glutes"],
    block: "main",
    defaultSets: 3,
    repRange: "10–12",
    techniqueTipRu: "Не отрывай таз и не выпрямляй колени резко."
  },
  hip_abduction: {
    id: "hip_abduction",
    nameRu: "Отведение бедра",
    category: "strength",
    primaryZones: ["glutes"],
    block: "accessory",
    defaultSets: 3,
    repRange: "12–15",
    techniqueTipRu: "Не раскачивай корпус, удерживай паузу в конце."
  },
  lying_leg_curl: {
    id: "lying_leg_curl",
    nameRu: "Сгибание ног",
    category: "strength",
    primaryZones: ["legs"],
    block: "accessory",
    defaultSets: 3,
    repRange: "10–12",
    techniqueTipRu: "Сохраняй спокойный темп и не отрывай таз."
  },
  lat_pulldown: {
    id: "lat_pulldown",
    nameRu: "Тяга верхнего блока",
    category: "strength",
    primaryZones: ["back", "arms"],
    block: "main",
    defaultSets: 4,
    repRange: "10–12",
    techniqueTipRu: "Тяни локтями вниз и не запрокидывай корпус."
  },
  seated_row: {
    id: "seated_row",
    nameRu: "Горизонтальная тяга",
    category: "strength",
    primaryZones: ["back", "arms"],
    block: "main",
    defaultSets: 3,
    repRange: "10–12",
    techniqueTipRu: "Своди лопатки мягко, плечи не поднимай."
  },
  face_pull: {
    id: "face_pull",
    nameRu: "Тяга к лицу",
    category: "strength",
    primaryZones: ["back", "shoulders"],
    block: "accessory",
    defaultSets: 3,
    repRange: "12–15",
    techniqueTipRu: "Веди локти в стороны и сохраняй шею длинной."
  },
  lateral_raise: {
    id: "lateral_raise",
    nameRu: "Подъём рук в стороны",
    category: "strength",
    primaryZones: ["shoulders"],
    block: "accessory",
    defaultSets: 3,
    repRange: "12–15",
    techniqueTipRu: "Поднимай без рывка и не тяни плечи к ушам."
  },
  biceps_curl: {
    id: "biceps_curl",
    nameRu: "Сгибание рук",
    category: "strength",
    primaryZones: ["arms"],
    block: "accessory",
    defaultSets: 2,
    repRange: "10–12",
    techniqueTipRu: "Держи локти на месте и не раскачивайся."
  },
  triceps_pushdown: {
    id: "triceps_pushdown",
    nameRu: "Разгибание рук на блоке",
    category: "strength",
    primaryZones: ["arms"],
    block: "accessory",
    defaultSets: 2,
    repRange: "10–12",
    techniqueTipRu: "Прижми локти к корпусу и разгибай без рывка."
  },
  goblet_squat: {
    id: "goblet_squat",
    nameRu: "Присед с гантелью",
    category: "strength",
    primaryZones: ["legs", "glutes"],
    block: "main",
    defaultSets: 3,
    repRange: "8–12",
    techniqueTipRu: "Сохраняй опору всей стопой и контролируй глубину."
  },
  shoulder_press_light: {
    id: "shoulder_press_light",
    nameRu: "Лёгкий жим гантелей",
    category: "strength",
    primaryZones: ["shoulders", "arms"],
    block: "accessory",
    defaultSets: 2,
    repRange: "10–12",
    techniqueTipRu: "Не прогибайся и оставляй движение комфортным."
  },
  dead_bug: {
    id: "dead_bug",
    nameRu: "Мёртвый жук",
    category: "activation",
    primaryZones: ["core"],
    block: "accessory",
    defaultSets: 2,
    repRange: "8 на сторону",
    techniqueTipRu: "Прижимай поясницу и двигайся медленно."
  },
  treadmill_walk: {
    id: "treadmill_walk",
    nameRu: "Спокойная ходьба",
    category: "cardio",
    primaryZones: ["legs"],
    block: "recovery",
    durationMinutes: 8,
    techniqueTipRu: "Темп разговорный, без гонки за пульсом."
  },
  mobility_flow: {
    id: "mobility_flow",
    nameRu: "Мягкая мобилити",
    category: "mobility",
    primaryZones: ["back", "shoulders", "core"],
    block: "recovery",
    durationMinutes: 6,
    techniqueTipRu: "Работай в комфортной амплитуде и не дави через боль."
  }
} as const satisfies Record<string, Exercise>;

export type MockExerciseId = keyof typeof mockExerciseCatalog;
