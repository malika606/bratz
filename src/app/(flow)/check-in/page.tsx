import {
  PageHeader,
  PrimaryLink,
  SectionTitle,
  StatusPill,
  SurfaceCard
} from "@/components/ui";

export default function CheckInPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        description="Коротко проверим энергию, время и самочувствие перед планом."
        eyebrow="Шаг 1 из 3"
        title="Как ты сегодня?"
      />

      <SurfaceCard highlighted>
        <div className="space-y-4">
          <SectionTitle aside="Пример">Энергия</SectionTitle>
          <div className="grid grid-cols-5 gap-2" aria-label="Пример шкалы энергии">
            {[2, 4, 6, 8, 10].map((value) => (
              <div
                className={`flex min-h-12 items-center justify-center rounded-2xl border text-sm font-bold ${
                  value === 6
                    ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                    : "border-white/[0.08] bg-white/[0.035] text-[var(--muted)]"
                }`}
                key={value}
              >
                {value}
              </div>
            ))}
          </div>
          <p className="text-xs leading-5 text-[var(--muted)]">
            Выбрано для предпросмотра: средняя энергия.
          </p>
        </div>
      </SurfaceCard>

      <SurfaceCard>
        <div className="space-y-4">
          <SectionTitle>Сколько времени есть?</SectionTitle>
          <div className="flex flex-wrap gap-2">
            <StatusPill>30 минут</StatusPill>
            <StatusPill tone="accent">45 минут</StatusPill>
            <StatusPill>60 минут</StatusPill>
            <StatusPill>75 минут</StatusPill>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard>
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-extrabold">Безопасность раньше амбиций</h2>
            <StatusPill tone="warning">Важно</StatusPill>
          </div>
          <p className="text-sm leading-6 text-[var(--muted)]">
            Боль, слабость или головокружение должны менять план. Решение о
            нагрузке принимает сервер, а не этот экран.
          </p>
        </div>
      </SurfaceCard>

      <SurfaceCard className="border-dashed bg-transparent">
        <p className="text-sm leading-6 text-[var(--muted)]">
          Это статичный предпросмотр. Ответы не сохраняются и тренировочный план
          здесь не рассчитывается.
        </p>
      </SurfaceCard>

      <PrimaryLink href="/workout">Открыть пример режима</PrimaryLink>
    </div>
  );
}
