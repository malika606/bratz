import { appConfig } from "@/lib/app-config";

const foundationItems = [
  "Next.js и TypeScript подключены",
  "Структура для mini app готова",
  "Стили настроены для мобильного экрана",
  "Секреты не добавлены"
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-5 py-6 text-[var(--foreground)]">
      <section className="mx-auto flex min-h-[calc(100vh-48px)] w-full max-w-md flex-col justify-between">
        <div className="space-y-8">
          <header className="flex items-center justify-between">
            <div className="text-sm font-semibold tracking-[0.24em] text-[var(--muted)]">
              {appConfig.name}
            </div>
            <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-[var(--muted)]">
              Основа
            </div>
          </header>

          <div className="space-y-5">
            <p className="text-sm uppercase text-[var(--accent)]">
              Первый слой проекта
            </p>
            <h1 className="text-5xl font-black leading-[0.95]">
              BRATZ готовится к старту.
            </h1>
            <p className="max-w-sm text-base leading-7 text-[var(--muted)]">
              Сейчас здесь только чистая основа приложения. Тренировки, бот,
              база данных и AI-коуч появятся отдельными задачами.
            </p>
          </div>

          <div className="grid gap-3">
            {foundationItems.map((item) => (
              <div
                className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-[var(--soft)]"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8">
          <div className="rounded-lg bg-[var(--accent)] px-5 py-4 text-center text-sm font-bold text-black">
            Следующий шаг — настройка профиля
          </div>
        </div>
      </section>
    </main>
  );
}
