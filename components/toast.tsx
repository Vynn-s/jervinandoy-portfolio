"use client";

import { useEffect, useRef, useState } from "react";

const EVENT = "show-toast";
export const toast = (message: string) => window.dispatchEvent(new CustomEvent(EVENT, { detail: message }));

// One mounted toaster. A manual popover sits in the top layer, so it shows above the contact dialog too.
export function Toaster() {
  const el = useRef<HTMLDivElement>(null);
  const [msg, setMsg] = useState("");
  const [seq, setSeq] = useState(0);

  useEffect(() => {
    const on = (e: Event) => { setMsg((e as CustomEvent<string>).detail); setSeq((n) => n + 1); };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  useEffect(() => {
    const node = el.current;
    if (!seq || !node) return;
    if (!node.matches(":popover-open")) node.showPopover?.();
    const t = setTimeout(() => { node.hidePopover?.(); setMsg(""); }, 2000);
    return () => clearTimeout(t);
  }, [seq]);

  return <div ref={el} popover="manual" className="toast" role="status" aria-live="polite" key={seq}>{msg}</div>;
}
