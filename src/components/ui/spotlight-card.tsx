"use client";

import * as React from "react";
import { GlassSurface } from "@/components/ui/glass-surface";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  elevated?: boolean;
}

/**
 * Cursor-tracking React Bits GlassSurface card with edge refraction,
 * RGB dispersion, and radial cursor light falloff.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(56, 189, 248, 0.14)",
  elevated = false,
  ...props
}: SpotlightCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = React.useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className="group relative h-full rounded-2xl"
      {...props}
    >
      <GlassSurface
        height="100%"
        borderRadius={16}
        distortionScale={elevated ? -165 : -130}
        blueOffset={elevated ? 18 : 12}
        greenOffset={elevated ? 8 : 5}
        blur={11}
        saturation={elevated ? 1.65 : 1.45}
        className="h-full"
        contentClassName={cn("relative z-10 h-full", className)}
      >
        {/* Dynamic radial cursor spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-500"
          style={{
            opacity,
            background: `radial-gradient(460px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 65%)`,
          }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between">
          {children}
        </div>
      </GlassSurface>
    </div>
  );
}
