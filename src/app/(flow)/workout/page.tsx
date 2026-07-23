"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, PrimaryLink, SurfaceCard } from "@/components/ui";

export default function WorkoutPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/check-in");
  }, [router]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Подготовка"
        title="Сначала короткая проверка"
        description="Перенаправляем к проверке самочувствия, чтобы подготовить безопасный локальный план."
      />
      <SurfaceCard>
        <p
          aria-live="polite"
          className="text-sm leading-6 text-[var(--muted)]"
        >
          Если переход не произошёл автоматически, продолжите вручную.
        </p>
        <div className="mt-4">
          <PrimaryLink href="/check-in">Перейти к проверке</PrimaryLink>
        </div>
      </SurfaceCard>
    </div>
  );
}
