import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { WorkflowShowcase } from "@/components/marketing/workflow-showcase";
import { LandingHeader } from "@/components/shared/landing-header";
import { Logo } from "@/components/shared/logo";
import { RedirectIfAuthenticated } from "@/components/shared/redirect-if-authenticated";
import { Button } from "@/components/ui/button";
import { PHOTOS } from "@/lib/photos";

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
  { title: "Encrypted at rest", text: "AES-256 for CNIC numbers, consultation audio and uploaded documents." },
  { title: "Encrypted in transit", text: "HTTPS with TLS 1.2 or higher on every request." },
  { title: "Short sessions", text: "Access tokens last 15 minutes. Refresh tokens last 7 days, are stored as hashes and change on every use." },
  { title: "Instant suspension", text: "A suspended account is blocked at the gateway at once, on every device." },
  { title: "Private files", text: "Files sit in private storage with versioning and open only through short-lived links." },
  { title: "An audit log no one can edit", text: "Logins, SOAP note edits, sends and suspensions are recorded and kept for a year." },
];

function SectionHeading({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={`font-heading text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.022em] ${className ?? ""}`}
    >
      {children}
    </h2>
  );
}

// A note strip set into the bottom edge of the hero photograph: what the doctor has when the visit ends.
function NoteReadyStrip() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-3 bottom-3 rounded-md bg-card/97 p-4 text-card-foreground shadow-lift sm:inset-x-5 sm:bottom-5"
    >
      <div className="flex items-center justify-between gap-3 border-b pb-3">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex size-5 items-center justify-center rounded-full bg-success text-white">
            <Check className="size-3" strokeWidth={3} />
          </span>
          SOAP note ready
        </p>
        <p className="text-xs text-muted-foreground">Ahmed Raza · sample patient</p>
      </div>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-[13px]">
        <dt className="font-semibold text-teal">A</dt>
        <dd>Acute pharyngitis</dd>
        <dt className="font-semibold text-teal">P</dt>
        <dd className="flex min-w-0 items-center justify-between gap-2">
          <span className="truncate">Panadol 500 mg · 3 times a day · 5 days</span>
          <span className="hidden shrink-0 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-semibold text-success sm:inline">
            Dataset match
          </span>
        </dd>
      </dl>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="public-site min-h-dvh bg-background">
      <RedirectIfAuthenticated />
      <LandingHeader />

      <main>
        {/* First viewport: the job in one line, one photograph with the result set into it, one action. */}
        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pt-10 pb-20 sm:px-8 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-12 lg:pb-28">
          <div className="lg:col-span-7">
            <h1 className="font-heading text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.02] font-semibold tracking-[-0.028em] text-foreground">
              Record the visit.
              <br />
              Review the note.
              <br />
              <span className="text-teal">Send the prescription.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-[1.1875rem]">
              MediAssist AI listens to your consultation in English, Urdu or Punjabi and drafts the SOAP note and
              prescription. Nothing reaches your patient until you approve it.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild size="lg" className="h-12 px-6">
                <Link href="/signup/doctor">
                  Create a doctor account
                  <ArrowRight aria-hidden="true" data-icon="inline-end" />
                </Link>
              </Button>
              <Link href="/login" className="text-[0.9375rem] font-medium underline decoration-foreground/30 hover:decoration-foreground">
                Already registered? Log in
              </Link>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">You will need your PMDC registration number to sign up.</p>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-lg">
              <Image
                src={PHOTOS.consultation.src}
                width={PHOTOS.consultation.width}
                height={PHOTOS.consultation.height}
                alt={PHOTOS.consultation.alt}
                priority
                quality={90}
                sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/3] w-full object-cover object-[50%_35%] sm:aspect-[16/11] lg:aspect-[4/5]"
              />
              <NoteReadyStrip />
            </div>
          </div>
        </section>

        {/* Where it fits: before, during and after one visit. */}
        <section aria-labelledby="your-day" className="scroll-mt-20 border-t bg-card">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
            <SectionHeading id="your-day" className="max-w-2xl">
              It works inside the consultation you already run.
            </SectionHeading>
            <ol className="mt-14 grid grid-cols-1 md:grid-cols-3">
              {DAY.map(({ when, title, text }) => (
                <li key={when} className="border-t py-7 md:border-t-0 md:border-l md:py-0 md:pr-8 md:pl-8 md:first:border-l-0 md:first:pl-0">
                  <p className="text-sm font-medium text-teal">{when}</p>
                  <h3 className="mt-3 font-sans text-xl font-semibold tracking-[-0.01em]">{title}</h3>
                  <p className="mt-2.5 max-w-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Signature interaction: the four steps of a real consultation, with the matching screen. */}
        <section aria-labelledby="walkthrough" className="scroll-mt-20 border-t">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
            <div className="mb-12 grid gap-5 lg:grid-cols-12 lg:items-end">
              <SectionHeading id="walkthrough" className="lg:col-span-6">
                One consultation, from phone number to sent prescription.
              </SectionHeading>
              <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8">
                Choose a step to see the screen you use at that moment, with the control you press marked.
              </p>
            </div>
            <WorkflowShowcase />
          </div>
        </section>

        {/* The doctor stays in charge. */}
        <section aria-labelledby="approval" className="border-t bg-card">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-28">
            <div className="lg:col-span-5">
              <Image
                src={PHOTOS.clinic.src}
                width={PHOTOS.clinic.width}
                height={PHOTOS.clinic.height}
                alt={PHOTOS.clinic.alt}
                quality={85}
                sizes="(min-width: 1280px) 480px, (min-width: 1024px) 38vw, 100vw"
                className="aspect-[4/3] w-full rounded-lg object-cover object-[40%_50%] lg:aspect-[4/5]"
              />
            </div>
            <div className="lg:col-span-7">
              <SectionHeading id="approval" className="max-w-xl">
                Nothing is final until you approve it.
              </SectionHeading>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                MediAssist AI drafts. You decide what goes into the record and what the patient receives.
              </p>
              <dl className="mt-10 grid grid-cols-1 border-t sm:grid-cols-2">
                {REVIEW.map(({ title, text }) => (
                  <div key={title} className="border-b py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8">
                    <dt className="font-semibold">{title}</dt>
                    <dd className="mt-2 leading-relaxed text-muted-foreground">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Security, on the navy field. */}
        <section aria-labelledby="security" className="scroll-mt-20 bg-navy text-navy-foreground">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-28">
            <div className="lg:col-span-4">
              <SectionHeading id="security">Patient records stay private.</SectionHeading>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-navy-muted">
                Patient data is shared only with the services needed to process it. The admin manages accounts but
                cannot open medical documents.
              </p>
            </div>
            <dl className="grid grid-cols-1 border-t border-navy-border sm:grid-cols-2 lg:col-span-8">
              {SECURITY.map(({ title, text }) => (
                <div key={title} className="border-b border-navy-border py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="mt-2 leading-relaxed text-navy-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Planned features, named once and clearly. */}
        <section aria-labelledby="coming-soon" className="border-b">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-16">
            <h2 id="coming-soon" className="font-sans text-lg font-semibold lg:col-span-4">
              Coming soon
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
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

        {/* Closing action. */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-heading text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.025em]">
                Start with your next patient.
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Create your account with your PMDC registration number, verify your email and record your first
                consultation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-4 lg:justify-end">
              <Button asChild size="lg" className="h-12 px-6">
                <Link href="/signup/doctor">
                  Create a doctor account
                  <ArrowRight aria-hidden="true" data-icon="inline-end" />
                </Link>
              </Button>
              <Link href="/login" className="text-[0.9375rem] font-medium underline decoration-foreground/30 hover:decoration-foreground">
                Log in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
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
        <div className="border-t">
          <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-muted-foreground sm:px-8">© 2026 MediAssist AI</p>
        </div>
      </footer>
    </div>
  );
}
