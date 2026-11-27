import type { NextConfig } from "next";

import { defineCloudflareConfig, initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";


const nextConfig: NextConfig = {

    images: { unoptimized: true },

    async headers() {

  return [
    {
      source: "/:path*",
      headers: [
        {
          key: "X-Robots-Tag",
          value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
        },
      ],
    },
  ];
    },

};

export default nextConfig;

initOpenNextCloudflareForDev();
