"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { NavIcons } from "@/components/icons";
import { HEADLINE, NAME, PROJECTS, VIDEOS } from "@/lib/data";

const ROLES = ["Requester", "Parish Secretary", "Admin"];
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

// Three tiles that show each skill working. The loops are decorative and pause while off screen.
export function Capabilities() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const seen = new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting));
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={ref} className="bento">
      <article className="tile tile-wide">
        {/* A miniature of this site's own home screen. */}
        <div className="demo demo-ui" aria-hidden="true">
          <div className="ui-side ui-block" style={delay(0)}>
            <b>{NAME}</b>
            <span className="ui-current">Home</span>
            <span>Projects</span>
            <span>About</span>
          </div>
          <div className="ui-head ui-block" style={delay(0.2)}>{HEADLINE.lead} {HEADLINE.emphasis}</div>
          {PROJECTS.filter((x) => !x.soon).slice(0, 3).map((x, i) => (
            <div key={x.slug} className="ui-card ui-block" style={delay(0.4 + i * 0.2)}>
              <b>{x.title}</b>
              <span>{x.tag}</span>
            </div>
          ))}
          <div className="ui-button ui-block" style={delay(1.2)}>Contact</div>
        </div>
        <h3 className="tile-title">UI/UX design</h3>
        <p className="tile-text">Screens for people who are not technical: parish volunteers booking venues, a family logging work offline.</p>
      </article>

      <article className="tile">
        <ol className="demo demo-flow" aria-label="CathedralFlow roles">
          {ROLES.map((role, i) => (
            <li key={role} style={delay(i * 2)}>{role}</li>
          ))}
        </ol>
        <h3 className="tile-title">Web apps</h3>
        <p className="tile-text">Role-based workflows built in React and Next.js, like the request and approval flow in CathedralFlow.</p>
        <Link href="/projects/cathedralflow" className="tile-link">Read the case study <NavIcons.arrowRight /></Link>
      </article>

      <article className="tile">
        <div className="demo demo-timeline" aria-hidden="true">
          <div className="track"><i style={{ flex: 3 }} /><i style={{ flex: 2 }} /><i style={{ flex: 4 }} /></div>
          <div className="track"><i style={{ flex: 1, visibility: "hidden" }} /><i style={{ flex: 3 }} /><i style={{ flex: 2 }} /></div>
          <div className="track track-audio"><i style={{ flex: 1 }} /></div>
          <span className="playhead" />
        </div>
        <h3 className="tile-title">Video editing</h3>
        <p className="tile-text">3+ years of freelance editing: promos and brand ads for real clients.</p>
        {VIDEOS.length > 0 && <Link href="/work" className="tile-link">Watch the edits <NavIcons.arrowRight /></Link>}
      </article>
    </div>
  );
}
