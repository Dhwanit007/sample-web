"use client";

import { ArrowRight, CalendarCheck2 } from "lucide-react";
import { AGENCY_CONFIG } from "@/data/agency";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { GlassSurface } from "@/components/ui/glass-surface";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function CtaSection() {
  return (
    <section aria-label="Start a project call to action" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GlassSurface
          borderRadius={32}
          distortionScale={-170}
          blueOffset={20}
          greenOffset={9}
          saturation={1.65}
          contentClassName="relative px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          {/* Ambient glass refraction spheres */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22),transparent_70%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22),transparent_70%)] blur-2xl"
          />

          <div className="relative mx-auto max-w-2xl space-y-6">
            <div className="glass-pill mx-auto inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-[var(--accent-text)]">
              <CalendarCheck2 className="h-3.5 w-3.5" />
              <span>{AGENCY_CONFIG.contact.availability}</span>
            </div>

            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--fg-primary)] sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Ready to ship a faster, more resilient digital product?
            </h2>

            <p className="mx-auto max-w-xl text-base leading-relaxed text-[var(--fg-body)] sm:text-lg">
              Share your product goals, timeline, and technical constraints.
              We&apos;ll respond within one business day with a clear scoping
              call agenda.
            </p>

            <div className="flex flex-col items-center justify-center gap-3.5 pt-2 sm:flex-row">
              <MagneticButton>
                <Button asChild size="lg" variant="primary">
                  <a
                    href="#contact"
                    onClick={() =>
                      trackEvent("cta_click", {
                        label: "Start Your Inquiry",
                        location: "closing_cta",
                      })
                    }
                  >
                    Start Your Inquiry
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </MagneticButton>

              <Button asChild size="lg" variant="glass">
                <a href={`mailto:${AGENCY_CONFIG.contact.email}`}>
                  {AGENCY_CONFIG.contact.email}
                </a>
              </Button>
            </div>
          </div>
        </GlassSurface>
      </div>
    </section>
  );
}
