"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Code,
  Cpu,
  MessageSquare,
  Rocket,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/agency";
import { EASE_PREMIUM, VIEWPORT_ONCE } from "@/lib/motion";
import { GlassSurface } from "@/components/ui/glass-surface";
import { SectionHeading } from "@/components/ui/section-heading";

const PILLAR_ICONS = [
  Code,
  Cpu,
  ShieldCheck,
  MessageSquare,
  Rocket,
  TrendingUp,
];

export function WhyChooseUsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              headingId="why-us-heading"
              eyebrow="Why Strata"
              title="Senior engineering standards without agency bloat."
              highlightWords={["engineering", "standards"]}
              description="Most teams choose between slow enterprise consultancies or fragile freelance handoffs. We pair principal-level architecture with focused sprint execution."
            />

            <div className="mt-8">
              <GlassSurface
                borderRadius={16}
                distortionScale={-130}
                blueOffset={14}
                greenOffset={6}
                contentClassName="p-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)]">
                  Operating Principle
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  Every repository we ship includes strict TypeScript boundaries,
                  clean component composition, automated lint/build checks, and
                  zero hidden vendor lock-in.
                </p>
              </GlassSurface>
            </div>
          </div>

          {/* 6 Pillars Right Column */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: EASE_PREMIUM,
                  }}
                  className="group relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] shadow-sm dark:shadow-none"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] text-[var(--accent-text)] transition-colors group-hover:border-[var(--accent-badge-border)] group-hover:bg-[var(--accent-badge-bg)]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-mono text-xs text-[var(--fg-muted)]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-[var(--fg-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--fg-body)]">
                    {item.description}
                  </p>
                  <p className="mt-4 font-mono text-[11px] text-[var(--accent-text)]">
                    {item.highlight}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
