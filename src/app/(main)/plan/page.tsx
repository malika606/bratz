import {
  PageHeader,
  PrimaryLink,
  StatusPill,
  SurfaceCard
} from "@/components/ui";

const planDays = [
  {
    day: "День 1",
    workout: "Ноги и ягодицы",
    details: "60 минут · пример завершённого дня",
    status: "Выполнено",
    tone: "success" as const
  },
  {
    day: "День 2",
    workout: "Всё тело",
    details: "45 минут · пример мини-дня",
    status: "Мини-день",
    tone: "warning" as const
  },
  {
    day: "Следующая тренировка",
    workout: "Верх тела",
    details: "45 минут · 5 упражнений",
    status: "Запланировано",
    tone: "accent" as const,
    current: true
  }
];

export default function PlanPage() {
  return (
    <div className="space-y-7">
      <PageHeader
        description="Фиксированный пример из трёх тренировок для проверки локального сценария."
        eyebrow="Демо-план"
        title="Неделя для проверки"
      />

      <div className="space-y-3">
        {planDays.map((item) => (
          <SurfaceCard highlighted={item.current} key={item.day}>
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                    {item.day}
                  </p>
                  <h2 className="mt-2 text-xl font-black tracking-[-0.025em]">
                    {item.workout}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.details}</p>
                </div>
                <StatusPill tone={item.tone}>{item.status}</StatusPill>
              </div>

              {item.current ? (
                <PrimaryLink href="/check-in">Пройти проверку</PrimaryLink>
              ) : null}
            </div>
          </SurfaceCard>
        ))}
      </div>

      <p className="px-2 text-center text-xs leading-5 text-[var(--muted)]">
        Создание, перенос и сохранение реального недельного плана не входят в
        локальную v0.1.
      </p>
    </div>
  );
}
