"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const buttonRef = React.useRef<HTMLButtonElement>(null);

  const isLight = mounted && theme === "light";

  const handleClick = () => {
    const nextTheme = isLight ? "dark" : "light";
    trackEvent("cta_click", {
      label: `Theme Toggle (${nextTheme})`,
      location: "navbar",
    });
    toggleTheme(buttonRef.current);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={isLight}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={cn(
        "glass-pill group relative inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer",
        isLight
          ? "text-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.22)] hover:shadow-[0_0_26px_rgba(245,158,11,0.35)]"
          : "text-sky-300 shadow-[0_0_18px_rgba(56,189,248,0.18)] hover:shadow-[0_0_24px_rgba(56,189,248,0.34)]",
        className
      )}
    >
      {/* Ambient icon core glow */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          isLight
            ? "bg-[radial-gradient(circle,rgba(251,191,36,0.28),transparent_70%)]"
            : "bg-[radial-gradient(circle,rgba(56,189,248,0.28),transparent_70%)]"
        )}
      />

      <AnimatePresence mode="wait" initial={false}>
        {isLight ? (
          <motion.span
            key="sun"
            initial={
              shouldReduceMotion
                ? false
                : { rotate: -60, scale: 0.6, opacity: 0 }
            }
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { rotate: 60, scale: 0.6, opacity: 0 }
            }
            transition={{ duration: 0.24 }}
            className="relative flex items-center justify-center"
          >
            <Sun className="h-4 w-4 fill-amber-400/30 text-amber-500" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={
              shouldReduceMotion
                ? false
                : { rotate: 60, scale: 0.6, opacity: 0 }
            }
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { rotate: -60, scale: 0.6, opacity: 0 }
            }
            transition={{ duration: 0.24 }}
            className="relative flex items-center justify-center"
          >
            <Moon className="h-4 w-4 fill-sky-400/20 text-sky-300" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
