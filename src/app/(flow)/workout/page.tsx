import Link from "next/link";
import {
  PageHeader,
  SectionTitle,
  StatusPill,
  SurfaceCard
} from "@/components/ui";

export default function WorkoutPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        description="Пример режима · данные не сохраняются"
        eyebrow="Упражнение 1 из 5"
        title="Верх тела"
      />

      <div
        aria-label="Выполнено 20 процентов тренировки"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={20}
        className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]"
        role="progressbar"
      >
        <div className="h-full w-1/5 rounded-full bg-[var(--accent)]" />
      </div>

      <SurfaceCard highlighted>
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <StatusPill tone="accent">Спина</StatusPill>
              <h2 className="mt-3 text-2xl font-black tracking-[-0.035em]">
                Тяга верхнего блока
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                4 подхода × 10–12 повторов
              </p>
            </div>
            <span className="text-3xl font-black text-white/15">01</span>
          </div>

          <p className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4 text-sm leading-6 text-[var(--soft)]">
            Тяни локтями вниз, держи корпус собранным. Вес не важнее чистого
            движения.
          </p>
        </div>
      </SurfaceCard>

      <SurfaceCard>
        <div className="space-y-5">
          <SectionTitle aside="Подход 1">Записать результат</SectionTitle>
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-2">
              <span className="text-xs font-semibold text-[var(--muted)]">
                Вес, кг
              </span>
              <input
                aria-label="Пример веса"
                className="min-h-16 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-center text-2xl font-black text-[var(--foreground)] outline-none"
                disabled
                value="25"
              />
            </label>
            <label className="space-y-2">
              <span className="text-xs font-semibold text-[var(--muted)]">
                Повторы
              </span>
              <input
                aria-label="Пример повторов"
                className="min-h-16 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-center text-2xl font-black text-[var(--foreground)] outline-none"
                disabled
                value="10"
              />
            </label>
          </div>
          <button
            className="min-h-13 w-full cursor-not-allowed rounded-2xl bg-white/[0.08] px-5 text-sm font-extrabold text-[var(--muted)]"
            disabled
            type="button"
          >
            Сохранение появится позже
          </button>
        </div>
      </SurfaceCard>

      <p className="px-2 text-center text-xs leading-5 text-[var(--muted)]">
        Пропуск, замена и сохранение подходов будут подключены отдельной задачей.
      </p>

      <Link
        className="block min-h-12 rounded-2xl border border-white/10 px-4 py-3 text-center text-sm font-bold text-[var(--soft)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        href="/"
      >
        Закрыть пример
      </Link>
    </div>
  );
}
