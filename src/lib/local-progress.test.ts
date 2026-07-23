import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateTrainingStreak,
  createEmptyLocalProgress,
  getLocalProgressStats,
  parseLocalProgress,
  recordLocalWorkout,
  updateLastWorkoutProtein
} from "./local-progress.ts";
import type { PersistedWorkoutInput } from "../types/local-progress.ts";

const workout: PersistedWorkoutInput = {
  titleRu: "Верх тела",
  focus: "upper_body",
  estimatedDurationMinutes: 45,
  completedExercises: 4,
  totalExercises: 4,
  totalSets: 12,
  isPartial: false
};

test("records only an aggregate workout summary", () => {
  const progress = recordLocalWorkout(
    createEmptyLocalProgress(),
    workout,
    "2026-07-23T10:00:00.000Z",
    "2026-07-23"
  );

  assert.equal(progress.workoutsCompleted, 1);
  assert.deepEqual(progress.trainingDates, ["2026-07-23"]);
  assert.equal(progress.lastWorkout?.titleRu, "Верх тела");
  assert.equal(progress.lastWorkout?.proteinStatus, null);
});

test("counts multiple workouts but keeps distinct training days", () => {
  const first = recordLocalWorkout(
    createEmptyLocalProgress(),
    workout,
    "2026-07-23T10:00:00.000Z",
    "2026-07-23"
  );
  const second = recordLocalWorkout(
    first,
    workout,
    "2026-07-23T18:00:00.000Z",
    "2026-07-23"
  );

  assert.equal(second.workoutsCompleted, 2);
  assert.deepEqual(second.trainingDates, ["2026-07-23"]);
});

test("does not double count the same completion id", () => {
  const first = recordLocalWorkout(
    createEmptyLocalProgress(),
    workout,
    "2026-07-23T10:00:00.000Z",
    "2026-07-23"
  );
  const repeated = recordLocalWorkout(
    first,
    workout,
    "2026-07-23T10:00:00.000Z",
    "2026-07-23"
  );

  assert.equal(repeated, first);
});

test("updates protein count without double counting answer changes", () => {
  const progress = recordLocalWorkout(
    createEmptyLocalProgress(),
    workout,
    "2026-07-23T10:00:00.000Z",
    "2026-07-23"
  );
  const drink = updateLastWorkoutProtein(
    progress,
    progress.lastWorkout!.id,
    "protein_drink",
    "2026-07-23T10:05:00.000Z"
  );
  const food = updateLastWorkoutProtein(
    drink,
    drink.lastWorkout!.id,
    "protein_food",
    "2026-07-23T10:06:00.000Z"
  );
  const pending = updateLastWorkoutProtein(
    food,
    food.lastWorkout!.id,
    "remind_later",
    "2026-07-23T10:07:00.000Z"
  );

  assert.equal(drink.proteinCheckinsCompleted, 1);
  assert.equal(food.proteinCheckinsCompleted, 1);
  assert.equal(pending.proteinCheckinsCompleted, 0);
});

test("calculates a current consecutive local training-day streak", () => {
  assert.equal(
    calculateTrainingStreak(
      ["2026-07-20", "2026-07-21", "2026-07-22"],
      "2026-07-23"
    ),
    3
  );
  assert.equal(
    calculateTrainingStreak(["2026-07-18", "2026-07-19"], "2026-07-23"),
    0
  );
});

test("returns progress stats from aggregate state", () => {
  const progress = {
    ...createEmptyLocalProgress(),
    workoutsCompleted: 3,
    trainingDates: ["2026-07-21", "2026-07-22", "2026-07-23"],
    proteinCheckinsCompleted: 2
  };

  assert.deepEqual(getLocalProgressStats(progress, "2026-07-23"), {
    workoutsCompleted: 3,
    trainingDays: 3,
    currentTrainingStreak: 3,
    proteinCheckinsCompleted: 2
  });
});

test("falls back safely for invalid or incompatible stored JSON", () => {
  assert.deepEqual(parseLocalProgress("{broken"), createEmptyLocalProgress());
  assert.deepEqual(
    parseLocalProgress(JSON.stringify({ version: 99 })),
    createEmptyLocalProgress()
  );
});

test("normalizes duplicate and malformed stored training dates", () => {
  const parsed = parseLocalProgress(
    JSON.stringify({
      version: 1,
      workoutsCompleted: 2,
      trainingDates: ["2026-07-23", "wrong", "2026-07-23"],
      proteinCheckinsCompleted: 0,
      lastWorkout: null
    })
  );

  assert.deepEqual(parsed.trainingDates, ["2026-07-23"]);
});
