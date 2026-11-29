import type { NextConfig } from "next";

const turbopack = {
  rules: {
    "*.css": {
      loaders: ["@tailwindcss/turbopack"],
      as: "*.css",
    },
  },
};

// Normalde site her zamanki gibi çalışır.
// DEMO_EXPORT=1 ile derlenince ajans sitesine konacak statik bir kopya üretir (out/ klasörü):
// adresler /demo/<DEMO_SLUG>/ altında olur; form API'si, dil yönlendirmesi, sitemap ve robots
// (.ts dosyaları) bu kopyaya alınmaz. Bunu karacacode-sitesi'ndeki "npm run demos" çalıştırır.
const nextConfig: NextConfig =
  process.env.DEMO_EXPORT === "1"
    ? {
        output: "export",
        basePath: `/demo/${process.env.DEMO_SLUG}`,
        images: { unoptimized: true },
        pageExtensions: ["tsx"],
        turbopack,
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
        turbopack,
      };

export default nextConfig;
