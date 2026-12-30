import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import { resolveSalesState } from "./src/config/commercial";
import { isHostedPreview } from "./src/config/deployment";

const nextConfig: NextConfig = {
  env: { CRISP_SALES_STATE: resolveSalesState() },
  devIndicators: false,
  poweredByHeader: false,
  experimental: { globalNotFound: true, agentUpgrade: false },
  async headers() {
    const noIndex = { key: "X-Robots-Tag", value: "noindex, nofollow" };
    const everyPage = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    return [
      { source: "/:path*", headers: everyPage },
      ...(isHostedPreview() ? [{ source: "/:path*", headers: [noIndex] }] : []),
      { source: "/editorial-preview/:path*", headers: [noIndex, { key: "Cache-Control", value: "private, no-store" }] },
    ];
  },
};

export default withPayload(nextConfig);
