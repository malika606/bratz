import Link from "next/link";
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
        description="Демо-план виден сразу. Перед стартом — короткая проверка состояния."
        eyebrow="Локальный MVP"
        title="Сегодня — верх тела"
      />

      <SurfaceCard highlighted>
        <div className="space-y-5">
          <div className="space-y-2">
            <StatusPill tone="accent">Демо-план</StatusPill>
            <div>
              <h2 className="text-2xl font-black tracking-[-0.035em]">
                Спина, руки, осанка
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                45 минут · 5 упражнений
              </p>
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
        <SectionTitle aside="Фиксированный пример">
          Демо-неделя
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
