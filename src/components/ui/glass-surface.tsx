"use client";

import * as React from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

export interface GlassSurfaceProps {
  children?: React.ReactNode;
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  borderWidth?: number;
  brightness?: number;
  opacity?: number;
  blur?: number;
  displace?: number;
  backgroundOpacity?: number;
  saturation?: number;
  distortionScale?: number;
  redOffset?: number;
  greenOffset?: number;
  blueOffset?: number;
  xChannel?: "R" | "G" | "B";
  yChannel?: "R" | "G" | "B";
  mixBlendMode?: React.CSSProperties["mixBlendMode"];
  className?: string;
  contentClassName?: string;
  style?: React.CSSProperties;
}

const emptySubscribe = () => () => {};

function checkSvgBackdropSupport(filterId: string): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  const isWebkit =
    /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);
  const isFirefox = /Firefox/.test(navigator.userAgent);
  if (isWebkit || isFirefox) {
    return false;
  }
  const div = document.createElement("div");
  div.style.backdropFilter = `url(#${filterId})`;
  return div.style.backdropFilter !== "";
}

/**
 * React Bits GlassSurface — optical liquid glass surface using live SVG
 * displacement mapping + RGB chromatic aberration on Chromium browsers,
 * with crisp frosted glass fallback on Safari/Firefox and reduced-motion safety.
 */
