import Link from "next/link";
import { BratzMark } from "@/components/bratz-brand";
import { LocalProgressOverview } from "@/components/progress/local-progress-overview";
import {
  PageHeader,
  PrimaryLink,
  SectionTitle,
  StatusPill,
  SurfaceCard
} from "@/components/ui";

const weekDays = [
  { label: "Пн", state: "done" },
  { label: "Вт", state: "rest" },
  { label: "Ср", state: "done" },
  { label: "Чт", state: "rest" },
  { label: "Пт", state: "today" },
  { label: "Сб", state: "future" },
  { label: "Вс", state: "future" }
];

export default function HomePage() {
  return (
    <div className="space-y-7">
      <PageHeader
        description="Ты уже здесь — первый шаг сделан. Осталось выбрать темп под сегодняшний день."
        eyebrow="Твой ход"
        title="Начнём тренировку?"
      />

      <SurfaceCard highlighted>
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap gap-2">
                <StatusPill tone="accent">План на сегодня</StatusPill>
                <StatusPill>≈ 1 минута до выбора</StatusPill>
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-[-0.035em]">
                  Верх тела
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Спина, руки, осанка · 45 минут
                </p>
              </div>
            </div>
            <BratzMark decorative size="hero" />
          </div>

          <div className="rounded-2xl border border-[var(--accent)]/15 bg-black/15 p-4">
            <p className="text-base font-extrabold leading-6 text-[var(--foreground)]">
              Готова зайти в зал умно, а не хаотично?
            </p>
            <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">
              Короткая проверка — и ты сама соберёшь понятную тренировку.
            </p>
          </div>

          <PrimaryLink href="/check-in">Собрать тренировку</PrimaryLink>

          <Link
            className="block min-h-11 rounded-xl py-3 text-center text-sm font-semibold text-[var(--muted)] outline-none transition hover:text-[var(--foreground)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            href="/plan"
          >
            Посмотреть неделю
          </Link>
        </div>
      </SurfaceCard>

      <section className="space-y-3">
        <SectionTitle aside="2 из 3 закрыты">
          Ритм недели
        </SectionTitle>
        <SurfaceCard>
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day) => (
              <div className="space-y-2 text-center" key={day.label}>
                <div
                  className={`mx-auto h-9 w-9 rounded-full border ${
                    day.state === "done"
                      ? "border-[var(--success)]/40 bg-[var(--success)]/20"
                      : day.state === "today"
                        ? "border-[var(--accent)] bg-[var(--accent)]/15"
                        : "border-white/[0.07] bg-white/[0.025]"
                  }`}
                />
                <span className="text-[11px] text-[var(--muted)]">{day.label}</span>
              </div>
            ))}
          </div>
        </SurfaceCard>
      </section>

      <section className="space-y-3">
        <SectionTitle aside="Только этот браузер">
          Локальный прогресс
        </SectionTitle>
        <LocalProgressOverview compact />
      </section>
    </div>
  );
}
