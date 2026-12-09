"use client";

import { useOffscreenPause } from "@/components/use-offscreen-pause";

// Illustrative editing timeline, not a real project.
export function Timeline() {
  const ref = useOffscreenPause<SVGSVGElement>();
  return (
    <svg ref={ref} className="vid-tl" viewBox="0 0 600 120" role="img" aria-label="Illustration of a video editing timeline with clips on three tracks">
      <rect className="t-bar" x="0" y="8" width="150" height="26" rx="6" /><rect className="t-acc" x="158" y="8" width="96" height="26" rx="6" /><rect className="t-bar" x="262" y="8" width="210" height="26" rx="6" />
      <rect className="t-bar" x="40" y="47" width="110" height="26" rx="6" /><rect className="t-bar" x="158" y="47" width="150" height="26" rx="6" /><rect className="t-acc" x="316" y="47" width="70" height="26" rx="6" />
      <rect className="t-bar" x="0" y="86" width="230" height="26" rx="6" /><rect className="t-bar" x="238" y="86" width="120" height="26" rx="6" />
      <g className="t-head"><line x1="120" y1="0" x2="120" y2="120" strokeWidth="2" /><circle className="t-head-dot" cx="120" cy="4" r="4" /></g>
    </svg>
  );
}
