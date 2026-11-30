"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Texts } from "./content";
import { Shot } from "./Shot";
import { Icon } from "./ui";
import { demoUrl, works, type SectorKey, type StyleKey, type Work } from "./works";

type CardProps = {
  w: Work;
  t: Texts["works"];
  pagesLabel: string;
  sectorName: string;
  sectorHref: string; // sektör sayfası; "Bu tasarımı istiyorum" oradaki forma götürür
  has: boolean;
  hasMobile: boolean;
  hasDemo: boolean; // gezilebilir kopyası var mı (public/demo/<slug>)
  lang: string;
  newTab: string;
};

function AppPreview({ name }: { name: string }) {
  return (
    <div className="flex h-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#20242c] to-[#0b0d11]" role="img" aria-label={`${name} mobil uygulama önizlemesi`}>
      <div className="relative h-[98%] aspect-[390/844] overflow-hidden rounded-[18px] border-[4px] border-[#05080e] bg-[#15171c] p-[5%] text-white shadow-[0_16px_36px_rgba(0,0,0,.6)]">
        <div className="absolute left-1/2 top-0 h-[4%] w-[35%] -translate-x-1/2 rounded-b-lg bg-[#05080e]" />
        <div className="flex h-[12%] items-end justify-between border-b border-white/10 pb-[4%]">
          <span className="flex items-center gap-1.5 text-[7px] font-extrabold tracking-[.14em]"><i className="h-4 w-4 rounded bg-[#ffc928]" /> ŞERİT</span>
          <span className="h-4 w-4 rounded-full bg-white/10" />
        </div>
        <div className="pt-[7%]">
          <span className="text-[6px] text-white/55">30 Kasım · Pazartesi</span>
          <p className="mt-1 text-[11px] font-extrabold leading-tight">Merhaba, Ece <span className="text-[#ffc928]">✦</span></p>
        </div>
        <div className="mt-[7%] rounded-lg border border-white/10 bg-[#22262e] p-[6%]">
          <div className="flex justify-between text-[6px] text-white/65"><span>B SINIFI YOLCULUĞUN</span><b className="text-[#ffc928]">%68</b></div>
          <div className="mt-2 h-1 rounded-full bg-white/10"><div className="h-full w-[68%] rounded-full bg-[#ffc928]" /></div>
          <span className="mt-1 block text-[5px] text-white/50">12 / 18 konu tamamlandı</span>
        </div>
        <p className="mb-[3%] mt-[8%] text-[7px] font-bold">Kaldığın yerden</p>
        <div className="flex gap-2 rounded-lg border border-white/10 bg-[#22262e] p-[4%]">
          <span className="flex h-9 w-10 items-center justify-center rounded bg-[#ffc928] text-[10px] text-[#15171c]">▶</span>
          <span className="pt-1 text-[6px] leading-tight"><b className="block text-[#ffc928]">TRAFİK · 04. DERS</b><span className="mt-1 block">Trafik işaretleri<br/>ve anlamları</span></span>
        </div>
        <div className="mt-[6%] grid grid-cols-2 gap-2">
          <span className="rounded-lg border border-white/10 bg-[#22262e] p-[8%] text-[5px] text-white/55">GÜNLÜK SERİ<b className="mt-1 block text-[9px] text-white">5 gün</b></span>
          <span className="rounded-lg border border-white/10 bg-[#22262e] p-[8%] text-[5px] text-white/55">DOĞRU CEVAP<b className="mt-1 block text-[9px] text-white">%84</b></span>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-[12%] items-center justify-around border-t border-white/10 bg-[#191b20] text-center text-[5px] text-[#ffc928]">⌂　 ANA SAYFA　　 ▤　 DERSLER　　 ✓　 SINAV　　 ⌖　 PARKUR</div>
      </div>
    </div>
  );
}

function FamilyAppPreview({ name }: { name: string }) {
  return (
    <div className="flex h-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#fff0d9] to-[#e6eeff]" role="img" aria-label={`${name} veli uygulama önizlemesi`}>
      <div className="relative h-[98%] aspect-[390/844] overflow-hidden rounded-[18px] border-[4px] border-[#202a3e] bg-[#fffaf3] p-[5%] text-[#1f2b45] shadow-[0_16px_36px_rgba(39,50,77,.25)]">
        <div className="absolute left-1/2 top-0 h-[4%] w-[35%] -translate-x-1/2 rounded-b-lg bg-[#202a3e]" />
        <div className="flex h-[12%] items-end justify-between border-b border-[#1f2b45]/10 pb-[4%]">
          <span className="flex items-center gap-1.5 text-[7px] font-extrabold tracking-[.12em]"><i className="grid h-4 w-4 place-items-center rounded bg-[#ffc93c] text-[#2f5fd0]">✦</i> UÇURTMA</span>
          <span className="h-4 w-4 rounded-full bg-[#ffe3d8] text-center text-[8px] text-[#dd765e]">♡</span>
        </div>
        <div className="pt-[7%]"><span className="text-[6px] text-[#78839a]">Bugün · Güzel bir gün ☀</span><p className="mt-1 text-[11px] font-extrabold leading-tight">Merhaba, Aylin <span className="text-[#ff7a59]">✦</span></p></div>
        <div className="mt-[7%] rounded-lg border border-[#dce6f7] bg-[#e9efff] p-[6%]">
          <div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[#ffd8a3] text-[9px] font-extrabold">E</span><span className="text-[7px] leading-tight"><b className="block">Ege Yılmaz</b><span className="text-[#78839a]">Kelebekler sınıfı</span></span></div>
          <div className="mt-2 border-t border-[#2f5fd0]/15 pt-2 text-[6px] text-[#566681]">● &nbsp; Bugün okula giriş yaptı <b className="float-right text-[#3fa66b]">08:42</b></div>
        </div>
        <p className="mb-[3%] mt-[8%] text-[7px] font-bold">Bugün neler yaptı?</p>
        <div className="flex gap-2 rounded-lg border border-[#1f2b45]/10 bg-white p-[4%]">
          <span className="h-10 w-11 rounded bg-gradient-to-br from-[#ffdcae] via-[#ffb7a0] to-[#aec8ff]" />
          <span className="pt-1 text-[6px] leading-tight"><b className="block text-[#2f5fd0]">SANAT ETKİNLİĞİ</b><span className="mt-1 block">Renklerle kendi<br/>bahçemizi çizdik</span></span>
        </div>
        <p className="mb-[3%] mt-[7%] text-[7px] font-bold">Öğretmeninden sana</p>
        <div className="rounded-lg border border-[#ffe2d9] bg-[#fff1ea] p-[5%] text-[6px] leading-relaxed"><b>♡ &nbsp; Günün küçük notu</b><span className="mt-1 block text-[#78839a]">Ege bugün arkadaşlarıyla çok güzel bir oyun kurdu. 🌿</span></div>
        <div className="absolute inset-x-0 bottom-0 flex h-[12%] items-center justify-around border-t border-[#1f2b45]/10 bg-white text-center text-[5px] text-[#2f5fd0]">⌂　 BUGÜN　　 ☼　 AKIŞ　　 ♡　 MESAJ　　 ▦　 TAKVİM</div>
      </div>
    </div>
  );
}

// Örnek site veya mobil uygulama kartı; her biri kendi bağımsız demosunu açar.
export function WorkCard({ w, t, pagesLabel, sectorName, sectorHref, has, hasMobile, hasDemo, lang, newTab }: CardProps) {
  const [phone, setPhone] = useState(false);
  const url = hasDemo ? demoUrl(w, lang) : null;
  return (
    <li className="card-tint flex flex-col overflow-hidden rounded-lg border border-white/[0.07] bg-low transition-colors hover:border-white/15">
      <div className="group/shot relative aspect-[16/10] overflow-hidden bg-lowest">
        {url ? (
          <a href={url} target="_blank" rel="noopener" className="absolute inset-0 z-10" aria-label={`${w.name} — ${t.live} (${newTab})`}>
            <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-canvas/85 py-2.5 text-sm font-semibold text-ink backdrop-blur transition-transform group-hover/shot:translate-y-0">
              {t.live}
              <Icon name="arrow" className="h-4 w-4" />
            </span>
          </a>
        ) : null}
        {w.appDemo ? (
          w.appDemo === "preschool" ? <FamilyAppPreview name={w.name} /> : <AppPreview name={w.name} />
        ) : phone && hasMobile ? (
          <div className="flex h-full items-center justify-center bg-gradient-to-b from-card to-lowest">
            <div className="relative aspect-[390/844] h-[92%] overflow-hidden rounded-[14px] border-[4px] border-[#05080e] shadow-lg">
              <Image src={`/works/${w.slug}-m.jpg`} alt={`${w.name} — telefon görünümü`} fill sizes="180px" className="object-cover object-top" />
            </div>
          </div>
        ) : (
          <Shot work={w} has={has} ratio="h-full" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
        )}
        {w.main ? <span className="absolute left-3 top-3 rounded bg-canvas/85 px-2 py-1 text-[12px] font-semibold text-sky backdrop-blur">{t.main}</span> : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-semibold text-sky">{sectorName}</p>
        <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-ink">{w.name}</h3>
        <p className="mt-1 text-sm text-dim">{w.appDemo ? (w.appDemo === "preschool" ? t.familyAppDemo : t.appDemo) : `${t.styles[w.style]} · ${w.pages === 1 ? t.onePage : `${w.pages} ${pagesLabel}`}`}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener"
              title={newTab}
              className="inline-flex h-10 items-center gap-1.5 rounded bg-sky px-4 text-sm font-semibold text-on-sky transition-colors hover:bg-sky-soft"
            >
              {w.appDemo ? t.appLive : t.live}
              <Icon name="arrow" className="h-3.5 w-3.5" />
            </a>
          ) : null}
          <Link
            href={`${sectorHref}?tasarim=${w.slug}#demo-formu`}
            className="inline-flex h-10 items-center rounded border border-sky/40 bg-sky/10 px-4 text-sm font-semibold text-sky transition-colors hover:bg-sky hover:text-on-sky"
          >
            {t.want}
          </Link>
          {hasMobile ? (
            <button
              type="button"
              aria-pressed={phone}
              onClick={() => setPhone((p) => !p)}
              className="inline-flex h-10 items-center rounded border border-white/15 px-3 text-sm text-mute transition-colors hover:border-white/30 hover:text-ink"
            >
              {phone ? t.desktop : t.phone}
            </button>
          ) : null}
        </div>
      </div>
    </li>
  );
}

type Props = {
  t: Texts["works"];
  pagesLabel: string;
  sectorNames: Record<SectorKey, string>;
  sectorHrefs: Record<SectorKey, string>;
  shots: Record<string, boolean>;
  mobileShots: Record<string, boolean>;
  liveDemos: Record<string, boolean>;
  lang: string;
  newTab: string;
  filters?: boolean;
  only?: SectorKey; // sektör sayfasında yalnızca o sektör
  slugs?: string[]; // ana sayfada seçili birkaç örnek
};

export function Portfolio({ t, pagesLabel, sectorNames, sectorHrefs, shots, mobileShots, liveDemos, lang, newTab, filters = true, only, slugs }: Props) {
  const [sector, setSector] = useState<SectorKey | "all">("all");
  const [style, setStyle] = useState<StyleKey | "all">("all");

  const sectors = Object.keys(sectorNames) as SectorKey[];
  const styles = Object.keys(t.styles) as StyleKey[];

  const list = slugs
    ? slugs.map((s) => works.find((w) => w.slug === s)!).filter(Boolean)
    : works.filter((w) => (only ? w.sector === only : sector === "all" || w.sector === sector) && (style === "all" || w.style === style));

  const pill = (active: boolean) =>
    `h-10 rounded-full border px-4 text-[15px] transition-colors ${
      active ? "border-sky bg-sky text-on-sky font-semibold" : "border-white/15 text-mute hover:border-white/30 hover:text-ink"
    }`;

  return (
    <div>
      {filters ? (
        <div className="mb-8 space-y-4 rounded-lg border border-white/[0.07] bg-lowest p-4 md:p-5">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.sector}>
            <span className="mr-2 w-20 text-sm font-semibold text-mute">{t.sector}:</span>
            <button type="button" aria-pressed={sector === "all"} onClick={() => setSector("all")} className={pill(sector === "all")}>
              {t.all}
            </button>
            {sectors.map((s) => (
              <button key={s} type="button" aria-pressed={sector === s} onClick={() => setSector(s)} className={pill(sector === s)}>
                {sectorNames[s]}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.style}>
            <span className="mr-2 w-20 text-sm font-semibold text-mute">{t.style}:</span>
            <button type="button" aria-pressed={style === "all"} onClick={() => setStyle("all")} className={pill(style === "all")}>
              {t.all}
            </button>
            {styles.map((s) => (
              <button key={s} type="button" aria-pressed={style === s} onClick={() => setStyle(s)} className={pill(style === s)}>
                {t.styles[s]}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="text-sm text-mint">
            {list.length} {t.count}
          </p>
        </div>
      ) : null}

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((w) => (
          <WorkCard
            key={w.slug}
            w={w}
            t={t}
            pagesLabel={pagesLabel}
            sectorName={sectorNames[w.sector]}
            sectorHref={sectorHrefs[w.sector]}
            has={shots[w.slug] ?? false}
            hasMobile={mobileShots[w.slug] ?? false}
            hasDemo={liveDemos[w.slug] ?? false}
            lang={lang}
            newTab={newTab}
          />
        ))}
      </ul>
    </div>
  );
}
