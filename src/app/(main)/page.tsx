import Link from "next/link";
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
        description="План виден сразу. Перед стартом — короткая проверка состояния."
        eyebrow="Главный экран"
        title="Сегодня — верх тела"
      />

      <SurfaceCard highlighted>
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <StatusPill tone="accent">По плану</StatusPill>
              <div>
                <h2 className="text-2xl font-black tracking-[-0.035em]">
                  Спина, руки, осанка
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  45 минут · 5 упражнений
                </p>
              </div>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-lg font-black">
              03
            </div>
          </div>

          <p className="text-sm leading-6 text-[var(--soft)]">
            Без героизма, но с делом. Сначала проверим состояние, потом
            откроем безопасный план.
          </p>

          <PrimaryLink href="/check-in">Пройти проверку</PrimaryLink>

          <Link
            className="block min-h-11 rounded-xl py-3 text-center text-sm font-semibold text-[var(--muted)] outline-none hover:text-[var(--foreground)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            href="/plan"
          >
            Посмотреть неделю
          </Link>
        </div>
      </SurfaceCard>

      <section className="space-y-3">
        <SectionTitle aside="2 из 3">Эта неделя</SectionTitle>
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

      <div className="grid grid-cols-2 gap-3">
        <SurfaceCard className="min-h-36">
          <p className="text-xs text-[var(--muted)]">Серия</p>
          <p className="mt-6 text-3xl font-black tracking-[-0.04em]">4</p>
          <p className="mt-1 text-xs text-[var(--soft)]">стабильные недели</p>
        </SurfaceCard>
        <SurfaceCard className="min-h-36">
          <p className="text-xs text-[var(--muted)]">Последняя</p>
          <p className="mt-6 text-base font-extrabold">Ноги и ягодицы</p>
          <p className="mt-1 text-xs text-[var(--success)]">Выполнено</p>
        </SurfaceCard>
      </div>
    </div>
  );
}
