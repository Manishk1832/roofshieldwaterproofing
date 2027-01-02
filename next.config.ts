import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // pg/pg-hstore must stay external too, otherwise Sequelize cannot load
  // its Postgres dialect in the Vercel serverless bundle (sitemap 500).
  serverExternalPackages: ["sequelize", "pg", "pg-hstore"],
  // Faster response: gzip/brotli compression + modern image formats.
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    optimizePackageImports: ["react-icons"],
  },
  // Area-cluster location pages live in app/locations/[slug] but keep the
  // same SEO URL pattern as the city pages. Static city routes
  // (noida/delhi/gurugram/greater-noida) win over this rewrite.
  async rewrites() {
    return [
      {
        source: "/waterproofing-services-in-:area",
        destination: "/locations/:area",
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
