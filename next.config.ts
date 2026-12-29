import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import { isHostedPreview } from "./src/config/deployment";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: { globalNotFound: true, agentUpgrade: false },
  async headers() {
    const noIndex = { key: "X-Robots-Tag", value: "noindex, nofollow" };
    return [
      ...(isHostedPreview() ? [{ source: "/:path*", headers: [noIndex] }] : []),
      { source: "/editorial-preview/:path*", headers: [noIndex, { key: "Cache-Control", value: "private, no-store" }] },
    ];
  },
};

export default withPayload(nextConfig);
