import { NAME, ROLE } from "@/lib/data";
import { ogCard, ogSize } from "@/lib/og";

export const alt = `${NAME}, ${ROLE}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({});
}
