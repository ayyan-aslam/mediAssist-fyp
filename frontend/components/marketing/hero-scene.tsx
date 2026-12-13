"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Check, CircleAlert, FileText, Mail, Mic, Sparkles } from "lucide-react";
import { Object3D } from "@/components/fx/object-3d";
import { SketchArrow, SketchNote } from "@/components/marketing/sketch";
import { PHOTOS } from "@/lib/photos";
import { cn } from "@/lib/utils";

// The hero's visual, in the spatial "AI meeting" style: a live consultation card in the middle, the
// steps around it as floating cards at different depths, joined by moving connector lines. The scene
// turns gently toward the mouse. Sample patient only (fictional). Reduced motion: still and flat.

const WAVE = [10, 18, 28, 16, 34, 22, 12, 26, 38, 20, 14, 30, 18, 24, 10, 32, 16, 22, 28, 12, 20, 34, 14, 26];

function Layer({
  depth,
  className,
  delay,
  float = "float-a",
  children,
}: {
  depth: number;
  className?: string;
  delay: number;
  float?: "float-a" | "float-b" | "float-c";
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn("absolute", className)}
      style={{ z: depth }}
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={reduce ? undefined : float}>{children}</div>
    </motion.div>
  );
}

function LiveCard() {
  return (
    <div className="w-[17.5rem] rounded-[1.6rem] bg-primary p-4 text-primary-foreground shadow-[0_30px_60px_-24px_rgb(22_27_38/0.7)] sm:w-[19rem]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold">Consultation recording</p>
          <p className="text-[11px] text-primary-foreground/60">Ahmed Raza · 45 · Male</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff6b5d]/18 px-2.5 py-1 text-[11px] font-semibold text-[#ff9b90] tabular-nums">
          <span className="size-1.5 animate-pulse rounded-full bg-[#ff6b5d]" />
          12:48
        </span>
      </div>
      <div aria-hidden="true" className="mt-4 flex h-10 items-end gap-[3px]">
        {WAVE.map((h, i) => (
          <span
            key={i}
            className={cn("wave-bar w-[5px] rounded-full", i % 2 ? "bg-periwinkle" : "bg-lime")}
            style={{ height: `${h}px`, animationDelay: `${(i % 6) * -0.18}s` }}
          />
        ))}
      </div>
      <div className="mt-4 space-y-2">
        <div className="rounded-2xl rounded-tl-md bg-white/10 px-3 py-2">
          <p className="text-[10px] font-semibold text-lime">Patient · Punjabi</p>
          <p className="text-[12.5px] leading-snug">“Tinn din ton bukhar ae, gala vi kharab ae.”</p>
        </div>
        <div className="ml-6 rounded-2xl rounded-tr-md bg-white px-3 py-2 text-foreground">
          <p className="text-[10px] font-semibold text-periwinkle">Doctor · Urdu</p>
          <p className="text-[12.5px] leading-snug">“Panadol 500, din mein teen dafa.”</p>
        </div>
      </div>
    </div>
  );
}

function PhotoCard() {
  return (
    <div className="tile depth-shadow w-36 overflow-hidden p-1.5 sm:w-40">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem]">
        <Image
          src={PHOTOS.consultation.src}
          alt=""
          fill
          quality={75}
          sizes="160px"
          className="object-cover object-[40%_30%]"
        />
        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-foreground">
          <Mic aria-hidden="true" className="size-3 text-periwinkle" />
          Speaking
        </span>
      </div>
    </div>
  );
}

