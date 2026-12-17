"use client";

import { useLayoutEffect, useRef } from "react";
import { ContactButton } from "@/components/contact";
import { PixelName } from "@/components/pixel-name";
import { CERTIFICATIONS, HEADLINE, INTRO, LOCATION, ROLE, TIMEZONE } from "@/lib/data";

const KEY = "hero-set";
// Runs while the HTML parses, before first paint: a repeat visit this session renders the headline already set.
const ONCE = `try{sessionStorage.getItem("${KEY}")&&document.documentElement.setAttribute("data-hero","set")}catch(e){}`;

// Home hero: identity, headline (the accent phrase gets a design-tool selection box), intro, actions.
export function Hero() {
  const seen = useRef<boolean | null>(null);
  // Layout effect: on a client navigation it runs before paint, doing the inline script's job.
  useLayoutEffect(() => {
    const settle = () => document.documentElement.setAttribute("data-hero", "set");
    // Decided once per mount (a ref survives Strict Mode's effect re-run, which would otherwise read our own write).
    if (seen.current === null) {
      try { seen.current = !!sessionStorage.getItem(KEY); sessionStorage.setItem(KEY, "1"); } catch { seen.current = false; }
    }
    if (seen.current) return settle();
    const timer = window.setTimeout(settle, 1500); // hold the settled state once the 1.4s sequence has played
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero">
      <div className="identity">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/avatar.svg" alt="" className="avatar" />
        <div className="stack-v" style={{ gap: 2 }}>
          <span className="identity-name"><PixelName /></span>
          <span className="identity-role">{ROLE}</span>
        </div>
      </div>

      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: ONCE }}
      />
      <h1 className="page-title hero-title">
        <span className="hero-line">{HEADLINE.lead}</span>{" "}
        <span className="accent-text spec">
          <span className="hero-line">{HEADLINE.emphasis}</span>
          <span className="spec-box" aria-hidden="true">
            <svg className="spec-outline" width="100%" height="100%"><rect pathLength="1" /></svg>
            <span className="spec-h" /><span className="spec-h" /><span className="spec-h" /><span className="spec-h" />
            <span className="spec-tag">Instrument Serif · Italic · Accent</span>
          </span>
        </span>
      </h1>

      <p className="lead">{INTRO}</p>
      <p className="hero-facts">
        <span>{CERTIFICATIONS[0].title}</span>
        <span>{LOCATION} ({TIMEZONE})</span>
      </p>

      <div className="hero-actions">
        <a href="#work" className="btn btn-dark" data-magnetic><span>See the work</span></a>
        <ContactButton className="underline hero-link">Contact me</ContactButton>
      </div>
    </section>
  );
}