export function GlassSurface({
  children,
  width = "100%",
  height = "auto",
  borderRadius = 24,
  borderWidth = 0.065,
  brightness = 50,
  opacity = 0.93,
  blur = 11,
  displace = 0.4,
  backgroundOpacity,
  saturation = 1.45,
  distortionScale = -160,
  redOffset = 0,
  greenOffset = 8,
  blueOffset = 18,
  xChannel = "R",
  yChannel = "G",
  mixBlendMode = "difference",
  className = "",
  contentClassName = "",
  style = {},
}: GlassSurfaceProps) {
  const rawId = React.useId();
  const uniqueId = React.useMemo(() => rawId.replace(/:/g, ""), [rawId]);
  const filterId = `glass-filter-${uniqueId}`;
  const redGradId = `red-grad-${uniqueId}`;
  const blueGradId = `blue-grad-${uniqueId}`;

  const { theme, mounted } = useTheme();
  const isDarkMode = !mounted || theme === "dark";

  const containerRef = React.useRef<HTMLDivElement>(null);
  const feImageRef = React.useRef<SVGFEImageElement>(null);
  const redChannelRef = React.useRef<SVGFEDisplacementMapElement>(null);
  const greenChannelRef = React.useRef<SVGFEDisplacementMapElement>(null);
  const blueChannelRef = React.useRef<SVGFEDisplacementMapElement>(null);
  const gaussianBlurRef = React.useRef<SVGFEGaussianBlurElement>(null);

  const svgSupported = React.useSyncExternalStore(
    emptySubscribe,
    () => checkSvgBackdropSupport(filterId),
    () => false
  );

  const generateDisplacementMap = React.useCallback(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    const actualWidth = Math.max(Math.round(rect?.width || 400), 64);
    const actualHeight = Math.max(Math.round(rect?.height || 200), 40);
    const edgeSize = Math.min(actualWidth, actualHeight) * (borderWidth * 0.5);
    const safeRadius = Math.min(borderRadius, Math.min(actualWidth, actualHeight) / 2);

    const svgContent = `
      <svg viewBox="0 0 ${actualWidth} ${actualHeight}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${redGradId}" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#0000"/>
            <stop offset="100%" stop-color="red"/>
          </linearGradient>
          <linearGradient id="${blueGradId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0000"/>
            <stop offset="100%" stop-color="blue"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="${actualWidth}" height="${actualHeight}" fill="black"></rect>
        <rect x="0" y="0" width="${actualWidth}" height="${actualHeight}" rx="${safeRadius}" fill="url(#${redGradId})" />
        <rect x="0" y="0" width="${actualWidth}" height="${actualHeight}" rx="${safeRadius}" fill="url(#${blueGradId})" style="mix-blend-mode: ${mixBlendMode}" />
        <rect x="${edgeSize}" y="${edgeSize}" width="${Math.max(actualWidth - edgeSize * 2, 1)}" height="${Math.max(actualHeight - edgeSize * 2, 1)}" rx="${safeRadius}" fill="hsl(0 0% ${brightness}% / ${opacity})" style="filter:blur(${blur}px)" />
      </svg>
    `;

    return `data:image/svg+xml,${encodeURIComponent(svgContent)}`;
  }, [
    borderRadius,
    borderWidth,
    brightness,
    opacity,
    blur,
    mixBlendMode,
    redGradId,
    blueGradId,
  ]);

  const updateDisplacementMap = React.useCallback(() => {
    if (!feImageRef.current) return;
    feImageRef.current.setAttribute("href", generateDisplacementMap());
  }, [generateDisplacementMap]);

  React.useEffect(() => {
    updateDisplacementMap();

    const channelConfigs: Array<{
      ref: React.RefObject<SVGFEDisplacementMapElement | null>;
      offset: number;
    }> = [
      { ref: redChannelRef, offset: redOffset },
      { ref: greenChannelRef, offset: greenOffset },
      { ref: blueChannelRef, offset: blueOffset },
    ];

    channelConfigs.forEach(({ ref, offset }) => {
      if (ref.current) {
        ref.current.setAttribute("scale", (distortionScale + offset).toString());
        ref.current.setAttribute("xChannelSelector", xChannel);
        ref.current.setAttribute("yChannelSelector", yChannel);
      }
    });

    if (gaussianBlurRef.current) {
      gaussianBlurRef.current.setAttribute("stdDeviation", displace.toString());
    }
  }, [
    updateDisplacementMap,
    distortionScale,
    redOffset,
    greenOffset,
    blueOffset,
    xChannel,
    yChannel,
    displace,
  ]);

  React.useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof ResizeObserver === "undefined") return;

    const resizeObserver = new ResizeObserver(() => {
      window.requestAnimationFrame(updateDisplacementMap);
    });
    resizeObserver.observe(node);

    return () => resizeObserver.disconnect();
  }, [updateDisplacementMap]);

  const effectiveBgOpacity =
    backgroundOpacity ?? (isDarkMode ? 0.06 : 0.56);

  const containerStyle: React.CSSProperties = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
    borderRadius: `${borderRadius}px`,
    ...(svgSupported
      ? {
          background: isDarkMode
            ? `rgba(12, 16, 26, ${Math.max(effectiveBgOpacity, 0.36)})`
            : `rgba(255, 255, 255, ${effectiveBgOpacity})`,
          backdropFilter: `url(#${filterId}) saturate(${saturation})`,
          WebkitBackdropFilter: `blur(16px) saturate(${saturation})`,
          boxShadow: isDarkMode
            ? `0 0 2px 1px rgba(255, 255, 255, 0.14) inset,
               0 1px 0 0 rgba(255, 255, 255, 0.18) inset,
               0 24px 64px -20px rgba(0, 0, 0, 0.72)`
            : `0 0 2px 1px rgba(15, 23, 42, 0.08) inset,
               0 1px 0 0 rgba(255, 255, 255, 0.95) inset,
               0 20px 52px -18px rgba(15, 23, 42, 0.14)`,
        }
      : {
          background: isDarkMode
            ? "linear-gradient(145deg, rgba(22, 27, 40, 0.68) 0%, rgba(11, 14, 21, 0.62) 100%)"
            : "linear-gradient(145deg, rgba(255, 255, 255, 0.82) 0%, rgba(244, 248, 255, 0.72) 100%)",
          backdropFilter: `blur(18px) saturate(${Math.max(saturation, 1.6)})`,
          WebkitBackdropFilter: `blur(18px) saturate(${Math.max(saturation, 1.6)})`,
          border: isDarkMode
            ? "1px solid rgba(255, 255, 255, 0.13)"
            : "1px solid rgba(15, 23, 42, 0.1)",
          boxShadow: isDarkMode
            ? `inset 0 1px 0 0 rgba(255, 255, 255, 0.16),
               0 24px 64px -20px rgba(0, 0, 0, 0.72)`
            : `inset 0 1px 0 0 rgba(255, 255, 255, 0.96),
               0 20px 52px -18px rgba(15, 23, 42, 0.13)`,
        }),
    ...style,
  };

  return (
    <div
      ref={containerRef}
      style={containerStyle}
      className={cn("relative overflow-hidden transition-shadow duration-300", className)}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter
            id={filterId}
            colorInterpolationFilters="sRGB"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
          >
            <feImage
              ref={feImageRef}
              x="0"
              y="0"
              width="100%"
              height="100%"
              preserveAspectRatio="none"
              result="map"
            />

            <feDisplacementMap
              ref={redChannelRef}
              in="SourceGraphic"
              in2="map"
              result="dispRed"
            />
            <feColorMatrix
              in="dispRed"
              type="matrix"
              values="1 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 1 0"
              result="red"
            />

            <feDisplacementMap
              ref={greenChannelRef}
              in="SourceGraphic"
              in2="map"
              result="dispGreen"
            />
            <feColorMatrix
              in="dispGreen"
              type="matrix"
              values="0 0 0 0 0
                      0 1 0 0 0
                      0 0 0 0 0
                      0 0 0 1 0"
              result="green"
            />

            <feDisplacementMap
              ref={blueChannelRef}
              in="SourceGraphic"
              in2="map"
              result="dispBlue"
            />
            <feColorMatrix
              in="dispBlue"
              type="matrix"
              values="0 0 0 0 0
                      0 0 0 0 0
                      0 0 1 0 0
                      0 0 0 1 0"
              result="blue"
            />

            <feBlend in="red" in2="green" mode="screen" result="rg" />
            <feBlend in="rg" in2="blue" mode="screen" result="output" />
            <feGaussianBlur ref={gaussianBlurRef} in="output" stdDeviation="0.4" />
          </filter>
        </defs>
      </svg>

      {/* Subtle specular top edge reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/75 dark:via-white/25 to-transparent"
      />

      <div className={cn("relative z-10 h-full w-full", contentClassName)}>
        {children}
      </div>
    </div>
  );
}
