"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Lock,
  Sparkles,
  Terminal,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/data/agency";
import { trackEvent } from "@/lib/analytics";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GlassSurface } from "@/components/ui/glass-surface";
import { MagneticButton } from "@/components/ui/magnetic-button";

type PreviewTab = "saas" | "api" | "system";

const PREVIEW_TABS: {
  id: PreviewTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "saas", label: "SaaS Core", icon: Layers },
  { id: "api", label: "Edge & API", icon: Terminal },
  { id: "system", label: "Design Kit", icon: Code2 },
];

export function HeroSection() {
  const [activeTab, setActiveTab] = React.useState<PreviewTab>("saas");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Ambient architectural lighting & grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-architectural [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.2),rgba(94,163,255,0.1)_45%,transparent_72%)] dark:bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.16),rgba(94,163,255,0.08)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-44 -right-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.15),transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_PREMIUM }}
              className="glass-pill mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--fg-secondary)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span>{AGENCY_CONFIG.contact.availability}</span>
              <span className="text-[var(--border-strong)]">·</span>
              <span className="font-mono text-[11px] text-[var(--accent-text)]">
                Web &amp; SaaS Studio
              </span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: EASE_PREMIUM }}
              className="font-display text-4xl font-semibold tracking-tight text-[var(--fg-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
            >
              We build{" "}
              <span className="bg-gradient-to-r from-slate-900 via-sky-700 to-blue-600 dark:from-white dark:via-sky-200 dark:to-sky-400 bg-clip-text text-transparent">
                custom web platforms
              </span>{" "}
              &amp; scalable SaaS products.
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE_PREMIUM }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[var(--fg-body)] sm:text-lg"
            >
              {AGENCY_CONFIG.brandFullName} is a senior full-stack web
              development agency crafting high-conversion brand websites,
              multi-tenant SaaS applications, and resilient backend APIs built
              for speed, clarity, and long-term growth.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EASE_PREMIUM }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <MagneticButton>
                <Button asChild size="lg" variant="primary" className="w-full sm:w-auto">
                  <a
                    href="#contact"
                    onClick={() =>
                      trackEvent("cta_click", {
                        label: "Start a Project",
                        location: "hero_primary",
                      })
                    }
                  >
                    Start a Project
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </MagneticButton>

              <Button asChild size="lg" variant="glass" className="w-full sm:w-auto">
                <a
                  href="#work"
                  onClick={() =>
                    trackEvent("cta_click", {
                      label: "Explore Our Work",
                      location: "hero_secondary",
                    })
                  }
                >
                  Explore Our Work
                </a>
              </Button>
            </motion.div>

            {/* Engineering Foundations Strip */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32, ease: EASE_PREMIUM }}
              className="mt-10 grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-7 sm:grid-cols-3"
            >
              {[
                { label: "Architecture", value: "Full-Stack TypeScript" },
                { label: "Rendering", value: "Server-First Next.js" },
                { label: "Quality Gate", value: "WCAG AA & Core Vitals" },
              ].map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                    {spec.label}
                  </p>
                  <p className="text-sm font-medium text-[var(--fg-secondary)]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Interactive Floating Glass Visual */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EASE_PREMIUM }}
            className="relative lg:col-span-6 xl:col-span-6"
          >
            {/* Subtle ambient glow behind the glass showcase */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-sky-500/18 via-indigo-500/12 to-transparent blur-2xl"
            />

            {/* Main Glass Architecture Workbench */}
            <GlassSurface
              borderRadius={24}
              distortionScale={-165}
              blueOffset={18}
              greenOffset={8}
              saturation={1.65}
              contentClassName="p-4 sm:p-5"
            >
              {/* Window Chrome + Interactive Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-400/40 dark:bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-400/30 dark:bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-500/80 dark:bg-sky-400/70" />
                  <span className="ml-2 font-mono text-[11px] text-[var(--fg-muted)]">
                    strata.architecture.preview
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Architecture showcase modes"
                  className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1"
                >
                  {PREVIEW_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isSelected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={isSelected}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition cursor-pointer",
                          isSelected
                            ? "bg-white dark:bg-white/15 text-[var(--fg-primary)] shadow-sm"
                            : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                        )}
                      >
                        <Icon className="h-3 w-3" />
                        <span className="hidden sm:inline">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Preview Body */}
              <div className="mt-4 min-h-[300px] sm:min-h-[325px]">
                {activeTab === "saas" ? (
                  <div className="space-y-3.5">
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        {
                          label: "Tenant Isolation",
                          val: "Row-Level",
                          accent: "text-sky-600 dark:text-sky-300",
                        },
                        {
                          label: "Billing Sync",
                          val: "Stripe Webhooks",
                          accent: "text-emerald-600 dark:text-emerald-300",
                        },
                        {
                          label: "Auth Model",
                          val: "SSO + RBAC",
                          accent: "text-violet-600 dark:text-violet-300",
                        },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-3"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                            {item.label}
                          </p>
                          <p className={cn("mt-1 text-xs font-semibold sm:text-sm", item.accent)}>
                            {item.val}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Visual Workspace Telemetry Graph */}
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-medium text-[var(--fg-primary)]">
                            Multi-Tenant Workspace Pipeline
                          </p>
                          <p className="text-[11px] text-[var(--fg-body)]">
                            Server Component shell + streamed data boundaries
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-12 items-end gap-1.5 h-24">
                        {[38, 54, 46, 72, 66, 84, 78, 92, 86, 95, 89, 98].map(
                          (height, i) => (
                            <div
                              key={i}
                              className="group relative flex h-full items-end"
                            >
                              <div
                                style={{ height: `${height}%` }}
                                className="w-full rounded-t-md bg-gradient-to-t from-sky-500/35 via-sky-500/65 to-sky-400 dark:from-sky-500/25 dark:via-sky-400/50 dark:to-sky-300/90 transition-all duration-300 group-hover:brightness-115"
                              />
                            </div>
                          )
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[10px] text-[var(--fg-muted)]">
                        <span>EDGE CACHE · REGIONAL DB</span>
                        <span className="text-[var(--fg-secondary)]">STRICT TS · ZERO ANY</span>
                      </div>
                    </div>
                  </div>
                ) : null}

                {activeTab === "api" ? (
                  <div className="space-y-3">
                    <div className="rounded-2xl border border-slate-800/40 dark:border-white/[0.08] bg-slate-950/95 dark:bg-black/50 p-4 font-mono text-xs leading-relaxed text-slate-300">
                      <div className="mb-2.5 flex items-center justify-between text-[11px] text-slate-500">
                        <span>src/app/api/v1/webhooks/route.ts</span>
                        <span className="text-sky-300">Contract-First</span>
                      </div>
                      <pre className="overflow-x-auto text-[11.5px] leading-5">
                        <code>
                          <span className="text-violet-300">export async function</span>{" "}
                          <span className="text-sky-300">POST</span>(req:{" "}
                          <span className="text-amber-200">Request</span>) {"{\n"}
                          {"  "}const sig = req.headers.get(
                          <span className="text-emerald-300">&quot;x-signature&quot;</span>);
                          {"\n"}
                          {"  "}const event ={" "}
                          <span className="text-violet-300">await</span> verifyWebhook(req, sig);
                          {"\n"}
                          {"  "}
                          <span className="text-violet-300">await</span> queue.enqueueIdempotent(event);
                          {"\n"}
                          {"  "}
                          <span className="text-violet-300">return</span> Response.json({"{"} ok:{" "}
                          <span className="text-sky-300">true</span> {"}"});
                          {"\n}"}
                        </code>
                      </pre>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-3">
                        <Lock className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                        <div>
                          <p className="text-xs font-medium text-[var(--fg-primary)]">HMAC &amp; Rate Limits</p>
                          <p className="text-[11px] text-[var(--fg-body)]">Redis token bucket</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-3">
                        <Cpu className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" />
                        <div>
                          <p className="text-xs font-medium text-[var(--fg-primary)]">Idempotent Workers</p>
                          <p className="text-[11px] text-[var(--fg-body)]">Exponential retry safety</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}

                {activeTab === "system" ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-3.5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                          Glass Surface Token
                        </p>
                        <div className="mt-2.5 flex items-center gap-2">
                          <span className="h-7 w-7 rounded-lg border border-[var(--border-medium)] bg-white/60 dark:bg-white/10 backdrop-blur-md" />
                          <span className="h-7 w-7 rounded-lg border border-sky-500/35 bg-sky-500/15" />
                          <span className="h-7 w-7 rounded-lg border border-violet-500/35 bg-violet-500/15" />
                        </div>
                      </div>
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-3.5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                          Accessibility Target
                        </p>
                        <p className="mt-2 text-sm font-semibold text-[var(--fg-primary)]">
                          Radix Primitives
                        </p>
                        <p className="text-[11px] text-[var(--fg-body)]">
                          Keyboard &amp; Reduced Motion
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                        Component Composition
                      </p>
                      <div className="mt-3 space-y-2">
                        {[
                          { name: "Button / MagneticCTA", status: "Interactive" },
                          { name: "SpotlightCard / GlassPanel", status: "Refractive" },
                          { name: "Accessible Dialog & Sheet", status: "WCAG AA" },
                        ].map((row) => (
                          <div
                            key={row.name}
                            className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 text-xs"
                          >
                            <span className="font-mono text-[var(--fg-secondary)]">{row.name}</span>
                            <span className="rounded-full bg-[var(--accent-badge-bg)] px-2 py-0.5 text-[10px] text-[var(--accent-text)]">
                              {row.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </GlassSurface>

            {/* Floating Glass Depth Satellite (Bottom-Left) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: EASE_PREMIUM }}
              className="mt-4 sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:w-[244px]"
            >
              <GlassSurface
                borderRadius={16}
                distortionScale={-125}
                blueOffset={14}
                greenOffset={6}
                contentClassName="flex items-center gap-3 px-4 py-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-badge-border)] bg-[var(--accent-badge-bg)] text-[var(--accent-text)]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--fg-primary)]">
                    Bespoke Engineering
                  </p>
                  <p className="text-[11px] text-[var(--fg-body)]">
                    Zero templates · Direct senior team
                  </p>
                </div>
              </GlassSurface>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
