"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NEW_CONSULTATION_HREF, type NavItem } from "@/components/shared/nav-config";
import { cn } from "@/lib/utils";

// The menu sits on the navy rail, so it uses the sidebar colours.
const itemClass =
  "relative flex h-11 items-center gap-3 rounded-md px-3 text-[0.9375rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring";

// An item is active on its own path and the pages below it; an exact item only on its own path.
export function isNavActive({ href, exact }: NavItem, pathname: string) {
  return pathname === href || (!exact && pathname.startsWith(`${href}/`));
}

export function SidebarNav({ items, onNavigate }: { items: NavItem[]; onNavigate?: () => void }) {
  const pathname = usePathname();

  // "New consultation" is the most frequent action, so it leads the menu as a solid button.
  const primary = items.find((item) => item.href === NEW_CONSULTATION_HREF && !item.soon);
  const rest = items.filter((item) => item !== primary);

  return (
    <nav aria-label="Main menu" className="space-y-1">
      {primary && (
        <Link
          href={primary.href}
          onClick={onNavigate}
          aria-current={isNavActive(primary, pathname) ? "page" : undefined}
          className="mb-5 flex h-11 items-center gap-2.5 rounded-md bg-sidebar-primary px-3.5 text-[0.9375rem] font-semibold text-sidebar-primary-foreground transition-[filter,transform] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring active:scale-[0.98]"
        >
          <primary.icon aria-hidden="true" className="size-5" />
          {primary.label}
        </Link>
      )}
      {rest.map((item) => {
        const { href, label, icon: Icon, soon } = item;
        if (soon) {
          return (
            <span key={href} aria-disabled="true" className={cn(itemClass, "cursor-not-allowed text-sidebar-muted")}>
              <Icon aria-hidden="true" className="size-5" />
              {label}
              <span className="ml-auto rounded-full border border-sidebar-border px-2 py-0.5 text-[11px] font-semibold">
                Soon
              </span>
            </span>
          );
        }
        const active = isNavActive(item, pathname);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              itemClass,
              active
                ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground before:absolute before:inset-y-2.5 before:left-0 before:w-[3px] before:rounded-full before:bg-sidebar-primary"
                : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            )}
          >
            <Icon aria-hidden="true" className="size-5" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
