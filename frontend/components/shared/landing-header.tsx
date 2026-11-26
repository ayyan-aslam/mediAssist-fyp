"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/#your-day", label: "Your day" },
  { href: "/#walkthrough", label: "Walkthrough" },
  { href: "/#security", label: "Security" },
];

// Public header. "Log in" stays visible at every width so returning doctors find it at once.
export function LandingHeader() {
  const { user, status } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  // A hairline under the header once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b bg-background/95 backdrop-blur-sm transition-colors",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-5 sm:px-8">
        <Link href="/" aria-label="MediAssist AI home" className="mr-auto rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Page sections" className="mr-6 hidden items-center gap-7 md:flex">
          {LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-[0.9375rem] text-foreground/75 underline-offset-[6px] transition-colors hover:text-foreground hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>

        {status === "authenticated" && user ? (
          <Button asChild size="sm">
            <Link href={`/${user.role}`}>Open dashboard</Link>
          </Button>
        ) : (
          <>
            <Link
              href="/login"
              className="mr-1 px-2 py-2 text-[0.9375rem] font-medium text-foreground underline-offset-[6px] hover:underline sm:mr-3"
            >
              Log in
            </Link>
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link href="/signup/doctor">Create account</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  );
}
