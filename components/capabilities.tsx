"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { NavIcons } from "@/components/icons";
import { VIDEOS } from "@/lib/data";

const ROLES = ["Requester", "Secretary or Priest", "Admin"];
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

// Redlines: the tile's real padding and the demo-to-title spacing, measured from the live boxes on each enter.
function measure(tile: HTMLElement) {
  const demo = tile.querySelector(".demo"), title = tile.querySelector(".tile-title");
  if (!demo || !title) return;
  const t = tile.getBoundingClientRect(), d = demo.getBoundingClientRect(), h = title.getBoundingClientRect();
  const x0 = t.left + tile.clientLeft, y0 = t.top + tile.clientTop;
  const lines: [number, number, number][] = [
    [d.left - x0 + d.width / 2, 0, d.top - y0], // padding-top, centred on the demo
    [0, d.top - y0 + d.height / 2, d.left - x0], // padding-left, at the demo's middle
    [h.left - x0 + 24, d.bottom - y0, h.top - d.bottom], // demo to title
  ];
  tile.querySelectorAll<HTMLElement>(".redline").forEach((el, i) => {
    const [x, y, len] = lines[i];
    el.style.setProperty("--x", `${Math.round(x)}px`);
    el.style.setProperty("--y", `${Math.round(y)}px`);
    el.style.setProperty("--len", `${Math.round(len)}px`);
    el.dataset.v = String(Math.round(len));
  });
  tile.dataset.measured = "";
}

const Redlines = () => (
  <>
    <span className="redline redline-v" aria-hidden="true" />
    <span className="redline redline-h" aria-hidden="true" />
    <span className="redline redline-v" aria-hidden="true" />
  </>
);

// Three tiles that show each skill working. The loops are decorative and pause while off screen.
export function Capabilities() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const seen = new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting));
    seen.observe(el);
    const enter = (e: Event) => {
      const tile = (e.target as Element).closest<HTMLElement>(".tile");
      if (tile && !tile.contains((e as PointerEvent).relatedTarget as Node | null)) measure(tile);
    };
    el.addEventListener("pointerover", enter);
    el.addEventListener("focusin", enter);
    return () => {
      seen.disconnect();
      el.removeEventListener("pointerover", enter);
      el.removeEventListener("focusin", enter);
    };
  }, []);

  return (
    <div ref={ref} className="bento">
      <article className="tile tile-wide">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="demo demo-shot" src="/projects/family-business-hub/advance-keypad-settle.jpg" alt="Three LUV screens: a cash advance keypad, a worker's balance, and settling the tab" width={1600} height={1062} loading="lazy" decoding="async" />
        <h3 className="tile-title">UI/UX design</h3>
        <Redlines />
        <p className="tile-text">User flows, wireframes and finished screens. These three are from LUV: a cash advance, a balance and a settled tab.</p>
      </article>

      <article className="tile">
        <ol className="demo demo-flow" aria-label="CathedralFlow roles">
          {ROLES.map((role, i) => (
            <li key={role} style={delay(i * 2)}>{role}</li>
          ))}
        </ol>
        <h3 className="tile-title">Web development</h3>
        <Redlines />
        <p className="tile-text">React and Next.js on the front, Node and Postgres behind it. CathedralFlow is a good example of both.</p>
        <Link href="/projects/cathedralflow" className="tile-link">See CathedralFlow <NavIcons.arrowRight /></Link>
      </article>

      <article className="tile">
        <div className="demo demo-timeline" aria-hidden="true">
          <div className="track"><i style={{ flex: 3 }} /><i style={{ flex: 2 }} /><i style={{ flex: 4 }} /></div>
          <div className="track"><i style={{ flex: 1, visibility: "hidden" }} /><i style={{ flex: 3 }} /><i style={{ flex: 2 }} /></div>
          <div className="track track-audio"><i style={{ flex: 1 }} /></div>
          <span className="playhead" />
        </div>
        <h3 className="tile-title">Video and motion</h3>
        <Redlines />
        <p className="tile-text">Promo and brand ads in After Effects and Premiere Pro, many built around animated app and website screens.</p>
        {VIDEOS.length > 0 && <Link href="/work" className="tile-link">Watch the videos <NavIcons.arrowRight /></Link>}
      </article>
    </div>
  );
}
