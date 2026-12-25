"use client";

import { useOffscreenPause } from "@/components/use-offscreen-pause";
import type { Project } from "@/lib/data";

// One glyph per position in the flow: the person asking, the desk that checks, the office that signs off.
const GLYPHS = [
  <><circle cx="8" cy="5.5" r="2.8" /><path d="M2.5 14c.8-2.7 3-4 5.5-4s4.7 1.3 5.5 4" /></>,
  <><rect x="3" y="2.5" width="10" height="11.5" rx="1.5" /><path d="M6 2.5V2h4v.5M5.5 7h5M5.5 10h3" /></>,
  <><path d="M8 1.75 13.25 4v4c0 3-2.25 5.25-5.25 6.25C5 13.25 2.75 11 2.75 8V4z" /><path d="m5.75 8 1.6 1.6 3-3.2" /></>,
];

export function RoleFlow({ steps }: { steps: NonNullable<Project["flow"]> }) {
  const ref = useOffscreenPause<HTMLElement>();
  return (
    <figure ref={ref} className="cs-flow">
      <ol style={{ "--n": steps.length } as React.CSSProperties}>
        {steps.map((s, i) => (
          <li key={i} style={{ "--i": i } as React.CSSProperties}>
            <span className="cs-flow-icon">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {GLYPHS[i % GLYPHS.length]}
              </svg>
            </span>
            <span className="cs-flow-text">
              <span className="cs-flow-role">{s.role}</span>
              <span className="cs-flow-action">{s.action}</span>
              <span className="cs-flow-state">{s.state}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
