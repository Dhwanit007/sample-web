"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Database,
  Globe,
  Layers,
  Palette,
  ShoppingBag,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/agency";
import { trackEvent } from "@/lib/analytics";
import { EASE_PREMIUM, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const SERVICE_ICONS: Record<
  ServiceItem["visualType"],
  React.ComponentType<{ className?: string }>
> = {
  fullstack: Layers,
  saas: Code2,
  custom: Globe,
  backend: Database,
  uiux: Palette,
  ecommerce: ShoppingBag,
  cloud: Cloud,
};

const SERVICE_TO_PROJECT_TYPE: Record<string, string> = {
  "full-stack": "Full-Stack Web Application",
  saas: "SaaS Product / MVP",
  "custom-web": "Custom Brand Website",
  "backend-api": "Backend & API Engineering",
  "ui-ux": "UI/UX Design System",
  ecommerce: "Headless E-Commerce",
  "cloud-deployment": "Cloud & DevOps Modernization",
};

export function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();

  const handleSelectService = (service: ServiceItem) => {
    const mappedType =
      SERVICE_TO_PROJECT_TYPE[service.id] ?? "Full-Stack Web Application";
    trackEvent("service_select", {
      label: service.title,
      location: "services_bento",
      metadata: { mappedType },
    });
    window.dispatchEvent(
      new CustomEvent("strata:select-project-type", {
        detail: { projectType: mappedType },
      })
    );
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            headingId="services-heading"
            eyebrow="Capabilities"
            title="Full-spectrum web engineering, architected under one roof."
            highlightWords={["web", "engineering"]}
            description="Every engagement pairs senior frontend craft with resilient backend systems—designed to ship cleanly and scale without architectural rewrites."
          />

          <p className="max-w-sm text-sm leading-relaxed text-[var(--fg-body)]">
            Select any capability below to pre-configure your project inquiry scope.
          </p>
        </div>

        {/* Asymmetrical Bento Grid for all 7 core services */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.visualType];
            const spanClass =
              index < 2
                ? "lg:col-span-3"
                : index < 5
                  ? "lg:col-span-2"
                  : "lg:col-span-3";

            return (
              <motion.div
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index * 0.06, 0.3),
                  ease: EASE_PREMIUM,
                }}
                className={spanClass}
              >
                <SpotlightCard
                  elevated={service.featured}
                  className="flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-medium)] bg-[var(--bg-surface-subtle)] text-[var(--accent-text)] shadow-[inset_0_1px_0_var(--glass-highlight)]">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="flex flex-wrap justify-end gap-1.5">
                        {service.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg-body)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[var(--fg-primary)]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[var(--accent-text)]">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--fg-body)]">
                      {service.description}
                    </p>

                    {/* Architectural Deliverables */}
                    <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-xs text-[var(--fg-secondary)]"
                        >
                          <span className="h-1 w-1 shrink-0 rounded-full bg-sky-500 dark:bg-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <a
                      href="#contact"
                      onClick={() => handleSelectService(service)}
                      className={cn(
                        "inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--fg-primary)] transition-colors hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
                      )}
                    >
                      <span>Scope this service</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
