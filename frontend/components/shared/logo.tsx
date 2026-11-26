import { cn } from "@/lib/utils";

// Logo mark: a medical cross whose right arm becomes sound bars (the app listens to the consultation).
// tone "navy" is for navy grounds (the app rail, the footer, brand panels): a teal tile with navy bars.
export function LogoMark({ className, tone = "default" }: { className?: string; tone?: "default" | "navy" }) {
  const tile = tone === "navy" ? "fill-brand-bright" : "fill-primary";
  const bars = tone === "navy" ? "fill-navy" : "fill-primary-foreground";
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8 shrink-0", className)}>
      <rect width="32" height="32" rx="7" className={tile} />
      <rect x="12" y="7.5" width="4.5" height="17" rx="1.2" className={bars} />
      <rect x="6.5" y="13.75" width="13" height="4.5" rx="1.2" className={bars} />
      <rect x="21" y="12.5" width="2.25" height="7" rx="1.1" className={cn(bars, "opacity-85")} />
      <rect x="24.75" y="10" width="2.25" height="12" rx="1.1" className={cn(bars, "opacity-60")} />
    </svg>
  );
}

// The wordmark is always set in Inter, so the brand reads the same on the public site and in the app.
export function Logo({ className, tone = "default" }: { className?: string; tone?: "default" | "navy" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} />
      <span
        className={cn(
          "font-sans text-[1.0625rem] font-semibold tracking-[-0.015em] whitespace-nowrap",
          tone === "navy" ? "text-navy-foreground" : "text-foreground",
        )}
      >
        MediAssist <span className={tone === "navy" ? "text-brand-bright" : "text-teal"}>AI</span>
      </span>
    </span>
  );
}
