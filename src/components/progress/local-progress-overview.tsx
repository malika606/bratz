"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProteinCheckIn, proteinStatusLabels } from "./protein-check-in";
import { useLocalProgress } from "@/hooks/use-local-progress";
import {
  getLocalProgressStats,
  toLocalDateKey
} from "@/lib/local-progress";
import {
  SectionTitle,
  StatusPill,
  SurfaceCard
} from "@/components/ui";
import type { WorkoutFocus } from "@/types/workout";

const focusLabels: Record<WorkoutFocus, string> = {
  lower_glutes: "Ноги и ягодицы",
  upper_body: "Верх тела",
  full_body: "Всё тело",
  recovery: "Восстановление"
};

function formatWorkoutDate(value: string) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function StatCard({
  label,
  value,
  detail
}: {
  label: string;
  value: number;
  detail: string;
}) {
  return (
    <SurfaceCard>
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="mt-4 text-3xl font-black">{value}</p>
      <p className="mt-1 text-xs leading-5 text-[var(--soft)]">{detail}</p>
    </SurfaceCard>
  );
}

export function LocalProgressOverview({
  compact = false
}: {
  compact?: boolean;
}) {
  const {
    clearProgress,
    hydrated,
    progress,
    setProteinStatus,
    storageError
  } = useLocalProgress();
  const [confirmClear, setConfirmClear] = useState(false);
  const todayDate = useMemo(() => toLocalDateKey(new Date()), []);
  const stats = getLocalProgressStats(progress, todayDate);
  const lastWorkout = progress.lastWorkout;

  if (!hydrated) {
    return (
      <SurfaceCard>
        <p className="text-sm text-[var(--muted)]">
          Загружаем локальный прогресс…
        </p>
      </SurfaceCard>
    );
  }

  if (!lastWorkout) {
    return (
      <SurfaceCard>
        <div className="space-y-4">
          <div>
            <StatusPill>Локальная демо-версия</StatusPill>
            <h2 className="mt-3 text-xl font-black">Пока нет тренировок</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              Заверши первую локальную тренировку — здесь появятся серия,
              счётчик и последняя сводка.
            </p>
          </div>
          <Link
            className="bratz-primary-action inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-[linear-gradient(105deg,#a44bff,#d24fe3_55%,#f653b9)] px-4 text-sm font-extrabold text-white outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            href="/check-in"
          >
            Начать с проверки
          </Link>
          {storageError ? (
            <p className="text-xs font-bold text-[#e8cfac]" role="alert">
              {storageError}
            </p>
          ) : null}
        </div>
      </SurfaceCard>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          detail="в этом браузере"
          label="Тренировки"
          value={stats.workoutsCompleted}
        />
        <StatCard
          detail="дней подряд"
          label="Локальная серия"
          value={stats.currentTrainingStreak}
        />
        {!compact ? (
          <>
            <StatCard
              detail="уникальных дат"
              label="Тренировочные дни"
              value={stats.trainingDays}
            />
            <StatCard
              detail="простых отметок"
              label="Белок закрыт"
              value={stats.proteinCheckinsCompleted}
            />
          </>
        ) : null}
      </div>

      <SurfaceCard highlighted>
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-2">
              <StatusPill
                tone={lastWorkout.isPartial ? "warning" : "success"}
              >
                {lastWorkout.isPartial ? "Частично" : "Выполнено"}
              </StatusPill>
              <div>
                <p className="text-xs text-[var(--muted)]">
                  Последняя тренировка
                </p>
                <h2 className="mt-1 text-xl font-black">
                  {lastWorkout.titleRu}
                </h2>
              </div>
            </div>
            <span className="text-right text-xs leading-5 text-[var(--muted)]">
              {formatWorkoutDate(lastWorkout.completedAtIso)}
            </span>
          </div>

          <dl className="divide-y divide-white/[0.07] text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--muted)]">Фокус</dt>
              <dd className="text-right font-bold">
                {focusLabels[lastWorkout.focus]}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--muted)]">Упражнения</dt>
              <dd className="text-right font-bold">
                {lastWorkout.completedExercises} из{" "}
                {lastWorkout.totalExercises}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--muted)]">Подходы</dt>
              <dd className="text-right font-bold">{lastWorkout.totalSets}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--muted)]">Белковая отметка</dt>
              <dd className="max-w-[60%] text-right font-bold">
                {lastWorkout.proteinStatus
                  ? proteinStatusLabels[lastWorkout.proteinStatus]
                  : "Ждёт ответа"}
              </dd>
            </div>
          </dl>

          {lastWorkout.proteinStatus === "remind_later" ? (
            <p className="rounded-2xl border border-[var(--warning)]/45 bg-[var(--warning)]/10 p-4 text-sm leading-6 text-[#e8cfac]">
              Локальное напоминание активно: выбери белковую отметку ниже,
              когда будешь готова.
            </p>
          ) : null}
        </div>
      </SurfaceCard>

      {compact ? (
        <Link
          className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm font-bold text-[var(--soft)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          href="/progress"
        >
          Открыть локальный прогресс
        </Link>
      ) : (
        <>
          <ProteinCheckIn
            currentStatus={lastWorkout.proteinStatus}
            onSelect={(status) =>
              setProteinStatus(lastWorkout.id, status)
            }
            storageError={storageError}
          />

          <SurfaceCard className="border-dashed bg-transparent">
            <div className="space-y-4">
              <div>
                <SectionTitle>Демо-данные</SectionTitle>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Храним только агрегированную локальную сводку и счётчики.
                  Подходы, заметки, ответы о самочувствии и личные данные не
                  сохраняются.
                </p>
              </div>

              {confirmClear ? (
                <div className="space-y-3 rounded-2xl border border-[var(--warning)]/45 bg-[var(--warning)]/10 p-4">
                  <p className="text-sm font-bold text-[#e8cfac]">
                    Очистить весь локальный демо-прогресс?
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      className="bratz-primary-action min-h-12 rounded-2xl bg-[linear-gradient(105deg,#a44bff,#d24fe3_55%,#f653b9)] px-3 text-xs font-extrabold text-white"
                      onClick={() => {
                        clearProgress();
                        setConfirmClear(false);
                      }}
                      type="button"
                    >
                      Да, очистить
                    </button>
                    <button
                      className="min-h-12 rounded-2xl border border-white/10 px-3 text-xs font-bold"
                      onClick={() => setConfirmClear(false)}
                      type="button"
                    >
                      Отмена
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  className="min-h-12 w-full rounded-2xl border border-white/10 px-4 text-sm font-bold text-[var(--muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  onClick={() => setConfirmClear(true)}
                  type="button"
                >
                  Сбросить локальные демо-данные
                </button>
              )}
            </div>
          </SurfaceCard>
        </>
      )}

      {storageError && compact ? (
        <p className="text-xs font-bold text-[#e8cfac]" role="alert">
          {storageError}
        </p>
      ) : null}
    </div>
  );
}
