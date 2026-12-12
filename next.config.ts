import type { NextConfig } from "next";

/**
 * Fully static build. `next build` writes a deployable site to /out that can
 * be uploaded to any static host (e.g. Namecheap shared hosting / Apache).
 *
 * Note: cacheComponents and partialPrefetching are intentionally NOT enabled –
 * they are not supported together with `output: 'export'`.
 */
const nextConfig: NextConfig = {
  output: "export",
  // Emits /about/index.html instead of /about.html – friendlier for Apache.
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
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
