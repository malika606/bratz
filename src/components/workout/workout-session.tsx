"use client";

import { useMemo, useState } from "react";
import { ProteinCheckIn } from "@/components/progress/protein-check-in";
import { useLocalProgress } from "@/hooks/use-local-progress";
import {
  createLocalWorkoutSession,
  fillWorkoutSets,
  getWorkoutSessionSummary,
  maxWorkoutSetCount,
  resizeWorkoutSets,
  validateWorkoutExercise
} from "@/lib/workout-session";
import {
  PageHeader,
  SectionTitle,
  StatusPill,
  SurfaceCard
} from "@/components/ui";
import {
  muscleFeelings,
  techniqueRatings,
  type LocalWorkoutSession,
  type MuscleFeeling,
  type TechniqueRating,
  type WorkoutSessionExerciseLog
} from "@/types/workout-session";
import type {
  ProteinStatus,
  SavedWorkoutSummary
} from "@/types/local-progress";
import type { WorkoutFocus, WorkoutPreview } from "@/types/workout";

const focusLabels: Record<WorkoutFocus, string> = {
  lower_glutes: "Ноги и ягодицы",
  upper_body: "Верх тела",
  full_body: "Всё тело",
  recovery: "Восстановление"
};

const techniqueLabels: Record<TechniqueRating, string> = {
  1: "Рассыпалась",
  2: "Нестабильно",
  3: "Нормально",
  4: "Чисто",
  5: "Уверенно"
};

const muscleLabels: Record<MuscleFeeling, string> = {
  light: "Почти не чувствую",
  working: "Мышцы работают",
  strong: "Сильно забилось"
};

function getPrescription(exercise: WorkoutSessionExerciseLog["exercise"]) {
  if (exercise.durationMinutes !== undefined) {
    return `${exercise.durationMinutes} минут`;
  }

  return `${exercise.sets ?? 1} × ${exercise.repRange ?? "по самочувствию"}`;
}

