import Link from "next/link";
import type { ReactNode } from "react";
import { appConfig } from "@/lib/app-config";
import { BottomNavigation } from "@/components/bottom-navigation";
import { BratzWordmark } from "@/components/bratz-wordmark";

function BrandHeader() {
  return (
    <header className="flex items-center justify-between px-1 py-2">
      <Link
        aria-label={`${appConfig.name} — на главную`}
        className="rounded-lg px-1 py-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        href="/"
      >
        <BratzWordmark />
      </Link>
      <span className="rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/[0.07] px-3 py-1 text-[11px] font-semibold text-[var(--accent-soft)]">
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
          <div className="flex items-center pr-1">
            <BratzWordmark compact />
            <span className="sr-only">{title}</span>
          </div>
        </header>
        <main className="pb-[calc(2rem+env(safe-area-inset-bottom))] pt-5">
          {children}
        </main>
      </div>
    </div>
  );
}
