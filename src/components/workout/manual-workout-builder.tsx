"use client";

import { useMemo, useState } from "react";
import {
  createManualWorkoutPreview,
  exerciseLibraryCategoryLabels,
  filterExerciseCatalog,
  getAvailableLibraryCategories,
  isMockExerciseId
} from "@/lib/workout-builder";
import { mockExerciseCatalog, type MockExerciseId } from "@/data/mock-exercise-catalog";
import { SectionTitle, StatusPill, SurfaceCard } from "@/components/ui";
import type {
  ExerciseLibraryCategory,
  WorkoutFocus,
  WorkoutPreview
} from "@/types/workout";

const initialCategoryByFocus: Record<
  WorkoutFocus,
  ExerciseLibraryCategory | "all"
> = {
  lower_glutes: "glutes",
  upper_body: "back",
  full_body: "all",
  recovery: "recovery"
};

export function ManualWorkoutBuilder({
  basePreview,
  onStart
}: {
  basePreview: WorkoutPreview;
  onStart: (preview: WorkoutPreview) => void;
}) {
  const availableCategories = useMemo(
    () => getAvailableLibraryCategories(basePreview),
    [basePreview]
  );
  const [category, setCategory] = useState<
    ExerciseLibraryCategory | "all"
  >(initialCategoryByFocus[basePreview.focus]);
  const [query, setQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<MockExerciseId[]>([]);

  const visibleExercises = useMemo(
    () =>
      filterExerciseCatalog({
        availableCategories,
        category,
        query
      }),
    [availableCategories, category, query]
  );
  const selectedExercises = selectedIds.map(
    (id) => mockExerciseCatalog[id]
  );
  const isRestricted = availableCategories.length < 8;

  function toggleExercise(id: string) {
    if (!isMockExerciseId(id)) return;

    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((currentId) => currentId !== id)
        : [...current, id]
    );
  }

  function startWorkout() {
    if (selectedIds.length === 0) return;
    onStart(
      createManualWorkoutPreview({
        basePreview,
        exerciseIds: selectedIds
      })
    );
  }

  return (
    <section className="space-y-5">
      <SurfaceCard highlighted>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StatusPill tone="accent">Главный путь</StatusPill>
            <StatusPill>{selectedIds.length} выбрано</StatusPill>
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-[-0.035em]">
              Собери тренировку сама
            </h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              Выбирай знакомые упражнения. Подходы, повторы и вес настроишь
              уже в режиме тренировки.
            </p>
          </div>
        </div>
      </SurfaceCard>

      {isRestricted ? (
        <div
          className="rounded-2xl border border-[var(--warning)]/45 bg-[var(--warning)]/10 p-4"
          role="status"
        >
          <p className="text-sm font-bold text-[#e8cfac]">
            Выбор ограничен результатом проверки
          </p>
          <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
            Показываем только категории, совместимые с текущим облегчённым
            или восстановительным фокусом.
          </p>
        </div>
      ) : null}

      <SurfaceCard>
        <div className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-extrabold">Найти упражнение</span>
            <input
              className="min-h-13 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-base outline-none placeholder:text-[var(--muted)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Например, тяга или гантели"
              type="search"
              value={query}
            />
          </label>

          <div
            aria-label="Категории упражнений"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
            role="group"
          >
            <button
              aria-pressed={category === "all"}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-xs font-bold ${
                category === "all"
                  ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                  : "border-white/10 bg-white/[0.035] text-[var(--muted)]"
              }`}
              onClick={() => setCategory("all")}
              type="button"
            >
              Все
            </button>
            {availableCategories.map((categoryId) => (
              <button
                aria-pressed={category === categoryId}
                className={`min-h-11 shrink-0 rounded-full border px-4 text-xs font-bold ${
                  category === categoryId
                    ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                    : "border-white/10 bg-white/[0.035] text-[var(--muted)]"
                }`}
                key={categoryId}
                onClick={() => setCategory(categoryId)}
                type="button"
              >
                {exerciseLibraryCategoryLabels[categoryId]}
              </button>
            ))}
          </div>
        </div>
      </SurfaceCard>

      <div className="space-y-3">
        <SectionTitle aside={`${visibleExercises.length} найдено`}>
          Библиотека
        </SectionTitle>

        {visibleExercises.length > 0 ? (
          visibleExercises.map((exercise) => {
            const selected =
              isMockExerciseId(exercise.id) &&
              selectedIds.includes(exercise.id);

            return (
              <SurfaceCard
                className={
                  selected
                    ? "border-[var(--accent)]/55 bg-[var(--accent)]/[0.08]"
                    : ""
                }
                key={exercise.id}
              >
                <article className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
                        {
                          exerciseLibraryCategoryLabels[
                            exercise.libraryCategory
                          ]
                        }
                      </p>
                      <h3 className="mt-2 text-lg font-black">
                        {exercise.nameRu}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                        {exercise.equipmentRu} ·{" "}
                        {exercise.recommendedSetRange.min}–
                        {exercise.recommendedSetRange.max} подх. ·{" "}
                        {exercise.recommendedRepRangeRu}
                      </p>
                    </div>
                    <button
                      aria-pressed={selected}
                      className={`min-h-11 shrink-0 rounded-xl border px-4 text-xs font-extrabold ${
                        selected
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                          : "border-white/10 bg-white/[0.05] text-[var(--soft)]"
                      }`}
                      onClick={() => toggleExercise(exercise.id)}
                      type="button"
                    >
                      {selected ? "Добавлено" : "Добавить"}
                    </button>
                  </div>

                  <div className="rounded-2xl border border-white/[0.07] bg-black/10 p-3">
                    <p className="text-xs font-bold text-[var(--soft)]">
                      Как делать
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                      {exercise.techniqueTipRu}
                    </p>
                    {exercise.safetyNoteRu ? (
                      <p className="mt-2 text-xs leading-5 text-[#e8cfac]">
                        Важно: {exercise.safetyNoteRu}
                      </p>
                    ) : null}
                  </div>
                </article>
              </SurfaceCard>
            );
          })
        ) : (
          <SurfaceCard className="border-dashed bg-transparent">
            <p className="text-sm font-bold">Ничего не найдено</p>
            <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
              Сбрось поиск или выбери другую категорию.
            </p>
            <button
              className="mt-4 min-h-11 rounded-xl border border-white/10 px-4 text-xs font-extrabold"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              type="button"
            >
              Показать всё
            </button>
          </SurfaceCard>
        )}
      </div>

      <SurfaceCard>
        <div className="space-y-4">
          <SectionTitle aside={`${selectedExercises.length} упр.`}>
            Моя тренировка
          </SectionTitle>
          {selectedExercises.length > 0 ? (
            <ol className="divide-y divide-white/[0.07]">
              {selectedExercises.map((exercise, index) => (
                <li
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  key={exercise.id}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold">
                      {index + 1}. {exercise.nameRu}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {exercise.defaultSets} подх. ·{" "}
                      {exercise.recommendedRepRangeRu}
                    </p>
                  </div>
                  <button
                    className="min-h-10 shrink-0 rounded-xl border border-white/10 px-3 text-xs font-bold text-[var(--muted)]"
                    onClick={() => toggleExercise(exercise.id)}
                    type="button"
                  >
                    Убрать
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 p-4 text-sm leading-6 text-[var(--muted)]">
              Пока пусто. Добавь хотя бы одно упражнение из библиотеки.
            </div>
          )}
        </div>
      </SurfaceCard>

      <button
        className="bratz-primary-action min-h-14 w-full rounded-2xl px-5 text-sm font-extrabold text-white outline-none disabled:cursor-not-allowed disabled:opacity-45"
        disabled={selectedIds.length === 0}
        onClick={startWorkout}
        type="button"
      >
        Начать мою тренировку · {selectedIds.length}
      </button>
      <p className="px-2 text-center text-xs leading-5 text-[var(--muted)]">
        Выбор хранится только на этом экране. Никакие данные не отправляются.
      </p>
    </section>
  );
}
