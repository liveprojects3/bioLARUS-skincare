import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Sharp product photography: WebP at 90. At the defaults, label text on the packs
    // turned soft (AVIF is saved well below the quality asked for).
    formats: ["image/webp"],
    qualities: [90],
  },
  // Whole site is noindex/nofollow for now. Remove this (and the `robots` metadata in
  // src/app/layout.tsx) when the site is ready to be indexed.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, noimageindex" },
        ],
      },
      {
        source: "/(pay|return)",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
