import type {
  SorenessZone,
  TodayCheckInData
} from "./check-in.ts";

export const workoutFocuses = [
  "lower_glutes",
  "upper_body",
  "full_body",
  "recovery"
] as const;
export type WorkoutFocus = (typeof workoutFocuses)[number];

export const workoutVariants = [
  "standard",
  "light",
  "short",
  "recovery"
] as const;
export type WorkoutVariant = (typeof workoutVariants)[number];

export const workoutBlockKinds = [
  "main",
  "accessory",
  "recovery"
] as const;
export type WorkoutBlockKind = (typeof workoutBlockKinds)[number];

export type ExerciseCategory =
  | "strength"
  | "activation"
  | "mobility"
  | "cardio";

export const exerciseLibraryCategories = [
  "glutes",
  "legs",
  "upper_body",
  "back",
  "arms",
  "shoulders",
  "core",
  "recovery"
] as const;
export type ExerciseLibraryCategory =
  (typeof exerciseLibraryCategories)[number];

export type ExerciseIntensity = "light" | "moderate";

export interface Exercise {
  id: string;
  nameRu: string;
  category: ExerciseCategory;
  libraryCategory: ExerciseLibraryCategory;
  primaryZones: readonly SorenessZone[];
  primaryMusclesRu: readonly string[];
  block: WorkoutBlockKind;
  equipmentRu: string;
  defaultSets: number;
  recommendedSetRange: {
    min: number;
    max: number;
  };
  recommendedRepRangeRu: string;
  repRange?: string;
  durationMinutes?: number;
  techniqueTipRu: string;
  safetyNoteRu: string | null;
}

export interface WorkoutExercise {
  exerciseId: string;
  nameRu: string;
  primaryZones: readonly SorenessZone[];
  primaryMusclesRu?: readonly string[];
  equipmentRu?: string;
  sets?: number;
  repRange?: string;
  durationMinutes?: number;
  techniqueTipRu: string;
  safetyNoteRu?: string | null;
}

export interface WorkoutBlock {
  id: WorkoutBlockKind;
  titleRu: string;
  exercises: WorkoutExercise[];
}

export type WorkoutAdaptationStatus =
  | "planned"
  | "reduced"
  | "shortened"
  | "focus_changed"
  | "recovery";

export type WorkoutRuleCode =
  | "planned_focus"
  | "user_requested_focus"
  | "very_low_energy"
  | "low_energy"
  | "poor_sleep"
  | "underfed"
  | "fasted"
  | "wellbeing_signal"
  | "relevant_light_soreness"
  | "relevant_strong_soreness"
  | "limited_time"
  | "focus_changed"
  | "recovery_selected";

export interface WorkoutPreview {
  focus: WorkoutFocus;
  requestedFocus: WorkoutFocus;
  variant: WorkoutVariant;
  adaptationStatus: WorkoutAdaptationStatus;
  intensity: ExerciseIntensity;
  titleRu: string;
  explanationRu: string;
  estimatedDurationMinutes: number;
  warmUpNoteRu: string;
  blocks: WorkoutBlock[];
  cautionNoteRu: string | null;
  ruleCodes: WorkoutRuleCode[];
}

export interface CheckInWorkoutRecommendationInput {
  checkIn: TodayCheckInData;
  plannedFocus: WorkoutFocus;
}
