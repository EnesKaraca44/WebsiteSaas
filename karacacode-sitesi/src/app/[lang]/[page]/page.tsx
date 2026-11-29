import { site } from "@/site/pages";

// İç sayfalar generateStaticParams ile önceden üretilir; Next 16'nın "instant"
// doğrulaması burada gereksiz uyarı verdiği için kapalı (sayfa yine anında açılır).
export const instant = false;
export const generateStaticParams = site.generateStaticParams;
export const generateMetadata = site.generateMetadata;
export default site.Page;
