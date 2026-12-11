"use client";

import * as React from "react";
import { flushSync } from "react-dom";

export type ThemeMode = "dark" | "light";

interface ThemeContextValue {
  theme: ThemeMode;
  mounted: boolean;
  toggleTheme: (triggerEl?: HTMLElement | null) => void;
  setTheme: (next: ThemeMode, triggerEl?: HTMLElement | null) => void;
}

const STORAGE_KEY = "strata-theme";
const THEME_EVENT = "strata:theme-change";

const ThemeContext = React.createContext<ThemeContextValue | undefined>(
  undefined
);

function applyThemeClass(mode: ThemeMode) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(mode);
  root.style.colorScheme = mode;
}

function subscribeTheme(onStoreChange: () => void): () => void {
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      const next: ThemeMode = e.newValue === "light" ? "light" : "dark";
      applyThemeClass(next);
      onStoreChange();
    }
  };

  window.addEventListener(THEME_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getThemeSnapshot(): ThemeMode {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function getServerThemeSnapshot(): ThemeMode {
  return "dark";
}

const emptySubscribe = () => () => {};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = React.useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [haloState, setHaloState] = React.useState<{
    active: boolean;
    x: number;
    y: number;
    size: number;
    direction: "to-light" | "to-dark";
  }>({
    active: false,
    x: 0,
    y: 0,
    size: 0,
    direction: "to-light",
  });

  const isTransitioningRef = React.useRef(false);

  const commitTheme = React.useCallback((next: ThemeMode) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    applyThemeClass(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const setTheme = React.useCallback(
    (next: ThemeMode, triggerEl?: HTMLElement | null) => {
      if (next === theme || isTransitioningRef.current) return;

      const root = document.documentElement;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Determine exact epicenter from the clicked icon
      let x = window.innerWidth - 56;
      let y = 36;
      if (triggerEl) {
        const rect = triggerEl.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }

      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      const direction: "to-light" | "to-dark" =
        next === "light" ? "to-light" : "to-dark";

      if (prefersReducedMotion) {
        commitTheme(next);
        return;
      }

      const docWithVT = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
        };
      };

      if (typeof docWithVT.startViewTransition !== "function") {
        // Fallback radial overlay animation for browsers without View Transitions API
        isTransitioningRef.current = true;
        const overlay = document.createElement("div");
        overlay.setAttribute("aria-hidden", "true");
        overlay.style.position = "fixed";
        overlay.style.inset = "0";
        overlay.style.zIndex = "9999";
        overlay.style.pointerEvents = "none";
        overlay.style.background =
          direction === "to-light"
            ? `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.95) 0%, rgba(224,242,254,0.85) 45%, rgba(244,247,252,0.92) 100%)`
            : `radial-gradient(circle at ${x}px ${y}px, rgba(15,23,42,0.12) 0%, rgba(6,7,10,0.94) 55%, rgba(6,7,10,0.98) 100%)`;
        document.body.appendChild(overlay);

        const anim = overlay.animate(
          direction === "to-light"
            ? [
                { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 0.95 },
                {
                  clipPath: `circle(${maxRadius}px at ${x}px ${y}px)`,
                  opacity: 0,
                },
              ]
            : [
                {
                  clipPath: `circle(${maxRadius}px at ${x}px ${y}px)`,
                  opacity: 0.85,
                },
                { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 0 },
              ],
          { duration: 640, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );

        commitTheme(next);
        anim.onfinish = () => {
          overlay.remove();
          isTransitioningRef.current = false;
        };
        return;
      }

      isTransitioningRef.current = true;
      root.style.setProperty("--theme-x", `${x}px`);
      root.style.setProperty("--theme-y", `${y}px`);
      root.style.setProperty("--theme-r", `${maxRadius}px`);
      root.setAttribute("data-theme-transition", direction);

      const transition = docWithVT.startViewTransition(() => {
        flushSync(() => {
          commitTheme(next);
          setHaloState({
            active: true,
            x,
            y,
            size: maxRadius * 2,
            direction,
          });
        });
      });

      transition.finished
        .catch(() => undefined)
        .finally(() => {
          root.removeAttribute("data-theme-transition");
          setHaloState((prev) => ({ ...prev, active: false }));
          isTransitioningRef.current = false;
        });
    },
    [theme, commitTheme]
  );

  const toggleTheme = React.useCallback(
    (triggerEl?: HTMLElement | null) => {
      const next: ThemeMode = theme === "dark" ? "light" : "dark";
      setTheme(next, triggerEl);
    },
    [theme, setTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setTheme }}>
      {children}

      {/* Synchronized optical radial glow ring rendered in the top View Transition layer */}
      <div
        aria-hidden="true"
        style={{
          viewTransitionName: "theme-halo",
          position: "fixed",
          left: haloState.x - haloState.size / 2,
          top: haloState.y - haloState.size / 2,
          width: haloState.size,
          height: haloState.size,
          borderRadius: "9999px",
          pointerEvents: "none",
          opacity: haloState.active ? 1 : 0,
          background:
            haloState.direction === "to-light"
              ? "radial-gradient(circle, transparent 44%, rgba(253, 224, 71, 0.24) 47.5%, rgba(125, 211, 252, 0.45) 49.2%, rgba(255, 255, 255, 0.72) 49.8%, transparent 51%)"
              : "radial-gradient(circle, transparent 44%, rgba(56, 189, 248, 0.22) 47.5%, rgba(139, 92, 246, 0.42) 49.3%, rgba(15, 23, 42, 0.55) 50%, transparent 51.2%)",
        }}
      />
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
