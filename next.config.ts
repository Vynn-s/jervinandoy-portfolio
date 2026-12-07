import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev-mode badge sits on top of the sidebar footer.
  devIndicators: false,
  // Safari reuses a stale stylesheet in dev because its address never changes. Tell it not to store it.
  ...(process.env.NODE_ENV === "development" && {
    headers: async () => [{ source: "/_next/static/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] }],
  }),
};

export default nextConfig;
