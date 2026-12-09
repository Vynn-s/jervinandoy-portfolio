"use client";

import { useRef, useState } from "react";
import { NavIcons } from "@/components/icons";

// Native scroll-snap track: swipe or trackpad-scroll between images, or use the buttons.
export function Carousel({ images, alt }: { images: string[]; alt: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const step = (el: HTMLDivElement) => (el.scrollWidth - el.clientWidth) / (images.length - 1);
  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * step(el), behavior: "smooth" });
  };

  return (
    <>
      <div
        ref={track}
        className="carousel"
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / step(e.currentTarget)))}
      >
        {images.map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt={alt} className="shot" loading="lazy" decoding="async" />
        ))}
      </div>
      {images.length > 1 && (
        <div className="carousel-nav">
          <span className="count">{index + 1} / {images.length}</span>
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
