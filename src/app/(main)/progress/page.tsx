import {
  PageHeader,
  SectionTitle,
  StatusPill,
  SurfaceCard
} from "@/components/ui";

const calendarDays = [
  { day: "Пн", state: "done" },
  { day: "Вт", state: "empty" },
  { day: "Ср", state: "mini" },
  { day: "Чт", state: "empty" },
  { day: "Пт", state: "planned" },
  { day: "Сб", state: "empty" },
  { day: "Вс", state: "empty" }
];

export default function ProgressPage() {
  return (
    <div className="space-y-7">
      <PageHeader
        description="Смотрим на регулярность, а не судим отдельные дни."
        eyebrow="Прогресс"
        title="Ритм уже виден"
      />

      <SurfaceCard>
        <div className="space-y-5">
          <SectionTitle aside="Текущая неделя">Календарь</SectionTitle>
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((item) => (
              <div className="space-y-2 text-center" key={item.day}>
                <span className="text-[11px] text-[var(--muted)]">{item.day}</span>
                <div
                  className={`mx-auto flex h-10 w-10 items-center justify-center rounded-2xl border text-sm font-bold ${
                    item.state === "done"
                      ? "border-[var(--success)]/40 bg-[var(--success)]/20 text-[#d5e6d7]"
                      : item.state === "mini"
                        ? "border-[var(--warning)]/40 bg-[var(--warning)]/15 text-[#ecd5b7]"
                        : item.state === "planned"
                          ? "border-[var(--accent)]/45 bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                          : "border-white/[0.07] bg-white/[0.025] text-[var(--muted)]"
                  }`}
                >
                  {item.state === "done" ? "✓" : item.state === "mini" ? "·" : ""}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <StatusPill tone="success">Выполнено</StatusPill>
            <StatusPill tone="warning">Мини-день</StatusPill>
            <StatusPill tone="accent">Запланировано</StatusPill>
          </div>
        </div>
      </SurfaceCard>

      <div className="grid grid-cols-2 gap-3">
        <SurfaceCard>
          <p className="text-xs text-[var(--muted)]">Тренировки</p>
          <p className="mt-4 text-3xl font-black">2/3</p>
          <p className="mt-1 text-xs text-[var(--soft)]">за эту неделю</p>
        </SurfaceCard>
        <SurfaceCard>
          <p className="text-xs text-[var(--muted)]">Серия</p>
          <p className="mt-4 text-3xl font-black">4</p>
          <p className="mt-1 text-xs text-[var(--soft)]">недели в ритме</p>
        </SurfaceCard>
      </div>

      <SurfaceCard>
        <div className="space-y-4">
          <SectionTitle>Замеры и фото</SectionTitle>
          <p className="text-sm leading-6 text-[var(--muted)]">
            Здесь появятся приватные фото, история замеров и лучшие подходы.
            Никаких лент и чужих глаз.
          </p>
          <button
            className="min-h-13 w-full cursor-not-allowed rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm font-bold text-[var(--muted)]"
            disabled
            type="button"
          >
            Добавить замеры — скоро
          </button>
        </div>
      </SurfaceCard>
    </div>
  );
}
