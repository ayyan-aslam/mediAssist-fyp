import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Ban, Check, FileText, FolderLock, KeyRound, Lock, Mic, ScrollText, Send, ShieldCheck, Sparkles } from "lucide-react";
import { Magnetic } from "@/components/fx/magnetic";
import { Object3D } from "@/components/fx/object-3d";
import { HeroScene } from "@/components/marketing/hero-scene";
import { SketchArrow, SketchNote, SketchUnderline } from "@/components/marketing/sketch";
import { Tilt } from "@/components/marketing/tilt";
import { WorkflowShowcase } from "@/components/marketing/workflow-showcase";
import { LandingHeader } from "@/components/shared/landing-header";
import { Logo } from "@/components/shared/logo";
import { RedirectIfAuthenticated } from "@/components/shared/redirect-if-authenticated";
import { Button } from "@/components/ui/button";
import { PHOTOS } from "@/lib/photos";
import { cn } from "@/lib/utils";

// Every claim on this page is checked against the code or the design report (see PRODUCT.md).
// Patients shown are fictional; photos are Unsplash stock that only illustrate (lib/photos.ts).

const DAY = [
  {
    when: "Before the visit",
    title: "Type the phone number",
    text: "A returning patient’s name, age and gender fill in from the phone number. A new patient takes four short fields.",
  },
  {
    when: "During the visit",
    title: "Talk as you always do",
    text: "Press Start recording and speak in English, Urdu, Punjabi or a mix. Audio is saved in 10-second parts, so a dropped connection does not lose the visit.",
  },
  {
    when: "After the visit",
    title: "Review, send, follow up",
    text: "Check the SOAP note and prescription, email the PDF to the patient and set a follow-up date. You both get the reminder.",
  },
];

const REVIEW = [
  {
    title: "Matched to a local medicines list",
    text: "Each medicine you name is matched against about 28,400 Dawaai and DVAGO products.",
  },
  {
    title: "No close match, no guess",
    text: "A medicine without a close match is marked for your review instead of being filled in.",
  },
  {
    title: "Suggestions are labelled",
    text: "Medicines that MediAssist AI suggests are marked as AI suggestions, and you set the dose before one is added.",
  },
  {
    title: "Your edits are kept",
    text: "The note saves your changes every 30 seconds while you work on it.",
  },
];

const SECURITY = [
  { icon: Lock, title: "Encrypted at rest", text: "AES-256 for CNIC numbers, consultation audio and uploaded documents." },
  { icon: ShieldCheck, title: "Encrypted in transit", text: "HTTPS with TLS 1.2 or higher on every request." },
  { icon: KeyRound, title: "Short sessions", text: "Access tokens last 15 minutes. Refresh tokens last 7 days, are stored as hashes and change on every use." },
  { icon: Ban, title: "Instant suspension", text: "A suspended account is blocked at the gateway at once, on every device." },
  { icon: FolderLock, title: "Private files", text: "Files sit in private storage with versioning and open only through short-lived links." },
  { icon: ScrollText, title: "An audit log no one can edit", text: "Logins, SOAP note edits, sends and suspensions are recorded and kept for a year." },
];

function SectionHeading({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <h2 id={id} className={cn("text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.04em]", className)}>
      {children}
    </h2>
  );
}

// Decorative bars in the reference style: lime, periwinkle and hatched grey.
const BARS = [
  [36, 62, 80],
  [50, 74, 54],
  [42, 58, 70],
  [92, 60, 44],
  [58, 46, 86],
  [34, 70, 56],
];

function BarChart({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex h-40 items-end gap-4", className)}>
      {BARS.map(([a, b, c], i) => (
        <div key={i} className="flex h-full flex-1 items-end justify-center gap-1">
          <span style={{ height: `${a}%` }} className="w-full max-w-4 rounded-full bg-lime" />
          <span style={{ height: `${b}%` }} className="w-full max-w-4 rounded-full bg-periwinkle" />
          <span style={{ height: `${c}%` }} className="hatch w-full max-w-4 rounded-full" />
        </div>
      ))}
    </div>
  );
}

function CircleLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link href={href} aria-label={label} className="icon-circle shrink-0">
      {children}
    </Link>
  );
}

