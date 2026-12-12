"use client";

import * as React from "react";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  elevated?: boolean;
}

/**
 * Apple Liquid Glass card with zero-rerender CSS-variable specular cursor sheen.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(56, 189, 248, 0.14)",
  elevated = false,
  ...props
}: SpotlightCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (!node) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    node.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group relative h-full rounded-2xl"
      {...props}
    >
      <LiquidGlass
        variant={elevated ? "elevated" : "surface"}
        className="h-full rounded-2xl"
      >
        {/* Dynamic radial specular sheen (desktop hover only, zero React re-renders) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${spotlightColor}, transparent 65%)`,
          }}
        />
        <div
          className={cn(
            "relative z-10 flex h-full flex-col justify-between",
            className
          )}
        >
          {children}
        </div>
      </LiquidGlass>
    </div>
  );
}
