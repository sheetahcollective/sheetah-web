import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Free Pexels photos, served through the site's own image service (see lib/images.ts)
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**" }],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400, // 31 days, so each photo is resized rarely
  },
};

export default nextConfig;
