"use client";

import { useEffect, useRef } from "react";
import { apoRidge, clamp01, lowRidge, mix, onThemeChange, rng, themeColors, threshold, type RGB } from "@/lib/dither";

const PX = 3; // CSS pixels per art pixel
const FPS_MS = 66; // ~15 fps is plenty for drifting clouds

type Layer = HTMLCanvasElement;
type Scene = { w: number; h: number; back: Layer; mid: Layer; cloudsBack: Layer; cloudsFront: Layer; stars: { x: number; y: number; p: number; s: number }[]; star: string };

function layer(w: number, h: number, paint: (img: ImageData) => void): Layer {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  paint(img);
  ctx.putImageData(img, 0, 0);
  return c;
}

function put(img: ImageData, x: number, y: number, [r, g, b]: RGB) {
  const i = (y * img.width + x) * 4;
  img.data[i] = r; img.data[i + 1] = g; img.data[i + 2] = b; img.data[i + 3] = 255;
}

// A bank of round puffs along a baseline, flat-bottomed, lit from above. Tile width tw wraps seamlessly.
function cloudBank(tw: number, h: number, base: number, size: number, seed: number, lit: RGB, shade: RGB) {
  const r = rng(seed);
  const puffs: { x: number; y: number; r: number }[] = [];
  for (let x = 0; x < tw; x += size * (0.5 + r() * 0.9)) {
    const rad = size * (0.55 + r() * 0.7);
    puffs.push({ x, y: base - rad * (0.2 + r() * 0.5), r: rad });
  }
  return layer(tw, h, (img) => {
    for (let y = Math.max(0, Math.floor(base - size * 2.2)); y < Math.min(h, base + size * 0.5); y++) {
      for (let x = 0; x < tw; x++) {
        let d = 0, top = 0;
        for (const p of puffs) {
          // Measure on both sides of the seam so the tile wraps.
          const dx = Math.min(Math.abs(x - p.x), tw - Math.abs(x - p.x));
          const v = 1 - Math.hypot(dx, y - p.y) / p.r;
          if (v > d) { d = v; top = (y - (p.y - p.r)) / (2 * p.r); }
        }
        if (d <= 0 || y > base + size * 0.25) continue;
        const edge = clamp01(d * 3.2); // soft dithered rim
        if (edge < threshold(x, y)) continue;
        put(img, x, y, clamp01(top * 1.5 - 0.35) > threshold(x + 2, y + 1) ? shade : lit);
      }
    }
  });
}

function buildScene(w: number, h: number): Scene {
  const { bg, ink, accent, surface, dark } = themeColors();
  const narrow = w * PX < 760;
  const top = Math.round(h * (narrow ? 0.62 : 0.5)); // the scene lives in the lower part of the screen
  const band = h - top;
  const blue = mix(accent, ink, 0.35);
  const glow = mix(bg, accent, dark ? 0.32 : 0.2);
  const far = mix(bg, blue, dark ? 0.32 : 0.2);
  const near = mix(bg, blue, dark ? 0.16 : 0.1);
  const disc = dark ? mix(bg, ink, 0.7) : mix(bg, accent, 0.28);
  const lit = dark ? mix(bg, ink, 0.2) : mix(surface, [255, 255, 255], 1);
  const shade = dark ? mix(bg, ink, 0.1) : mix(bg, blue, 0.1);

  const farY = (x: number) => h - band * 0.55 * apoRidge(x / w) - band * 0.25;
  const nearY = (x: number) => h - band * 0.6 * lowRidge(x / w + 0.17);

  const back = layer(w, h, (img) => {
    const sun = { x: w * (narrow ? 0.88 : 0.76), y: top + band * 0.12, r: Math.max(6, band * 0.06) };
    for (let y = top; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const fy = farY(x);
        if (y >= fy) {
          // Crest is solid; the lower slopes fade into valley mist.
          if (1 - 0.6 * clamp01((y - fy - 3) / (band * 0.5)) >= threshold(x, y)) put(img, x, y, far);
          continue;
        }
        const ds = Math.hypot(x - sun.x, y - sun.y) / sun.r;
        if (ds < 1) { if (clamp01((1 - ds) * 9) >= threshold(x, y)) put(img, x, y, disc); continue; }
        // Horizon glow: dense right above the ridge, thinning upward.
        const g = 0.4 * (1 - clamp01((fy - y) / (band * 0.22)));
        if (g > threshold(x, y)) put(img, x, y, glow);
      }
    }
  });

  const mid = layer(w, h, (img) => {
    for (let y = top; y < h; y++)
      for (let x = 0; x < w; x++) {
        const ny = nearY(x);
        if (y >= ny && 0.35 + clamp01((y - ny) / 10) >= threshold(x, y)) put(img, x, y, near);
      }
  });

  const tw = w * 2;
  const s = Math.max(10, band * 0.11);
  const cloudsBack = cloudBank(tw, h, Math.round(top + band * 0.5), s * 0.8, 7, mix(lit, far, 0.35), mix(shade, far, 0.4));
  const cloudsFront = cloudBank(tw, h, h + Math.round(s * 0.15), s * 1.5, 11, lit, shade);

  const r = rng(3);
  const stars = dark
    ? Array.from({ length: Math.round((w * top) / 700) }, () => ({ x: Math.floor(r() * w), y: Math.floor(r() * top * 1.05), p: r() * 6.28, s: 0.4 + r() * 1.2 }))
    : [];
  return { w, h, back, mid, cloudsBack, cloudsFront, stars, star: `rgb(${mix(bg, ink, 0.85).join(",")})` };
}

function draw(ctx: CanvasRenderingContext2D, s: Scene, t: number) {
  ctx.clearRect(0, 0, s.w, s.h);
  ctx.fillStyle = s.star;
  for (const st of s.stars) {
    ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(t / 1400 * st.s + st.p));
    ctx.fillRect(st.x, st.y, 1, 1);
  }
  ctx.globalAlpha = 1;
  ctx.drawImage(s.back, 0, 0);
  const drift = (layer: Layer, speed: number) => {
    const x = -Math.floor((t * speed) % layer.width);
    ctx.drawImage(layer, x, 0);
    ctx.drawImage(layer, x + layer.width, 0);
  };
  drift(s.cloudsBack, 0.0016);
  ctx.drawImage(s.mid, 0, 0);
  drift(s.cloudsFront, 0.004);
}

// Fixed 1-bit horizon behind the page: Mount Apo's range, drifting clouds, a sun (light) or moon and stars (dark).
export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let scene: Scene;
    let raf = 0, last = -1, resize = 0;

    const build = () => {
      scene = buildScene(Math.ceil(innerWidth / PX), Math.ceil(innerHeight / PX));
      canvas.width = scene.w; canvas.height = scene.h;
      draw(ctx, scene, 0);
      last = -1;
    };
    const tick = (t: number) => {
      const f = Math.floor(t / FPS_MS);
      if (f !== last) { last = f; draw(ctx, scene, t); }
      raf = requestAnimationFrame(tick);
    };
    const start = () => { cancelAnimationFrame(raf); if (!still.matches && !document.hidden) raf = requestAnimationFrame(tick); };
    const onResize = () => { clearTimeout(resize); resize = window.setTimeout(build, 150); };

    build();
    start();
    // Theme probes read computed colours, so wait a frame for the new theme to apply.
    const offTheme = onThemeChange(() => requestAnimationFrame(build));
    addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", start); // no rAF while the tab is hidden
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(raf); clearTimeout(resize); offTheme();
      removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
      still.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} className="backdrop" aria-hidden="true" />;
}
