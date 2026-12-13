"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Check, FileText, Mail, Mic } from "lucide-react";
import { Object3D } from "@/components/fx/object-3d";
import { SketchNote, SketchUnderline } from "@/components/marketing/sketch";
import { PHOTOS } from "@/lib/photos";
import { cn } from "@/lib/utils";

// The right-hand panel of the account pages. Each page gets the panel that helps with its own task:
// log in shows the clinic; sign-up lists what to have ready; the email and password steps stay quiet.

const SIGNUP_NEEDS = [
  { title: "Your PMDC registration number", text: "Asked for as Registration number." },
  { title: "Your CNIC", text: "13 digits, without dashes. Stored encrypted." },
  { title: "An email you can open now", text: "We send a link to verify it before your first log in." },
  { title: "A phone number", text: "For your doctor profile." },
];

// Decorative bars (lime, periwinkle, hatched grey), echoing the dashboard chart.
const BARS = [44, 70, 58, 90, 52, 76, 64, 40, 82, 60];

function Bars({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex h-32 items-end gap-2", className)}>
      {BARS.map((height, i) => (
        <span
          key={i}
          style={{ height: `${height}%` }}
          className={cn("flex-1 rounded-full", i % 3 === 0 ? "bg-lime" : i % 3 === 1 ? "bg-periwinkle" : "hatch")}
        />
      ))}
    </div>
  );
}

const PANEL = "relative flex min-h-[calc(100dvh-2rem)] w-full overflow-hidden rounded-[1.75rem]";

const LOGIN_WAVE = [12, 20, 30, 18, 36, 24, 14, 28, 34, 16, 26, 22, 12, 30, 20, 26];

function LoginPanel() {
  return (
    <div className={cn(PANEL, "flex-col justify-between bg-card p-5 xl:p-7")}>
      <Image
        src={PHOTOS.consultation.src}
        alt={PHOTOS.consultation.alt}
        fill
        quality={90}
        sizes="(min-width: 1024px) 48vw, 0px"
        className="object-cover object-[60%_35%]"
      />
      {/* Darken the edges so the floating cards read on any part of the photo. */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(14_17_23/0.35),transparent_30%,transparent_55%,rgb(14_17_23/0.55))]" />

      {/* Top row: a live recording chip and the 3D mark (decorative previews of the app, sample data). */}
      <div aria-hidden="true" className="relative flex items-start justify-between gap-4">
        <div className="float-a rounded-[1.4rem] bg-primary/90 p-4 text-primary-foreground shadow-[0_24px_48px_-20px_rgb(0_0_0/0.7)] backdrop-blur-md">
          <div className="flex items-center justify-between gap-6">
            <p className="text-[13px] font-semibold">Consultation recording</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff6b5d]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#ff9b90] tabular-nums">
              <span className="size-1.5 animate-pulse rounded-full bg-[#ff6b5d]" />
              04:12
            </span>
          </div>
          <div className="mt-3 flex h-9 items-end gap-[3px]">
            {LOGIN_WAVE.map((h, i) => (
              <span
                key={i}
                className={cn("wave-bar w-[5px] rounded-full", i % 2 ? "bg-periwinkle" : "bg-lime")}
                style={{ height: `${h}px`, animationDelay: `${(i % 6) * -0.18}s` }}
              />
            ))}
          </div>
        </div>
        <Object3D size={96} tone="lime" speed={14} className="hidden xl:block" />
      </div>

      {/* Middle: the note that is ready to review. */}
      <div aria-hidden="true" className="relative flex justify-end">
        <div className="tile depth-shadow float-b w-64 p-4">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[13px] font-semibold">
              <FileText className="size-4 text-periwinkle" />
              SOAP note ready
            </p>
            <span className="rounded-full bg-mint px-2 py-0.5 text-[10px] font-semibold text-mint-foreground">~15 s</span>
          </div>
          <div className="mt-3 space-y-1.5">
            {["w-full", "w-4/5", "w-11/12", "w-3/5"].map((w, i) => (
              <span key={i} className={cn("block h-2 rounded-full bg-muted", w)} />
            ))}
          </div>
          <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-1 text-[11px] font-semibold text-lime-foreground">
            <Check className="size-3" strokeWidth={3} />
            Approved by you
          </span>
        </div>
      </div>

      {/* Bottom: the message, sized to its content. */}
      <div className="tile relative max-w-md p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex size-11 items-center justify-center rounded-full bg-lime text-lime-foreground">
            <Mic aria-hidden="true" className="size-5" />
          </span>
          <span className="flex size-11 items-center justify-center rounded-full bg-periwinkle text-periwinkle-foreground">
            <FileText aria-hidden="true" className="size-5" />
          </span>
          <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Mail aria-hidden="true" className="size-5" />
          </span>
          <SketchNote className="ml-2 -rotate-3 text-periwinkle">welcome back, doctor</SketchNote>
        </div>
        <p className="mt-4 text-2xl leading-tight font-semibold tracking-[-0.03em]">
          Your consultations and notes are where you left them.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-muted-foreground">
          {["English · Urdu · Punjabi", "You approve every note", "Prescription PDF by email"].map((t) => (
            <li key={t} className="rounded-full bg-muted px-3 py-1.5">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SignupPanel() {
  return (
    <div className={cn(PANEL, "tile flex-col p-10 xl:p-12")}>
      <Object3D size={96} tone="lime" speed={14} className="absolute top-8 right-8 hidden xl:block" />
      <p className="max-w-md text-[clamp(1.9rem,2.6vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.035em]">
        Have these ready and sign-up takes{" "}
        <span className="relative inline-block text-muted-foreground/70">
          a few minutes.
          <SketchUnderline className="absolute -bottom-2 left-0 h-3.5 w-full text-lime" />
        </span>
      </p>
      <ul className="mt-8 max-w-md space-y-3">
        {SIGNUP_NEEDS.map(({ title, text }) => (
          <li key={title} className="flex gap-4 rounded-2xl bg-muted p-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lime text-lime-foreground">
              <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
            </span>
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{text}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-auto max-w-md pt-10 text-sm leading-relaxed text-muted-foreground">
        After you verify your email, log in and start your first consultation from New consultation.
      </p>
    </div>
  );
}

function QuietPanel() {
  return (
    <div className={cn(PANEL, "tile flex-col justify-between p-10 xl:p-12")}>
      <Object3D size={170} tone="periwinkle" speed={16} className="mx-auto mt-6" />
      <div>
        <Bars className="mb-10" />
        <p className="max-w-md text-[clamp(1.9rem,2.6vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.035em]">
          Your account protects your patients’ records.
        </p>
        <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
          Sessions are short, every request is encrypted, and a suspended account is blocked at once on every device.
        </p>
      </div>
    </div>
  );
}

export function AuthAside() {
  const pathname = usePathname();
  if (pathname.startsWith("/signup")) return <SignupPanel />;
  if (pathname.startsWith("/login")) return <LoginPanel />;
  return <QuietPanel />;
}
