"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { navByArea, type Area } from "@/components/shared/nav-config";
import { isNavActive, SidebarNav } from "@/components/shared/sidebar-nav";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { UserMenu } from "@/components/shared/user-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const AREA_LABEL: Record<Area, string> = { doctor: "Doctor workspace", admin: "Admin" };

// Navy side rail, a light top bar with the current page, and the working area on porcelain.
// Below the lg breakpoint (phones and tablets) the rail becomes a slide-in drawer.
export function AppShell({ area, children }: { area: Area; children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const nav = navByArea[area];
  const homeHref = nav[0].href;
  const current = nav.find((item) => isNavActive(item, pathname));

  const rail = (onNavigate?: () => void) => (
    <>
      <div className="flex-1 overflow-y-auto px-3 py-5">
        <SidebarNav items={nav} onNavigate={onNavigate} />
      </div>
      <p className="border-t border-sidebar-border px-6 py-4 text-xs font-medium text-sidebar-muted">{AREA_LABEL[area]}</p>
    </>
  );

  return (
    <div className="app-surface min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-16 items-center px-6">
          <Link href={homeHref} aria-label="MediAssist AI home" className="rounded-md">
            <Logo tone="navy" />
          </Link>
        </div>
        {rail()}
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6 lg:px-10">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-72 gap-0 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground [&>button]:text-sidebar-foreground"
            >
              <SheetHeader className="h-16 flex-row items-center px-6">
                <SheetTitle>
                  <Logo tone="navy" />
                </SheetTitle>
                <SheetDescription className="sr-only">Main menu</SheetDescription>
              </SheetHeader>
              <div className="flex flex-1 flex-col">{rail(() => setMenuOpen(false))}</div>
            </SheetContent>
          </Sheet>

          <Link href={homeHref} className="rounded-md lg:hidden" aria-label="MediAssist AI home">
            <Logo />
          </Link>

          <p className="hidden min-w-0 items-baseline gap-2 lg:flex">
            <span className="text-sm text-muted-foreground">{AREA_LABEL[area]}</span>
            {current && (
              <>
                <span aria-hidden="true" className="text-sm text-muted-foreground/60">
                  /
                </span>
                <span className="truncate text-[0.9375rem] font-semibold">{current.label}</span>
              </>
            )}
          </p>

          <div className="ml-auto flex items-center gap-1">
            <ThemeToggle />
            <UserMenu />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
