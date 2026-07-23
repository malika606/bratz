import assert from "node:assert/strict";
import test from "node:test";
import {
  createLocalWorkoutSession,
  getWorkoutSessionSummary,
  resizeWorkoutSets,
  validateWorkoutExercise
} from "./workout-session.ts";
import type { WorkoutPreview } from "../types/workout.ts";

const preview: WorkoutPreview = {
  focus: "upper_body",
  requestedFocus: "upper_body",
  variant: "standard",
  adaptationStatus: "planned",
  intensity: "moderate",
  titleRu: "Верх тела",
  explanationRu: "Фиксированный тестовый план.",
  estimatedDurationMinutes: 45,
  warmUpNoteRu: "Разминка.",
  cautionNoteRu: null,
  ruleCodes: ["planned_focus"],
  blocks: [
    {
      id: "main",
      titleRu: "Основной блок",
      exercises: [
        {
          exerciseId: "lat-pulldown",
          nameRu: "Тяга верхнего блока",
          primaryZones: ["back"],
          sets: 3,
          repRange: "10–12",
          techniqueTipRu: "Тяни локтями вниз."
        },
        {
          exerciseId: "walk",
          nameRu: "Спокойная ходьба",
          primaryZones: ["legs"],
          durationMinutes: 10,
          techniqueTipRu: "Держи ровное дыхание."
        }
      ]
    }
  ]
};

test("creates a session from every preview exercise", () => {
  const session = createLocalWorkoutSession({ preview });

  assert.equal(session.exercises.length, 2);
  assert.equal(session.exercises[0].sets.length, 3);
  assert.equal(session.exercises[1].sets.length, 1);
  assert.equal(session.exercises[0].status, "pending");
});

test("resizes set rows and preserves existing values", () => {
  const session = createLocalWorkoutSession({ preview });
  const current = session.exercises[0].sets;
  current[0].reps = "10";

  const resized = resizeWorkoutSets(current, 2);

  assert.equal(resized.length, 2);
  assert.equal(resized[0].reps, "10");
  assert.equal(resized[1].setIndex, 2);
});

test("requires reps, explicit weight, technique and muscle feeling", () => {
  const session = createLocalWorkoutSession({ preview });
  const validation = validateWorkoutExercise(session.exercises[0]);

  assert.equal(validation.isValid, false);
  assert.deepEqual(validation.messages, [
    "Укажи повторы для каждого выполненного подхода.",
    "Укажи вес для каждого подхода. Для веса тела введи 0.",
    "Оцени, как держалась техника.",
    "Отметь ощущение в мышцах."
  ]);
});

test("accepts zero as an explicit bodyweight value", () => {
  const session = createLocalWorkoutSession({ preview });
  const log = session.exercises[0];
  log.sets = log.sets.map((set) => ({
    ...set,
    reps: "10",
    weightKg: "0"
  }));
  log.techniqueRating = 3;
  log.muscleFeeling = "working";

  assert.equal(validateWorkoutExercise(log).isValid, true);
});

test("validates timed exercises without strength-only fields", () => {
  const session = createLocalWorkoutSession({ preview });
  const log = session.exercises[1];
  log.sets[0].durationMinutes = "8";
  log.techniqueRating = 5;
  log.muscleFeeling = "light";

  assert.equal(validateWorkoutExercise(log).isValid, true);
});

test("rejects invalid timed duration", () => {
  const session = createLocalWorkoutSession({ preview });
  const log = session.exercises[1];
  log.sets[0].durationMinutes = "0";
  log.techniqueRating = 3;
  log.muscleFeeling = "light";

  assert.equal(validateWorkoutExercise(log).isValid, false);
});

test("builds full and partial summaries from completed logs only", () => {
  const fullSession = createLocalWorkoutSession({ preview });
  fullSession.exercises.forEach((exercise) => {
    exercise.status = "completed";
  });

  const full = getWorkoutSessionSummary(fullSession);
  assert.equal(full.completedExercises, 2);
  assert.equal(full.totalSets, 4);
  assert.equal(full.isPartial, false);

  fullSession.exercises[1].status = "pending";
  const partial = getWorkoutSessionSummary(fullSession);
  assert.equal(partial.completedExercises, 1);
  assert.equal(partial.totalSets, 3);
  assert.equal(partial.isPartial, true);
});
