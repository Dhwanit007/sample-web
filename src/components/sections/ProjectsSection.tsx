"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Layers,
  Terminal,
  Sparkles,
} from "lucide-react";
import { FEATURED_PROJECTS, type ProjectCaseStudy } from "@/data/agency";
import { trackEvent } from "@/lib/analytics";
import { EASE_PREMIUM, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GlassSurface } from "@/components/ui/glass-surface";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { SectionHeading } from "@/components/ui/section-heading";

function ProjectMockupCanvas({ project }: { project: ProjectCaseStudy }) {
  const accentMap = {
    cobalt: {
      glow: "from-sky-500/25 via-blue-500/10 to-transparent",
      pill: "text-sky-700 dark:text-sky-300 border-sky-500/30 bg-sky-500/10",
      bar: "from-sky-500/80 to-blue-500/45",
    },
    violet: {
      glow: "from-violet-500/25 via-indigo-500/10 to-transparent",
      pill: "text-violet-700 dark:text-violet-300 border-violet-500/30 bg-violet-500/10",
      bar: "from-violet-500/80 to-indigo-500/45",
    },
    emerald: {
      glow: "from-emerald-500/20 via-teal-500/10 to-transparent",
      pill: "text-emerald-700 dark:text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
      bar: "from-emerald-500/80 to-teal-500/45",
    },
  }[project.previewTheme];

  return (
    <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-[var(--border-medium)] bg-slate-100/90 dark:bg-[#080a10] p-4 sm:h-72 sm:p-5">
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-gradient-to-br blur-2xl transition-transform duration-500 group-hover:scale-125",
          accentMap.glow
        )}
      />

      {/* Simulated Browser / App Frame */}
      <div className="relative flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-white/85 dark:bg-black/50 p-3.5 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-400/50 dark:bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-slate-400/35 dark:bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-slate-400/35 dark:bg-white/15" />
            <span className="ml-2 font-mono text-[10px] text-[var(--fg-muted)]">
              /{project.slug}
            </span>
          </div>
          <span
            className={cn(
              "rounded-full border px-2 py-0.5 font-mono text-[10px]",
              accentMap.pill
            )}
          >
            UI Blueprint
          </span>
        </div>

        {/* Distinct architectural UI mockup per project theme */}
        {project.previewTheme === "cobalt" ? (
          <div className="my-auto grid grid-cols-12 gap-2.5 py-2">
            <div className="col-span-4 space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-2.5">
              <div className="h-2 w-12 rounded bg-slate-400/35 dark:bg-white/20" />
              <div className="h-1.5 w-full rounded bg-slate-400/20 dark:bg-white/10" />
              <div className="h-1.5 w-3/4 rounded bg-slate-400/20 dark:bg-white/10" />
              <div className="mt-3 h-7 rounded border border-sky-500/25 bg-sky-500/10" />
            </div>
            <div className="col-span-8 flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-2.5">
              <div className="flex items-center justify-between">
                <div className="h-2 w-20 rounded bg-slate-400/35 dark:bg-white/20" />
                <div className="h-2 w-8 rounded bg-sky-500/50" />
              </div>
              <div className="mt-3 flex h-16 items-end gap-1.5">
                {[42, 65, 58, 82, 74, 92, 85, 96].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={cn(
                      "flex-1 rounded-t bg-gradient-to-t transition-all duration-300 group-hover:brightness-115",
                      accentMap.bar
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {project.previewTheme === "violet" ? (
          <div className="my-auto grid grid-cols-12 gap-2.5 py-2">
            <div className="col-span-7 flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-gradient-to-br from-violet-500/15 via-transparent to-transparent p-3">
              <div className="flex justify-between">
                <span className="h-2 w-14 rounded bg-slate-400/40 dark:bg-white/25" />
                <span className="h-4 w-10 rounded-full border border-violet-500/30 bg-violet-500/15" />
              </div>
              <div className="my-3 flex items-center justify-center">
                <div className="h-14 w-24 rounded-xl border border-[var(--border-medium)] bg-white/70 dark:bg-white/[0.06] shadow-inner transition-transform duration-500 group-hover:rotate-1 group-hover:scale-105" />
              </div>
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-200/80" />
                <span className="h-3 w-3 rounded-full bg-violet-500/80" />
                <span className="h-3 w-3 rounded-full bg-slate-600" />
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-2.5">
              <div className="space-y-1.5">
                <div className="h-2 w-16 rounded bg-slate-400/40 dark:bg-white/25" />
                <div className="h-1.5 w-full rounded bg-slate-400/20 dark:bg-white/10" />
                <div className="h-1.5 w-2/3 rounded bg-slate-400/20 dark:bg-white/10" />
              </div>
              <div className="h-7 w-full rounded-full bg-gradient-to-r from-violet-500/80 to-indigo-500/80" />
            </div>
          </div>
        ) : null}

        {project.previewTheme === "emerald" ? (
          <div className="my-auto space-y-2 py-2 font-mono text-[10px]">
            <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-3 py-2 text-[var(--fg-secondary)]">
              <span className="flex items-center gap-2">
                <Terminal className="h-3 w-3 text-emerald-600 dark:text-emerald-300" />
                POST /v1/events/dispatch
              </span>
              <span className="text-emerald-600 dark:text-emerald-300">202 ACCEPTED</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-slate-900 dark:bg-black/50 p-2.5 text-slate-400">
                <p className="text-[9px] text-slate-500">SIGNATURE</p>
                <p className="mt-1 truncate text-emerald-300">hmac-sha256: verified</p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-slate-900 dark:bg-black/50 p-2.5 text-slate-400">
                <p className="text-[9px] text-slate-500">DELIVERY</p>
                <p className="mt-1 truncate text-slate-200">idempotent · backoff</p>
              </div>
            </div>
          </div>
        ) : null}

        {/* Bottom Architectural Tags */}
        <div className="grid grid-cols-3 gap-2 border-t border-[var(--border-subtle)] pt-2.5">
          {project.previewMetrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-[9px] uppercase tracking-wider text-[var(--fg-muted)]">
                {metric.label}
              </p>
              <p className="truncate text-[11px] font-medium text-[var(--fg-primary)]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectCaseStudy | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const openCaseStudy = (project: ProjectCaseStudy) => {
    trackEvent("project_inspect", {
      label: project.title,
      location: "projects_showcase",
      metadata: { slug: project.slug },
    });
    setSelectedProject(project);
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            headingId="work-heading"
            eyebrow="Selected Blueprints"
            title="Reference architectures built for clarity and scale."
            highlightWords={["Reference", "architectures"]}
            description="These concept case studies illustrate how we structure multi-tenant SaaS, headless commerce, and developer API platforms. Replace them with verified client launches in src/data/agency.ts."
          />

          <div className="glass-pill inline-flex items-center gap-2 self-start rounded-full px-3.5 py-1.5 text-xs text-[var(--fg-secondary)] lg:self-auto">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-text)]" />
            <span>Editable placeholder portfolio cards</span>
          </div>
        </div>

        {/* Large Hierarchical Project Cards */}
        <div className="mt-14 space-y-8">
          {FEATURED_PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: EASE_PREMIUM,
              }}
              className="group"
            >
              <GlassSurface
                borderRadius={24}
                distortionScale={-150}
                blueOffset={16}
                greenOffset={7}
                saturation={1.55}
                contentClassName="p-5 sm:p-7 lg:p-8"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12">
                {/* Visual Preview Frame */}
                <div
                  className={cn(
                    "lg:col-span-6",
                    index % 2 === 1 && "lg:order-2"
                  )}
                >
                  <ProjectMockupCanvas project={project} />
                </div>

                {/* Editorial Content & Deliverables */}
                <div
                  className={cn(
                    "space-y-5 lg:col-span-6",
                    index % 2 === 1 && "lg:order-1"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-200">
                      {project.placeholderLabel}
                    </span>
                    <span className="font-mono text-xs text-[var(--fg-muted)]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--fg-body)] sm:text-base">
                    {project.summary}
                  </p>

                  {/* Stack Badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-3 py-1 font-mono text-xs text-[var(--fg-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Key Deliverables */}
                  <div className="grid gap-2 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
                    {project.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-xs text-[var(--fg-secondary)]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={() => openCaseStudy(project)}
                    >
                      <Layers className="h-4 w-4" />
                      Inspect Architecture
                    </Button>

                    <Button asChild variant="glass" size="md">
                      <a
                        href={project.liveUrl}
                        onClick={() =>
                          trackEvent("cta_click", {
                            label: "Request Similar Build",
                            location: project.slug,
                          })
                        }
                      >
                        Request Similar Build
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
              </GlassSurface>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Deep-Dive Modal */}
      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent>
          {selectedProject ? (
            <div className="space-y-6 pr-6">
              <div className="space-y-2">
                <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-200">
                  {selectedProject.placeholderLabel}
                </span>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription>
                  {selectedProject.category}
                </DialogDescription>
              </div>

              <ProjectMockupCanvas project={selectedProject} />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)]">
                    Engineering Challenge
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {selectedProject.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)]">
                    System Architecture
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {selectedProject.architecture}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                  Included Deliverables &amp; Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-3 py-1 font-mono text-xs text-[var(--fg-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-xs text-[var(--fg-body)]">
                  Need a custom implementation tailored to your product roadmap?
                </p>
                <Button asChild variant="primary" size="md">
                  <a
                    href="#contact"
                    onClick={() => {
                      trackEvent("cta_click", {
                        label: "Start Project from Case Study",
                        location: selectedProject.slug,
                      });
                      setSelectedProject(null);
                    }}
                  >
                    Discuss Your Build
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
