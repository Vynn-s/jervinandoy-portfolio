"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { OPEN_COMMAND_MENU } from "@/components/command-menu";
import { ContactButton } from "@/components/contact";
import { NavIcons } from "@/components/icons";
import { PixelName } from "@/components/pixel-name";
import { COMMUNITY_LINKS, LOCATION, PROJECTS, SOCIAL_LINKS, STACK, TIMEZONE, VIDEOS, WORK_LINKS } from "@/lib/data";

type Item = { href: string; label: string; icon: keyof typeof NavIcons; pill?: string; count?: number };

const pad = (n: number) => String(n).padStart(2, "0");

// Goes in <head>: applies the saved theme before first paint. Without one, the OS setting decides (see globals.css).
// Rendered from a client module so the browser copy gets type="text/plain", which stops React warning about
// <script> tags when it re-renders the tree (see node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md).
export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
      }}
    />
  );
}

// Flips whichever theme is showing (saved choice, else the OS setting) and saves the choice.
export function toggleTheme() {
  const root = document.documentElement;
  const saved = root.getAttribute("data-theme");
  const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const next = dark ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: "Explore",
    items: [
      { href: "/", label: "Home", icon: "home" },
      { href: "/links", label: "Links", icon: "links", count: SOCIAL_LINKS.length + COMMUNITY_LINKS.length + WORK_LINKS.length },
    ],
  },
  {
    title: "Portfolio",
    items: [
      { href: "/projects", label: "Projects", icon: "projects", count: PROJECTS.filter((p) => !p.soon).length },
      { href: "/work", label: "Video & motion", icon: "video", count: VIDEOS.length || undefined },
      { href: "/stack", label: "Stack", icon: "stack", count: STACK.reduce((n, g) => n + g.items.length, 0) },
      { href: "/about", label: "More about me", icon: "about" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const shortcut = useSyncExternalStore(
    () => () => {},
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K"),
    () => "⌘K",
  );

  // Re-apply the saved theme after React's dev-mode remount clears it off <html>. No-op in production.
  useLayoutEffect(() => {
    try {
      const t = localStorage.getItem("theme");
      if (t) document.documentElement.setAttribute("data-theme", t);
    } catch {}
  }, []);

  // Close the phone drawer after navigating.
  const [seen, setSeen] = useState(pathname);
  if (seen !== pathname) {
    setSeen(pathname);
    setOpen(false);
  }

  // Open drawer: lock page scroll, close on Escape, keep Tab inside it, and hand focus back on close.
  useEffect(() => {
    if (!open) return;
    const trigger = menuBtn.current;
    const panel = drawer.current!;
    const focusable = () => [...panel.querySelectorAll<HTMLElement>("a[href], button")].filter((el) => el.offsetParent !== null);
    focusable()[0]?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab") return;
      const items = focusable();
      const first = items[0], last = items[items.length - 1];
      const edge = e.shiftKey ? first : last;
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      {/* Phone-only top bar: menu and contact, on every page. */}
        <header className="mobile-bar">
          <button ref={menuBtn} type="button" className="icon-btn" aria-label="Open menu" aria-controls="sidebar" aria-expanded={open} onClick={() => setOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M3.5 6h13M3.5 10h13M3.5 14h13" /></svg>
          </button>
          <Link href="/" className="mobile-bar-name"><PixelName /></Link>
          <ContactButton className="mobile-bar-contact"><span className="dot" />Contact</ContactButton>
        </header>
      <div className={`scrim${open ? " is-open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />

      <aside ref={drawer} id="sidebar" className={`sidebar${open ? " is-open" : ""}`}>
        <div className="sidebar-panel">
          <div className="sidebar-top">
            <Link href="/" className="sidebar-name"><PixelName /></Link>
            <button type="button" className="icon-btn sidebar-close" aria-label="Close menu" onClick={() => setOpen(false)}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg>
            </button>
          </div>
          <ContactButton className="sidebar-cta" onOpen={() => setOpen(false)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="1.5" /><path d="m2.5 4.5 5.5 4 5.5-4" /></svg>
            <span className="sidebar-cta-label">Contact</span>
            <span className="sidebar-cta-dot" role="img" aria-label="Available for work" />
          </ContactButton>
          <button
            type="button"
            className="search-field"
            aria-haspopup="dialog"
            onClick={() => {
              setOpen(false);
              window.dispatchEvent(new Event(OPEN_COMMAND_MENU));
            }}
          >
            <NavIcons.search />
            Search pages…
            <kbd>{shortcut}</kbd>
          </button>
          <nav aria-label="Main" className="nav">
            {GROUPS.map((group) => (
              <div key={group.title} className="nav-group">
                <span className="nav-label">{group.title}</span>
                {group.items.map((item) => {
                  const Icon = NavIcons[item.icon];
                  return (
                    <Link key={item.href} href={item.href} className="nav-link" aria-current={isActive(item.href) ? "page" : undefined}>
                      <Icon />
                      {item.label}
                      {item.pill && <span className="nav-pill"><span className="dot" />{item.pill}</span>}
                      {item.count !== undefined && <span className="nav-count">{pad(item.count)}</span>}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
          <div className="sidebar-foot">
            <div className="sidebar-foot-text">
              <span className="sidebar-foot-place">{LOCATION}</span>
              <span>{TIMEZONE}</span>
            </div>
            <button type="button" className="foot-btn theme-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
              <span className="theme-sun"><NavIcons.sun /></span>
              <span className="theme-moon"><NavIcons.moon /></span>
            </button>
            <ContactButton className="foot-btn" label="Contact" onOpen={() => setOpen(false)}>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="1.5" /><path d="m2.5 4.5 5.5 4 5.5-4" /></svg>
            </ContactButton>
            {WORK_LINKS.filter((l) => l.label === "LinkedIn").map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="foot-btn" aria-label="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
