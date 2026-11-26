import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

// Interface and reading text everywhere, including every signed-in screen.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Editorial headlines on the public pages only (scoped by the .public-site class in globals.css).
const serif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: { default: "MediAssist AI", template: "%s · MediAssist AI" },
  description:
    "Record the consultation in English, Urdu or Punjabi. MediAssist AI drafts the SOAP note and prescription for you to review and send.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1724" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${serif.variable} h-full antialiased`}>
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
