import Link from "next/link";
import { AuthAside } from "@/components/marketing/auth-aside";
import { Logo } from "@/components/shared/logo";
import { PageTransition } from "@/components/shared/page-transition";

// Account pages: the form in a white tile on the grey ground on the left, a panel for the page's own task on the
// right (desktop). One column on phones and tablets.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="public-site grid min-h-dvh gap-4 p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col px-2 py-2 sm:px-6 lg:px-8">
        <header className="flex h-12 items-center justify-between">
          <Link href="/" aria-label="MediAssist AI home" className="rounded-md">
            <Logo />
          </Link>
          <Link href="/" className="flex h-10 items-center rounded-full bg-card px-4 text-sm font-medium transition-colors hover:bg-accent">
            Back to home
          </Link>
        </header>

        <main className="flex flex-1 items-center justify-center py-10 sm:py-14">
          <PageTransition className="tile w-full max-w-120 p-7 sm:p-10">{children}</PageTransition>
        </main>

        <footer className="text-sm text-muted-foreground">© 2026 MediAssist AI</footer>
      </div>

      {/* Sticky, so it stays in view next to the long sign-up form. */}
      <aside className="hidden lg:sticky lg:top-4 lg:flex lg:self-start">
        <AuthAside />
      </aside>
    </div>
  );
}