function NoteCard() {
  return (
    <div className="tile depth-shadow w-[13.5rem] p-4">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-[13px] font-semibold">
          <FileText aria-hidden="true" className="size-4 text-periwinkle" />
          SOAP note
        </p>
        <span className="rounded-full bg-mint px-2 py-0.5 text-[10px] font-semibold text-mint-foreground">~15 s</span>
      </div>
      <dl className="mt-3 space-y-1.5 text-[11.5px] leading-snug">
        {[
          ["S", "Fever 3 days, sore throat"],
          ["O", "Temp 101 °F, throat red"],
          ["A", "Viral throat infection"],
          ["P", "Panadol 500 mg, 5 days"],
        ].map(([k, v]) => (
          <div key={k} className="flex gap-2">
            <dt className="w-3 font-bold text-periwinkle">{k}</dt>
            <dd className="text-muted-foreground">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function MedicineCard() {
  return (
    <div className="tile depth-shadow w-[14.5rem] space-y-2 p-3.5">
      <div className="flex items-center justify-between gap-2 rounded-xl bg-muted px-3 py-2">
        <span className="truncate text-[12px] font-semibold">Panadol 500 mg</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2 py-0.5 text-[10px] font-semibold text-mint-foreground">
          <Check aria-hidden="true" className="size-3" strokeWidth={3} />
          Match
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-xl bg-muted px-3 py-2">
        <span className="flex items-center gap-1 truncate text-[12px] font-semibold">
          <Sparkles aria-hidden="true" className="size-3 text-peach-foreground" />
          Throat lozenges
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-peach px-2 py-0.5 text-[10px] font-semibold text-peach-foreground">
          <CircleAlert aria-hidden="true" className="size-3" />
          Review
        </span>
      </div>
    </div>
  );
}

function SentCard() {
  return (
    <div className="tile depth-shadow flex w-[12.5rem] items-center gap-3 p-3.5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lime text-lime-foreground">
        <Mail aria-hidden="true" className="size-4" />
      </span>
      <div>
        <p className="text-[12.5px] font-semibold">Prescription sent</p>
        <p className="text-[11px] text-muted-foreground">PDF by email</p>
      </div>
    </div>
  );
}

export function HeroScene() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const spring = { stiffness: 90, damping: 18, mass: 0.8 };
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), spring);
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), spring);

  return (
    <div
      className="relative mx-auto h-[33rem] w-full max-w-[40rem] [perspective:1400px] sm:h-[36rem]"
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        mx.set((event.clientX - rect.left) / rect.width);
        my.set((event.clientY - rect.top) / rect.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
    >
      {/* Soft coloured glow behind the scene. */}
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_35%_40%,rgb(111_124_247/0.28),transparent_60%),radial-gradient(circle_at_70%_70%,rgb(180_242_62/0.3),transparent_55%)] blur-2xl"
      />
      <motion.div className="relative size-full [transform-style:preserve-3d]" style={reduce ? undefined : { rotateX, rotateY }}>
        {/* Connector lines from the live card to each step. */}
        <svg aria-hidden="true" viewBox="0 0 640 576" preserveAspectRatio="none" className="absolute inset-0 hidden size-full sm:block">
          <g fill="none" stroke="currentColor" strokeWidth="1.6" className="text-foreground/25">
            <path className="connector" d="M150 150 C 200 170, 230 200, 250 230" />
            <path className="connector" d="M470 140 C 440 170, 420 200, 400 230" />
            <path className="connector" d="M150 450 C 200 430, 230 410, 255 390" />
            <path className="connector" d="M480 460 C 450 440, 420 420, 395 400" />
          </g>
          <g className="fill-periwinkle">
            <circle cx="250" cy="230" r="4.5" />
            <circle cx="400" cy="230" r="4.5" />
            <circle cx="255" cy="390" r="4.5" />
            <circle cx="395" cy="400" r="4.5" />
          </g>
        </svg>

        <Layer depth={40} delay={0.1} className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <LiveCard />
        </Layer>
        <Layer depth={90} delay={0.3} float="float-b" className="top-[2%] left-[2%] hidden sm:block">
          <PhotoCard />
        </Layer>
        <Layer depth={110} delay={0.45} float="float-c" className="top-[4%] right-[0%]">
          <NoteCard />
        </Layer>
        <Layer depth={80} delay={0.6} className="bottom-[3%] left-[0%]">
          <MedicineCard />
        </Layer>
        <Layer depth={120} delay={0.75} float="float-b" className="right-[2%] bottom-[6%] hidden sm:block">
          <SentCard />
        </Layer>
        <Layer depth={160} delay={0.9} float="float-c" className="top-[34%] -right-[2%] hidden lg:block">
          <Object3D size={92} tone="lime" speed={14} />
        </Layer>
        <Layer depth={140} delay={1} className="bottom-[21%] -left-[6%] hidden lg:block">
          <div className="flex items-end gap-1 text-periwinkle">
            <SketchNote className="-rotate-6">drafted as you talk</SketchNote>
            <SketchArrow direction="down-right" className="h-12 w-14" delay={1.2} />
          </div>
        </Layer>
      </motion.div>
    </div>
  );
}
