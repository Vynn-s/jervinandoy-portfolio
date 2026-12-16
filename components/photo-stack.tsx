"use client";

import { useEffect, useRef, useState } from "react";
import { useOffscreenPause } from "@/components/use-offscreen-pause";

// A centred, fanned stack of photos. Auto-advances; click the front card to go
// forward, click a side card to bring it to the front. Empty slots (null) show a
// placeholder card so the layout holds until real photos are added.
export function PhotoStack({ photos, interval = 3800 }: { photos: (string | null)[]; interval?: number }) {
  const n = photos.length;
  const half = Math.floor(n / 2);
  const [pos, setPos] = useState({ active: 0, from: 0, settled: true });
  const paused = useRef(false);
  const root = useOffscreenPause<HTMLDivElement>();
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const mod = (x: number) => ((x % n) + n) % n;
  const rel = (i: number, a: number) => {
    let d = i - mod(a);
    if (d > half) d -= n;
    if (d < -half) d += n;
    return d;
  };

  const go = (k: number) => {
    setPos((p) => ({ active: p.active + k, from: p.active, settled: false }));
    clearTimeout(settleTimer.current);
    // One frame later, let any card that wrapped to the other side fade back in.
    settleTimer.current = setTimeout(() => setPos((p) => ({ ...p, settled: true })), 40);
  };

  useEffect(() => {
    if (n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current && !document.hidden && !root.current?.classList.contains("is-off")) go(1);
    }, interval);
    return () => {
      clearInterval(id);
      clearTimeout(settleTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, interval]);

  const current = mod(pos.active);

  return (
    <div ref={root} className="photo-stack">
      <div
        className="photo-stack-cards"
        role="group"
        aria-roledescription="carousel"
        aria-label="Photos"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
      >
        {photos.map((src, i) => {
          const d = rel(i, pos.active);
          const a = Math.abs(d);
          // A card that wraps from one end of the fan to the other would fly across the
          // stack; hide it for a frame at its new spot, then fade it in.
          const jumped = Math.abs(d - rel(i, pos.from)) > half;
          const state = jumped ? (pos.settled ? "is-arriving" : "is-jumping") : undefined;
          return (
            <button
              key={i}
              type="button"
              className={`photo-card${state ? ` ${state}` : ""}`}
              aria-label={`Photo ${i + 1} of ${n}`}
              aria-current={d === 0 ? "true" : undefined}
              onClick={() => go(d === 0 ? 1 : d)}
              style={{ "--d": d, "--a": a, zIndex: 10 - a } as React.CSSProperties}
            >
              {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt="" draggable={false} loading="lazy" decoding="async" />
              ) : (
                <span className="photo-card-empty">Photo {i + 1}</span>
              )}
            </button>
          );
        })}
      </div>
      <div className="photo-dots" aria-hidden="true">
        {photos.map((_, i) => (
          <span key={i} className={i === current ? "is-active" : undefined} />
        ))}
      </div>
      <span className="photo-hint">Click the stack to shuffle</span>
    </div>
  );
}
