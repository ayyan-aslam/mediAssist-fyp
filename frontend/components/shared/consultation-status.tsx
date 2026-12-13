import type { ConsultationStatus } from "@/lib/api/types";
import { cn } from "@/lib/utils";

// Each status has its own hue and always carries its text label, so it never depends on colour alone.
const CHIP: Record<ConsultationStatus, { label: string; tone: string; dot: string }> = {
  completed: { label: "Note ready", tone: "bg-success/10 text-success", dot: "bg-success" },
  processing: { label: "Processing", tone: "bg-peach text-peach-foreground", dot: "bg-highlight" },
  recording: { label: "Recording", tone: "bg-rec/10 text-rec", dot: "bg-rec" },
  failed: { label: "Failed", tone: "bg-destructive/10 text-destructive", dot: "bg-destructive" },
};

export function ConsultationStatusChip({ status, className }: { status: ConsultationStatus; className?: string }) {
  const { label, tone, dot } = CHIP[status];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap",
        tone,
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", dot)} />
      {label}
    </span>
  );
}

// Where a consultation opens: the note when it is ready, otherwise the page that shows where it is.
export function consultationHref(consultationId: number, status: ConsultationStatus) {
  if (status === "completed") return `/doctor/consultations/${consultationId}/note`;
  if (status === "recording") return `/doctor/consultations/${consultationId}/record`;
  return `/doctor/consultations/${consultationId}/processing`;
}
