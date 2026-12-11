"use client";

import { motion, useReducedMotion } from "motion/react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/agency";
import { EASE_PREMIUM, VIEWPORT_ONCE } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            headingId="testimonials-heading"
            eyebrow="Client Endorsements"
            title="Built for long-term engineering partnerships."
            highlightWords={["long-term", "partnerships"]}
            description="Verified client quotes drop directly into these layout slots via src/data/agency.ts once engagements are published."
          />

          <span className="glass-pill self-start rounded-full px-3.5 py-1.5 font-mono text-[11px] text-amber-700 dark:text-amber-200/90 lg:self-auto">
            Placeholder Testimonials · Ready for Verified Quotes
          </span>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: EASE_PREMIUM,
              }}
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] text-[var(--accent-text)]">
                      <Quote className="h-4 w-4" />
                    </div>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]">
                      {item.projectScope}
                    </span>
                  </div>

                  <blockquote className="mt-5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-medium)] bg-gradient-to-br from-sky-500/20 to-indigo-500/20 font-mono text-xs font-semibold text-[var(--fg-primary)]">
                    {`0${idx + 1}`}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--fg-primary)]">
                      {item.author}
                    </p>
                    <p className="truncate text-xs text-[var(--fg-body)]">
                      {item.role} · {item.company}
                    </p>
                  </div>
                </figcaption>
              </SpotlightCard>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
