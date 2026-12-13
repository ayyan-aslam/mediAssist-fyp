"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Plus } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { NEW_CONSULTATION_HREF, navByArea, type Area } from "@/components/shared/nav-config";
import { isNavActive, SidebarNav } from "@/components/shared/sidebar-nav";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { UserMenu } from "@/components/shared/user-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

// Top bar in the reference style: logo on the left, the menu as a row of pills (the current page is the
// dark pill), and the main action, theme and account on the right. Below lg the pills move into a drawer.
export function AppShell({ area, children }: { area: Area; children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const nav = navByArea[area];
  const homeHref = nav[0].href;
  // "New consultation" is shown as its own button on the right, not as a pill.
  const pills = nav.filter((item) => item.href !== NEW_CONSULTATION_HREF);
  const hasNewConsultation = nav.some((item) => item.href === NEW_CONSULTATION_HREF && !item.soon);

  return (
    <div className="app-surface min-h-dvh bg-background">
      <header className="sticky top-0 z-20 bg-background/85 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 gap-0 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground">
              <SheetHeader className="h-20 flex-row items-center px-6">
                <SheetTitle>
                  <Logo />
                </SheetTitle>
                <SheetDescription className="sr-only">Main menu</SheetDescription>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto px-3 py-4">
                <SidebarNav items={nav} onNavigate={() => setMenuOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>

          <Link href={homeHref} className="rounded-md" aria-label="MediAssist AI home">
            <Logo />
          </Link>

          <nav aria-label="Main menu" className="neu-raised mx-auto hidden items-center gap-1 rounded-full p-1.5 lg:flex">
            {pills.map((item) => {
              const { href, label, soon } = item;
              if (soon) {
                return (
                  <span
                    key={href}
                    aria-disabled="true"
                    className="flex h-10 cursor-not-allowed items-center rounded-full px-5 text-[0.9375rem] font-medium text-muted-foreground"
                  >
                    {label}
                  </span>
                );
              }
              const active = isNavActive(item, pathname);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-10 items-center rounded-full px-5 text-[0.9375rem] font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
                    active
                      ? "btn-skeuo bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-accent",
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
            {hasNewConsultation && (
              <Button asChild variant="lime" className="hidden sm:inline-flex">
                <Link href={NEW_CONSULTATION_HREF}>
                  <Plus aria-hidden="true" data-icon="inline-start" />
                  New consultation
                </Link>
              </Button>
            )}
            <ThemeToggle />
            <UserMenu />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 pt-4 pb-12 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
