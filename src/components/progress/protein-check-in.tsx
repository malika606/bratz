"use client";

import { StatusPill, SurfaceCard } from "@/components/ui";
import {
  proteinStatuses,
  type ProteinStatus
} from "@/types/local-progress";

export const proteinStatusLabels: Record<ProteinStatus, string> = {
  protein_drink: "Выпила протеин",
  protein_food: "Поела белок",
  remind_later: "Напомни позже",
  skipped: "Сегодня пропущу"
};

const proteinFeedback: Record<ProteinStatus, string> = {
  protein_drink:
    "Отлично. Мышцы получили материал, BRATZ получил галочку. Все при деле.",
  protein_food:
    "Засчитано. Протеин — не единственный путь. Белок есть белок, без драматургии.",
  remind_later:
    "Сохранили напоминание только внутри приложения. Внешнее уведомление не запланировано.",
  skipped:
    "Поняла. Один пропуск ничего не ломает — завтра просто продолжаем."
};

export function ProteinCheckIn({
  currentStatus,
  onSelect,
  storageError
}: {
  currentStatus: ProteinStatus | null;
  onSelect: (status: ProteinStatus) => void;
  storageError?: string | null;
}) {
  return (
    <SurfaceCard highlighted>
      <div className="space-y-5">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <StatusPill tone="accent">После тренировки</StatusPill>
            {currentStatus ? (
              <StatusPill
                tone={
                  currentStatus === "remind_later" ? "warning" : "success"
                }
              >
                {proteinStatusLabels[currentStatus]}
              </StatusPill>
            ) : null}
          </div>
          <h2 className="text-xl font-black">
            Белок после тренировки закрываем?
          </h2>
          <p className="text-sm leading-6 text-[var(--muted)]">
            Только простая отметка — без граммов, калорий и дневника питания.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {proteinStatuses.map((status) => (
            <button
              aria-pressed={currentStatus === status}
              className={`min-h-14 rounded-2xl border px-3 py-2 text-xs font-extrabold leading-4 outline-none transition active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                currentStatus === status
                  ? "border-[var(--accent)] bg-[linear-gradient(105deg,rgba(185,92,255,0.22),rgba(255,95,200,0.14))] text-[var(--accent-soft)] shadow-[0_8px_24px_rgba(112,44,161,0.16)]"
                  : "border-white/10 bg-white/[0.035] text-[var(--soft)]"
              }`}
              key={status}
              onClick={() => onSelect(status)}
              type="button"
            >
              {proteinStatusLabels[status]}
            </button>
          ))}
        </div>

        {currentStatus ? (
          <p
            className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4 text-sm leading-6 text-[var(--soft)]"
            role="status"
          >
            {proteinFeedback[currentStatus]}
          </p>
        ) : (
          <p className="text-xs leading-5 text-[var(--muted)]">
            Можно выбрать ответ сейчас или вернуться к нему в разделе
            «Прогресс».
          </p>
        )}

        {storageError ? (
          <p className="text-xs font-bold text-[#e8cfac]" role="alert">
            {storageError}
          </p>
        ) : null}
      </div>
    </SurfaceCard>
  );
}
