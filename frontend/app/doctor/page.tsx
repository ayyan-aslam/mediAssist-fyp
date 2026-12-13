"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronRight, CircleAlert, FileSearch, FileText, Mic, Plus, RotateCw, UserRound, UserRoundPlus, Users } from "lucide-react";
import { Object3D } from "@/components/fx/object-3d";
import { SketchArrow, SketchNote } from "@/components/marketing/sketch";
import { ConsultationStatusChip } from "@/components/shared/consultation-status";
import { EmptyState } from "@/components/shared/empty-state";
import { ListSkeleton } from "@/components/shared/list-skeleton";
import { NEW_CONSULTATION_HREF } from "@/components/shared/nav-config";
import { PageTransition } from "@/components/shared/page-transition";
import { Reveal } from "@/components/shared/reveal";
import { Spinner } from "@/components/shared/spinner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { consultationsApi, recentSoapNotesQueryKey } from "@/lib/api/consultations";
import type { SoapNoteListItem } from "@/lib/api/types";
import { formatDate, initials } from "@/lib/format";
import { cn } from "@/lib/utils";

const RECENT_NOTES = 5;
const COLUMNS = "sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_1.25rem]";
const WEEK_SAMPLE = 100; // the most notes the API returns in one page; enough for one doctor's week

// Notes per day for the last 7 days (oldest first), from the doctor's latest notes.
function lastSevenDays(items: SoapNoteListItem[]) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (6 - i));
    return { date: d, count: 0 };
  });
  for (const item of items) {
    const d = new Date(item.date);
    d.setHours(0, 0, 0, 0);
    const day = days.find((x) => x.date.getTime() === d.getTime());
    if (day) day.count += 1;
  }
  return days;
}

