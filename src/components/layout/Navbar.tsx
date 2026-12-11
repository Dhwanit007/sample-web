"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AGENCY_CONFIG, NAV_ITEMS } from "@/data/agency";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GlassSurface } from "@/components/ui/glass-surface";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-medium)] bg-gradient-to-br from-sky-500/20 via-white/60 to-sky-400/25 dark:from-white/15 dark:via-white/[0.04] dark:to-sky-400/20 shadow-[inset_0_1px_0_var(--glass-highlight)]">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="text-slate-900 dark:text-white"
        >
          <path
            d="M2.5 5.25L8 2L13.5 5.25L8 8.5L2.5 5.25Z"
            fill="currentColor"
            fillOpacity="0.95"
          />
          <path
            d="M2.5 8.5L8 11.75L13.5 8.5"
            stroke="url(#strataGrad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2.5 11.25L8 14.25L13.5 11.25"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient
              id="strataGrad"
              x1="2.5"
              y1="8.5"
              x2="13.5"
              y2="11.75"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#0284c7" />
              <stop offset="1" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span className="font-display text-base font-semibold tracking-[0.14em] text-[var(--fg-primary)]">
        {AGENCY_CONFIG.brandName}
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>("");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (label: string, href: string) => {
    trackEvent("nav_click", { label, location: "navbar", metadata: { href } });
    setMobileOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
        <GlassSurface
          borderRadius={9999}
          distortionScale={-140}
          blueOffset={16}
          greenOffset={7}
          blur={10}
          saturation={1.6}
          className={cn(
            "mx-auto transition-all duration-300",
            scrolled ? "max-w-5xl" : "max-w-6xl"
          )}
        >
          <nav
            aria-label="Primary navigation"
            className={cn(
              "flex items-center justify-between transition-all duration-300",
              scrolled ? "px-4 py-2.5 sm:px-5" : "px-4 py-3 sm:px-6"
            )}
          >
          <a
            href="#top"
            onClick={() => handleNavClick("Logo", "#top")}
            className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            aria-label={`${AGENCY_CONFIG.brandFullName} Home`}
          >
            <BrandLogo />
          </a>

          {/* Desktop navigation links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.label, item.href)}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                      isActive
                        ? "text-[var(--fg-primary)]"
                        : "text-[var(--fg-body)] hover:text-[var(--fg-primary)]"
                    )}
                  >
                    {isActive && !shouldReduceMotion ? (
                      <motion.span
                        layoutId="navbarActivePill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-[var(--border-medium)] bg-slate-900/[0.06] dark:bg-white/[0.08] shadow-[inset_0_1px_0_var(--glass-highlight)]"
                      />
                    ) : isActive ? (
                      <span className="absolute inset-0 -z-10 rounded-full border border-[var(--border-medium)] bg-slate-900/[0.06] dark:bg-white/[0.08]" />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Theme Toggle, Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <div className="hidden md:block">
              <MagneticButton>
                <Button
                  asChild
                  size="sm"
                  variant="primary"
                  className="h-9 px-4.5 text-xs font-semibold"
                >
                  <a
                    href="#contact"
                    onClick={() =>
                      trackEvent("cta_click", {
                        label: "Let's Talk",
                        location: "navbar",
                      })
                    }
                  >
                    Let&apos;s Talk
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--fg-secondary)] transition hover:text-[var(--fg-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Menu className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
          </nav>
        </GlassSurface>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-30 bg-slate-950/45 dark:bg-black/75 backdrop-blur-xl md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-elevated mx-4 mt-20 rounded-3xl p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
                  Navigation
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  {AGENCY_CONFIG.contact.availability}
                </span>
              </div>

              <ul className="space-y-1.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.label, item.href)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-[var(--fg-secondary)] transition hover:bg-[var(--bg-surface-subtle)] hover:text-[var(--fg-primary)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--fg-muted)]" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <Button asChild size="lg" className="w-full">
                  <a
                    href="#contact"
                    onClick={() => {
                      trackEvent("cta_click", {
                        label: "Let's Talk",
                        location: "mobile_drawer",
                      });
                      setMobileOpen(false);
                    }}
                  >
                    Start a Project
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
                <p className="mt-3 text-center text-xs text-[var(--fg-muted)]">
                  {AGENCY_CONFIG.contact.email}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
