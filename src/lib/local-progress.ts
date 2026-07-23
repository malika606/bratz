import {
  proteinStatuses,
  type LocalDemoProgress,
  type LocalProgressStats,
  type PersistedWorkoutInput,
  type ProteinStatus,
  type SavedWorkoutSummary
} from "../types/local-progress.ts";
import { workoutFocuses, type WorkoutFocus } from "../types/workout.ts";

const dateKeyPattern = /^\d{4}-\d{2}-\d{2}$/;

export function createEmptyLocalProgress(): LocalDemoProgress {
  return {
    version: 1,
    workoutsCompleted: 0,
    trainingDates: [],
    proteinCheckinsCompleted: 0,
    lastWorkout: null
  };
}

function isNonNegativeInteger(value: unknown): value is number {
  return Number.isInteger(value) && Number(value) >= 0;
}

function isWorkoutFocus(value: unknown): value is WorkoutFocus {
  return workoutFocuses.includes(value as WorkoutFocus);
}

function isProteinStatus(value: unknown): value is ProteinStatus {
  return proteinStatuses.includes(value as ProteinStatus);
}

function isSavedWorkoutSummary(value: unknown): value is SavedWorkoutSummary {
  if (!value || typeof value !== "object") return false;
  const workout = value as Partial<SavedWorkoutSummary>;

  return (
    typeof workout.id === "string" &&
    workout.id.length > 0 &&
    typeof workout.completedAtIso === "string" &&
    !Number.isNaN(Date.parse(workout.completedAtIso)) &&
    typeof workout.titleRu === "string" &&
    workout.titleRu.length > 0 &&
    isWorkoutFocus(workout.focus) &&
    isNonNegativeInteger(workout.estimatedDurationMinutes) &&
    isNonNegativeInteger(workout.completedExercises) &&
    isNonNegativeInteger(workout.totalExercises) &&
    isNonNegativeInteger(workout.totalSets) &&
    typeof workout.isPartial === "boolean" &&
    (workout.proteinStatus === null ||
      isProteinStatus(workout.proteinStatus)) &&
    (workout.proteinRespondedAtIso === null ||
      (typeof workout.proteinRespondedAtIso === "string" &&
        !Number.isNaN(Date.parse(workout.proteinRespondedAtIso))))
  );
}

export function parseLocalProgress(
  serialized: string | null
): LocalDemoProgress {
  if (!serialized) return createEmptyLocalProgress();

  try {
    const value = JSON.parse(serialized) as Partial<LocalDemoProgress>;
    if (
      value.version !== 1 ||
      !isNonNegativeInteger(value.workoutsCompleted) ||
      !Array.isArray(value.trainingDates) ||
      !isNonNegativeInteger(value.proteinCheckinsCompleted) ||
      (value.lastWorkout !== null &&
        !isSavedWorkoutSummary(value.lastWorkout))
    ) {
      return createEmptyLocalProgress();
    }

    const trainingDates = Array.from(
      new Set(
        value.trainingDates.filter(
          (date): date is string =>
            typeof date === "string" && dateKeyPattern.test(date)
        )
      )
    ).sort();

    return {
      version: 1,
      workoutsCompleted: value.workoutsCompleted,
      trainingDates,
      proteinCheckinsCompleted: value.proteinCheckinsCompleted,
      lastWorkout: value.lastWorkout ?? null
    };
  } catch {
    return createEmptyLocalProgress();
  }
}

export function recordLocalWorkout(
  progress: LocalDemoProgress,
  workout: PersistedWorkoutInput,
  completedAtIso: string,
  trainingDate: string
): LocalDemoProgress {
  if (progress.lastWorkout?.id === completedAtIso) return progress;

  const trainingDates = dateKeyPattern.test(trainingDate)
    ? Array.from(new Set([...progress.trainingDates, trainingDate])).sort()
    : [...progress.trainingDates];

  return {
    ...progress,
    workoutsCompleted: progress.workoutsCompleted + 1,
    trainingDates,
    lastWorkout: {
      id: completedAtIso,
      completedAtIso,
      titleRu: workout.titleRu,
      focus: workout.focus,
      estimatedDurationMinutes: workout.estimatedDurationMinutes,
      completedExercises: workout.completedExercises,
      totalExercises: workout.totalExercises,
      totalSets: workout.totalSets,
      isPartial: workout.isPartial,
      proteinStatus: null,
      proteinRespondedAtIso: null
    }
  };
}

function closesProteinCheck(status: ProteinStatus | null): boolean {
  return status === "protein_drink" || status === "protein_food";
}

export function updateLastWorkoutProtein(
  progress: LocalDemoProgress,
  workoutId: string,
  status: ProteinStatus,
  respondedAtIso: string
): LocalDemoProgress {
  if (!progress.lastWorkout || progress.lastWorkout.id !== workoutId) {
    return progress;
  }

  const wasClosed = closesProteinCheck(progress.lastWorkout.proteinStatus);
  const isClosed = closesProteinCheck(status);
  const countDelta = wasClosed === isClosed ? 0 : isClosed ? 1 : -1;

  return {
    ...progress,
    proteinCheckinsCompleted: Math.max(
      0,
      progress.proteinCheckinsCompleted + countDelta
    ),
    lastWorkout: {
      ...progress.lastWorkout,
      proteinStatus: status,
      proteinRespondedAtIso: respondedAtIso
    }
  };
}

function previousDateKey(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

export function calculateTrainingStreak(
  trainingDates: readonly string[],
  todayDate: string
): number {
  const uniqueDates = Array.from(
    new Set(trainingDates.filter((date) => dateKeyPattern.test(date)))
  ).sort();
  const latest = uniqueDates.at(-1);
  if (!latest || !dateKeyPattern.test(todayDate)) return 0;

  const yesterday = previousDateKey(todayDate);
  if (latest !== todayDate && latest !== yesterday) return 0;

  const dateSet = new Set(uniqueDates);
  let cursor = latest;
  let streak = 0;

  while (dateSet.has(cursor)) {
    streak += 1;
    cursor = previousDateKey(cursor);
  }

  return streak;
}

export function getLocalProgressStats(
  progress: LocalDemoProgress,
  todayDate: string
): LocalProgressStats {
  return {
    workoutsCompleted: progress.workoutsCompleted,
    trainingDays: progress.trainingDates.length,
    currentTrainingStreak: calculateTrainingStreak(
      progress.trainingDates,
      todayDate
    ),
    proteinCheckinsCompleted: progress.proteinCheckinsCompleted
  };
}

export function toLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
