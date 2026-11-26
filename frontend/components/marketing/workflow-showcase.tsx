"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, CircleAlert, Download, Lock, Mail, Mic, Sparkles, Square } from "lucide-react";
import { Waveform } from "@/components/shared/product-previews";
import { cn } from "@/lib/utils";

// The four steps of a real consultation, each paired with the screen the doctor sees at that step.
// Labels are copied from the doctor screens; the patient is fictional sample data.
const STEPS = [
  {
    id: "details",
    title: "Enter the patient",
    text: "Type the phone number. A returning patient's details fill in; a new patient takes name, age and gender.",
  },
  {
    id: "record",
    title: "Record the visit",
    text: "Talk as you normally do, in English, Urdu, Punjabi or a mix, for up to 30 minutes.",
  },
  {
    id: "review",
    title: "Review the note",
    text: "Check the SOAP note and the prescription. Anything uncertain is marked for your review.",
  },
  {
    id: "send",
    title: "Send and follow up",
    text: "Email the prescription PDF to the patient and set a follow-up date.",
  },
] as const;

type StepId = (typeof STEPS)[number]["id"];

// The control a doctor uses at this step gets a teal ring.
function Target({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("relative inline-flex", className)}>
      {children}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-[10px] ring-2 ring-teal"
        initial={reduce ? false : { opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.32, delay: reduce ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
      />
    </span>
  );
}

function Field({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={cn("space-y-1.5", wide && "sm:col-span-2")}>
      <p className="text-[11px] font-medium text-muted-foreground">{label}</p>
      <p className="flex h-9 items-center rounded-md border border-input bg-background px-3 text-[13px]">{value}</p>
    </div>
  );
}

function FakeButton({ children, tone = "solid" }: { children: React.ReactNode; tone?: "solid" | "outline" }) {
  return (
    <span
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-[13px] font-semibold whitespace-nowrap",
        tone === "solid" ? "bg-primary text-primary-foreground" : "border border-input bg-background",
      )}
    >
      {children}
    </span>
  );
}

function DetailsScreen() {
  return (
    <div className="space-y-5 p-5 sm:p-6">
      <div>
        <p className="text-[15px] font-semibold">Patient details</p>
        <p className="text-xs text-muted-foreground">New consultation</p>
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <Field label="Patient’s phone number" value="0300 1234567" wide />
        <Field label="Full name" value="Ahmed Raza" wide />
        <Field label="Age" value="45" />
        <Field label="Gender" value="Male" />
        <Field label="Email (optional)" value="ahmed.raza@example.com" wide />
      </div>
      <div className="flex items-center justify-between gap-3 border-t pt-4">
        <p className="text-xs text-muted-foreground">English, Urdu and Punjabi. Up to 30 minutes.</p>
        <Target>
          <FakeButton>
            <Mic className="size-3.5" />
            Start recording
          </FakeButton>
        </Target>
      </div>
    </div>
  );
}

const TRANSCRIPT = [
  { who: "Doctor", text: "Bukhar kab se hai?" },
  { who: "Patient", text: "Tinn din ton. Gala vi bahut kharab ae." },
  { who: "Doctor", text: "Temperature 101°F hai, throat red hai." },
  { who: "Doctor", text: "Panadol 500, din mein teen dafa, paanch din." },
];

function RecordScreen() {
  return (
    <div className="space-y-5 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold">Consultation recording</p>
          <p className="text-xs text-muted-foreground">Ahmed Raza · 45 · Male</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rec/10 px-2.5 py-1 text-xs font-semibold text-rec tabular-nums">
          <span className="size-1.5 rounded-full bg-rec" />
          12:48
        </span>
      </div>
      <div className="rounded-md border bg-background p-4">
        <ul className="space-y-2.5">
          {TRANSCRIPT.map(({ who, text }, i) => (
            <li key={i} className="grid grid-cols-[4.25rem_1fr] gap-2 text-[13px] leading-snug">
              <span className={cn("font-medium", who === "Doctor" ? "text-teal" : "text-muted-foreground")}>{who}</span>
              <span>{text}</span>
            </li>
          ))}
        </ul>
        <Waveform className="mt-4 [&>span]:animate-none [&>span]:bg-teal" />
      </div>
      <div className="flex items-center justify-between gap-3 border-t pt-4">
        <p className="text-xs text-muted-foreground">Saved in 10-second parts as you talk.</p>
        <Target>
          <FakeButton>
            <Square className="size-3 fill-current" />
            Stop and create note
          </FakeButton>
        </Target>
      </div>
    </div>
  );
}

const SOAP = [
  { letter: "S", title: "Subjective", text: "Fever and sore throat for 3 days. No cough." },
  { letter: "O", title: "Objective", text: "Temperature 101°F. Throat red, no swelling." },
  { letter: "A", title: "Assessment", text: "Acute pharyngitis." },
];