// A bar chart in the reference style: a hatched track per day, the count in lime, today in periwinkle.
function WeekChart() {
  const week = useQuery({
    queryKey: ["soap-notes", "recent", "week"],
    queryFn: () => consultationsApi.listRecentSoapNotes(WEEK_SAMPLE),
  });
  const days = lastSevenDays(week.data?.items ?? []);
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const max = Math.max(4, ...days.map((d) => d.count));
  const best = days.reduce((a, b) => (b.count > a.count ? b : a), days[0]);

  return (
    <Reveal delay={0.06} className="tile p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">This week</h2>
          <p className="text-sm text-muted-foreground">SOAP notes per day, last 7 days</p>
        </div>
        <p className="text-right">
          <span className="block text-4xl font-semibold tracking-[-0.03em] tabular-nums">{week.isSuccess ? total : "—"}</span>
          <span className="text-xs text-muted-foreground">notes</span>
        </p>
      </div>
      {week.isError ? (
        <p className="mt-6 text-sm text-muted-foreground">The chart could not load. It does not affect your notes.</p>
      ) : (
        <figure className="mt-6">
          <div className="relative grid h-44 grid-cols-7 items-end gap-3 sm:gap-5">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed" />
            {days.map((day, i) => {
              const isToday = i === 6;
              const isBest = week.isSuccess && day === best && day.count > 0;
              return (
                <div key={i} className="relative flex h-full flex-col justify-end">
                  {isBest && (
                    <span className="neu-raised absolute -top-1 left-1/2 z-10 -translate-x-1/2 -translate-y-full rounded-xl px-2.5 py-1 text-center text-xs font-semibold whitespace-nowrap tabular-nums">
                      {day.count} {day.count === 1 ? "note" : "notes"}
                    </span>
                  )}
                  <div className="hatch relative h-full overflow-hidden rounded-full">
                    <span
                      className={cn(
                        "absolute inset-x-0 bottom-0 rounded-full transition-[height] duration-700 ease-out",
                        isToday ? "bg-periwinkle" : "bg-lime",
                      )}
                      style={{ height: week.isSuccess ? `${(day.count / max) * 100}%` : "0%" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-7 gap-3 text-center text-xs text-muted-foreground sm:gap-5">
            {days.map((day, i) => (
              <span key={i} className={cn(i === 6 && "font-semibold text-foreground")}>
                {day.date.toLocaleDateString("en-GB", { weekday: "short" })}
              </span>
            ))}
          </div>
          <figcaption className="sr-only">
            {days.map((d) => `${d.date.toLocaleDateString("en-GB", { weekday: "long" })}: ${d.count}`).join(", ")}
          </figcaption>
        </figure>
      )}
    </Reveal>
  );
}

function greeting(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function DoctorHomePage() {
  const { user } = useAuth();
  const now = new Date();
  const today = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  // Same query (and cache entry) as the Recent notes list below, so this adds no request.
  const notes = useQuery({
    queryKey: recentSoapNotesQueryKey,
    queryFn: () => consultationsApi.listRecentSoapNotes(RECENT_NOTES),
  });
  const patients = useQuery({
    queryKey: ["clinical-patients", "count"],
    queryFn: () => consultationsApi.listPatients({ page: 1, pageSize: 1 }),
  });
  const firstName = user?.fullName ?? "";

  return (
    <PageTransition className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground">{today}</p>
        <h1 className="text-[2.1rem] leading-[1.1] font-semibold tracking-[-0.035em] sm:text-5xl">
          {greeting(now.getHours())} <span className="text-muted-foreground/70">{firstName}</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left column: the doctor card and quick actions. */}
        <div className="space-y-5">
          <Reveal className="tile flex flex-col items-center p-6 text-center">
            <div className="flex w-full items-start justify-between">
              <h2 className="text-lg font-semibold">Doctor</h2>
              <Link href="/doctor/profile" aria-label="Open your profile" className="icon-circle">
                <ChevronRight aria-hidden="true" className="size-5" />
              </Link>
            </div>
            <span aria-hidden="true" className="neu-raised mt-2 rounded-full p-2">
              <span className="flex size-28 items-center justify-center rounded-full bg-linear-to-br from-secondary to-mint text-3xl font-semibold text-secondary-foreground">
                {user ? initials(user.fullName) : ""}
              </span>
            </span>
            <p dir="auto" className="mt-4 text-xl font-semibold break-words">
              {user?.fullName}
            </p>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <div className="mt-5 flex gap-2.5">
              <Link href="/doctor/profile" aria-label="Profile" className="icon-circle">
                <UserRound aria-hidden="true" className="size-[1.1rem]" />
              </Link>
              <Link href={NEW_CONSULTATION_HREF} aria-label="New consultation" className="icon-circle">
                <Mic aria-hidden="true" className="size-[1.1rem]" />
              </Link>
              <Link href="/doctor/search" aria-label="Search SOAP notes" className="icon-circle">
                <FileSearch aria-hidden="true" className="size-[1.1rem]" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="tile p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Quick actions</h2>
                <p className="text-sm text-muted-foreground">What you do most often</p>
              </div>
              <Link href={NEW_CONSULTATION_HREF} aria-label="New consultation" className="icon-circle">
                <Plus aria-hidden="true" className="size-5" />
              </Link>
            </div>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/doctor/search" className="flex items-center gap-3 rounded-2xl bg-muted px-4 py-3 font-medium transition-colors hover:bg-accent">
                  <FileSearch aria-hidden="true" className="size-5 text-periwinkle" />
                  Search SOAP notes
                  <ArrowRight aria-hidden="true" className="ml-auto size-4 text-muted-foreground" />
                </Link>
              </li>
              <li>
                <Link href="/doctor/patients" className="flex items-center gap-3 rounded-2xl bg-muted px-4 py-3 font-medium transition-colors hover:bg-accent">
                  <Users aria-hidden="true" className="size-5 text-periwinkle" />
                  Patients &amp; notes
                  <ArrowRight aria-hidden="true" className="ml-auto size-4 text-muted-foreground" />
                </Link>
              </li>
              <li>
                <span aria-disabled="true" className="flex items-center gap-3 rounded-2xl border border-dashed px-4 py-3 font-medium text-muted-foreground">
                  <UserRoundPlus aria-hidden="true" className="size-5" />
                  Add a patient
                  <span className="ml-auto rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold">Soon</span>
                </span>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Right: numbers, the next step, and recent notes. */}
        <div className="space-y-5 lg:col-span-2">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Reveal className="tile p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">SOAP notes</h2>
                <span className="rounded-full border px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">All time</span>
              </div>
              <p className="mt-6 text-5xl font-semibold tracking-[-0.03em] tabular-nums">
                {notes.isSuccess ? notes.data.total : "—"}
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                <FileText aria-hidden="true" className="size-4" />
                Notes you have created
              </p>
            </Reveal>
            <Reveal delay={0.05} className="tile p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">Patients</h2>
                <Link href="/doctor/patients" aria-label="All patients" className="icon-circle size-9">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
              <p className="mt-6 text-5xl font-semibold tracking-[-0.03em] tabular-nums">
                {patients.isSuccess ? patients.data.total : "—"}
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                <Users aria-hidden="true" className="size-4" />
                Saved in your patient list
              </p>
            </Reveal>
          </div>

          <WeekChart />

          <Reveal delay={0.08} className="neu-raised relative overflow-hidden rounded-[1.75rem] p-6 sm:p-7 md:pr-48">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-md space-y-2">
                <h2 className="text-lg font-semibold">Next step</h2>
                <p className="text-3xl leading-tight font-semibold tracking-[-0.03em]">Start a consultation</p>
                <p className="leading-relaxed text-muted-foreground">
                  Enter the patient’s details and press record. The SOAP note is ready about 15 seconds after you stop.
                </p>
              </div>
              <Button asChild size="lg" variant="lime">
                <Link href={NEW_CONSULTATION_HREF}>
                  <Mic aria-hidden="true" data-icon="inline-start" />
                  Start consultation
                </Link>
              </Button>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -right-2 -bottom-4 hidden md:block">
              <Object3D size={150} tone="periwinkle" speed={15} />
            </div>
            <div aria-hidden="true" className="mt-4 hidden items-end gap-1 text-periwinkle md:flex">
              <SketchArrow direction="right" className="h-10 w-14 -scale-y-100" delay={0.5} />
              <SketchNote className="mb-5">start here</SketchNote>
            </div>
          </Reveal>

          <RecentNotes />
        </div>
      </div>
    </PageTransition>
  );
}

// The doctor's latest SOAP notes (GET /soap-notes).
function RecentNotes() {
  const notes = useQuery({
    queryKey: recentSoapNotesQueryKey,
    queryFn: () => consultationsApi.listRecentSoapNotes(RECENT_NOTES),
  });

  let body: React.ReactNode;
  if (notes.isPending) {
    body = <ListSkeleton rows={3} />;
  } else if (notes.isError) {
    body = (
      <div className="p-6">
        <Alert variant="destructive">
          <CircleAlert aria-hidden="true" />
          <AlertDescription>Your recent notes could not be loaded. {notes.error.message}</AlertDescription>
        </Alert>
        <Button variant="outline" className="mt-4" onClick={() => notes.refetch()} disabled={notes.isFetching}>
          {notes.isFetching ? <Spinner className="size-4 text-current" label="Loading" /> : <RotateCw aria-hidden="true" />}
          Try again
        </Button>
      </div>
    );
  } else if (notes.data.items.length === 0) {
    body = <EmptyState icon={Mic} title="No notes yet" description="Your SOAP notes will be listed here, newest first." />;
  } else {
    body = (
      <>
        <div className={`hidden gap-4 border-y bg-muted/60 px-6 py-3 text-sm font-medium text-muted-foreground sm:grid ${COLUMNS}`}>
          <span>Patient</span>
          <span>Date</span>
          <span>Status</span>
          <span className="sr-only">Open</span>
        </div>
        <ul className="divide-y">
          {notes.data.items.map((item) => (
            <li key={item.consultationId}>
              <RecentNoteRow item={item} />
            </li>
          ))}
        </ul>
        <div className="border-t px-6 py-4">
          <Button asChild variant="ghost" size="sm" className="-ml-3 text-primary hover:text-primary">
            <Link href="/doctor/patients">
              All patients and notes
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </>
    );
  }

  return (
    <Reveal delay={0.1} className="tile overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-6 py-5">
        <h2 className="text-lg font-semibold">Recent notes</h2>
        {notes.isSuccess && (
          <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground tabular-nums">
            {notes.data.total} total
          </span>
        )}
      </div>
      {body}
    </Reveal>
  );
}

// A listed note always belongs to a completed consultation.
function RecentNoteRow({ item }: { item: SoapNoteListItem }) {
  return (
    <Link
      href={`/doctor/consultations/${item.consultationId}/note`}
      className={`grid grid-cols-[minmax(0,1fr)_1.25rem] items-center gap-x-4 gap-y-1 px-6 py-4 transition-colors outline-none hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:ring-4 focus-visible:ring-ring/30 focus-visible:ring-inset ${COLUMNS}`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-sm font-semibold text-secondary-foreground"
        >
          {initials(item.patient.fullName)}
        </span>
        <div className="min-w-0">
          <p dir="auto" className="font-semibold break-words">
            {item.patient.fullName}
          </p>
          <p className="text-sm text-muted-foreground tabular-nums">{item.patient.phone}</p>
          <p className="text-sm text-muted-foreground sm:hidden">{formatDate(item.date)}</p>
        </div>
      </div>
      <p className="hidden sm:block">{formatDate(item.date)}</p>
      <span className="hidden sm:block">
        <ConsultationStatusChip status="completed" />
      </span>
      <ChevronRight aria-hidden="true" className="col-start-2 row-start-1 size-5 text-muted-foreground sm:col-start-auto sm:row-start-auto" />
    </Link>
  );
}
