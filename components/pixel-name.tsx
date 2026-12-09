"use client";

import { useEffect, useRef, useState } from "react";
import { NAME } from "@/lib/data";

// Same look as public/gear/*.png: 4 grays (lightest left transparent) + 4x4 Bayer ordered dither.
const PALETTE = [17, 90, 170];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const BLOCKS = [8, 6, 4, 3, 2, 1]; // CSS px per pixel, coarse to fine, then the real text
const FRAME_MS = 90;

// Draws the name the element renders on a grid of `block`-sized pixels, dithered to the gear palette.
function draw(el: HTMLElement, canvas: HTMLCanvasElement, block: number) {
  const s = getComputedStyle(el);
  const { width, height } = el.getBoundingClientRect();
  const w = Math.ceil(width / block), h = Math.ceil(height / block);
  if (!w || !h) return; // hidden, e.g. the mobile bar's copy on desktop: nothing to draw
  canvas.width = w;
  canvas.height = h;
  canvas.style.width = `${w * block}px`;
  canvas.style.height = `${h * block}px`;

  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.font = `${s.fontWeight} ${parseFloat(s.fontSize) / block}px ${s.fontFamily}`;
  if (s.letterSpacing !== "normal") ctx.letterSpacing = `${parseFloat(s.letterSpacing) / block}px`;
  const m = ctx.measureText(NAME);
  const ascent = m.fontBoundingBoxAscent, descent = m.fontBoundingBoxDescent;
  ctx.fillText(NAME, 0, (height / block - ascent - descent) / 2 + ascent);

  const img = ctx.getImageData(0, 0, w, h), d = img.data;
  for (let p = 0; p < w * h; p++) {
    const x = p % w, y = Math.floor(p / w);
    const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
    const i = Math.floor((1 - d[p * 4 + 3] / 255) * 3 + threshold); // 0..3, 3 = background
    if (i < 3) d[p * 4] = d[p * 4 + 1] = d[p * 4 + 2] = PALETTE[i];
    d[p * 4 + 3] = i < 3 ? 255 : 0;
  }
  ctx.putImageData(img, 0, 0);
}

// The name as real text that resolves out of pixelation once on mount.
export function PixelName() {
  const ref = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return void queueMicrotask(() => setDone(true));
    let step = 0, timer = 0, cancelled = false;
    const frame = () => {
      if (cancelled) return;
      if (step === BLOCKS.length) return setDone(true);
      draw(ref.current!, canvasRef.current!, BLOCKS[step++]);
      timer = window.setTimeout(frame, FRAME_MS);
    };
    document.fonts.ready.then(frame);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  return (
    <span ref={ref} className={`pixel-name${done ? "" : " is-pixel"}`}>
      {NAME}
      {!done && <canvas ref={canvasRef} width={0} height={0} aria-hidden="true" />}
    </span>
  );
}
