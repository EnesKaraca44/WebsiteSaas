import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { siteConfig } from "@/kit/config";
import { isLocale } from "@/kit/locales";
import { Wordmark } from "@/site/Chrome";
import {
  content,
  displayPhone,
  formatTRY,
  typeFromSlug,
  typeKeys,
  unitTypes,
  units,
  type RoomKey,
} from "@/site/content";
import { loadPage } from "@/site/page";
import { PlanDrawing } from "@/site/PlanDrawing";
import { PrintButton } from "@/site/PrintButton";

// Yazdırılabilir A4 kat planı. public/pdf/<dil>/nara-<tip>.pdf dosyaları bu sayfadan üretilir
// (bkz. README: "Kat planı PDF'leri").
export function generateStaticParams() {
  return typeKeys.map((k) => ({ tip: unitTypes[k].slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/plan/[tip]">): Promise<Metadata> {
  const { lang, tip } = await params;
  const type = typeFromSlug(tip);
  if (!isLocale(lang) || !type) return {};
  return { title: `${type} ${content[lang].print.title}`, robots: { index: false } };
}

// Adresteki [tip] okuması Suspense içinde: sayfanın geri kalanı adrese bağlı değil.
export default function PlanPage({ params }: PageProps<"/[lang]/plan/[tip]">) {
  return (
    <Suspense fallback={null}>
      <PlanSheet params={params} />
    </Suspense>
  );
}

async function PlanSheet({ params }: { params: PageProps<"/[lang]/plan/[tip]">["params"] }) {
  const { lang, c } = await loadPage(params);
  const { tip } = await params;
  const type = typeFromSlug(tip);
  if (!type) notFound();

  const data = unitTypes[type];
  const t = c.unitCards;
  const rooms = Object.entries(data.rooms) as [RoomKey, number][];
  const other = data.net - rooms.reduce((s, [, m]) => s + m, 0);
  const floors = [...new Set(units.filter((u) => u.type === type).map((u) => u.floor))].sort();
  const where = `A, B · ${floors.map((f) => c.selector.floors[f]).join(", ")}`;
  const label = "text-[9px] font-medium uppercase tracking-[0.22em] text-[#9a7650]";

  return (
    <div className="print-sheet overflow-x-auto bg-stone/60 py-10">
      <div className="no-print mx-auto mb-6 flex w-[210mm] items-center justify-between">
        <Link href={`/${lang}/daireler#plan-${data.slug}`} className="text-sm underline underline-offset-4">
          ← {c.print.back}
        </Link>
        <PrintButton label={c.print.button} />
      </div>

      <article className="mx-auto flex h-[296mm] w-[210mm] flex-col bg-white px-[15mm] py-[14mm] text-ink shadow-[0_30px_80px_-40px_rgba(36,33,29,0.5)] print:shadow-none">
        <header className="flex items-end justify-between border-b border-ink pb-5">
          <Wordmark />
          <div className="text-right">
            <p className={label}>{c.print.title}</p>
            <p className="font-display text-6xl leading-none">{type}</p>
          </div>
        </header>

        <div className="flex flex-1 items-center justify-center py-6">
          <PlanDrawing type={type} labels={{ ...t.rooms, balcony: t.balcony }} north={t.north} className="w-full" title={`${type} ${t.planTitle}`} />
        </div>

        <div className="grid grid-cols-[1.25fr_1fr] gap-10 border-t border-ink/20 pt-6 text-[11px]">
          <table className="w-full">
            <tbody>
              {rooms.map(([k, m]) => (
                <tr key={k} className="border-b border-ink/10">
                  <th scope="row" className="py-1.5 text-left font-normal text-ink/70">
                    {t.rooms[k]}
                  </th>
                  <td className="py-1.5 text-right tabular-nums">{m} m²</td>
                </tr>
              ))}
              <tr className="border-b border-ink/10">
                <th scope="row" className="py-1.5 text-left font-normal text-ink/70">
                  {t.other}
                </th>
                <td className="py-1.5 text-right tabular-nums">{other} m²</td>
              </tr>
              <tr className="border-b border-ink/10">
                <th scope="row" className="py-1.5 text-left font-normal text-ink/70">
                  {t.balcony}
                </th>
                <td className="py-1.5 text-right tabular-nums">{data.balcony} m²</td>
              </tr>
            </tbody>
          </table>
          <dl className="space-y-3">
            {[
              [t.totalNet, `${data.net} m²`],
              [t.totalGross, `${data.gross} m²`],
              [t.from, formatTRY(data.price, lang)],
              [c.print.where, where],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col-reverse border-b border-ink/10 pb-2">
                <dt className={label}>{k}</dt>
                <dd className="font-display text-2xl leading-tight">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <footer className="mt-6 flex items-end justify-between gap-8 border-t border-ink pt-4 text-[9px] leading-relaxed text-ink/60">
          <p>
            <span className="font-medium text-ink">{c.contact.office.title}</span> · {siteConfig.address.street}, {siteConfig.address.city}
            <br />
            {displayPhone(siteConfig.phone)} · {siteConfig.email}
          </p>
          <p className="max-w-[60%] text-right">
            {c.legal.plan} {c.legal.render} {c.legal.concept}
          </p>
        </footer>
      </article>
    </div>
  );
}
