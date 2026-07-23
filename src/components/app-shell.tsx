import Link from "next/link";
import type { ReactNode } from "react";
import { appConfig } from "@/lib/app-config";
import { BottomNavigation } from "@/components/bottom-navigation";

function BrandHeader() {
  return (
    <header className="flex items-center justify-between px-1 py-2">
      <Link
        className="rounded-lg text-sm font-black tracking-[0.28em] text-[var(--foreground)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        href="/"
      >
        {appConfig.name}
      </Link>
      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[var(--muted)]">
        Личный штаб
      </span>
    </header>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-transparent">
      <div className="mx-auto min-h-dvh w-full max-w-[480px] px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <BrandHeader />
        <main className="pb-[calc(6.8rem+env(safe-area-inset-bottom))] pt-5">
          {children}
        </main>
        <BottomNavigation />
      </div>
    </div>
  );
}

export function FlowShell({
  children,
  title
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <div className="min-h-dvh bg-transparent">
      <div className="mx-auto min-h-dvh w-full max-w-[480px] px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <header className="flex min-h-12 items-center justify-between gap-4">
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-xl pr-3 text-sm font-semibold text-[var(--soft)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            href="/"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            На главную
          </Link>
          <span className="truncate text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            {title}
          </span>
        </header>
        <main className="pb-[calc(2rem+env(safe-area-inset-bottom))] pt-5">
          {children}
        </main>
      </div>
    </div>
  );
}
