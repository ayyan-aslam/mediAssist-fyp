import type { LucideIcon } from "lucide-react";

// Title block at the top of each account page. The heading face comes from the page:
// Source Serif 4 on the public account pages (.public-site), Inter anywhere else.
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
        <div className="mb-6 flex size-11 items-center justify-center rounded-md bg-mint text-mint-foreground">
          <Icon aria-hidden="true" className="size-5" />
        </div>
      )}
      <h1 className="font-heading text-[2.125rem] leading-[1.1] font-semibold tracking-[-0.022em] sm:text-[2.5rem]">{title}</h1>
      {children && <div className="text-[1.0625rem] leading-relaxed text-muted-foreground">{children}</div>}
    </div>
  );
}
