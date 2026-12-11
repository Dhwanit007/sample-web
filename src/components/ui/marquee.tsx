import * as React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  reverse?: boolean;
  durationSeconds?: number;
  className?: string;
}

/**
 * Hardware-accelerated infinite horizontal marquee with edge fade masks.
 * Pauses smoothly on hover via CSS in globals.css.
 */
export function Marquee({
  children,
  reverse = false,
  durationSeconds = 36,
  className,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "marquee-group relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
      style={
        {
          "--marquee-duration": `${durationSeconds}s`,
        } as React.CSSProperties
      }
    >
      <div
        className={cn(
          "flex w-max shrink-0 items-center gap-4 will-change-transform",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        <div className="flex shrink-0 items-center gap-4">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center gap-4">
          {children}
        </div>
      </div>
    </div>
  );
}
