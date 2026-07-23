import type { WorkoutFocus } from "./workout.ts";

export const proteinStatuses = [
  "protein_drink",
  "protein_food",
  "remind_later",
  "skipped"
] as const;
export type ProteinStatus = (typeof proteinStatuses)[number];

export interface SavedWorkoutSummary {
  id: string;
  completedAtIso: string;
  titleRu: string;
  focus: WorkoutFocus;
  estimatedDurationMinutes: number;
  completedExercises: number;
  totalExercises: number;
  totalSets: number;
  isPartial: boolean;
  proteinStatus: ProteinStatus | null;
  proteinRespondedAtIso: string | null;
}

export interface LocalDemoProgress {
  version: 1;
  workoutsCompleted: number;
  trainingDates: string[];
  proteinCheckinsCompleted: number;
  lastWorkout: SavedWorkoutSummary | null;
}

export interface LocalProgressStats {
  workoutsCompleted: number;
  trainingDays: number;
  currentTrainingStreak: number;
  proteinCheckinsCompleted: number;
}

export interface PersistedWorkoutInput {
  titleRu: string;
  focus: WorkoutFocus;
  estimatedDurationMinutes: number;
  completedExercises: number;
  totalExercises: number;
  totalSets: number;
  isPartial: boolean;
}