export default function LandingPage() {
  return (
    <div className="public-site min-h-dvh overflow-x-clip text-foreground">
      <RedirectIfAuthenticated />
      <LandingHeader />

      <main className="mx-auto max-w-7xl space-y-5 px-4 pb-16 sm:px-6 lg:px-8">
        {/* First viewport: the job in one line, the live consultation scene, one action. */}
        <section className="grid grid-cols-1 items-center gap-8 pt-4 pb-6 sm:pt-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <span className="neu-raised inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium">
              <span className="flex size-5 items-center justify-center rounded-full bg-lime">
                <Sparkles aria-hidden="true" className="size-3 text-lime-foreground" />
              </span>
              AI scribe for doctors in Pakistan
            </span>
            <h1 className="mt-6 text-[clamp(2.6rem,4.6vw,4.1rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
              <span className="text-gradient">Record the visit.</span>
              <br />
              Review the note.
              <br />
              <span className="relative inline-block text-muted-foreground/60">
                Send the prescription.
                <SketchUnderline className="absolute -bottom-3 left-0 h-4 w-full text-lime" delay={0.8} />
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              MediAssist AI listens to your consultation in English, Urdu or Punjabi and drafts the SOAP note and prescription.
              Nothing reaches your patient until you approve it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button asChild size="lg" variant="gradient">
                  <Link href="/signup/doctor">
                    Create a doctor account
                    <ArrowRight aria-hidden="true" data-icon="inline-end" />
                  </Link>
                </Button>
              </Magnetic>
              <Button asChild size="lg" variant="outline">
                <Link href="/login">Log in</Link>
              </Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {["PMDC number needed to sign up", "You approve every note", "Prescription PDF by email"].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check aria-hidden="true" className="size-4 text-success" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <HeroScene />
          </div>
        </section>

        <section aria-label="What MediAssist AI does" className="grid grid-cols-1 gap-5 pt-6 lg:grid-cols-3">
          {/* Photo tile with a profile-style card, like the doctor tile in the reference. */}
          <div className="tile relative min-h-[28rem] overflow-hidden lg:row-span-2">
            <Image
              src={PHOTOS.consultation.src}
              alt={PHOTOS.consultation.alt}
              fill
              loading="eager"
              quality={90}
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover object-[42%_35%]"
            />
            <div className="tile absolute inset-x-4 bottom-4 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold">Listens in your language</p>
                  <p className="text-sm text-muted-foreground">English, Urdu, Punjabi or a mix</p>
                </div>
                <CircleLink href="/signup/doctor" label="Create a doctor account">
                  <ArrowUpRight aria-hidden="true" className="size-5" />
                </CircleLink>
              </div>
              <div className="mt-4 flex gap-2">
                {[Mic, FileText, Send].map((Icon, i) => (
                  <span key={i} className="icon-circle size-10">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="tile p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">SOAP note</h2>
              <span className="rounded-full border px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">After you stop</span>
            </div>
            <p className="mt-6 text-6xl font-semibold tracking-[-0.04em]">
              ~15<span className="text-3xl text-muted-foreground/60"> sec</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Until the drafted note is ready to review.</p>
          </div>

          <div className="tile p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Medicines list</h2>
              <span className="rounded-full border px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">Dawaai · DVAGO</span>
            </div>
            <p className="mt-6 text-6xl font-semibold tracking-[-0.04em]">28,400</p>
            <p className="mt-2 text-sm text-muted-foreground">Local products each named medicine is matched against.</p>
          </div>

          <div className="tile p-6 lg:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">One consultation</h2>
                <p className="text-sm text-muted-foreground">Up to 30 minutes, saved in 10-second parts as you talk</p>
              </div>

            </div>
            <BarChart className="mt-6" />
          </div>
        </section>

        {/* Where it fits: before, during and after one visit. */}
        <section aria-labelledby="your-day" className="scroll-mt-24 pt-14">
          <SectionHeading id="your-day" className="max-w-3xl">
            It works inside the consultation <span className="text-muted-foreground/60">you already run.</span>
          </SectionHeading>
          <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {DAY.map(({ when, title, text }, index) => (
              <li key={when}>
                <Tilt max={5} className="h-full">
                <div className="tile flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border px-3 py-1 text-sm font-medium text-muted-foreground">{when}</span>
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full text-base font-semibold",
                      index === 0 ? "bg-lime text-lime-foreground" : index === 1 ? "bg-periwinkle text-periwinkle-foreground" : "bg-primary text-primary-foreground",
                    )}
                  >
                    {index + 1}
                  </span>
                </div>
                <h3 className="mt-10 text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
                </div>
                </Tilt>
              </li>
            ))}
          </ol>
        </section>

        {/* Signature interaction: the four steps of a real consultation, with the matching screen. */}
        <section aria-labelledby="walkthrough" className="scroll-mt-24 pt-14">
          <div className="mb-8 grid gap-4 lg:grid-cols-12 lg:items-end">
            <SectionHeading id="walkthrough" className="lg:col-span-8">
              One consultation, <span className="text-muted-foreground/60">from phone number to sent prescription.</span>
            </SectionHeading>
            <div className="lg:col-span-4">
              <p className="text-lg leading-relaxed text-muted-foreground">Choose a step to see the screen you use at that moment.</p>
              <div aria-hidden="true" className="mt-2 hidden items-end gap-1 text-periwinkle lg:flex">
                <SketchNote>try it</SketchNote>
                <SketchArrow direction="down-left" className="h-12 w-16" delay={0.4} />
              </div>
            </div>
          </div>
          <WorkflowShowcase />
        </section>

        {/* The doctor stays in charge. */}
        <section aria-labelledby="approval" className="grid grid-cols-1 gap-5 pt-14 lg:grid-cols-3">
          <div className="tile relative min-h-80 overflow-hidden">
            <Image
              src={PHOTOS.clinic.src}
              alt={PHOTOS.clinic.alt}
              fill
              quality={90}
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover object-[40%_50%]"
            />
          </div>
          <div className="tile p-7 sm:p-9 lg:col-span-2">
            <SectionHeading id="approval" className="max-w-xl">
              Nothing is final until{" "}
              <span className="relative inline-block text-muted-foreground/60">
                you approve it.
                <SketchUnderline className="absolute -bottom-2 left-0 h-3.5 w-full text-periwinkle" />
              </span>
            </SectionHeading>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              MediAssist AI drafts. You decide what goes into the record and what the patient receives.
            </p>
            <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {REVIEW.map(({ title, text }) => (
                <div key={title} className="rounded-2xl bg-muted p-5">
                  <dt className="flex items-center gap-2.5 font-semibold">
                    <span className="flex size-6 items-center justify-center rounded-full bg-lime text-lime-foreground">
                      <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                    </span>
                    {title}
                  </dt>
                  <dd className="mt-2 leading-relaxed text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Security. */}
        <section aria-labelledby="security" className="scroll-mt-24 pt-14">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <SectionHeading id="security" className="lg:col-span-7">
              Patient records <span className="text-muted-foreground/60">stay private.</span>
            </SectionHeading>
            <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-5">
              Patient data is shared only with the services needed to process it. The admin manages accounts but cannot
              open medical documents.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SECURITY.map(({ icon: Icon, title, text }) => (
              <li key={title} className="tile p-6">
                <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Planned features, named once and clearly. */}
        <section aria-labelledby="coming-soon" className="pt-9">
          <div className="tile grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12">
            <h2 id="coming-soon" className="lg:col-span-3">
              <span className="rounded-full bg-lime px-3 py-1 text-sm font-semibold text-lime-foreground">Coming soon</span>
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-9">
              <li>
                <p className="font-semibold">Prescriptions on WhatsApp</p>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">Today prescriptions are sent by email or downloaded as a PDF.</p>
              </li>
              <li>
                <p className="font-semibold">A patient area</p>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">
                  Reports explained in plain words, a symptom checker and saved chat history.
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* Closing action on the dark tile. */}
        <section className="pt-9">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-primary px-6 py-16 text-center text-primary-foreground sm:px-10 lg:py-20">
            <div aria-hidden="true" className="absolute -top-24 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(180_242_62/0.18),transparent_62%)] blur-2xl" />
            <Object3D size={120} tone="lime" speed={12} className="relative mx-auto mb-8" />
            <p className="relative text-[clamp(2.3rem,5vw,4rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
              Start with your <span className="text-lime">next patient.</span>
            </p>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
              Create your account with your PMDC registration number, verify your email and record your first consultation.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" variant="lime">
                <Link href="/signup/doctor">
                  Create a doctor account
                  <ArrowRight aria-hidden="true" data-icon="inline-end" />
                </Link>
              </Button>
              <Link href="/login" className="flex h-13 items-center rounded-full border border-primary-foreground/25 px-6 text-[0.95rem] font-semibold transition-colors hover:bg-primary-foreground/10">
                Log in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="tile grid gap-10 p-8 md:grid-cols-[2fr_1fr_1fr]">
          <div className="max-w-sm space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-muted-foreground">
              MediAssist AI drafts notes and suggestions for a doctor to review. It does not replace a doctor’s judgement.
            </p>
          </div>
          <nav aria-label="On this page" className="space-y-3 text-sm">
            <p className="font-semibold">On this page</p>
            <a href="#your-day" className="block text-muted-foreground hover:text-foreground">Your day</a>
            <a href="#walkthrough" className="block text-muted-foreground hover:text-foreground">Walkthrough</a>
            <a href="#security" className="block text-muted-foreground hover:text-foreground">Security</a>
          </nav>
          <nav aria-label="Account" className="space-y-3 text-sm">
            <p className="font-semibold">Account</p>
            <Link href="/signup/doctor" className="block text-muted-foreground hover:text-foreground">Doctor sign-up</Link>
            <Link href="/login" className="block text-muted-foreground hover:text-foreground">Log in</Link>
            <Link href="/forgot-password" className="block text-muted-foreground hover:text-foreground">Reset password</Link>
          </nav>
        </div>
        <p className="px-2 pt-6 text-sm text-muted-foreground">© 2026 MediAssist AI</p>
      </footer>
    </div>
  );
}
