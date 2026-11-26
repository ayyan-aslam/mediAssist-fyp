"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Check } from "lucide-react";
import { PHOTOS } from "@/lib/photos";

// The right-hand panel of the account pages. Each page gets the panel that helps with its own task:
// log in shows the clinic; sign-up lists what to have ready; the email and password steps stay quiet.

const SIGNUP_NEEDS = [
  { title: "Your PMDC registration number", text: "Asked for as Registration number." },
  { title: "Your CNIC", text: "13 digits, without dashes. Stored encrypted." },
  { title: "An email you can open now", text: "We send a link to verify it before your first log in." },
  { title: "A phone number", text: "For your doctor profile." },
];

function LoginPanel() {
  return (
    <div className="relative flex min-h-[calc(100dvh-1.5rem)] w-full overflow-hidden rounded-lg">
      <Image
        src={PHOTOS.consultation.src}
        alt={PHOTOS.consultation.alt}
        fill
        quality={85}
        sizes="(min-width: 1024px) 48vw, 0px"
        className="object-cover object-[50%_35%]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
      <div className="relative mt-auto max-w-lg p-10 text-navy-foreground xl:p-12">
        <p className="font-heading text-[clamp(1.9rem,2.6vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
          Your consultations and notes are where you left them.
        </p>
      </div>
    </div>
  );
}

function SignupPanel() {
  return (
    <div className="flex min-h-[calc(100dvh-1.5rem)] w-full flex-col rounded-lg bg-navy p-10 text-navy-foreground xl:p-14">
      <p className="max-w-md font-heading text-[clamp(1.9rem,2.6vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
        Have these ready and sign-up takes a few minutes.
      </p>
      <ul className="mt-10 max-w-md border-t border-navy-border">
        {SIGNUP_NEEDS.map(({ title, text }) => (
          <li key={title} className="flex gap-4 border-b border-navy-border py-5">
            <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-bright" strokeWidth={2.25} />
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-navy-muted">{text}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-auto max-w-md pt-10 text-sm leading-relaxed text-navy-muted">
        After you verify your email, log in and start your first consultation from New consultation.
      </p>
    </div>
  );
}

function QuietPanel() {
  return (
    <div className="flex min-h-[calc(100dvh-1.5rem)] w-full flex-col justify-end rounded-lg bg-navy p-10 text-navy-foreground xl:p-14">
      <p className="max-w-md font-heading text-[clamp(1.9rem,2.6vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
        Your account protects your patients’ records.
      </p>
      <p className="mt-5 max-w-md leading-relaxed text-navy-muted">
        Sessions are short, every request is encrypted, and a suspended account is blocked at once on every device.
      </p>
    </div>
  );
}

export function AuthAside() {
  const pathname = usePathname();
  if (pathname.startsWith("/signup")) return <SignupPanel />;
  if (pathname.startsWith("/login")) return <LoginPanel />;
  return <QuietPanel />;
}
