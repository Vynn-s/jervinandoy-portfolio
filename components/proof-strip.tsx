"use client";

import { useEffect, useRef } from "react";
import { PROOF } from "@/lib/data";

const fmt = (v: number, d = 0) => v.toFixed(d);

// Final values are server-rendered; on first view each number counts up from 0 (skipped for reduced motion).
export function ProofStrip() {
  const root = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const nums = [...el.querySelectorAll<HTMLElement>("[data-n]")];
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - t0) / 1200, 1);
        const k = 1 - (1 - p) ** 3;
        nums.forEach((n, i) => { n.textContent = fmt(PROOF[i].value * k, PROOF[i].decimals); });
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      nums.forEach((n) => (n.textContent = fmt(0, PROOF[+n.dataset.n!].decimals)));
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <dl ref={root} className="proof">
      {PROOF.map((p, i) => (
        <div key={p.label} className="proof-item">
          <dt className="proof-value"><span data-n={i}>{fmt(p.value, p.decimals)}</span>{p.suffix && <span className="proof-suffix">{p.suffix}</span>}</dt>
          <dd className="proof-label">{p.label}</dd>
        </div>
      ))}
    </dl>
  );
}
