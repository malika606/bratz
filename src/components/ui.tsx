import Link from "next/link";
import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="space-y-3">
      <p className="bg-[linear-gradient(90deg,var(--accent-bright),var(--accent-pink))] bg-clip-text text-xs font-black uppercase tracking-[0.19em] text-transparent">
        {eyebrow}
      </p>
      <div className="space-y-2">
        <h1 className="text-balance text-[2.15rem] font-black leading-[1.02] tracking-[-0.045em] text-[var(--foreground)]">
          {title}
        </h1>
        {description ? (
          <p className="max-w-sm text-[15px] leading-6 text-[var(--muted)]">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function SurfaceCard({
  children,
  className = "",
  highlighted = false
}: {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
}) {
  return (
    <section
      className={`bratz-surface rounded-[1.75rem] border p-5 ${
        highlighted
          ? "bratz-surface--highlighted border-[var(--accent)]/40 bg-[linear-gradient(145deg,rgba(185,92,255,0.2),rgba(255,95,200,0.08)_54%,rgba(255,255,255,0.035))]"
          : "border-[var(--border)] bg-[linear-gradient(155deg,rgba(29,20,42,0.96),rgba(18,13,27,0.96))]"
      } ${className}`}
    >
      {children}
    </section>
  );
}

export function StatusPill({
  children,
  tone = "neutral"
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "success" | "warning";
}) {
  const toneClasses = {
    neutral: "border-white/10 bg-white/[0.055] text-[var(--soft)]",
    accent:
      "border-[var(--accent)]/35 bg-[linear-gradient(105deg,rgba(185,92,255,0.18),rgba(255,95,200,0.12))] text-[var(--accent-soft)]",
    success:
      "border-[var(--success)]/30 bg-[var(--success)]/10 text-[#c8ddca]",
    warning:
      "border-[var(--warning)]/30 bg-[var(--warning)]/10 text-[#e8cfac]"
  };

  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full border px-3 text-[11px] font-bold ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}

export function PrimaryLink({
  children,
  href,
  variant = "primary"
}: {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
}) {
  return (
    <Link
      className={`inline-flex min-h-13 w-full items-center justify-center rounded-2xl px-5 text-center text-sm font-extrabold outline-none transition active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] ${
        variant === "primary"
          ? "bratz-primary-action bg-[linear-gradient(105deg,#a44bff,#d24fe3_55%,#f653b9)] text-white"
          : "border border-[var(--accent)]/20 bg-[var(--accent)]/[0.07] text-[var(--foreground)] hover:bg-[var(--accent)]/[0.12]"
      }`}
      href={href}
    >
      {children}
    </Link>
  );
}

export function SectionTitle({
  children,
  aside
}: {
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className="text-lg font-extrabold tracking-[-0.02em]">{children}</h2>
      {aside ? <div className="text-xs text-[var(--muted)]">{aside}</div> : null}
    </div>
  );
}
