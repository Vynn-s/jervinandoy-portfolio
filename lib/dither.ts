// Shared helpers for the 1-bit "Davao horizon" art: ordered dithering, theme colours, ridgelines.

export type RGB = [number, number, number];

// 4x4 Bayer matrix as thresholds in (0, 1).
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const threshold = (x: number, y: number) => BAYER[(y & 3) * 4 + (x & 3)];

export const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t)) as RGB;
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// Resolves a CSS colour token (light-dark() included) to RGB by letting the browser compute it.
export function themeColors() {
  const probe = document.createElement("i");
  probe.style.display = "none";
  document.body.append(probe);
  const read = (v: string): RGB => {
    probe.style.color = `var(${v})`;
    const m = getComputedStyle(probe).color.match(/[\d.]+/g)!.map(Number);
    return [m[0], m[1], m[2]];
  };
  const c = { bg: read("--bg"), ink: read("--ink"), accent: read("--accent"), surface: read("--surface") };
  probe.remove();
  const dark = c.bg[0] + c.bg[1] + c.bg[2] < 384;
  return { ...c, dark };
}

// Small seeded PRNG so the scene is the same on every visit.
export function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Height (0..1 of the band) of the far range at u in 0..1: rolling ridges plus Mount Apo's broad massif.
export function apoRidge(u: number) {
  const apo = 0.7 * Math.exp(-(((u - 0.87) / 0.085) ** 2)) + 0.06 * Math.exp(-(((u - 0.858) / 0.012) ** 2));
  const roll = 0.07 * Math.sin(u * 9.1 + 0.6) + 0.04 * Math.sin(u * 23.7 + 2.1) + 0.015 * Math.sin(u * 61 + 1.3);
  return 0.28 + apo + roll;
}
export function lowRidge(u: number) {
  return 0.22 + 0.08 * Math.sin(u * 6.3 + 2.4) + 0.05 * Math.sin(u * 17.9 + 0.3) + 0.02 * Math.sin(u * 47 + 4);
}

// Calls back whenever the light/dark theme flips (toggle or OS setting). Returns a cleanup.
export function onThemeChange(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const mq = matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", cb);
  return () => { mo.disconnect(); mq.removeEventListener("change", cb); };
}
