import type {
  CreateWorkoutSessionInput,
  LocalWorkoutSession,
  WorkoutExerciseValidation,
  WorkoutSessionExerciseLog,
  WorkoutSessionSummary,
  WorkoutSetLog
} from "../types/workout-session.ts";

export const maxWorkoutSetCount = 6;

function createEmptySet(setIndex: number): WorkoutSetLog {
  return {
    setIndex,
    reps: "",
    weightKg: "",
    durationMinutes: ""
  };
}

export function createLocalWorkoutSession({
  preview
}: CreateWorkoutSessionInput): LocalWorkoutSession {
  return {
    titleRu: preview.titleRu,
    focus: preview.focus,
    estimatedDurationMinutes: preview.estimatedDurationMinutes,
    exercises: preview.blocks.flatMap((block, blockIndex) =>
      block.exercises.map((exercise, exerciseIndex) => {
        const plannedSetCount = exercise.durationMinutes
          ? 1
          : Math.min(maxWorkoutSetCount, Math.max(1, exercise.sets ?? 1));

        return {
          id: `${block.id}-${blockIndex}-${exercise.exerciseId}-${exerciseIndex}`,
          blockTitleRu: block.titleRu,
          exercise,
          status: "pending",
          completedSetCount: plannedSetCount,
          sets: Array.from({ length: plannedSetCount }, (_, index) =>
            createEmptySet(index + 1)
          ),
          techniqueRating: null,
          muscleFeeling: null,
          note: ""
        };
      })
    )
  };
}

export function resizeWorkoutSets(
  currentSets: WorkoutSetLog[],
  completedSetCount: number
): WorkoutSetLog[] {
  const safeSetCount = Math.min(
    maxWorkoutSetCount,
    Math.max(1, completedSetCount)
  );

  return Array.from({ length: safeSetCount }, (_, index) => {
    const existing = currentSets[index];
    return existing ?? createEmptySet(index + 1);
  });
}

export function fillWorkoutSets(
  currentSets: WorkoutSetLog[],
  field: "reps" | "weightKg",
  value: string
): WorkoutSetLog[] {
  return currentSets.map((set) => ({
    ...set,
    [field]: value
  }));
}

function isPositiveInteger(value: string): boolean {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0;
}

function isNonNegativeNumber(value: string): boolean {
  if (value.trim() === "") return false;
  const parsed = Number(value.replace(",", "."));
  return Number.isFinite(parsed) && parsed >= 0;
}

export function validateWorkoutExercise(
  log: WorkoutSessionExerciseLog
): WorkoutExerciseValidation {
  const messages: string[] = [];

  if (log.completedSetCount < 1 || log.sets.length < 1) {
    messages.push("Укажи хотя бы один выполненный подход.");
  }
  if (
    log.completedSetCount > maxWorkoutSetCount ||
    log.sets.length > maxWorkoutSetCount
  ) {
    messages.push("Для одного упражнения можно записать до 6 подходов.");
  }

  if (log.exercise.durationMinutes !== undefined) {
    if (
      log.sets.some((set) => !isPositiveInteger(set.durationMinutes))
    ) {
      messages.push("Укажи выполненные минуты целым числом больше нуля.");
    }
  } else {
    if (log.sets.some((set) => !isPositiveInteger(set.reps))) {
      messages.push("Укажи повторы для каждого выполненного подхода.");
    }

    if (log.sets.some((set) => !isNonNegativeNumber(set.weightKg))) {
      messages.push(
        "Укажи вес для каждого подхода. Для веса тела введи 0."
      );
    }
  }

  if (!log.techniqueRating) {
    messages.push("Оцени, как держалась техника.");
  }

  if (!log.muscleFeeling) {
    messages.push("Отметь ощущение в мышцах.");
  }

  return {
    isValid: messages.length === 0,
    messages
  };
}

export function getWorkoutSessionSummary(
  session: LocalWorkoutSession
): WorkoutSessionSummary {
  const completed = session.exercises.filter(
    (exercise) => exercise.status === "completed"
  );
  const totalSets = completed.reduce(
    (sum, exercise) => sum + exercise.sets.length,
    0
  );
  const isPartial = completed.length < session.exercises.length;

  return {
    titleRu: session.titleRu,
    focus: session.focus,
    estimatedDurationMinutes: session.estimatedDurationMinutes,
    completedExercises: completed.length,
    totalExercises: session.exercises.length,
    totalSets,
    isPartial,
    completedExerciseNames: completed.map(
      (exercise) => exercise.exercise.nameRu
    ),
    messageRu: isPartial
      ? "План закрыт не полностью, но сделанная работа считается. Спокойный ритм сильнее идеального дня."
      : "Тренировка закрыта. Работа сделана — без героизма, зато последовательно."
  };
}
