import { LocalProgressOverview } from "@/components/progress/local-progress-overview";
import { PageHeader, SurfaceCard } from "@/components/ui";

export default function ProgressPage() {
  return (
    <div className="space-y-7">
      <PageHeader
        description="Смотрим на регулярность, а не судим отдельные дни. Пока — только локальная демо-сводка."
        eyebrow="Прогресс"
        title="Твой локальный ритм"
      />

      <LocalProgressOverview />

      <SurfaceCard className="border-dashed bg-transparent">
        <p className="text-sm leading-6 text-[var(--muted)]">
          Календарь, замеры, фото, лучшие подходы и серверная история остаются
          за рамками этой локальной версии.
        </p>
      </SurfaceCard>
    </div>
  );
}