function ReviewScreen() {
  return (
    <div className="space-y-4 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[15px] font-semibold">SOAP note</p>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Check className="size-3.5 text-success" strokeWidth={2.5} />
          Changes saved
        </span>
      </div>
      <dl className="divide-y rounded-md border bg-background">
        {SOAP.map(({ letter, title, text }) => (
          <div key={letter} className="grid grid-cols-[1.75rem_1fr] gap-2 px-3.5 py-2.5">
            <dt className="text-[13px] font-semibold text-teal">{letter}</dt>
            <dd className="min-w-0">
              <span className="block text-[11px] text-muted-foreground">{title}</span>
              <span className="block text-[13px] leading-snug">{text}</span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="rounded-md border bg-background">
        <p className="border-b px-3.5 py-2 text-[11px] font-medium text-muted-foreground">Plan · prescription</p>
        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold">Panadol 500 mg tablet</p>
            <p className="truncate text-[11px] text-muted-foreground">1 tablet · 3 times a day · 5 days</p>
          </div>
          <span className="shrink-0 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-semibold text-success">Dataset match</span>
        </div>
        <div className="flex items-center justify-between gap-3 border-t px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold">Throat lozenges</p>
            <p className="flex items-center gap-1 truncate text-[11px] text-peach-foreground">
              <Sparkles className="size-3" />
              AI suggestion · you set the dose
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-peach px-2 py-0.5 text-[11px] font-semibold text-peach-foreground">
            <CircleAlert className="size-3" />
            Review
          </span>
        </div>
      </div>
      <div className="flex justify-end border-t pt-4">
        <Target>
          <FakeButton>
            <Lock className="size-3.5" />
            Finalize prescription
          </FakeButton>
        </Target>
      </div>
    </div>
  );
}

function SendScreen() {
  return (
    <div className="space-y-4 p-5 sm:p-6">
      <div>
        <p className="text-[15px] font-semibold">Prescription finalized</p>
        <p className="text-xs text-muted-foreground">The patient gets an email with the prescription PDF attached.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <Target>
          <FakeButton>
            <Mail className="size-3.5" />
            Email to ahmed.raza@example.com
          </FakeButton>
        </Target>
        <FakeButton tone="outline">
          <Download className="size-3.5" />
          Download PDF
        </FakeButton>
      </div>
      <div className="flex items-center gap-3 rounded-md bg-mint px-3.5 py-3 text-mint-foreground">
        <Check className="size-4 shrink-0" strokeWidth={2.5} />
        <p className="text-[13px]">
          <span className="font-semibold">Sent.</span> To ahmed.raza@example.com at 11:42.
        </p>
      </div>
      <div className="rounded-md border bg-background p-3.5">
        <p className="text-[11px] font-medium text-muted-foreground">Follow-up date</p>
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <p className="text-[13px] font-semibold tabular-nums">Mon, 14 Dec</p>
          <p className="text-[11px] text-muted-foreground">Reminder emailed to you and the patient</p>
        </div>
      </div>
    </div>
  );
}

const SCREENS: Record<StepId, () => React.ReactElement> = {
  details: DetailsScreen,
  record: RecordScreen,
  review: ReviewScreen,
  send: SendScreen,
};

const URLS: Record<StepId, string> = {
  details: "/doctor/consultations/new",
  record: "/doctor/consultations/214/record",
  review: "/doctor/consultations/214/note",
  send: "/doctor/consultations/214/note",
};

// Signature interaction: pick a step, the product preview beside it changes to that screen.
// Arrow keys move between steps (a WAI-ARIA tab list). Nothing plays on its own.
export function WorkflowShowcase() {
  const [active, setActive] = useState<StepId>("details");
  const reduce = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const Screen = SCREENS[active];

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = STEPS.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? index === last ? 0 : index + 1
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? index === 0 ? last : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(STEPS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <div role="tablist" aria-label="Consultation steps" aria-orientation="vertical" className="border-t">
        {STEPS.map((step, index) => {
          const selected = step.id === active;
          return (
            <button
              key={step.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${step.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(step.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "group grid w-full grid-cols-[2rem_1fr] gap-x-3 border-b py-5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex size-7 items-center justify-center rounded-full border text-[13px] font-semibold tabular-nums transition-colors",
                  selected ? "border-teal bg-teal text-teal-foreground" : "border-input group-hover:border-foreground/40",
                )}
              >
                {index + 1}
              </span>
              <span>
                <span className="block text-lg font-semibold tracking-[-0.01em]">{step.title}</span>
                <span
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                    selected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <span className="overflow-hidden">
                    <span className="block pt-1.5 leading-relaxed text-muted-foreground">{step.text}</span>
                  </span>
                </span>
              </span>
            </button>
          );
        })}
        <p className="pt-4 text-sm text-muted-foreground">Sample patient. No real patient data is shown.</p>
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
        className="min-w-0 self-start overflow-hidden rounded-lg border bg-card shadow-lift"
      >
        <div className="flex items-center gap-3 border-b bg-muted/70 px-4 py-2.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-foreground/15" />
            <span className="size-2.5 rounded-full bg-foreground/15" />
            <span className="size-2.5 rounded-full bg-foreground/15" />
          </span>
          <span className="mx-auto flex max-w-xs flex-1 items-center justify-center gap-1.5 truncate rounded bg-background px-3 py-1 text-[11px] text-muted-foreground">
            <Lock aria-hidden="true" className="size-3 shrink-0" />
            <span className="truncate">{URLS[active]}</span>
          </span>
          <span aria-hidden="true" className="hidden w-10.5 sm:block" />
        </div>
        <div className="relative min-h-[27rem] bg-porcelain sm:min-h-[25rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6, filter: "blur(4px)" }}
              transition={{ duration: reduce ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <Screen />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
