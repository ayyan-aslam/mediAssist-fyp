import Link from "next/link";
import { AuthAside } from "@/components/marketing/auth-aside";
import { Logo } from "@/components/shared/logo";
import { PageTransition } from "@/components/shared/page-transition";

// Account pages: the form on porcelain on the left, a panel for the page's own task on the right (desktop).
// One column on phones and tablets.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="public-site grid min-h-dvh bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col px-5 py-5 sm:px-10 lg:px-14">
        <header className="flex h-11 items-center justify-between">
          <Link href="/" aria-label="MediAssist AI home" className="rounded-md">
            <Logo />
          </Link>
        </header>

        <main className="flex flex-1 items-center justify-center py-12 sm:py-16">
          <PageTransition className="w-full max-w-104">{children}</PageTransition>
        </main>

        <footer className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>© 2026 MediAssist AI</span>
          <Link href="/" className="font-medium underline-offset-4 hover:text-foreground hover:underline">
            Back to home
          </Link>
        </footer>
      </div>

      {/* Sticky, so it stays in view next to the long sign-up form. */}
      <aside className="hidden p-3 lg:sticky lg:top-0 lg:flex lg:self-start">
        <AuthAside />
      </aside>
    </div>
  );
}
