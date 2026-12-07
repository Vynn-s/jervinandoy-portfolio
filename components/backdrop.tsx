"use client";

import { useEffect, useRef } from "react";

// A design-canvas dot grid. The dots under the pointer light up blue.
// The light and the dots inside it move by opposite transforms, so the dots stay on the grid
// and nothing repaints while the pointer moves.
export function Backdrop() {
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const light = spot.current!;
    const dots = light.firstElementChild as HTMLElement;
    const moveTo = (x: number, y: number) => {
      const left = x - light.offsetWidth / 2;
      const top = y - light.offsetHeight / 2;
      light.style.transform = `translate(${left}px, ${top}px)`;
      dots.style.transform = `translate(${-left}px, ${-top}px)`;
    };
    // Rests in the right margin, where the dots show.
    moveTo(window.innerWidth - 60, 200);
    light.classList.add("is-on");

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") moveTo(e.clientX, e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <div ref={spot} className="spot">
        <div className="spot-dots" />
      </div>
    </div>
  );
}
