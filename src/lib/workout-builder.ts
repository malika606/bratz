import { mockExerciseCatalog, type MockExerciseId } from "../data/mock-exercise-catalog.ts";
import {
  exerciseLibraryCategories,
  type Exercise,
  type ExerciseLibraryCategory,
  type WorkoutFocus,
  type WorkoutPreview
} from "../types/workout.ts";

export const exerciseLibraryCategoryLabels: Record<
  ExerciseLibraryCategory,
  string
> = {
  glutes: "Ягодицы",
  legs: "Ноги",
  upper_body: "Верх тела",
  back: "Спина",
  arms: "Руки",
  shoulders: "Плечи",
  core: "Пресс",
  recovery: "Восстановление"
};

export const exerciseCatalogList = Object.values(
  mockExerciseCatalog
) as Exercise[];

const focusCategories: Record<
  WorkoutFocus,
  readonly ExerciseLibraryCategory[]
> = {
  lower_glutes: ["glutes", "legs", "core", "recovery"],
  upper_body: ["upper_body", "back", "arms", "shoulders", "core", "recovery"],
  full_body: exerciseLibraryCategories,
  recovery: ["recovery"]
};

export function getAvailableLibraryCategories(
  preview: WorkoutPreview
): readonly ExerciseLibraryCategory[] {
  if (
    preview.adaptationStatus === "recovery" ||
    preview.adaptationStatus === "focus_changed" ||
    preview.adaptationStatus === "reduced"
  ) {
    return focusCategories[preview.focus];
  }

  return exerciseLibraryCategories;
}

export function filterExerciseCatalog({
  availableCategories = exerciseLibraryCategories,
  category,
  query
}: {
  availableCategories?: readonly ExerciseLibraryCategory[];
  category: ExerciseLibraryCategory | "all";
  query: string;
}): Exercise[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("ru");

  return exerciseCatalogList.filter((exercise) => {
    if (!availableCategories.includes(exercise.libraryCategory)) return false;
    if (category !== "all" && exercise.libraryCategory !== category) {
      return false;
    }
    if (!normalizedQuery) return true;

    const searchableText = [
      exercise.nameRu,
      exercise.equipmentRu,
      exercise.techniqueTipRu,
      ...exercise.primaryMusclesRu
    ]
      .join(" ")
      .toLocaleLowerCase("ru");

    return searchableText.includes(normalizedQuery);
  });
}

export function createManualWorkoutPreview({
  basePreview,
  exerciseIds
}: {
  basePreview: WorkoutPreview;
  exerciseIds: readonly MockExerciseId[];
}): WorkoutPreview {
  const uniqueIds = Array.from(new Set(exerciseIds));
  const exercises = uniqueIds
    .map((id) => mockExerciseCatalog[id] as Exercise)
    .map((exercise) => ({
      exerciseId: exercise.id,
      nameRu: exercise.nameRu,
      primaryZones: exercise.primaryZones,
      primaryMusclesRu: exercise.primaryMusclesRu,
      equipmentRu: exercise.equipmentRu,
      sets: exercise.durationMinutes === undefined
        ? Math.min(6, Math.max(1, exercise.defaultSets))
        : undefined,
      repRange: exercise.repRange,
      durationMinutes: exercise.durationMinutes,
      techniqueTipRu: exercise.techniqueTipRu,
      safetyNoteRu: exercise.safetyNoteRu
    }));
  const estimatedDurationMinutes = Math.min(
    basePreview.estimatedDurationMinutes,
    Math.max(20, exercises.length * 8)
  );

  return {
    ...basePreview,
    titleRu: "Моя тренировка",
    explanationRu:
      "Ты выбрала упражнения сама. Ограничения из проверки состояния сохранены.",
    estimatedDurationMinutes,
    blocks: exercises.length > 0
      ? [
          {
            id: "main",
            titleRu: "Мой выбор",
            exercises
          }
        ]
      : []
  };
}

export function isMockExerciseId(value: string): value is MockExerciseId {
  return value in mockExerciseCatalog;
}
