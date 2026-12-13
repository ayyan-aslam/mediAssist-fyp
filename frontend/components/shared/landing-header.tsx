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
        "sticky top-0 z-30 border-b transition-colors",
        scrolled ? "border-border bg-background/80 backdrop-blur-xl" : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-2 px-5 sm:px-8">
        <Link href="/" aria-label="MediAssist AI home" className="mr-auto rounded-md md:mr-0">
          <Logo />
        </Link>

        <nav aria-label="Page sections" className="neu-raised mx-auto hidden items-center gap-1 rounded-full p-1.5 md:flex">
          {LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="flex h-10 items-center rounded-full px-5 text-[0.9375rem] font-medium transition-colors hover:bg-accent"
            >
              {label}
            </a>
          ))}
        </nav>

        {status === "authenticated" && user ? (
          <Button asChild size="sm" className="ml-auto md:ml-0">
            <Link href={`/${user.role}`}>Open dashboard</Link>
          </Button>
        ) : (
          <>
            <Link
              href="/login"
              className="ml-auto flex h-10 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors hover:bg-card md:ml-0"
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
