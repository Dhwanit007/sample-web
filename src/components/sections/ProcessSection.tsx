"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS } from "@/data/agency";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GlassSurface } from "@/components/ui/glass-surface";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const progressLineRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current || !progressLineRef.current) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "center 45%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    trackEvent("process_step_select", {
      label: PROCESS_STEPS[idx]?.title,
      location: "process_timeline",
    });
  };

  return (
    <section
      id="process"
      ref={containerRef}
      aria-labelledby="process-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="process-heading"
          eyebrow="Delivery Pipeline"
          title="A structured six-stage path from architecture to launch."
          highlightWords={["six-stage", "path"]}
          description="Transparent engineering milestones with continuous preview builds—so you always see working software, never vague status slides."
          align="center"
        />

        {/* Interactive Timeline Selector */}
        <div className="relative mt-16">
          {/* Desktop GSAP Progress Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-6 hidden h-px bg-[var(--border-medium)] lg:block"
          >
            <div
              ref={progressLineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 dark:from-sky-400 dark:via-blue-400 dark:to-violet-400"
            />
          </div>

          <div
            role="tablist"
            aria-label="Agency delivery process phases"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  className={cn(
                    "group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                    isSelected
                      ? "glass-panel-elevated border-sky-500/45 dark:border-sky-400/40"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-semibold transition-colors",
                        isSelected
                          ? "bg-sky-500 dark:bg-sky-400 text-white dark:text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.45)]"
                          : "border border-[var(--border-medium)] bg-[var(--bg-inset)] text-[var(--fg-secondary)] group-hover:border-[var(--border-strong)]"
                      )}
                    >
                      {step.step}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                      {step.cadence}
                    </span>
                  </div>

                  <p className="mt-3.5 font-display text-base font-semibold text-[var(--fg-primary)]">
                    {step.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--fg-body)]">
                    {step.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Phase Detail Glass Panel */}
        <GlassSurface
          borderRadius={24}
          distortionScale={-155}
          blueOffset={16}
          greenOffset={7}
          saturation={1.6}
          className="mt-8"
          contentClassName="p-6 sm:p-8 lg:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[var(--accent-badge-border)] bg-[var(--accent-badge-bg)] px-3 py-1 font-mono text-xs text-[var(--accent-text)]">
                  Phase {currentStep.step} · {currentStep.cadence}
                </span>
                <span className="font-mono text-xs text-[var(--fg-muted)]">
                  {currentStep.subtitle}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[var(--fg-primary)] sm:text-3xl">
                {currentStep.title}
              </h3>

              <p className="max-w-2xl text-base leading-relaxed text-[var(--fg-secondary)]">
                {currentStep.description}
              </p>

              <div className="pt-2">
                <Button asChild variant="glass" size="sm">
                  <a href="#contact">
                    Start at {currentStep.title}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                Key Phase Artifacts
              </p>
              <ul className="mt-4 space-y-3">
                {currentStep.artifacts.map((artifact) => (
                  <li
                    key={artifact}
                    className="flex items-center gap-3 text-sm text-[var(--fg-primary)]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                    <span>{artifact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GlassSurface>
      </div>
    </section>
  );
}
