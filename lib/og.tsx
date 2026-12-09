import { ImageResponse } from "next/og";
import { HEADLINE, NAME, ROLE } from "@/lib/data";

export const ogSize = { width: 1200, height: 630 };
const ACCENT = "#2f63ec";

// Shared card. Default font only: no network fetch at build time.
export function ogCard(opts: { title?: string; sub?: string }) {
  const { title, sub } = opts;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 72, background: "#fafafa", color: "#111113",
          backgroundImage: "radial-gradient(circle, #c9c9cf 2px, transparent 2px)", backgroundSize: "32px 32px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600 }}>
          <div style={{ width: 20, height: 20, borderRadius: 10, background: ACCENT }} />
          {NAME}
          <span style={{ color: "#6b6b73", fontWeight: 400 }}>{ROLE}</span>
        </div>
        {title ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
            <div style={{ fontSize: 38, color: "#55555d", lineHeight: 1.3 }}>{sub}</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 92, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            {HEADLINE.lead}&nbsp;<span style={{ color: ACCENT }}>{HEADLINE.emphasis}</span>
          </div>
        )}
      </div>
    ),
    ogSize,
  );
}
