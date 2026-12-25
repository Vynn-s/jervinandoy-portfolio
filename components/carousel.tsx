"use client";

import { ViewTransition, useRef, useState } from "react";
import { NavIcons } from "@/components/icons";
import { screenAlt } from "@/components/screen-alt";

// Native scroll-snap track: swipe or trackpad-scroll between images, or use the buttons.
// `shared` names the first screen so the project's thumbnail elsewhere morphs into it on navigation.
export function Carousel({ images, title, shared }: { images: string[]; title: string; shared?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const step = (el: HTMLDivElement) => (el.scrollWidth - el.clientWidth) / (images.length - 1);
  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * step(el), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <>
      <div
        ref={track}
        className="carousel"
        role="group"
        aria-roledescription="carousel"
        aria-label={`${title} screens`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" && index < images.length - 1) { e.preventDefault(); go(index + 1); }
          if (e.key === "ArrowLeft" && index > 0) { e.preventDefault(); go(index - 1); }
        }}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / step(e.currentTarget)))}
      >
        {images.map((src, i) => {
          // eslint-disable-next-line @next/next/no-img-element
          const img = <img src={src} alt={screenAlt(title, src)} width={1600} height={1062} className="shot" loading={i === 0 ? "eager" : "lazy"} decoding="async" />;
          // Phone screens inside a shot are small, so each one opens at full size.
          return (
            <a key={src} href={src} target="_blank" rel="noreferrer" aria-label={`${screenAlt(title, src)}, open full size`}>
              {i === 0 && shared ? <ViewTransition name={shared} share="morph">{img}</ViewTransition> : img}
            </a>
          );
        })}
      </div>
      {images.length > 1 && (
        <div className="carousel-nav">
          <span className="count" aria-live="polite">{index + 1} / {images.length}</span>
          <button type="button" className="foot-btn" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous image">
            <NavIcons.arrowLeft />
          </button>
          <button type="button" className="foot-btn" onClick={() => go(index + 1)} disabled={index === images.length - 1} aria-label="Next image">
            <NavIcons.arrowRight />
          </button>
        </div>
      )}
    </>
  );
}
