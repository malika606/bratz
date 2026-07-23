import assert from "node:assert/strict";
import test from "node:test";
import { getWorkoutPreview } from "./workout-recommendation.ts";
import type { TodayCheckInData } from "../types/check-in.ts";

function createCheckIn(
  overrides: Partial<TodayCheckInData> = {}
): TodayCheckInData {
  return {
    energyLevel: 8,
    availableMinutes: 60,
    soreness: {
      legs: "none",
      glutes: "none",
      back: "none",
      arms: "none",
      shoulders: "none",
      core: "none"
    },
    sleepQuality: "good",
    foodStatus: "ate_normal",
    currentFeeling: "normal",
    desiredFocus: "planned",
    ...overrides
  };
}

test("returns the same preview for identical input", () => {
  const input = {
    checkIn: createCheckIn({ desiredFocus: "lower_glutes" }),
    plannedFocus: "upper_body" as const
  };

  assert.deepEqual(getWorkoutPreview(input), getWorkoutPreview(input));
});

test("keeps a supported focus for a good check-in", () => {
  const preview = getWorkoutPreview({
    checkIn: createCheckIn({ desiredFocus: "lower_glutes" }),
    plannedFocus: "upper_body"
  });

  assert.equal(preview.focus, "lower_glutes");
  assert.equal(preview.variant, "standard");
  assert.equal(preview.adaptationStatus, "planned");
  assert.equal(preview.cautionNoteRu, null);
});

test("uses recovery for a severe wellbeing signal", () => {
  const preview = getWorkoutPreview({
    checkIn: createCheckIn({
      currentFeeling: "dizziness",
      desiredFocus: "lower_glutes"
    }),
    plannedFocus: "upper_body"
  });

  assert.equal(preview.focus, "recovery");
  assert.equal(preview.variant, "recovery");
  assert.equal(preview.intensity, "light");
  assert.ok(preview.ruleCodes.includes("wellbeing_signal"));
  assert.ok(preview.cautionNoteRu);
});

test("keeps every red wellbeing signal on a light recovery template", () => {
  const redSignals = [
    "weakness",
    "dizziness",
    "pain",
    "cold_sweat",
    "near_fainting"
  ] as const;

  for (const currentFeeling of redSignals) {
    const preview = getWorkoutPreview({
      checkIn: createCheckIn({
        currentFeeling,
        desiredFocus: "lower_glutes"
      }),
      plannedFocus: "upper_body"
    });
    const exerciseNames = preview.blocks.flatMap((block) =>
      block.exercises.map((exercise) => exercise.nameRu)
    );

    assert.equal(preview.focus, "recovery", currentFeeling);
    assert.equal(preview.variant, "recovery", currentFeeling);
    assert.equal(preview.intensity, "light", currentFeeling);
    assert.ok(preview.ruleCodes.includes("wellbeing_signal"), currentFeeling);
    assert.ok(
      !exerciseNames.includes("Румынская тяга") &&
        !exerciseNames.includes("Жим ногами"),
      currentFeeling
    );
  }
});

test("uses recovery when energy is very low", () => {
  const preview = getWorkoutPreview({
    checkIn: createCheckIn({
      energyLevel: 2,
      desiredFocus: "upper_body"
    }),
    plannedFocus: "upper_body"
  });

  assert.equal(preview.focus, "recovery");
  assert.equal(preview.variant, "recovery");
  assert.ok(preview.ruleCodes.includes("very_low_energy"));
});

test("redirects a fasted lower-body request away from lower strength", () => {
  const preview = getWorkoutPreview({
    checkIn: createCheckIn({
      foodStatus: "did_not_eat",
      desiredFocus: "lower_glutes"
    }),
    plannedFocus: "upper_body"
  });

  assert.equal(preview.focus, "upper_body");
  assert.equal(preview.variant, "light");
  assert.equal(preview.adaptationStatus, "focus_changed");
  assert.ok(preview.ruleCodes.includes("fasted"));
});

test("redirects a fasted full-body request away from full-body strength", () => {
  const preview = getWorkoutPreview({
    checkIn: createCheckIn({
      foodStatus: "did_not_eat",
      desiredFocus: "full_body"
    }),
    plannedFocus: "upper_body"
  });

  assert.notEqual(preview.focus, "full_body");
  assert.equal(preview.intensity, "light");
  assert.ok(preview.ruleCodes.includes("fasted"));
});

test("keeps an explicit recovery request light", () => {
  const preview = getWorkoutPreview({
    checkIn: createCheckIn({ desiredFocus: "recovery" }),
    plannedFocus: "upper_body"
  });

  assert.equal(preview.focus, "recovery");
  assert.equal(preview.variant, "recovery");
  assert.equal(preview.intensity, "light");
  assert.equal(preview.adaptationStatus, "recovery");
});

test("keeps a fasted fallback in recovery when upper body is also sore", () => {
  const preview = getWorkoutPreview({
    checkIn: createCheckIn({
      availableMinutes: 30,
      foodStatus: "did_not_eat",
      soreness: {
        legs: "none",
        glutes: "none",
        back: "strong",
        arms: "strong",
        shoulders: "strong",
        core: "none"
      },
      desiredFocus: "lower_glutes"
    }),
    plannedFocus: "upper_body"
  });

  assert.equal(preview.focus, "recovery");
  assert.equal(preview.variant, "recovery");
  assert.equal(preview.adaptationStatus, "recovery");
});

test("redirects strong soreness away from the requested focus", () => {
  const preview = getWorkoutPreview({
    checkIn: createCheckIn({
      soreness: {
        legs: "strong",
        glutes: "strong",
        back: "none",
        arms: "none",
        shoulders: "none",
        core: "none"
      },
      desiredFocus: "lower_glutes"
    }),
    plannedFocus: "upper_body"
  });

  assert.equal(preview.focus, "upper_body");
  assert.equal(preview.variant, "light");
  assert.ok(preview.ruleCodes.includes("relevant_strong_soreness"));
});

test("reduces a preview for poor sleep and lower energy", () => {
  const preview = getWorkoutPreview({
    checkIn: createCheckIn({
      energyLevel: 5,
      sleepQuality: "poor",
      desiredFocus: "upper_body"
    }),
    plannedFocus: "upper_body"
  });

  assert.equal(preview.focus, "upper_body");
  assert.equal(preview.variant, "light");
  assert.equal(preview.adaptationStatus, "reduced");
  assert.ok(preview.ruleCodes.includes("low_energy"));
  assert.ok(preview.ruleCodes.includes("poor_sleep"));
  assert.ok(preview.cautionNoteRu);
});

test("caps a 30-minute preview at three exercises", () => {
  const preview = getWorkoutPreview({
    checkIn: createCheckIn({
      availableMinutes: 30,
      desiredFocus: "full_body"
    }),
    plannedFocus: "upper_body"
  });
  const exerciseCount = preview.blocks.reduce(
    (count, block) => count + block.exercises.length,
    0
  );

  assert.equal(preview.variant, "short");
  assert.equal(preview.estimatedDurationMinutes, 30);
  assert.equal(exerciseCount, 3);
  assert.ok(preview.ruleCodes.includes("limited_time"));
});
