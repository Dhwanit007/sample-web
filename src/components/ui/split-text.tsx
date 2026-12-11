"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  id?: string;
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  highlightWords?: string[];
}

const HIGHLIGHT_CLASS =
  "bg-gradient-to-r from-slate-900 via-sky-700 to-blue-600 dark:from-white dark:via-sky-200 dark:to-sky-400 bg-clip-text text-transparent";

/**
 * Word-by-word masked reveal for editorial display headlines.
 * Respects reduced-motion automatically.
 */
export function SplitText({
  id,
  text,
  className,
  as: Tag = "h2",
  delay = 0,
  highlightWords = [],
}: SplitTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  if (shouldReduceMotion) {
    return (
      <Tag id={id} className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,&]/g, "").toLowerCase();
          const isHighlight = highlightSet.has(clean);
          return (
            <span key={`${word}-${idx}`} className={cn(isHighlight && HIGHLIGHT_CLASS)}>
              {word}
              {idx < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,&]/g, "").toLowerCase();
        const isHighlight = highlightSet.has(clean);
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
          >
            <motion.span
              initial={{ y: "110%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.55,
                delay: delay + idx * 0.045,
                ease: EASE_PREMIUM,
              }}
              className={cn("inline-block", isHighlight && HIGHLIGHT_CLASS)}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </Tag>
  );
}
