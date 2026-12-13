import type { LucideIcon } from "lucide-react";

// Title block at the top of each account page. The heading face comes from the page:
// Inter everywhere.
export function AuthHeading({
  icon: Icon,
  title,
  children,
}: {
  icon?: LucideIcon;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-8 space-y-3">
      {Icon && (
        <div className="mb-6 flex size-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <Icon aria-hidden="true" className="size-5" />
        </div>
      )}
      <h1 className="font-heading text-[2rem] leading-[1.1] font-semibold tracking-[-0.035em] sm:text-[2.375rem]">{title}</h1>
      {children && <div className="text-[1.0625rem] leading-relaxed text-muted-foreground">{children}</div>}
    </div>
  );
}
