import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Örnek siteler public/demo/<slug>/ altında statik olarak durur (npm run demos ile üretilir).
  // /demo/nara-residence        → Türkçe ana sayfasına gider
  // /demo/nara-residence/tr/... → ilgili .html dosyası gösterilir
  async redirects() {
    return [{ source: "/demo/:slug", destination: "/demo/:slug/tr", permanent: false }];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      // Önce gerçek dosyalara (js, css, görsel) bakılır; bulunamazsa sayfanın .html dosyasına.
      afterFiles: [{ source: "/demo/:slug/:path*", destination: "/demo/:slug/:path*.html" }],
      fallback: [],
    };
  },
};

export default nextConfig;
