"use client";

import { useEffect, useRef } from "react";
import { apoRidge, clamp01, mix, onThemeChange, themeColors, threshold } from "@/lib/dither";

const PX = 3;

// A 1-bit accent gradient with the horizon's ridgeline melting into the card below. Decorative.
export function DitherBanner() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const paint = () => {
      const { accent, surface, ink, dark } = themeColors();
      const w = Math.ceil(canvas.clientWidth / PX), h = Math.ceil(canvas.clientHeight / PX);
      if (!w || !h) return;
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d")!;
      const img = ctx.createImageData(w, h);
      const deep = dark ? mix(accent, surface, 0.35) : accent;
      const pale = mix(accent, dark ? surface : [255, 255, 255], dark ? 0.72 : 0.78);
      const ridge = mix(surface, ink, dark ? 0.06 : 0.03);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const ry = h - h * 0.62 * apoRidge(x / w * 0.9 + 0.08);
          const c = y >= ry
            ? (y >= ry + 2 ? surface : ridge)
            : clamp01(1 - x / w * 0.85 - y / h * 0.35) > threshold(x, y) ? deep : pale;
          const i = (y * w + x) * 4;
          img.data[i] = c[0]; img.data[i + 1] = c[1]; img.data[i + 2] = c[2]; img.data[i + 3] = 255;
        }
      ctx.putImageData(img, 0, 0);
    };
    paint();
    let queued = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(queued); queued = requestAnimationFrame(paint); });
    ro.observe(canvas);
    const off = onThemeChange(() => requestAnimationFrame(paint));
    return () => { cancelAnimationFrame(queued); ro.disconnect(); off(); };
  }, []);

  return <canvas ref={ref} className="dither-banner" aria-hidden="true" />;
}
