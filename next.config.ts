import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Two root layouts (RO and /en) → unmatched URLs use app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  images: {
    // Served as-is: Unsplash URLs already request the right width and a modern format (auto=format),
    // which avoids needing the paid Cloudflare Images binding for Next.js image optimization.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // Listings and requests are managed in the CRM now; the old admin panel sends there.
  async redirects() {
    return [
      { source: "/admin/solicitari/:path*", destination: "https://crm.valuefy.ro/comenzi", permanent: false },
      { source: "/admin/:path*", destination: "https://crm.valuefy.ro/anunturi", permanent: false },
      { source: "/admin", destination: "https://crm.valuefy.ro/anunturi", permanent: false },
    ];
  },
  // Keep preview hosts (e.g. website.<account>.workers.dev) out of search results —
  // only the real domain should be indexed.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*\\.workers\\.dev)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;

import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
