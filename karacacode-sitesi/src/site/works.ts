// 20 tasarım. Her biri ayrı bir proje klasörüdür (web_altyapı/<slug>).
// Yayına alınınca demo adresi NEXT_PUBLIC_DEMO_BASE ile kurulur. Örn: https://{slug}.ajansadi.com

export type SectorKey = "dis" | "sac" | "konut" | "restoran" | "otel" | "beach" | "dugun" | "kres" | "surucu";
export type StyleKey = "dark" | "light" | "warm";

export type Work = {
  slug: string; // proje klasörü adı ve demo alt alan adı
  name: string;
  sector: SectorKey;
  style: StyleKey;
  main: boolean; // ana demo mu, varyasyon mu
  appDemo?: "driving" | "preschool"; // ayrı bir mobil uygulama demosu mu
  demoPath?: string; // uygulama demosu gibi özel statik önizleme yolu
  colors: [string, string, string]; // telefon önizlemesi: zemin, vurgu, yazı
  pages: number;
};

export const works: Work[] = [
  { slug: "lumen-dental", name: "Lumen Dental İstanbul", sector: "dis", style: "light", main: true, colors: ["#fbf9f6", "#b08d3c", "#1f1b16"], pages: 8 },
  { slug: "noir-dental-studio", name: "Noir Dental Studio", sector: "dis", style: "dark", main: false, colors: ["#0a0908", "#c8a45e", "#efe8da"], pages: 5 },
  { slug: "defne-agiz-ve-dis", name: "Defne Ağız ve Diş", sector: "dis", style: "warm", main: false, colors: ["#f7f0e4", "#c4572f", "#2b211b"], pages: 5 },
  { slug: "norvia-hair-clinic", name: "Norvia Hair Clinic", sector: "sac", style: "dark", main: true, colors: ["#0b1626", "#5cc8ff", "#e3e9f2"], pages: 8 },
  { slug: "aksa-hair", name: "Aksa Hair", sector: "sac", style: "light", main: false, colors: ["#ffffff", "#0a7f5f", "#1b2430"], pages: 5 },
  { slug: "nara-residence", name: "Nara Residence", sector: "konut", style: "warm", main: true, colors: ["#f4f1eb", "#9a7650", "#24211d"], pages: 7 },
  { slug: "vertika-kule", name: "Vertika Kule", sector: "konut", style: "dark", main: false, colors: ["#080b12", "#f2c46d", "#e8ecf4"], pages: 5 },
  { slug: "park-avlu-evleri", name: "Park Avlu Evleri", sector: "konut", style: "light", main: false, colors: ["#fffdf6", "#2f8a4f", "#23332a"], pages: 5 },
  { slug: "karaca-insaat", name: "Karaca İnşaat", sector: "konut", style: "light", main: false, colors: ["#f3f4f5", "#f2a007", "#0c1722"], pages: 5 },
  { slug: "ates-steakhouse", name: "Ateş Steakhouse", sector: "restoran", style: "dark", main: true, colors: ["#0d0b0a", "#c98a55", "#f2e9dd"], pages: 7 },
  { slug: "ova-restoran", name: "Ova", sector: "restoran", style: "light", main: false, colors: ["#ffffff", "#5a6b55", "#1a1a18"], pages: 5 },
  { slug: "mola-kahve", name: "Mola Kahve", sector: "restoran", style: "warm", main: false, colors: ["#f6ecd9", "#b24a28", "#3b2616"], pages: 5 },
  { slug: "kayra-butik-otel", name: "Kayra Butik Otel", sector: "otel", style: "light", main: true, colors: ["#f8f5ef", "#1b4e63", "#14232d"], pages: 7 },
  { slug: "tashan-konak-otel", name: "Taşhan Konak Otel", sector: "otel", style: "warm", main: false, colors: ["#f1e7d3", "#7a2430", "#2e2118"], pages: 5 },
  { slug: "mavra-beach-club", name: "Mavra Beach Club", sector: "beach", style: "light", main: true, colors: ["#fffaf0", "#e5533d", "#0d3b44"], pages: 6 },
  { slug: "selene-beach", name: "Selene Beach", sector: "beach", style: "dark", main: false, colors: ["#14081f", "#ff6a3d", "#f6ece1"], pages: 5 },
  { slug: "lavanta-bahce", name: "Lavanta Bahçe", sector: "dugun", style: "warm", main: true, colors: ["#fbf6ee", "#7b6aa6", "#3d3454"], pages: 8 },
  { slug: "beyaz-kosk", name: "Beyaz Köşk", sector: "dugun", style: "light", main: false, colors: ["#ffffff", "#1f3a5f", "#1f3a5f"], pages: 5 },
  { slug: "ucurtma-anaokulu", name: "Uçurtma Kreş & Anaokulu", sector: "kres", style: "warm", main: true, colors: ["#fff8ee", "#2f5fd0", "#1f2b45"], pages: 7 },
  { slug: "serit-surucu-kursu", name: "Şerit Sürücü Kursu", sector: "surucu", style: "dark", main: true, colors: ["#14161b", "#ffc400", "#f3f1ec"], pages: 1 },
  { slug: "serit-mobil-uygulama-demo", name: "Şerit Mobil Uygulama", sector: "surucu", style: "dark", main: false, appDemo: "driving", demoPath: "/apps/serit-mobil-uygulama-demo/index.html", colors: ["#15171c", "#ffc928", "#f7f7f5"], pages: 1 },
  { slug: "ucurtma-aile-uygulamasi-demo", name: "Uçurtma Aile Uygulaması", sector: "kres", style: "warm", main: false, appDemo: "preschool", demoPath: "/apps/ucurtma-aile-uygulamasi-demo/index.html", colors: ["#fff8ee", "#2f5fd0", "#1f2b45"], pages: 1 },
];

// Örnek siteler bu sitenin içinde /demo/<slug>/<dil> adresinde durur ("npm run demos" üretir).
// Demolar ileride ayrı adreslerde yayınlanırsa NEXT_PUBLIC_DEMO_BASE yazılır,
// örn. "https://{slug}.ajansadi.com"; o zaman bağlantılar oraya gider.
export function demoUrl(work: Work, lang = "tr"): string {
  if (work.demoPath) return work.demoPath;
  const base = process.env.NEXT_PUBLIC_DEMO_BASE;
  if (base && /^https:\/\//.test(base)) return base.replace("{slug}", work.slug);
  return `/demo/${work.slug}/${lang}`;
}
