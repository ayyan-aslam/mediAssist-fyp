"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// Hand-drawn annotations: strokes that draw themselves on once when they come into view.
// Decorative only (aria-hidden); the text they point at always carries the meaning.

function useDraw(delay = 0) {
  const reduce = useReducedMotion();
  return {
    initial: reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, margin: "-40px" },
    transition: reduce ? { duration: 0 } : { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] as const },
  };
}

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// A loose, slightly overshooting underline.
export function SketchUnderline({ className, delay = 0.2 }: { className?: string; delay?: number }) {
  const draw = useDraw(delay);
  const second = useDraw(delay + 0.35);
  return (
    <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" className={cn("pointer-events-none", className)}>
      <motion.path d="M3 13 C 60 6, 130 4, 200 8 S 280 14, 297 7" {...STROKE} {...draw} />
      <motion.path d="M18 17 C 90 11, 170 10, 270 13" {...STROKE} strokeWidth={2.2} {...second} />
    </svg>
  );
}

// A hand-drawn ring around something, drawn in one stroke that does not quite close.
export function SketchCircle({ className, delay = 0.1 }: { className?: string; delay?: number }) {
  const draw = useDraw(delay);
  return (
    <svg aria-hidden="true" viewBox="0 0 200 80" preserveAspectRatio="none" className={cn("pointer-events-none", className)}>
      <motion.path
        d="M30 12 C 70 2, 160 2, 188 22 C 206 40, 170 72, 100 76 C 40 79, 4 62, 8 40 C 11 22, 40 9, 92 7"
        {...STROKE}
        {...draw}
      />
    </svg>
  );
}

// A curved arrow. "direction" says where the head points.
export function SketchArrow({
  className,
  direction = "down-left",
  delay = 0.3,
}: {
  className?: string;
  direction?: "down-left" | "down-right" | "right";
  delay?: number;
}) {
  const body = useDraw(delay);
  const head = useDraw(delay + 0.7);
  const paths = {
    "down-left": { body: "M110 8 C 100 40, 70 62, 22 70", head: "M38 58 L 20 70 L 40 80" },
    "down-right": { body: "M10 8 C 20 40, 50 62, 98 70", head: "M82 58 L 100 70 L 80 80" },
    right: { body: "M6 50 C 40 20, 80 18, 112 34", head: "M96 22 L 114 35 L 94 44" },
  }[direction];
  return (
    <svg aria-hidden="true" viewBox="0 0 120 90" className={cn("pointer-events-none", className)}>
      <motion.path d={paths.body} {...STROKE} {...body} />
      <motion.path d={paths.head} {...STROKE} {...head} />
    </svg>
  );
}

// A handwritten note in the margin.
export function SketchNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("font-hand text-[1.45rem] leading-none font-semibold", className)}>
      {children}
    </span>
  );
}
