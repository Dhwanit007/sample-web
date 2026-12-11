import * as React from "react";
import { SplitText } from "@/components/ui/split-text";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  headingId?: string;
  eyebrow: string;
  title: string;
  description?: string;
  highlightWords?: string[];
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  headingId,
  eyebrow,
  title,
  description,
  highlightWords = [],
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "space-y-4",
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-3.5 py-1 text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase font-mono",
          isCenter && "mx-auto"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.85)]" />
        <span>{eyebrow}</span>
      </div>

      <SplitText
        id={headingId}
        as="h2"
        text={title}
        highlightWords={highlightWords}
        className="font-display text-3xl font-semibold tracking-tight text-[var(--fg-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
      />

      {description ? (
        <p className="text-base leading-relaxed text-[var(--fg-body)] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
