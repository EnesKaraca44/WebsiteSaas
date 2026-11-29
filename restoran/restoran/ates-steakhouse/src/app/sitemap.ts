import { buildSitemap } from "@/kit/sitemap";

export default function sitemap() {
  return buildSitemap([
    "",
    "/menu",
    "/rezervasyon",
    "/hikaye",
    "/ozel-davetler",
    "/galeri",
    "/iletisim",
  ]);
}
