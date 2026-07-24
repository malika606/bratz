import {
  mockExerciseCatalog,
  type MockExerciseId
} from "../data/mock-exercise-catalog.ts";
import type {
  CheckInWorkoutRecommendationInput,
  Exercise,
  WorkoutAdaptationStatus,
  WorkoutBlock,
  WorkoutBlockKind,
  WorkoutExercise,
  WorkoutFocus,
  WorkoutPreview,
  WorkoutRuleCode,
  WorkoutVariant
} from "../types/workout.ts";
import type {
  DesiredFocus,
  SorenessState,
  SorenessZone,
  TodayCheckInData
} from "../types/check-in.ts";

const focusZones: Record<WorkoutFocus, readonly SorenessZone[]> = {
  lower_glutes: ["legs", "glutes"],
  upper_body: ["back", "arms", "shoulders"],
  full_body: ["legs", "glutes", "back", "arms", "shoulders", "core"],
  recovery: []
};

const templateExerciseIds: Record<
  WorkoutFocus,
  Record<WorkoutVariant, readonly MockExerciseId[]>
> = {
  lower_glutes: {
    standard: [
      "hip_thrust",
      "romanian_deadlift",
      "leg_press",
      "hip_abduction",
      "lying_leg_curl"
    ],
    light: [
      "band_glute_activation",
      "hip_thrust",
      "hip_abduction",
      "lying_leg_curl",
      "dead_bug"
    ],
    short: ["hip_thrust", "lying_leg_curl", "hip_abduction"],
    recovery: ["treadmill_walk", "mobility_flow", "band_glute_activation"]
  },
  upper_body: {
    standard: [
      "lat_pulldown",
      "seated_row",
      "face_pull",
      "lateral_raise",
      "biceps_curl",
      "triceps_pushdown"
    ],
    light: [
      "seated_row",
      "face_pull",
      "biceps_curl",
      "triceps_pushdown",
      "mobility_flow"
    ],
    short: ["lat_pulldown", "seated_row", "face_pull"],
    recovery: ["treadmill_walk", "mobility_flow", "face_pull"]
  },
  full_body: {
    standard: [
      "goblet_squat",
      "hip_thrust",
      "seated_row",
      "shoulder_press_light",
      "dead_bug"
    ],
    light: [
      "band_glute_activation",
      "hip_thrust",
      "seated_row",
      "face_pull",
      "dead_bug"
    ],
    short: ["goblet_squat", "seated_row", "dead_bug"],
    recovery: ["treadmill_walk", "mobility_flow", "dead_bug"]
  },
  recovery: {
    standard: [
      "treadmill_walk",
      "mobility_flow",
      "band_glute_activation",
      "dead_bug"
    ],
    light: [
      "treadmill_walk",
      "mobility_flow",
      "band_glute_activation",
      "dead_bug"
    ],
    short: ["treadmill_walk", "mobility_flow", "dead_bug"],
    recovery: [
      "treadmill_walk",
      "mobility_flow",
      "band_glute_activation",
      "dead_bug"
    ]
  }
};

const blockTitles: Record<WorkoutBlockKind, string> = {
  main: "Главная работа",
  accessory: "Поддерживающий блок",
  recovery: "Спокойное движение"
};

const focusLabels: Record<WorkoutFocus, string> = {
  lower_glutes: "Ноги и ягодицы",
  upper_body: "Верх тела",
  full_body: "Всё тело",
  recovery: "Восстановление"
};

function resolveRequestedFocus(
  desiredFocus: DesiredFocus,
  plannedFocus: WorkoutFocus
): WorkoutFocus {
  if (desiredFocus === "planned" || desiredFocus === "custom") {
    return plannedFocus;
  }

  return desiredFocus;
}

function hasSoreness(
  soreness: SorenessState,
  zones: readonly SorenessZone[],
  level: "light" | "strong"
) {
  return zones.some((zone) => soreness[zone] === level);
}

function canUseFocus(checkIn: TodayCheckInData, focus: WorkoutFocus) {
  return !hasSoreness(checkIn.soreness, focusZones[focus], "strong");
}

function getCautionFactors(
  checkIn: TodayCheckInData,
  requestedFocus: WorkoutFocus
) {
  const factors: string[] = [];

  if (checkIn.energyLevel <= 5) factors.push("энергия ниже обычной");
  if (checkIn.sleepQuality === "poor") factors.push("сон был плохим");
  if (checkIn.foodStatus === "ate_little") factors.push("еды было мало");
  if (checkIn.foodStatus === "did_not_eat") factors.push("до тренировки не было еды");
  if (checkIn.currentFeeling !== "normal") {
    factors.push("отмечен сигнал самочувствия");
  }
  if (
    hasSoreness(checkIn.soreness, focusZones[requestedFocus], "light") ||
    hasSoreness(checkIn.soreness, focusZones[requestedFocus], "strong")
  ) {
    factors.push("есть крепатура в выбранной зоне");
  }

  return factors;
}

