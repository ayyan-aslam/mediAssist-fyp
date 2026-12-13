"use client";

import { useQueries } from "@tanstack/react-query";
import { Ban, ShieldCheck, Stethoscope, UserRound } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { adminApi, type AdminUserFilters, type AuditLogFilters } from "@/lib/api/admin";
import { cn } from "@/lib/utils";

// Read-only summaries for the admin pages. Every number is a real total from the admin API
// (a one-item page per filter), so they need no new endpoint.

const ONE: Pick<AdminUserFilters, "page" | "pageSize"> = { page: 1, pageSize: 1 };

const USER_COUNTS: { key: string; filters: AdminUserFilters }[] = [
  { key: "doctor", filters: { ...ONE, role: "doctor" } },
  { key: "patient", filters: { ...ONE, role: "patient" } },
  { key: "admin", filters: { ...ONE, role: "admin" } },
  { key: "suspended", filters: { ...ONE, status: "suspended" } },
];

function Stat({ icon: Icon, label, value, tone }: { icon: typeof UserRound; label: string; value: number | undefined; tone: string }) {
  return (
    <div className="tile flex items-center gap-4 p-5">
      <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-full", tone)}>
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-3xl font-semibold tracking-[-0.03em] tabular-nums">{value ?? "—"}</p>
      </div>
    </div>
  );
}

export function UsersOverview() {
  const results = useQueries({
    queries: USER_COUNTS.map(({ key, filters }) => ({
      queryKey: ["admin", "users", "count", key],
      queryFn: () => adminApi.listUsers(filters),
    })),
  });
  const [doctors, patients, admins, suspended] = results.map((r) => r.data?.total);
  const all = (doctors ?? 0) + (patients ?? 0) + (admins ?? 0);
  const ready = results.slice(0, 3).every((r) => r.isSuccess) && all > 0;
  const pct = (n: number | undefined) => ((n ?? 0) / Math.max(all, 1)) * 100;
  const d = pct(doctors);
  const p = pct(patients);

  return (
    <Reveal className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Stat icon={Stethoscope} label="Doctors" value={doctors} tone="bg-lime text-lime-foreground" />
        <Stat icon={UserRound} label="Patients" value={patients} tone="bg-periwinkle text-periwinkle-foreground" />
        <Stat icon={ShieldCheck} label="Admins" value={admins} tone="bg-secondary text-secondary-foreground" />
        <Stat icon={Ban} label="Suspended accounts" value={suspended} tone="bg-destructive/10 text-destructive" />
      </div>
      <figure className="tile flex items-center gap-6 p-6">
        <div
          role="img"
          aria-label={ready ? `${doctors} doctors, ${patients} patients, ${admins} admins` : "Loading the user split"}
          className="relative size-32 shrink-0 rounded-full"
          style={{
            background: ready
              ? `conic-gradient(var(--lime) 0 ${d}%, var(--periwinkle) ${d}% ${d + p}%, color-mix(in srgb, var(--foreground) 18%, transparent) ${d + p}% 100%)`
              : "var(--muted)",
          }}
        >
          <div className="neu-raised absolute inset-4 flex flex-col items-center justify-center rounded-full">
            <span className="text-2xl font-semibold tabular-nums">{ready ? all : "—"}</span>
            <span className="text-[11px] text-muted-foreground">users</span>
          </div>
        </div>
        <figcaption className="space-y-2 text-sm">
          <p className="font-semibold">Who uses MediAssist AI</p>
          <p className="flex items-center gap-2"><span className="size-3 rounded-full bg-lime" />Doctors</p>
          <p className="flex items-center gap-2"><span className="size-3 rounded-full bg-periwinkle" />Patients</p>
          <p className="flex items-center gap-2"><span className="size-3 rounded-full bg-foreground/20" />Admins</p>
        </figcaption>
      </figure>
    </Reveal>
  );
}

// YYYY-MM-DD in local time, as the audit log filters expect.
function ymd(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function AuditWeek() {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (6 - i));
    return d;
  });
  const results = useQueries({
    queries: days.map((day) => {
      const filters: AuditLogFilters = { from: ymd(day), to: ymd(day), page: 1, pageSize: 1 };
      return {
        queryKey: ["admin", "audit-logs", "count", ymd(day)],
        queryFn: () => adminApi.listAuditLogs(filters),
      };
    }),
  });
  const counts = results.map((r) => r.data?.total ?? 0);
  const ready = results.every((r) => r.isSuccess);
  const failed = results.some((r) => r.isError);
  const max = Math.max(5, ...counts);
  const total = counts.reduce((a, b) => a + b, 0);

  return (
    <Reveal className="tile p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Activity, last 7 days</h2>
          <p className="text-sm text-muted-foreground">Audit log entries per day</p>
        </div>
        <p className="text-right">
          <span className="block text-4xl font-semibold tracking-[-0.03em] tabular-nums">{ready ? total : "—"}</span>
          <span className="text-xs text-muted-foreground">entries</span>
        </p>
      </div>
      {failed ? (
        <p className="mt-6 text-sm text-muted-foreground">The chart could not load. The list below still works.</p>
      ) : (
        <figure className="mt-6">
          <div className="grid h-36 grid-cols-7 items-end gap-3 sm:gap-6">
            {days.map((day, i) => (
              <div key={i} className="hatch relative h-full overflow-hidden rounded-full">
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 rounded-full transition-[height] duration-700 ease-out",
                    i === 6 ? "bg-periwinkle" : "bg-lime",
                  )}
                  style={{ height: ready ? `${(counts[i] / max) * 100}%` : "0%" }}
                />
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-7 gap-3 text-center text-xs text-muted-foreground sm:gap-6">
            {days.map((day, i) => (
              <span key={i} className={cn(i === 6 && "font-semibold text-foreground")}>
                {day.toLocaleDateString("en-GB", { weekday: "short" })}
                <span className="block tabular-nums">{ready ? counts[i] : ""}</span>
              </span>
            ))}
          </div>
        </figure>
      )}
    </Reveal>
  );
}
