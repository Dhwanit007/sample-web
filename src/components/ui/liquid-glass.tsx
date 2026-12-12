"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "surface" | "elevated" | "nav" | "drawer";
  className?: string;
}

const emptySubscribe = () => () => {};

function supportsNavLens(filterId: string): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.backdropFilter = `url(#${filterId})`;
  return probe.style.backdropFilter !== "";
}

/**
 * Apple Liquid Glass material primitive.
 * - Cards (`surface` / `elevated`) use pure GPU-composited CSS translucency + Fresnel rim.
 * - `nav` uses a synchronous 1-octave SVG liquid wave displacement + soft blur so
 *   scrolling text behind the pill noticeably curves and ripples across desktop & mobile.
 * - `drawer` uses high-legibility frosted glass (`blur(28px)`) so menu items stay sharp.
 */
export function LiquidGlass({
  children,
  variant = "surface",
  className,
  style,
  ...props
}: LiquidGlassProps) {
  const rawId = React.useId();
  const filterId = React.useMemo(
    () => `strata-nav-lens-${rawId.replace(/:/g, "")}`,
    [rawId]
  );

  const isNav = variant === "nav";
  const useNavLens = React.useSyncExternalStore(
    emptySubscribe,
    () => (isNav ? supportsNavLens(filterId) : false),
    () => false
  );

  const variantClass =
    variant === "nav"
      ? "liquid-glass-nav"
      : variant === "drawer"
        ? "liquid-glass-drawer"
        : variant === "elevated"
          ? "liquid-glass-elevated"
          : "liquid-glass";

  const navLensStyle: React.CSSProperties | undefined =
    isNav && useNavLens
      ? {
          backdropFilter: `url(#${filterId}) blur(4px) saturate(200%) contrast(1.08)`,
          WebkitBackdropFilter: "blur(14px) saturate(195%)",
          ...style,
        }
      : style;

  return (
    <div
      style={navLensStyle}
      className={cn(
        variantClass,
        "overflow-hidden transition-shadow duration-300",
        className
      )}
      {...props}
    >
      {isNav && useNavLens ? (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute h-0 w-0 opacity-0"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter
              id={filterId}
              x="-5%"
              y="-5%"
              width="110%"
              height="110%"
              colorInterpolationFilters="sRGB"
            >
              {/* Single-octave low-frequency wave: synchronous, no async feImage decoding */}
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.008 0.024"
                numOctaves="1"
                seed="5"
                result="liquidWave"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="liquidWave"
                scale="34"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      ) : null}

      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
