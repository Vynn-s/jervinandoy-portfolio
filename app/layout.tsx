import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import { Backdrop } from "@/components/backdrop";
import { ClickBurst } from "@/components/click-burst";
import { CommandMenu } from "@/components/command-menu";
import { ContactDialog } from "@/components/contact";
import { Sidebar, ThemeScript } from "@/components/sidebar";
import { INTRO, NAME, ROLE } from "@/lib/data";
import { hasResume } from "@/lib/resume";
import "./globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], style: ["italic"], weight: "400", variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${NAME} · ${ROLE}`, template: `%s · ${NAME}` },
  description: INTRO,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ClickBurst />
        <CommandMenu />
        <ContactDialog resume={hasResume()} />
        <Backdrop />
        <div className="shell">
          <Sidebar />
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
