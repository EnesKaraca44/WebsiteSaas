import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { works } from "./works";

// Hangi örnek sitelerin ekran görüntüsü var? (public/works/<slug>.jpg ve <slug>-m.jpg)
// Sunucu açılırken bir kez bakılır; görüntü yoksa şematik önizleme çizilir.
const has = (file: string) => existsSync(path.join(process.cwd(), "public", "works", file));

export const shots: Record<string, boolean> = Object.fromEntries(works.map((w) => [w.slug, has(`${w.slug}.jpg`)]));
export const mobileShots: Record<string, boolean> = Object.fromEntries(works.map((w) => [w.slug, has(`${w.slug}-m.jpg`)]));

// Hangi örnek sitenin gezilebilir kopyası var? (public/demo/<slug>/, "npm run demos" üretir)
// Ayrı adreste yayınlanıyorsa (NEXT_PUBLIC_DEMO_BASE) hepsi açık sayılır.
const demoBase = process.env.NEXT_PUBLIC_DEMO_BASE;
export const liveDemos: Record<string, boolean> = Object.fromEntries(
  works.map((w) => [
    w.slug,
    Boolean(demoBase && /^https:\/\//.test(demoBase)) ||
      (w.demoPath ? existsSync(path.join(process.cwd(), "public", w.demoPath.replace(/^\/+/, ""))) : existsSync(path.join(process.cwd(), "public", "demo", w.slug, "tr.html"))),
  ]),
);
