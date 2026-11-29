// Örnek siteleri (20 demo) statik olarak derleyip public/demo/<slug>/ altına koyar.
// Böylece ziyaretçi ajans sitesinden çıkmadan gerçek demoları gezebilir: /demo/nara-residence
//
// Kullanım (karacacode-sitesi klasöründe):
//   npm run demos                                 → 20 demonun hepsi
//   npm run demos -- nara-residence lumen-dental  → sadece seçilenler
//
// Her demo kendi klasöründe DEMO_EXPORT=1 ile derlenir (bkz. demonun next.config.ts dosyası),
// çıkan out/ klasörü buraya kopyalanır ve kökten yazılmış resim yolları (/img/, /pdf/, /video/)
// /demo/<slug>/ altına çevrilir. Demo formları ajans sitesinin /api/lead adresine gönderir.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const projectsRoot = path.resolve(siteRoot, ".."); // saasotomasyon

// slug → proje klasörü (src/site/works.ts ile aynı slug'lar)
const demos = {
  "lumen-dental": "saglik/saglik/lumen-dental",
  "noir-dental-studio": "saglik/saglik/noir-dental-studio",
  "defne-agiz-ve-dis": "saglik/saglik/defne-agiz-ve-dis",
  "norvia-hair-clinic": "saglik/saglik/norvia-hair-clinic",
  "aksa-hair": "saglik/saglik/aksa-hair",
  "nara-residence": "insaat/insaat/nara-residence",
  "vertika-kule": "insaat/insaat/vertika-kule",
  "park-avlu-evleri": "insaat/insaat/park-avlu-evleri",
  "karaca-insaat": "insaat/insaat/karaca-insaat",
  "ates-steakhouse": "restoran/restoran/ates-steakhouse",
  "ova-restoran": "restoran/restoran/ova-restoran",
  "mola-kahve": "restoran/restoran/mola-kahve",
  "kayra-butik-otel": "otel/otel/kayra-butik-otel",
  "tashan-konak-otel": "otel/otel/tashan-konak-otel",
  "mavra-beach-club": "beach/beach/mavra-beach-club",
  "selene-beach": "beach/beach/selene-beach",
  "lavanta-bahce": "dugun/dugun/lavanta-bahce",
  "beyaz-kosk": "dugun/dugun/beyaz-kosk",
  "ucurtma-anaokulu": "kres/kres/ucurtma-anaokulu",
  "serit-surucu-kursu": "surucu/surucu/serit-surucu-kursu",
};

const wanted = process.argv.slice(2);
const unknown = wanted.filter((s) => !(s in demos));
if (unknown.length) {
  console.error(`Bilinmeyen demo: ${unknown.join(", ")}\nGeçerli olanlar: ${Object.keys(demos).join(", ")}`);
  process.exit(1);
}
const slugs = wanted.length ? wanted : Object.keys(demos);

// Kökten yazılmış dosya yollarını demonun altına taşır: "/img/a.jpg" → "/demo/<slug>/img/a.jpg"
// Önünde tırnak, parantez, eşittir, virgül ya da boşluk olanlar değişir; zaten taşınmış olanlar değişmez.
function fixAssetPaths(dir, slug) {
  const pattern = /(["'`(=,\s])\/(img|pdf|video)\//g;
  let changed = 0;
  for (const name of readdirSync(dir)) {
    const file = path.join(dir, name);
    if (statSync(file).isDirectory()) {
      changed += fixAssetPaths(file, slug);
    } else if (/\.(html|js|css|txt|json)$/.test(name)) {
      const before = readFileSync(file, "utf8");
      const after = before.replace(pattern, `$1/demo/${slug}/$2/`);
      if (after !== before) {
        writeFileSync(file, after);
        changed++;
      }
    }
  }
  return changed;
}

const results = [];
for (const slug of slugs) {
  const dir = path.join(projectsRoot, demos[slug]);
  const out = path.join(dir, "out");
  const target = path.join(siteRoot, "public", "demo", slug);
  console.log(`\n━━ ${slug} ━━`);

  if (!existsSync(path.join(dir, "node_modules"))) {
    console.log(`  atlandı: ${demos[slug]} içinde node_modules yok (önce o klasörde "npm install" çalıştırın)`);
    results.push([slug, "atlandı (node_modules yok)"]);
    continue;
  }

  rmSync(out, { recursive: true, force: true });
  const build = spawnSync("npx", ["next", "build"], {
    cwd: dir,
    env: { ...process.env, DEMO_EXPORT: "1", DEMO_SLUG: slug },
    stdio: ["ignore", "inherit", "inherit"],
    shell: true,
  });
  if (build.status !== 0 || !existsSync(out)) {
    results.push([slug, "HATA: derleme başarısız"]);
    continue;
  }

  rmSync(target, { recursive: true, force: true });
  cpSync(out, target, { recursive: true });
  rmSync(out, { recursive: true, force: true });
  const fixed = fixAssetPaths(target, slug);
  results.push([slug, `tamam (${fixed} dosyada resim yolu düzeltildi)`]);
}

console.log("\nÖzet:");
for (const [slug, status] of results) console.log(`  ${slug.padEnd(20)} ${status}`);
if (results.some(([, s]) => s.startsWith("HATA"))) process.exit(1);
