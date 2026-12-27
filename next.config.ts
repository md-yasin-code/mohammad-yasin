import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages serves this portfolio as a static export.
  output: "export",
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // Required for next build with output: export.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
