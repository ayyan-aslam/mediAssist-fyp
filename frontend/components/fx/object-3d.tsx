"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// The MediAssist mark as a real 3D object: the cross and its sound bars are extruded from
// stacked slices, lit on the front face, and the whole object turns slowly while it floats.
// Decorative only. Under reduced motion it holds still at a three-quarter angle.

const DEPTH = 14; // number of slices; each slice is one step of thickness

type Part = { x: number; y: number; w: number; h: number };
// In a 100 x 100 box, matching the flat logo's proportions.
const PARTS: Part[] = [
  { x: 33, y: 14, w: 15, h: 72 }, // cross, vertical
  { x: 12, y: 40, w: 57, h: 20 }, // cross, horizontal
  { x: 76, y: 36, w: 8, h: 28 }, // sound bar
  { x: 89, y: 26, w: 8, h: 48 }, // sound bar
];

type Tone = "periwinkle" | "lime" | "navy";

// Front face gradient, and the side colour from the back slice (dark) to the front slice (light).
const PALETTE: Record<Tone, { front: string; glow: string; side: (t: number) => string }> = {
  periwinkle: {
    front: "linear-gradient(145deg, #e4e7ff 0%, #8f99ff 35%, #5b67f0 100%)",
    glow: "0 0 26px rgb(111 124 247 / 0.45), inset 0 1px 0 rgb(255 255 255 / 0.8)",
    side: (t) => `rgb(${Math.round(52 + t * 40)} ${Math.round(58 + t * 46)} ${Math.round(150 + t * 70)})`,
  },
  lime: {
    front: "linear-gradient(145deg, #f3ffd6 0%, #c8f76a 35%, #8fd11f 100%)",
    glow: "0 0 26px rgb(180 242 62 / 0.5), inset 0 1px 0 rgb(255 255 255 / 0.85)",
    side: (t) => `rgb(${Math.round(78 + t * 50)} ${Math.round(122 + t * 60)} ${Math.round(14 + t * 20)})`,
  },
  navy: {
    front: "linear-gradient(145deg, #4a5670 0%, #1a2130 60%)",
    glow: "inset 0 1px 0 rgb(255 255 255 / 0.25)",
    side: (t) => `rgb(${Math.round(10 + t * 12)} ${Math.round(13 + t * 14)} ${Math.round(20 + t * 20)})`,
  },
};

function Slice({ index, size, tone }: { index: number; size: number; tone: Tone }) {
  const step = size / 100;
  const front = index === DEPTH - 1;
  const back = index === 0;
  const palette = PALETTE[tone];
  return (
    <div className="absolute inset-0" style={{ transform: `translateZ(${(index - DEPTH / 2) * step * 1.4}px)` }}>
      {PARTS.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-[3px]"
          style={{
            left: p.x * step,
            top: p.y * step,
            width: p.w * step,
            height: p.h * step,
            background: front ? palette.front : palette.side(index / (DEPTH - 1)),
            boxShadow: front ? palette.glow : back ? "0 30px 40px -10px rgb(0 0 0 / 0.35)" : undefined,
          }}
        />
      ))}
    </div>
  );
}

export function Object3D({
  size = 180,
  tone = "periwinkle",
  className,
  speed = 16,
}: {
  size?: number;
  tone?: Tone | "neon";
  className?: string;
  speed?: number;
}) {
  const reduce = useReducedMotion();
  const palette: Tone = tone === "neon" ? "periwinkle" : tone;
  return (
    <div aria-hidden="true" className={cn("pointer-events-none [perspective:900px]", className)} style={{ width: size, height: size }}>
      <motion.div
        className="relative size-full [transform-style:preserve-3d]"
        initial={{ rotateX: -14, rotateY: -32, y: 0 }}
        animate={reduce ? { rotateX: -14, rotateY: -32 } : { rotateY: [-32, 328], y: [0, -10, 0] }}
        transition={
          reduce
            ? { duration: 0 }
            : {
                rotateY: { duration: speed, repeat: Infinity, ease: "linear" },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              }
        }
      >
        {Array.from({ length: DEPTH }, (_, i) => (
          <Slice key={i} index={i} size={size} tone={palette} />
        ))}
      </motion.div>
      {/* Contact shadow on the ground under the object. */}
      <div className="mx-auto -mt-3 h-4 w-3/5 rounded-[50%] bg-black/25 blur-md" />
    </div>
  );
}
