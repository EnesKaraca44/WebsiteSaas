import type { Locale } from "@/kit/locales";
import { demoHref, formatDate, pct, type Project, type Texts } from "./content";
import { Icon } from "./Icons";
import { Photo } from "./Photo";

// Proje kartı: fotoğraf, durum etiketi, ad, konum, ilerleme ve satış sitesine bağlantı.
// Hook kullanmaz; hem sunucuda hem süzgeçli liste içinde (tarayıcıda) çalışır.
export function ProjectCard({ p, lang, t, tall = false }: { p: Project; lang: Locale; t: Texts["labels"]; tall?: boolean }) {
  const size = `${p.size.value} ${t.unit[p.size.unit]}`;
  const chip =
    p.status === "done" ? "bg-white text-ink" : p.status === "presale" ? "bg-ink text-white" : "bg-signal text-ink";
  const body = (
    <>
      <div className={`zoom relative bg-navy ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
        {p.photo ? <Photo name={p.photo} alt={p.name} sizes="(min-width: 1024px) 33vw, 100vw" /> : null}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
        <span className={`absolute left-4 top-4 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${chip}`}>
          {t.status[p.status]}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-signal">{t.kind[p.kind]}</p>
          <h3 className="mt-1 text-3xl leading-none md:text-4xl">{p.name}</h3>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-white/80">
            <Icon name="pin" className="h-4 w-4" />
            {p.city}
          </p>
        </div>
      </div>
      <div className="border-x border-b border-ink/10 bg-white p-5">
        {p.status !== "done" ? (
          <div className="mb-4">
            <div className="mb-1.5 flex justify-between text-[12px] font-semibold uppercase tracking-[0.12em] text-steel">
              <span>{t.progress}</span>
              <span className="text-ink">{pct(p.progress, lang)}</span>
            </div>
            <div className="h-1.5 bg-concrete">
              <div className="bar-fill h-full bg-signal" style={{ width: `${p.progress}%` }} />
            </div>
          </div>
        ) : null}
        <dl className="grid grid-cols-3 gap-3 text-sm">
          <div className="flex flex-col-reverse">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-steel">{t.size}</dt>
            <dd className="font-semibold">{size}</dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-steel">{t.floors}</dt>
            <dd className="font-semibold">{p.floors ?? "—"}</dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-steel">{t.delivery}</dt>
            <dd className="font-semibold">{formatDate(p.delivery, lang)}</dd>
          </div>
        </dl>
        {p.demo ? (
          <p className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-[14px] font-semibold">
            {t.site}
            <span className="flex h-9 w-9 items-center justify-center bg-ink text-white transition group-hover:bg-signal group-hover:text-ink">
              <Icon name="arrow" className="h-4 w-4 -rotate-45" />
            </span>
          </p>
        ) : null}
      </div>
    </>
  );
  // Devam eden projeler kendi satış sitesine gider (ajans sitesinde /demo/<slug>/<dil>).
  return p.demo ? (
    <a href={demoHref(p.demo, lang)} className="group block" aria-label={`${p.name} — ${t.site}`}>
      {body}
    </a>
  ) : (
    <div className="group">{body}</div>
  );
}
