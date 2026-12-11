import { TECH_STACK_ROW_ONE, TECH_STACK_ROW_TWO, type TechItem } from "@/data/agency";
import { Marquee } from "@/components/ui/marquee";

function TechBadge({ item }: { item: TechItem }) {
  return (
    <div className="glass-pill flex items-center gap-3 rounded-2xl px-4 py-2.5 transition-colors hover:border-[var(--border-strong)]">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] font-mono text-[10px] font-semibold tracking-tight text-[var(--accent-text)]">
        {item.shortCode}
      </span>
      <div className="leading-tight">
        <p className="text-sm font-medium text-[var(--fg-primary)] whitespace-nowrap">
          {item.name}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
          {item.category}
        </p>
      </div>
    </div>
  );
}

export function TechStackSection() {
  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <h2
            id="tech-stack-heading"
            className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg-body)]"
          >
            Production Technology Stack
          </h2>
          <p className="text-xs text-[var(--fg-muted)]">
            Battle-tested open standards chosen for performance, type safety, and longevity.
          </p>
        </div>
      </div>

      <div className="space-y-3.5">
        <Marquee durationSeconds={38}>
          {TECH_STACK_ROW_ONE.map((item) => (
            <TechBadge key={item.name} item={item} />
          ))}
        </Marquee>

        <Marquee reverse durationSeconds={42}>
          {TECH_STACK_ROW_TWO.map((item) => (
            <TechBadge key={item.name} item={item} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
