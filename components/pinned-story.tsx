"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NavIcons } from "@/components/icons";
import { screenAlt } from "@/components/screen-alt";
import type { Project } from "@/lib/data";

// Home's focal moment: a sticky stage whose screen and caption swap as the visitor scrolls past four
// invisible markers. Native scroll is untouched. The default render (no JS, reduced motion) is a plain stacked list.
export function PinnedStory({ project: p }: { project: Project }) {
  const steps = p.story!;
  const roles = p.flow ?? [];
  const root = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const marks = [...root.current!.querySelectorAll<HTMLElement>(".story-mark")];
    // A marker is "on" while it crosses the middle line of the viewport.
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setStep(marks.indexOf(e.target as HTMLElement));
    }, { rootMargin: "-50% 0px -50% 0px" });
    marks.forEach((m) => io.observe(m));
    setPinned(true); // eslint-disable-line react-hooks/set-state-in-effect -- layout switches only once JS can drive it
    return () => io.disconnect();
  }, []);

  // No shared-element name here: by the time a visitor clicks through, the named screen has scrolled away, so the page crossfades instead.
  const active = roles.findIndex((r) => r.role === steps[step].role);

  return (
    <article ref={root} className="story" data-pinned={pinned || undefined} aria-labelledby={`story-${p.slug}`} style={{ "--steps": steps.length } as React.CSSProperties}>
      <div className="story-track">
        <div className="story-stage" style={{ "--i": step } as React.CSSProperties}>
          <div className="story-head" aria-hidden="true">
            <span className="story-name">{p.title}</span>
            <ol className="story-pipe">
              {roles.map((r, i) => {
                const span = steps.filter((s) => s.role === r.role).length;
                return (
                  <li key={r.role} className="story-node" style={{ gridColumn: `span ${span}` }} data-on={(pinned ? i <= active : true) || undefined}>
                    <span className="story-node-role">{r.role}</span>
                    <span className="story-node-state">{r.state}</span>
                  </li>
                );
              })}
              <li className="story-rail"><span className="story-fill" /></li>
            </ol>
          </div>

          <ol className="story-steps" aria-label={`How a request moves through ${p.title}`}>
            {steps.map((s, i) => (
              <li key={s.image} className="story-step" data-on={i === step || undefined} aria-current={pinned && i === step ? "step" : undefined}>
                <p className="story-cap">
                  <span className="story-num" aria-hidden="true">{i + 1}</span>
                  <span className="sr-only">Step {i + 1} of {steps.length}: </span>
                  <span className="story-role">{s.role}</span>
                  <span className="story-text">{s.caption}</span>
                </p>
                <figure className="story-shot">
                  <figcaption className="story-frame-name" aria-hidden="true">{s.image.split("/").pop()!.replace(/\.\w+$/, "")}</figcaption>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={screenAlt(p.title, s.image)} width={1600} height={1062} className="story-img" loading={i === 0 ? "eager" : "lazy"} decoding="async" />
                </figure>
              </li>
            ))}
          </ol>
        </div>
        {/* Scroll distance only: one marker per step, centred on the pinned range. */}
        <div className="story-marks" aria-hidden="true">
          {steps.map((s) => <span key={s.image} className="story-mark" />)}
        </div>
      </div>

      <div className="story-end">
        <h3 id={`story-${p.slug}`} className="story-title">{p.title}</h3>
        <p className="story-sum">{p.summary}</p>
        {p.tag && <p className="story-tag">{p.tag}</p>}
        {p.outcomes?.[0] && <p className="story-outcome">{p.outcomes[0]}</p>}
        <Link href={`/projects/${p.slug}`} className="story-link">Read the case study <NavIcons.arrowRight /></Link>
      </div>
    </article>
  );
}

