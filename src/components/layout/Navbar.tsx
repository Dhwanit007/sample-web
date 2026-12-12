"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AGENCY_CONFIG, NAV_ITEMS } from "@/data/agency";
import { trackEvent } from "@/lib/analytics";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LiquidGlass } from "@/components/ui/liquid-glass";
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
  const [hiddenOnScroll, setHiddenOnScroll] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>("");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const clickLockUntilRef = React.useRef<number>(0);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    let lastY = Math.max(window.scrollY, 0);
    let ticking = false;

    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));

    const computeActiveSection = (currentY: number) => {
      if (Date.now() < clickLockUntilRef.current) return;

      if (currentY < 160) {
        setActiveSection("");
        return;
      }

      const nearBottom =
        window.innerHeight + currentY >=
        document.documentElement.scrollHeight - 64;
      if (nearBottom) {
        const lastHref = NAV_ITEMS[NAV_ITEMS.length - 1]?.href ?? "";
        setActiveSection(lastHref);
        return;
      }

      const probeY = window.innerHeight * 0.34;
      let matched = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          matched = `#${id}`;
        }
      }

      setActiveSection(matched);
    };

    const updateNavbarState = () => {
      const currentY = Math.max(window.scrollY, 0);
      setScrolled(currentY > 24);

      const workEl = document.getElementById("work");
      const reachedWorkSection = workEl
        ? workEl.getBoundingClientRect().top <= 120
        : currentY > 900;

      if (!reachedWorkSection) {
        // Keep navbar displayed across Hero, Tech Stack, and Services (1st section)
        setHiddenOnScroll(false);
        lastY = currentY;
      } else {
        const delta = currentY - lastY;
        if (delta > 6) {
          // Scrolling down inside or past the 2nd section (#work) -> hide
          setHiddenOnScroll(true);
          lastY = currentY;
        } else if (delta < -6) {
          // Scrolling up -> show smoothly
          setHiddenOnScroll(false);
          lastY = currentY;
        }
      }

      computeActiveSection(currentY);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateNavbarState);
      }
    };

    updateNavbarState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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
    clickLockUntilRef.current = Date.now() + 700;
    setActiveSection(href === "#top" ? "" : href);
    setMobileOpen(false);
  };

  const isNavbarHidden = hiddenOnScroll && !mobileOpen;

  return (
    <>
      <motion.header
        initial={false}
        animate={
          isNavbarHidden
            ? shouldReduceMotion
              ? { opacity: 0 }
              : { y: -96, opacity: 0, scale: 0.96 }
            : shouldReduceMotion
              ? { opacity: 1 }
              : { y: 0, opacity: 1, scale: 1 }
        }
        transition={{
          duration: shouldReduceMotion ? 0 : 0.32,
          ease: EASE_PREMIUM,
        }}
        onFocusCapture={() => setHiddenOnScroll(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8",
          isNavbarHidden ? "pointer-events-none" : "pointer-events-auto"
        )}
      >
        <LiquidGlass
          variant="nav"
          className={cn(
            "mx-auto rounded-full transition-[max-width,box-shadow] duration-300",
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
                      "relative z-10 inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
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
                          stiffness: 420,
                          damping: 28,
                          mass: 0.85,
                        }}
                        className="liquid-drop-pill absolute inset-0 z-0 rounded-full"
                      />
                    ) : isActive ? (
                      <span className="liquid-drop-pill absolute inset-0 z-0 rounded-full" />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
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
                    onClick={() => {
                      trackEvent("cta_click", {
                        label: "Let's Talk",
                        location: "navbar",
                      });
                      clickLockUntilRef.current = Date.now() + 700;
                      setActiveSection("#contact");
                    }}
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
        </LiquidGlass>
      </motion.header>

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
            className="fixed inset-0 z-30 bg-slate-950/35 dark:bg-black/60 backdrop-blur-md md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.26, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-20"
            >
              <LiquidGlass variant="drawer" className="rounded-3xl p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                    Navigation
                  </span>
                  <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] text-emerald-600 dark:text-emerald-300 whitespace-nowrap">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                    {AGENCY_CONFIG.contact.availability}
                  </span>
                </div>

                <ul className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.href;
                    return (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => handleNavClick(item.label, item.href)}
                          className={cn(
                            "relative z-10 flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                            isActive
                              ? "text-[var(--fg-primary)]"
                              : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                          )}
                        >
                          {isActive && !shouldReduceMotion ? (
                            <motion.span
                              layoutId="mobileNavActivePill"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 28,
                                mass: 0.85,
                              }}
                              className="liquid-drop-pill absolute inset-0 z-0 rounded-2xl"
                            />
                          ) : isActive ? (
                            <span className="liquid-drop-pill absolute inset-0 z-0 rounded-2xl" />
                          ) : null}
                          <span className="relative z-10">{item.label}</span>
                          <ArrowUpRight className="relative z-10 h-4 w-4 text-[var(--fg-muted)]" />
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
                  <Button asChild size="lg" className="w-full">
                    <a
                      href="#contact"
                      onClick={() => {
                        trackEvent("cta_click", {
                          label: "Let's Talk",
                          location: "mobile_drawer",
                        });
                        clickLockUntilRef.current = Date.now() + 700;
                        setActiveSection("#contact");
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
              </LiquidGlass>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
