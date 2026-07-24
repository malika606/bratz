export function BratzWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      aria-label="BRATZ"
      className={`bratz-wordmark ${compact ? "bratz-wordmark--compact" : ""}`}
      role="img"
    >
      <span aria-hidden="true">BRATZ</span>
      <span aria-hidden="true" className="bratz-wordmark__spark">
        ✦
      </span>
    </span>
  );
}
