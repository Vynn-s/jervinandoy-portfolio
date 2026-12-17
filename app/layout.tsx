import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Figtree, Instrument_Serif } from "next/font/google";
import { Backdrop } from "@/components/backdrop";
import { CommandMenu } from "@/components/command-menu";
import { Cursor } from "@/components/cursor";
import { ContactDialog } from "@/components/contact";
import { JsonLd } from "@/components/json-ld";
import { Toaster } from "@/components/toast";
import { Sidebar, ThemeScript } from "@/components/sidebar";
import { INTRO, NAME, ROLE } from "@/lib/data";
import { hasResume } from "@/lib/resume";
import { siteUrl } from "@/lib/site";
import "./globals.css";
import "@/app/styles/motifs.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// Display face for headlines only; it ships a single weight, roman and italic.
const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: `${NAME} · ${ROLE}`, template: `%s · ${NAME}` },
  description: INTRO,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfb" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f11" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // data-scroll-behavior: route changes jump to the top instantly (so a shared-element morph lands on a still page);
  // the CSS smooth scroll stays for in-page anchors.
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <JsonLd />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <CommandMenu />
        <ContactDialog resume={hasResume()} />
        <Toaster />
        <Backdrop />
        <Cursor />
        <div className="shell">
          <Sidebar />
          <main className="main" id="main">
            <ViewTransition default="page">{children}</ViewTransition>
          </main>
        </div>
      </body>
    </html>
  );
}