function buildExercise(
  exercise: Exercise,
  variant: WorkoutVariant
): WorkoutExercise {
  if (exercise.durationMinutes !== undefined) {
    return {
      exerciseId: exercise.id,
      nameRu: exercise.nameRu,
      primaryZones: exercise.primaryZones,
      primaryMusclesRu: exercise.primaryMusclesRu,
      equipmentRu: exercise.equipmentRu,
      durationMinutes: exercise.durationMinutes,
      techniqueTipRu: exercise.techniqueTipRu,
      safetyNoteRu: exercise.safetyNoteRu
    };
  }

  const reduceSets = variant === "light" || variant === "short";
  const sets =
    reduceSets
      ? Math.max(2, exercise.defaultSets - 1)
      : exercise.defaultSets;

  return {
    exerciseId: exercise.id,
    nameRu: exercise.nameRu,
    primaryZones: exercise.primaryZones,
    primaryMusclesRu: exercise.primaryMusclesRu,
    equipmentRu: exercise.equipmentRu,
    sets,
    repRange: exercise.repRange,
    techniqueTipRu: exercise.techniqueTipRu,
    safetyNoteRu: exercise.safetyNoteRu
  };
}

function buildBlocks(
  focus: WorkoutFocus,
  variant: WorkoutVariant,
  maxExercises: number
): WorkoutBlock[] {
  const selected = templateExerciseIds[focus][variant]
    .slice(0, maxExercises)
    .map((id) => mockExerciseCatalog[id]);

  return (["main", "accessory", "recovery"] as const)
    .map((blockKind) => {
      const exercises = selected
        .filter((exercise) => exercise.block === blockKind)
        .map((exercise) => buildExercise(exercise, variant));

      return {
        id: blockKind,
        titleRu: blockTitles[blockKind],
        exercises
      };
    })
    .filter((block) => block.exercises.length > 0);
}

function getTitle(focus: WorkoutFocus, variant: WorkoutVariant) {
  if (focus === "recovery") return "Восстановление и движение";
  if (variant === "short") return `${focusLabels[focus]} — коротко`;
  if (variant === "light") return `${focusLabels[focus]} — легче`;
  return focusLabels[focus];
}

function getWarmUpNote(
  focus: WorkoutFocus,
  variant: WorkoutVariant,
  hasRelevantSoreness: boolean
) {
  if (focus === "recovery") {
    return "Начни с двух минут спокойного дыхания и мягкой суставной разминки.";
  }

  const baseNotes: Record<Exclude<WorkoutFocus, "recovery">, string> = {
    lower_glutes:
      "5–8 минут: таз, голеностоп и лёгкая активация ягодиц без усталости.",
    upper_body:
      "5–7 минут: мягкая мобилизация плеч и контроль лопаток.",
    full_body:
      "6–8 минут: суставная разминка и по одному лёгкому движению на верх и низ."
  };

  const suffix =
    variant === "short"
      ? " Держи разминку короткой, но не пропускай."
      : hasRelevantSoreness
        ? " В зоне крепатуры работай без резких движений."
        : "";

  return `${baseNotes[focus]}${suffix}`;
}

function getEstimatedDuration(
  checkIn: TodayCheckInData,
  focus: WorkoutFocus,
  variant: WorkoutVariant
) {
  if (focus === "recovery") return Math.min(checkIn.availableMinutes, 25);
  if (variant === "short") return 30;
  if (variant === "light") return Math.min(checkIn.availableMinutes, 45);
  return Math.min(checkIn.availableMinutes, 60);
}

function getMaxExercises(checkIn: TodayCheckInData, focus: WorkoutFocus) {
  if (checkIn.availableMinutes === 30) return 3;
  if (checkIn.availableMinutes === 45) return 4;
  return focus === "recovery" ? 4 : 5;
}

function getExplanation(
  focus: WorkoutFocus,
  requestedFocus: WorkoutFocus,
  variant: WorkoutVariant,
  focusChanged: boolean
) {
  if (focus === "recovery") {
    return "Сначала безопасность: оставляем только спокойное движение без тяжёлой нагрузки.";
  }
  if (focusChanged) {
    return `Запрошенный фокус сегодня не подходит по правилам. Показываем безопаснее: ${focusLabels[focus].toLowerCase()}.`;
  }
  if (variant === "short") {
    return "Времени меньше, поэтому оставляем только главные движения.";
  }
  if (variant === "light") {
    return "Фокус сохраняем, но снижаем объём и работаем без рекордов.";
  }
  if (focus === requestedFocus) {
    return "Состояние позволяет сохранить выбранный фокус и стандартный объём.";
  }
  return "Показываем фиксированный вариант из MVP-шаблона.";
}

