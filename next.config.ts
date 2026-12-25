import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev-mode badge sits on top of the sidebar footer.
  devIndicators: false,
  // Cross-page transitions via React <ViewTransition> (see app/layout.tsx).
  experimental: { viewTransition: true },
  // Removed project.
  redirects: async () => [{ source: "/projects/inventory-sales-system", destination: "/projects", permanent: false }],
  // Safari reuses a stale stylesheet in dev because its address never changes. Tell it not to store it.
  ...(process.env.NODE_ENV === "development" && {
    headers: async () => [{ source: "/_next/static/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] }],
  }),
  // Media files are replaced in place under the same name, so cache for a week and revalidate in the background.
  ...(process.env.NODE_ENV === "production" && {
    headers: async () =>
      ["/videos/:path*", "/projects/:path*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      })),
  }),
};

export default nextConfig;
