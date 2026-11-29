import type { MetadataRoute } from "next";
import { siteConfig } from "@/kit/config";

export default function robots(): MetadataRoute.Robots {
  return {
    // Örnek siteler (konsept çalışmalar) arama sonuçlarında çıkmasın.
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/demo/"] },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