function ChoiceButton({
  children,
  onClick,
  selected
}: {
  children: React.ReactNode;
  onClick: () => void;
  selected: boolean;
}) {
  return (
    <button
      aria-pressed={selected}
      className={`min-h-12 rounded-2xl border px-3 text-xs font-bold outline-none transition active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
        selected
          ? "border-[var(--accent)] bg-[linear-gradient(105deg,rgba(185,92,255,0.22),rgba(255,95,200,0.14))] text-[var(--accent-soft)]"
          : "border-white/10 bg-white/[0.035] text-[var(--soft)]"
      }`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function WorkoutSummary({
  onClose,
  onProteinSelect,
  savedWorkout,
  session,
  storageError
}: {
  onClose: () => void;
  onProteinSelect: (status: ProteinStatus) => void;
  savedWorkout: SavedWorkoutSummary;
  session: LocalWorkoutSession;
  storageError: string | null;
}) {
  const summary = getWorkoutSessionSummary(session);

  return (
    <div className="space-y-6">
      <PageHeader
        description="Краткий итог сохранён локально и появится на главном экране и в прогрессе."
        eyebrow="Локальная тренировка"
        title="Тренировка закрыта"
      />

      <SurfaceCard highlighted>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <StatusPill tone="success">Готово</StatusPill>
            {summary.isPartial ? (
              <StatusPill tone="warning">Частично</StatusPill>
            ) : (
              <StatusPill>План выполнен</StatusPill>
            )}
          </div>
          <h2 className="text-2xl font-black tracking-[-0.035em]">
            {summary.titleRu}
          </h2>
          <p className="text-sm leading-6 text-[var(--soft)]">
            {summary.messageRu}
          </p>
        </div>
      </SurfaceCard>

      <div className="grid grid-cols-2 gap-3">
        <SurfaceCard>
          <p className="text-xs text-[var(--muted)]">Упражнения</p>
          <p className="mt-4 text-3xl font-black">
            {summary.completedExercises}
            <span className="text-base text-[var(--muted)]">
              {" "}
              / {summary.totalExercises}
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--soft)]">выполнено</p>
        </SurfaceCard>
        <SurfaceCard>
          <p className="text-xs text-[var(--muted)]">Подходы</p>
          <p className="mt-4 text-3xl font-black">{summary.totalSets}</p>
          <p className="mt-1 text-xs text-[var(--soft)]">записано</p>
        </SurfaceCard>
      </div>

      <SurfaceCard>
        <div className="space-y-3">
          <SectionTitle>Сводка</SectionTitle>
          <dl className="divide-y divide-white/[0.07] text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--muted)]">Фокус</dt>
              <dd className="text-right font-bold">
                {focusLabels[summary.focus]}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--muted)]">Ориентир по времени</dt>
              <dd className="text-right font-bold">
                {summary.estimatedDurationMinutes} минут
              </dd>
            </div>
          </dl>
        </div>
      </SurfaceCard>

      {summary.completedExerciseNames.length > 0 ? (
        <SurfaceCard>
          <div className="space-y-3">
            <SectionTitle>Что выполнено</SectionTitle>
            <ul className="space-y-2 text-sm text-[var(--soft)]">
              {summary.completedExerciseNames.map((name) => (
                <li className="flex gap-2" key={name}>
                  <span aria-hidden="true" className="text-[var(--success)]">
                    ✓
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </SurfaceCard>
      ) : null}

      <ProteinCheckIn
        currentStatus={savedWorkout.proteinStatus}
        onSelect={onProteinSelect}
        storageError={storageError}
      />

      <SurfaceCard className="border-dashed bg-transparent">
        <p className="text-sm leading-6 text-[var(--muted)]">
          В браузере хранится только эта агрегированная сводка и локальные
          счётчики. Подходы, веса, заметки и ответы о самочувствии не
          сохраняются.
        </p>
      </SurfaceCard>

      <button
        className="min-h-13 w-full rounded-2xl border border-white/10 bg-white/[0.05] px-5 text-sm font-extrabold text-[var(--foreground)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        onClick={onClose}
        type="button"
      >
        Вернуться к предпросмотру
      </button>
    </div>
  );
}

export function WorkoutSession({
  onClose,
  preview
}: {
  onClose: () => void;
  preview: WorkoutPreview;
}) {
  const { saveWorkout, setProteinStatus, storageError } =
    useLocalProgress();
  const [session, setSession] = useState(() =>
    createLocalWorkoutSession({ preview })
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [validationMessages, setValidationMessages] = useState<string[]>([]);
  const [completionMessage, setCompletionMessage] = useState<string | null>(
    null
  );
  const [confirmPartial, setConfirmPartial] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [savedWorkout, setSavedWorkout] =
    useState<SavedWorkoutSummary | null>(null);
  const [quickFillValues, setQuickFillValues] = useState<
    Record<string, { reps: string; weightKg: string }>
  >({});

  const completedCount = useMemo(
    () =>
      session.exercises.filter((exercise) => exercise.status === "completed")
        .length,
    [session.exercises]
  );

  if (completed && savedWorkout) {
    return (
      <WorkoutSummary
        onClose={onClose}
        onProteinSelect={(status) => {
          const updated = setProteinStatus(savedWorkout.id, status);
          if (updated) setSavedWorkout(updated);
        }}
        savedWorkout={savedWorkout}
        session={session}
        storageError={storageError}
      />
    );
  }

  if (session.exercises.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader
          description="В предпросмотре пока нет упражнений, поэтому локальную тренировку начать нельзя."
          eyebrow="Локальная тренировка"
          title="План пуст"
        />
        <SurfaceCard>
          <p className="text-sm leading-6 text-[var(--muted)]">
            Вернись к проверке состояния и сформируй непустой предпросмотр.
          </p>
        </SurfaceCard>
        <button
          className="min-h-13 w-full rounded-2xl border border-white/10 px-5 text-sm font-extrabold"
          onClick={onClose}
          type="button"
        >
          Вернуться
        </button>
      </div>
    );
  }

  const activeLog = session.exercises[activeIndex];
  const progressPercent = Math.round(
    (completedCount / session.exercises.length) * 100
  );
  const activeQuickFill = quickFillValues[activeLog.id] ?? {
    reps: "",
    weightKg: ""
  };

  function updateActive(
    updater: (current: WorkoutSessionExerciseLog) => WorkoutSessionExerciseLog
  ) {
    setSession((current) => ({
      ...current,
      exercises: current.exercises.map((exercise, index) =>
        index === activeIndex
          ? { ...updater(exercise), status: "pending" }
          : exercise
      )
    }));
    setValidationMessages([]);
    setCompletionMessage(null);
    setConfirmPartial(false);
  }

  function updateSet(
    setIndex: number,
    field: "durationMinutes" | "reps" | "weightKg",
    value: string
  ) {
    updateActive((current) => ({
      ...current,
      sets: current.sets.map((set) =>
        set.setIndex === setIndex ? { ...set, [field]: value } : set
      )
    }));
  }

  function updateQuickFill(
    field: "reps" | "weightKg",
    value: string
  ) {
    setQuickFillValues((current) => ({
      ...current,
      [activeLog.id]: {
        ...activeQuickFill,
        [field]: value
      }
    }));
  }

  function applyQuickFill(field: "reps" | "weightKg") {
    const value = activeQuickFill[field];
    if (value.trim() === "") return;

    updateActive((current) => ({
      ...current,
      sets: fillWorkoutSets(current.sets, field, value)
    }));
  }

  function markActiveComplete() {
    const validation = validateWorkoutExercise(activeLog);
    if (!validation.isValid) {
      setValidationMessages(validation.messages);
      return;
    }

    const nextPendingIndex = session.exercises.findIndex(
      (exercise, index) =>
        index !== activeIndex && exercise.status === "pending"
    );

    setSession((current) => ({
      ...current,
      exercises: current.exercises.map((exercise, index) =>
        index === activeIndex
          ? { ...exercise, status: "completed" }
          : exercise
      )
    }));
    setValidationMessages([]);
    setCompletionMessage("Упражнение отмечено. Данные сохранены только локально.");

    if (nextPendingIndex >= 0) {
      setActiveIndex(nextPendingIndex);
    }
  }

  function requestCompletion() {
    if (completedCount === 0) {
      setCompletionMessage(
        "Сначала отметь выполненным хотя бы одно упражнение."
      );
      setConfirmPartial(false);
      return;
    }

    if (completedCount < session.exercises.length) {
      setCompletionMessage(null);
      setConfirmPartial(true);
      return;
    }

    completeWorkout();
  }

  function finishPartialWorkout() {
    setConfirmPartial(false);
    completeWorkout();
  }

  function completeWorkout() {
    const summary = getWorkoutSessionSummary(session);
    const persistedWorkout = saveWorkout(summary);
    setSavedWorkout(persistedWorkout);
    setCompleted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        description="Записывай подходы без спешки. Всё хранится только в состоянии этого экрана."
        eyebrow="Локальная тренировка"
        title={session.titleRu}
      />

      <SurfaceCard highlighted>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <StatusPill tone="accent">
                {focusLabels[session.focus]}
              </StatusPill>
              <StatusPill>
                {completedCount} из {session.exercises.length}
              </StatusPill>
            </div>
            <span className="text-xs font-bold text-[var(--muted)]">
              ориентир {session.estimatedDurationMinutes} мин
            </span>
          </div>
          <div
            aria-label={`Выполнено ${progressPercent} процентов тренировки`}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={progressPercent}
            className="h-2 overflow-hidden rounded-full bg-white/[0.08]"
            role="progressbar"
          >
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-[width]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </SurfaceCard>

      <nav
        aria-label="Упражнения тренировки"
        className="grid grid-cols-2 gap-2"
      >
        {session.exercises.map((log, index) => (
          <button
            aria-current={index === activeIndex ? "step" : undefined}
            className={`min-h-12 rounded-xl border px-3 py-2 text-xs font-bold leading-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              index === activeIndex
                ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                : log.status === "completed"
                  ? "border-[var(--success)]/35 bg-[var(--success)]/10 text-[#c8ddca]"
                  : "border-white/10 bg-white/[0.035] text-[var(--muted)]"
            }`}
            key={log.id}
            onClick={() => {
              setActiveIndex(index);
              setValidationMessages([]);
              setCompletionMessage(null);
              setConfirmPartial(false);
            }}
            type="button"
          >
            {log.status === "completed" ? "✓ " : ""}
            {index + 1}. {log.exercise.nameRu}
          </button>
        ))}
      </nav>

      <SurfaceCard highlighted>
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <StatusPill>{activeLog.blockTitleRu}</StatusPill>
              <h2 className="mt-3 text-2xl font-black tracking-[-0.035em]">
                {activeLog.exercise.nameRu}
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                План: {getPrescription(activeLog.exercise)}
              </p>
              {activeLog.exercise.equipmentRu ? (
                <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                  {activeLog.exercise.equipmentRu}
                  {activeLog.exercise.primaryMusclesRu?.length
                    ? ` · ${activeLog.exercise.primaryMusclesRu.join(", ")}`
                    : ""}
                </p>
              ) : null}
            </div>
            <span className="shrink-0 text-3xl font-black text-white/15">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
              Техника
            </p>
            <p className="mt-2 text-sm leading-6 text-[var(--soft)]">
              {activeLog.exercise.techniqueTipRu}
            </p>
            {activeLog.exercise.safetyNoteRu ? (
              <p className="mt-3 border-t border-white/[0.07] pt-3 text-xs leading-5 text-[#e8cfac]">
                Важно: {activeLog.exercise.safetyNoteRu}
              </p>
            ) : null}
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard>
        <div className="space-y-5">
          <SectionTitle
            aside={
              activeLog.status === "completed" ? (
                <span className="text-[var(--success)]">Отмечено</span>
              ) : (
                `Упражнение ${activeIndex + 1}`
              )
            }
          >
            Записать результат
          </SectionTitle>

          {activeLog.exercise.durationMinutes === undefined ? (
            <>
              <label className="block space-y-2">
                <span className="text-xs font-semibold text-[var(--muted)]">
                  Подходов · от 1 до 6
                </span>
                <select
                  className="min-h-13 w-full rounded-2xl border border-white/10 bg-[var(--surface-strong)] px-4 text-sm font-bold text-[var(--foreground)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  onChange={(event) => {
                    const count = Number(event.target.value);
                    updateActive((current) => ({
                      ...current,
                      completedSetCount: count,
                      sets: resizeWorkoutSets(current.sets, count)
                    }));
                  }}
                  value={activeLog.completedSetCount}
                >
                  {Array.from(
                    { length: maxWorkoutSetCount },
                    (_, index) => index + 1
                  ).map((count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ))}
                </select>
              </label>

              <div className="rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.07] p-4">
                <div className="mb-4">
                  <p className="text-sm font-extrabold">
                    Быстро заполнить все подходы
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                    Один ввод — и значения применятся ко всем активным
                    подходам. Потом можно поправить любой отдельно.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label
                      className="block text-xs font-semibold text-[var(--muted)]"
                      htmlFor="quick-fill-reps"
                    >
                      Повторы всем
                    </label>
                    <input
                      className="min-h-14 w-full rounded-2xl border border-white/10 bg-black/15 px-3 text-center text-xl font-black outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      id="quick-fill-reps"
                      inputMode="numeric"
                      min="1"
                      onChange={(event) =>
                        updateQuickFill("reps", event.target.value)
                      }
                      placeholder="10"
                      type="number"
                      value={activeQuickFill.reps}
                    />
                    <button
                      className="min-h-11 w-full rounded-xl border border-white/10 bg-white/[0.05] px-2 text-xs font-extrabold disabled:opacity-40"
                      disabled={activeQuickFill.reps.trim() === ""}
                      onClick={() => applyQuickFill("reps")}
                      type="button"
                    >
                      Применить
                    </button>
                  </div>
                  <div className="space-y-2">
                    <label
                      className="block text-xs font-semibold text-[var(--muted)]"
                      htmlFor="quick-fill-weight"
                    >
                      Вес всем, кг
                    </label>
                    <input
                      className="min-h-14 w-full rounded-2xl border border-white/10 bg-black/15 px-3 text-center text-xl font-black outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      id="quick-fill-weight"
                      inputMode="decimal"
                      min="0"
                      onChange={(event) =>
                        updateQuickFill("weightKg", event.target.value)
                      }
                      placeholder="0"
                      step="0.5"
                      type="number"
                      value={activeQuickFill.weightKg}
                    />
                    <button
                      className="min-h-11 w-full rounded-xl border border-white/10 bg-white/[0.05] px-2 text-xs font-extrabold disabled:opacity-40"
                      disabled={activeQuickFill.weightKg.trim() === ""}
                      onClick={() => applyQuickFill("weightKg")}
                      type="button"
                    >
                      Применить
                    </button>
                  </div>
                </div>
              </div>

              <details className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                <summary className="cursor-pointer list-none text-sm font-extrabold outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
                  <span className="flex items-center justify-between gap-3">
                    Настроить подходы по отдельности
                    <span
                      aria-hidden="true"
                      className="text-[var(--accent)] transition group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <div className="mt-4 space-y-4">
                  {activeLog.sets.map((set) => (
                    <fieldset
                      className="rounded-2xl border border-white/[0.07] bg-black/10 p-4"
                      key={set.setIndex}
                    >
                      <legend className="px-1 text-xs font-bold text-[var(--muted)]">
                        Подход {set.setIndex}
                      </legend>
                      <div className="grid grid-cols-2 gap-3">
                        <label className="space-y-2">
                          <span className="text-xs font-semibold text-[var(--muted)]">
                            Повторы
                          </span>
                          <input
                            className="min-h-14 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-3 text-center text-xl font-black outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                            inputMode="numeric"
                            min="1"
                            onChange={(event) =>
                              updateSet(
                                set.setIndex,
                                "reps",
                                event.target.value
                              )
                            }
                            placeholder="10"
                            type="number"
                            value={set.reps}
                          />
                        </label>
                        <label className="space-y-2">
                          <span className="text-xs font-semibold text-[var(--muted)]">
                            Вес, кг
                          </span>
                          <input
                            className="min-h-14 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-3 text-center text-xl font-black outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                            inputMode="decimal"
                            min="0"
                            onChange={(event) =>
                              updateSet(
                                set.setIndex,
                                "weightKg",
                                event.target.value
                              )
                            }
                            placeholder="0"
                            step="0.5"
                            type="number"
                            value={set.weightKg}
                          />
                        </label>
                      </div>
                    </fieldset>
                  ))}
                </div>
              </details>
            </>
          ) : (
            <label className="block space-y-2">
              <span className="text-xs font-semibold text-[var(--muted)]">
                Выполнено минут
              </span>
              <input
                className="min-h-16 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-center text-2xl font-black outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                inputMode="numeric"
                min="1"
                onChange={(event) =>
                  updateSet(
                    activeLog.sets[0].setIndex,
                    "durationMinutes",
                    event.target.value
                  )
                }
                placeholder={String(activeLog.exercise.durationMinutes)}
                type="number"
                value={activeLog.sets[0].durationMinutes}
              />
            </label>
          )}

          <fieldset className="space-y-3">
            <legend className="text-sm font-extrabold">
              Как держалась техника?
            </legend>
            <div className="grid gap-2">
              {techniqueRatings.map((rating) => (
                <ChoiceButton
                  key={rating}
                  onClick={() =>
                    updateActive((current) => ({
                      ...current,
                      techniqueRating: rating
                    }))
                  }
                  selected={activeLog.techniqueRating === rating}
                >
                  {rating} · {techniqueLabels[rating]}
                </ChoiceButton>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-sm font-extrabold">
              Что чувствуешь в мышцах?
            </legend>
            <div className="grid gap-2">
              {muscleFeelings.map((feeling) => (
                <ChoiceButton
                  key={feeling}
                  onClick={() =>
                    updateActive((current) => ({
                      ...current,
                      muscleFeeling: feeling
                    }))
                  }
                  selected={activeLog.muscleFeeling === feeling}
                >
                  {muscleLabels[feeling]}
                </ChoiceButton>
              ))}
            </div>
          </fieldset>

          <label className="block space-y-2">
            <span className="text-sm font-extrabold">
              Заметка <span className="font-normal text-[var(--muted)]">· необязательно</span>
            </span>
            <textarea
              className="min-h-24 w-full resize-y rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 outline-none placeholder:text-[var(--muted)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              maxLength={240}
              onChange={(event) =>
                updateActive((current) => ({
                  ...current,
                  note: event.target.value
                }))
              }
              placeholder="Например: последний подход дался тяжелее"
              value={activeLog.note}
            />
          </label>

          {validationMessages.length > 0 ? (
            <div
              className="rounded-2xl border border-[var(--warning)]/50 bg-[var(--warning)]/10 p-4"
              role="alert"
            >
              <p className="text-sm font-bold text-[#e8cfac]">
                Проверь запись:
              </p>
              <ul className="mt-2 space-y-1 text-xs leading-5 text-[var(--muted)]">
                {validationMessages.map((message) => (
                  <li key={message}>• {message}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <button
            className="bratz-primary-action min-h-14 w-full rounded-2xl px-5 text-sm font-extrabold text-white outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            onClick={markActiveComplete}
            type="button"
          >
            {activeLog.status === "completed"
              ? "Обновить отметку"
              : "Отметить упражнение выполненным"}
          </button>
        </div>
      </SurfaceCard>

      {completionMessage ? (
        <div
          className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-[var(--soft)]"
          role="status"
        >
          {completionMessage}
        </div>
      ) : null}

      {confirmPartial ? (
        <SurfaceCard className="border-[var(--warning)]/45">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-extrabold">
                Есть упражнения без отметки
              </h2>
              <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                Завершить тренировку всё равно? В итог войдут только отмеченные
                упражнения.
              </p>
            </div>
            <div className="grid gap-2">
              <button
                className="bratz-primary-action min-h-13 rounded-2xl px-4 text-sm font-extrabold text-white"
                onClick={finishPartialWorkout}
                type="button"
              >
                Да, завершить
              </button>
              <button
                className="min-h-12 rounded-2xl border border-white/10 px-4 text-sm font-bold"
                onClick={() => setConfirmPartial(false)}
                type="button"
              >
                Вернуться к упражнениям
              </button>
            </div>
          </div>
        </SurfaceCard>
      ) : null}

      <button
        className="min-h-13 w-full rounded-2xl border border-[var(--warning)]/35 bg-[var(--warning)]/10 px-5 text-sm font-extrabold text-[#e8cfac] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        onClick={requestCompletion}
        type="button"
      >
        Завершить тренировку
      </button>

      <p className="px-2 text-center text-xs leading-5 text-[var(--muted)]">
        Данные не покидают страницу и исчезнут после обновления.
      </p>
    </div>
  );
}
