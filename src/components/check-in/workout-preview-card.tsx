import {
  SectionTitle,
  StatusPill,
  SurfaceCard
} from "@/components/ui";
import type {
  WorkoutAdaptationStatus,
  WorkoutFocus,
  WorkoutPreview
} from "@/types/workout";

const focusLabels: Record<WorkoutFocus, string> = {
  lower_glutes: "Ноги и ягодицы",
  upper_body: "Верх тела",
  full_body: "Всё тело",
  recovery: "Восстановление"
};

const statusLabels: Record<WorkoutAdaptationStatus, string> = {
  planned: "По плану",
  reduced: "Облегчено",
  shortened: "Сокращено",
  focus_changed: "Фокус изменён",
  recovery: "Восстановление"
};

function getPrescription(
  exercise: WorkoutPreview["blocks"][number]["exercises"][number]
) {
  if (exercise.durationMinutes !== undefined) {
    return `${exercise.durationMinutes} минут`;
  }

  return `${exercise.sets} × ${exercise.repRange}`;
}

export function WorkoutPreviewCard({
  onStart,
  preview
}: {
  onStart?: () => void;
  preview: WorkoutPreview;
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
          Предпросмотр по правилам
        </p>
        <SectionTitle aside={`${preview.estimatedDurationMinutes} минут`}>
          {preview.titleRu}
        </SectionTitle>
      </div>

      <SurfaceCard highlighted>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <StatusPill tone="accent">
              {statusLabels[preview.adaptationStatus]}
            </StatusPill>
            <StatusPill>{focusLabels[preview.focus]}</StatusPill>
            <StatusPill tone="success">Фиксированный шаблон</StatusPill>
          </div>
          <p className="text-sm leading-6 text-[var(--soft)]">
            {preview.explanationRu}
          </p>
        </div>
      </SurfaceCard>

      <SurfaceCard>
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
            Разминка
          </p>
          <p className="text-sm leading-6 text-[var(--soft)]">
            {preview.warmUpNoteRu}
          </p>
        </div>
      </SurfaceCard>

      {preview.cautionNoteRu ? (
        <div className="rounded-2xl border border-[var(--warning)]/45 bg-[var(--warning)]/10 p-4">
          <p className="text-sm font-bold text-[#e8cfac]">Обрати внимание</p>
          <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
            {preview.cautionNoteRu}
          </p>
        </div>
      ) : null}

      <div className="space-y-4">
        {preview.blocks.map((block) => (
          <SurfaceCard key={block.id}>
            <div className="space-y-4">
              <SectionTitle aside={`${block.exercises.length} упр.`}>
                {block.titleRu}
              </SectionTitle>
              <div className="divide-y divide-white/[0.07]">
                {block.exercises.map((exercise, index) => (
                  <article
                    className="grid grid-cols-[2.25rem_1fr] gap-3 py-4 first:pt-1 last:pb-1"
                    key={exercise.exerciseId}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05] text-xs font-black text-[var(--muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-sm font-extrabold">
                          {exercise.nameRu}
                        </h3>
                        <span className="shrink-0 text-xs font-bold text-[var(--accent-soft)]">
                          {getPrescription(exercise)}
                        </span>
                      </div>
                      <p className="text-xs leading-5 text-[var(--muted)]">
                        {exercise.techniqueTipRu}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </SurfaceCard>
        ))}
      </div>

      <SurfaceCard className="border-dashed bg-transparent">
        <p className="text-sm leading-6 text-[var(--muted)]">
          Это локальный предпросмотр. Записи тренировки останутся только на
          этом экране; прогрессия и замены упражнений появятся отдельными
          задачами.
        </p>
      </SurfaceCard>

      {onStart ? (
        <button
          className="bratz-primary-action min-h-14 w-full rounded-2xl bg-[linear-gradient(105deg,#a44bff,#d24fe3_55%,#f653b9)] px-5 text-sm font-extrabold text-white outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          onClick={onStart}
          type="button"
        >
          Начать тренировку
        </button>
      ) : null}
    </section>
  );
}