export function getWorkoutPreview({
  checkIn,
  plannedFocus
}: CheckInWorkoutRecommendationInput): WorkoutPreview {
  const requestedFocus = resolveRequestedFocus(
    checkIn.desiredFocus,
    plannedFocus
  );
  const ruleCodes: WorkoutRuleCode[] = [
    checkIn.desiredFocus === "planned" || checkIn.desiredFocus === "custom"
      ? "planned_focus"
      : "user_requested_focus"
  ];

  let focus = requestedFocus;
  let variant: WorkoutVariant =
    requestedFocus === "recovery" ? "recovery" : "standard";
  let focusChanged = false;
  let forcedRecovery = requestedFocus === "recovery";

  if (checkIn.energyLevel <= 3) {
    ruleCodes.push("very_low_energy");
  } else if (checkIn.energyLevel <= 5) {
    ruleCodes.push("low_energy");
  }
  if (checkIn.sleepQuality === "poor") ruleCodes.push("poor_sleep");
  if (checkIn.foodStatus === "ate_little") ruleCodes.push("underfed");
  if (checkIn.foodStatus === "did_not_eat") ruleCodes.push("fasted");
  if (checkIn.currentFeeling !== "normal") {
    ruleCodes.push("wellbeing_signal");
  }

  if (checkIn.currentFeeling !== "normal" || checkIn.energyLevel <= 3) {
    forcedRecovery = true;
    focus = "recovery";
    variant = "recovery";
  } else {
    const relevantStrongSoreness = hasSoreness(
      checkIn.soreness,
      focusZones[requestedFocus],
      "strong"
    );

    if (relevantStrongSoreness) {
      ruleCodes.push("relevant_strong_soreness");

      if (
        requestedFocus === "lower_glutes" &&
        canUseFocus(checkIn, "upper_body")
      ) {
        focus = "upper_body";
      } else if (
        requestedFocus === "upper_body" &&
        checkIn.foodStatus === "ate_normal" &&
        checkIn.energyLevel >= 6 &&
        canUseFocus(checkIn, "lower_glutes")
      ) {
        focus = "lower_glutes";
      } else {
        focus = "recovery";
        forcedRecovery = true;
      }

      focusChanged = focus !== requestedFocus;
      variant = focus === "recovery" ? "recovery" : "light";
    }

    if (
      !forcedRecovery &&
      checkIn.foodStatus === "did_not_eat" &&
      (focus === "lower_glutes" || focus === "full_body")
    ) {
      focus = canUseFocus(checkIn, "upper_body") ? "upper_body" : "recovery";
      focusChanged = true;
      variant = focus === "recovery" ? "recovery" : "light";
      forcedRecovery = focus === "recovery";
    }

    const relevantLightSoreness = hasSoreness(
      checkIn.soreness,
      focusZones[focus],
      "light"
    );
    const needsReducedLoad =
      checkIn.energyLevel <= 5 ||
      checkIn.sleepQuality === "poor" ||
      checkIn.foodStatus !== "ate_normal" ||
      relevantLightSoreness;

    if (relevantLightSoreness) {
      ruleCodes.push("relevant_light_soreness");
    }

    if (!forcedRecovery && checkIn.availableMinutes === 30) {
      variant = "short";
      ruleCodes.push("limited_time");
    } else if (!forcedRecovery && needsReducedLoad && variant === "standard") {
      variant = "light";
    }
  }

  if (focusChanged) ruleCodes.push("focus_changed");
  if (focus === "recovery") ruleCodes.push("recovery_selected");

  const relevantSoreness = hasSoreness(
    checkIn.soreness,
    focusZones[requestedFocus],
    "light"
  ) || hasSoreness(
    checkIn.soreness,
    focusZones[requestedFocus],
    "strong"
  );
  const cautionFactors = getCautionFactors(checkIn, requestedFocus);
  const adaptationStatus: WorkoutAdaptationStatus = forcedRecovery
    ? "recovery"
    : focusChanged
      ? "focus_changed"
      : variant === "short"
        ? "shortened"
        : variant === "light"
          ? "reduced"
          : "planned";

  return {
    focus,
    requestedFocus,
    variant,
    adaptationStatus,
    intensity: variant === "standard" ? "moderate" : "light",
    titleRu: getTitle(focus, variant),
    explanationRu: getExplanation(
      focus,
      requestedFocus,
      variant,
      focusChanged
    ),
    estimatedDurationMinutes: getEstimatedDuration(checkIn, focus, variant),
    warmUpNoteRu: getWarmUpNote(focus, variant, relevantSoreness),
    blocks: buildBlocks(
      focus,
      variant,
      getMaxExercises(checkIn, focus)
    ),
    cautionNoteRu:
      cautionFactors.length > 0
        ? `Учли: ${cautionFactors.join(", ")}. Это локальный предпросмотр — перед реальной тренировкой решение должен подтвердить сервер.`
        : null,
    ruleCodes
  };
}
