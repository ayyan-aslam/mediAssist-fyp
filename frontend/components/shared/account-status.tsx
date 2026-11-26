import type { AccountStatus } from "@/lib/api/types";
import { cn } from "@/lib/utils";

const CHIP: Record<AccountStatus, { label: string; tone: string; dot: string }> = {
  active: { label: "Active", tone: "bg-success/10 text-success", dot: "bg-success" },
  suspended: { label: "Suspended", tone: "bg-destructive/10 text-destructive", dot: "bg-destructive" },
};

export function AccountStatusChip({ status, className }: { status: AccountStatus; className?: string }) {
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
