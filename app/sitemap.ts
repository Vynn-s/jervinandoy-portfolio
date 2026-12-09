import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const paths = ["", "/about", "/work", "/stack", "/links", "/projects", ...PROJECTS.filter((p) => !p.soon).map((p) => `/projects/${p.slug}`)];
  return paths.map((p) => ({ url: base + p }));
}
