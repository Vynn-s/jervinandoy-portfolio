import type { MetadataRoute } from "next";
import { INTRO, NAME, ROLE } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${NAME} · ${ROLE}`,
    short_name: NAME,
    description: INTRO,
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#2f63ec",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
