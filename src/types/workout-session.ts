import type {
  WorkoutExercise,
  WorkoutFocus,
  WorkoutPreview
} from "./workout.ts";

export const techniqueRatings = [1, 2, 3, 4, 5] as const;
export type TechniqueRating = (typeof techniqueRatings)[number];

export const muscleFeelings = ["light", "working", "strong"] as const;
export type MuscleFeeling = (typeof muscleFeelings)[number];

export type WorkoutSessionExerciseStatus = "pending" | "completed";

export interface WorkoutSetLog {
  setIndex: number;
  reps: string;
  weightKg: string;
  durationMinutes: string;
}

export interface WorkoutSessionExerciseLog {
  id: string;
  blockTitleRu: string;
  exercise: WorkoutExercise;
  status: WorkoutSessionExerciseStatus;
  completedSetCount: number;
  sets: WorkoutSetLog[];
  techniqueRating: TechniqueRating | null;
  muscleFeeling: MuscleFeeling | null;
  note: string;
}

export interface LocalWorkoutSession {
  titleRu: string;
  focus: WorkoutFocus;
  estimatedDurationMinutes: number;
  exercises: WorkoutSessionExerciseLog[];
}

export interface WorkoutExerciseValidation {
  isValid: boolean;
  messages: string[];
}

export interface WorkoutSessionSummary {
  titleRu: string;
  focus: WorkoutFocus;
  estimatedDurationMinutes: number;
  completedExercises: number;
  totalExercises: number;
  totalSets: number;
  isPartial: boolean;
  completedExerciseNames: string[];
  messageRu: string;
}

export interface CreateWorkoutSessionInput {
  preview: WorkoutPreview;
}
