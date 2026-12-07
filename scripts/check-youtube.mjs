// Run: node scripts/check-youtube.mjs
import assert from "node:assert/strict";
import { youtubeId } from "../lib/youtube.ts";

const id = "dQw4w9WgXcQ";
for (const link of [
  `https://www.youtube.com/watch?v=${id}&t=10`,
  `https://youtu.be/${id}?si=abc`,
  `https://youtube.com/shorts/${id}`,
  `https://m.youtube.com/watch?v=${id}`,
]) assert.equal(youtubeId(link), id, link);
for (const bad of ["", "not a link", "https://vimeo.com/123", "https://youtube.com/watch?v=short", `https://evil.com/watch?v=${id}`])
  assert.equal(youtubeId(bad), null, bad);
console.log("youtube links ok");
