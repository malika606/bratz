import { PageHeader, StatusPill, SurfaceCard } from "@/components/ui";

const settingsGroups = [
  {
    title: "Тренировки",
    rows: [
      { label: "Расписание", value: "3 дня в неделю" },
      { label: "Обычная длительность", value: "45 минут" },
      { label: "Стиль мотивации", value: "Стандартно" }
    ]
  },
  {
    title: "Параметры",
    rows: [
      { label: "Цель", value: "Собранная форма" },
      { label: "Ограничения", value: "Не заполнено" },
      { label: "Белковая проверка", value: "Включена" }
    ]
  }
];

export default function SettingsPage() {
  return (
    <div className="space-y-7">
      <PageHeader
        description="Фиксированный пример будущих параметров — без сохранения и реального профиля."
        eyebrow="Демо-настройки"
        title="Структура параметров"
      />

      {settingsGroups.map((group) => (
        <section className="space-y-3" key={group.title}>
          <h2 className="px-1 text-sm font-bold text-[var(--soft)]">
            {group.title}
          </h2>
          <SurfaceCard className="p-0">
            <div className="divide-y divide-white/[0.07]">
              {group.rows.map((row) => (
                <div
                  className="flex min-h-16 items-center justify-between gap-4 px-5 py-3"
                  key={row.label}
                >
                  <span className="text-sm font-semibold">{row.label}</span>
                  <span className="text-right text-xs text-[var(--muted)]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </section>
      ))}

      <SurfaceCard>
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-extrabold">Фото прогресса</h2>
            <StatusPill tone="success">Приватно</StatusPill>
          </div>
          <p className="text-sm leading-6 text-[var(--muted)]">
            Фото будут доступны только владельцу. Публичных профилей и лент в
            BRATZ нет.
          </p>
        </div>
      </SurfaceCard>

      <p className="px-2 text-center text-xs leading-5 text-[var(--muted)]">
        Редактирование и сохранение профиля не входят в локальную v0.1.
      </p>
    </div>
  );
}
