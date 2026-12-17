"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { NavIcons } from "@/components/icons";
import { NAME } from "@/lib/data";

// A multiplayer-style name tag that rides beside the native pointer (never replaces it),
// plus the magnetic pull on [data-magnetic]. One pointer listener, one rAF loop that sleeps when settled.
const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const TAG = NAME.split(" ")[0];
const TARGETS = "[data-cursor], [data-copy-email], a[href]";
// Text entry keeps the native I-beam alone; iframes swallow pointer events anyway.
const NATIVE = 'input:not([type="button"], [type="submit"], [type="reset"], [type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="file"], [type="image"]), textarea, select, [contenteditable]:not([contenteditable="false"]), iframe';
const FOLLOW = 0.22; // share of the remaining distance per 60Hz frame
const SPRING = 0.16; // magnet ease toward its target, ~350ms to settle
const PULL = 0.3, MAX = 6, REACH = 24;

type Label = [text: string, external: boolean];

function labelFor(el: Element | null): Label {
  const t = el?.closest(TARGETS);
  if (!t) return [TAG, false];
  const custom = t.getAttribute("data-cursor");
  if (custom) return [custom, false];
  if (t.hasAttribute("data-copy-email")) return ["Copy email", false];
  if (t instanceof HTMLAnchorElement) {
    if (t.getAttribute("href")?.startsWith("/projects/")) return ["View", false];
    if (t.protocol.startsWith("http") && t.origin !== location.origin) return ["Open", true];
  }
  return [TAG, false];
}

export function Cursor() {
  const on = useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const measure = useRef<HTMLSpanElement>(null);
  const refresh = useRef<() => void>(undefined);
  const pathname = usePathname();

  useEffect(() => {
    if (!on) return;
    const el = root.current!, tag = pill.current!, txt = text.current!, ruler = measure.current!;
    let tx = 0, ty = 0, cx = 0, cy = 0, last = 0, raf = 0, swap = 0;
    let inside = false, native = false, shown = false, label = "";
    const magnets = new WeakMap<HTMLElement, { x: number; y: number }>();

    const setLabel = ([value, ext]: Label, instant = false) => {
      const key = `${value}|${ext}`;
      if (key === label) return;
      label = key;
      // Width moves now (corners stay put: only the width changes); text swaps after the 80ms fade-out.
      ruler.firstChild!.textContent = value;
      ruler.toggleAttribute("data-ext", ext);
      tag.style.width = `${ruler.offsetWidth}px`; // layout width: unaffected by the show/hide scale
      clearTimeout(swap);
      const apply = () => {
        txt.firstChild!.textContent = value;
        txt.toggleAttribute("data-ext", ext);
        tag.classList.remove("is-swapping");
      };
      if (instant) return apply();
      tag.classList.add("is-swapping");
      swap = window.setTimeout(apply, 80);
    };

    const sync = () => {
      const visible = inside && !native;
      if (visible && !shown) { cx = tx; cy = ty; } // appear at the pointer, never glide in from the last exit
      shown = visible;
      el.classList.toggle("is-on", visible);
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last) / (1000 / 60);
      last = now;
      let busy = false;

      // Reads first: every magnet's rect, minus the offset we already applied.
      const found = document.querySelectorAll<HTMLElement>("[data-magnetic]");
      const rects = Array.from(found, (m) => m.getBoundingClientRect());
      found.forEach((m, i) => {
        const s = magnets.get(m) ?? { x: 0, y: 0 };
        const r = rects[i];
        const mx = r.left + r.width / 2 - s.x, my = r.top + r.height / 2 - s.y;
        const near = inside && Math.abs(tx - mx) < r.width / 2 + REACH && Math.abs(ty - my) < r.height / 2 + REACH;
        const gx = near ? Math.max(-MAX, Math.min(MAX, (tx - mx) * PULL)) : 0;
        const gy = near ? Math.max(-MAX, Math.min(MAX, (ty - my) * PULL)) : 0;
        const k = 1 - Math.pow(1 - SPRING, dt);
        s.x += (gx - s.x) * k;
        s.y += (gy - s.y) * k;
        if (Math.abs(gx - s.x) < 0.05 && Math.abs(gy - s.y) < 0.05) { s.x = gx; s.y = gy; } else busy = true;
        if (!gx && !gy && !s.x && !s.y) {
          magnets.delete(m);
          m.style.removeProperty("--mx");
          m.style.removeProperty("--my");
        } else {
          magnets.set(m, s);
          m.style.setProperty("--mx", `${s.x.toFixed(2)}px`);
          m.style.setProperty("--my", `${s.y.toFixed(2)}px`);
        }
      });

      const k = 1 - Math.pow(1 - FOLLOW, dt);
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      if (Math.abs(tx - cx) < 0.1 && Math.abs(ty - cy) < 0.1) { cx = tx; cy = ty; } else busy = true;
      const d = devicePixelRatio || 1; // land on device pixels so the 1px geometry stays crisp
      el.style.transform = `translate3d(${Math.round(cx * d) / d}px, ${Math.round(cy * d) / d}px, 0)`;

      raf = busy ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const resolve = (target: EventTarget | null) => {
      const t = target instanceof Element ? target : null;
      native = !!t?.closest(NATIVE);
      setLabel(labelFor(t));
      sync();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") { inside = false; sync(); return; }
      tx = e.clientX;
      ty = e.clientY;
      if (!inside) { inside = true; resolve(e.target); }
      wake();
    };
    const onOver = (e: PointerEvent) => { if (e.pointerType === "mouse") resolve(e.target); };
    const onOut = (e: PointerEvent) => { if (!e.relatedTarget) leave(); };
    const leave = () => { inside = false; sync(); wake(); };
    // After a scroll or a route change the element under a still pointer changes without a pointerover.
    const reresolve = () => { if (inside) { resolve(document.elementFromPoint(tx, ty)); wake(); } };
    // Twice: once for the new DOM, once after the ~400ms view transition, when hit-testing sees the page again.
    refresh.current = () => { requestAnimationFrame(reresolve); window.setTimeout(reresolve, 500); };

    setLabel([TAG, false], true);
    document.fonts.ready.then(() => { label = ""; setLabel(labelFor(inside ? document.elementFromPoint(tx, ty) : null), true); });

    const opts = { passive: true } as const;
    window.addEventListener("pointermove", onMove, opts);
    document.addEventListener("pointerover", onOver, opts);
    document.addEventListener("pointerout", onOut, opts);
    document.addEventListener("scrollend", reresolve, { passive: true, capture: true });
    window.addEventListener("blur", leave);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(swap);
      refresh.current = undefined;
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((m) => { m.style.removeProperty("--mx"); m.style.removeProperty("--my"); });
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("scrollend", reresolve, { capture: true });
      window.removeEventListener("blur", leave);
    };
  }, [on]);

  useEffect(() => { refresh.current?.(); }, [pathname]);

  if (!on) return null;
  return (
    <div ref={root} className="cursor" aria-hidden="true">
      <div className="cursor-body">
        <svg className="cursor-arrow" width="16" height="16" viewBox="0 0 16 16">
          <path d="M1.5 1.5v11.2l3.1-2.9 2 4.6 2.1-.9-2-4.5h4.3z" />
        </svg>
        <span ref={pill} className="cursor-tag">
          <span ref={text} className="cursor-text"><span>{TAG}</span><NavIcons.arrowUpRight /></span>
          <span ref={measure} className="cursor-text cursor-measure"><span>{TAG}</span><NavIcons.arrowUpRight /></span>
        </span>
      </div>
    </div>
  );
}
