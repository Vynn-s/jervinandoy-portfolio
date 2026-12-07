"use client";

import { useEffect } from "react";

// Directions the lines pop toward (0 = right, 90 = down), fanned away from the arrow cursor's body.
const ANGLES = [135, 180, 225, 270, 315];

export function ClickBurst() {
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const burst = document.createElement("div");
      burst.className = "click-burst";
      burst.style.left = `${e.clientX}px`;
      burst.style.top = `${e.clientY}px`;
      for (const a of ANGLES) {
        const line = document.createElement("span");
        line.style.setProperty("--a", `${a - 90}deg`);
        burst.append(line);
      }
      document.body.append(burst);
      setTimeout(() => burst.remove(), 500);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return null;
}
