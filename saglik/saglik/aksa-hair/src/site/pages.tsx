import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { BeforeAfter } from "./BeforeAfter";
import { content, type PackageKey, type Texts } from "./content";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>;
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <Container className="pb-6 pt-16 md:pt-24">
      <h1 className="font-display text-5xl font-black tracking-tight md:text-7xl">{title}</h1>
      {lead ? <p className="mt-5 max-w-2xl text-xl text-steel">{lead}</p> : null}
    </Container>
  );
}

// Şematik baş çizimi: önden, üstten, yandan. Gerçek kişi görseli değildir.
function AngleDrawing({ view }: { view: "front" | "top" | "side" }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <rect width="120" height="120" rx="16" fill="#f3f5f7" />
      {view === "front" ? (
        <>
          <ellipse cx="60" cy="62" rx="26" ry="34" fill="#d9f3ea" stroke="#0a7f5f" strokeWidth="2" />
          <path d="M34 50 Q60 18 86 50" stroke="#0a7f5f" strokeWidth="3" fill="none" strokeDasharray="4 4" />
          <circle cx="50" cy="62" r="2.5" fill="#0a7f5f" />
          <circle cx="70" cy="62" r="2.5" fill="#0a7f5f" />
        </>
      ) : null}
      {view === "top" ? (
        <>
          <ellipse cx="60" cy="62" rx="30" ry="34" fill="#d9f3ea" stroke="#0a7f5f" strokeWidth="2" />
          <path d="M54 22 L60 14 L66 22Z" fill="#0a7f5f" />
          <circle cx="60" cy="68" r="12" fill="none" stroke="#0a7f5f" strokeWidth="2.5" strokeDasharray="4 4" />
        </>
      ) : null}
      {view === "side" ? (
        <>
          <path d="M44 34 Q80 24 88 60 Q92 84 66 92 Q46 96 42 76 Q36 52 44 34Z" fill="#d9f3ea" stroke="#0a7f5f" strokeWidth="2" />
          <ellipse cx="62" cy="62" rx="5" ry="9" fill="none" stroke="#0a7f5f" strokeWidth="2" />
          <path d="M50 42 Q70 34 82 52" stroke="#0a7f5f" strokeWidth="3" fill="none" strokeDasharray="4 4" />
        </>
      ) : null}
    </svg>
  );
}

function PhotoGuide({ c }: { c: Texts }) {
  const t = c.photos;
  const wa = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(c.photoMessage)}`;
  return (
    <div>
      <ul className="grid gap-6 md:grid-cols-3">
        {t.angles.map((a, i) => (
          <li key={a.title} className="rounded-3xl bg-mist p-5">
            <div className="aspect-square">
              <AngleDrawing view={a.view} />
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold">
              <span className="text-signal">0{i + 1}</span> {a.title}
            </h3>
            <p className="mt-1 text-steel">{a.text}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-6 flex flex-wrap gap-3 text-sm">
        {t.tips.map((tip) => (
          <li key={tip} className="rounded-full bg-soft px-4 py-2 font-medium text-signal">
            {tip}
          </li>
        ))}
      </ul>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-signal px-8 font-bold text-white hover:bg-ink"
      >
        {t.cta}
      </a>
    </div>
  );
}

function Steps({ t }: { t: Texts["steps"] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {t.items.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[4.5rem_1fr] gap-4 py-8 md:grid-cols-[9rem_1fr_1.4fr] md:items-baseline">
          <span className="font-display text-5xl font-black text-signal md:text-7xl">0{i + 1}</span>
          <h3 className="font-display text-2xl font-bold md:text-3xl">{s.title}</h3>
          <p className="col-start-2 text-lg text-steel md:col-start-3">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

function AssessForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  return (
    <LeadForm
      locale={lang}
      sector={siteConfig.sector}
      kind="değerlendirme"
      title={c.assess.title}
      submitLabel={c.assess.submit}
      labels={dict.form}
      classes={{
        title: "font-display text-3xl font-black",
        label: "block text-sm font-medium",
        input: "mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 text-base focus:border-signal focus:outline-none",
        button: "h-12 w-full rounded-full bg-signal px-6 font-bold text-white hover:bg-ink disabled:opacity-60",
        form: "space-y-4",
      }}
    />
  );
}

function BeforeAfterBlock({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const b = c.beforeAfter;
  return (
    <div className="max-w-2xl">
      {b.items.map((item) => (
        <BeforeAfter
          key={item.title}
          title={item.title}
          before={b.before}
          after={b.after}
          procedureDate={item.procedureDate}
          photoDate={item.photoDate}
          procedureLabel={b.procedureDate}
          photoLabel={b.photoDate}
          placeholder={b.placeholder}
          locale={lang}
        />
      ))}
      <p className="mt-6 text-sm text-steel">{c.legal.disclaimer}</p>
    </div>
  );
}

function PackageCards({ c }: { c: Texts }) {
  const p = c.packages;
  if (!p) return null;
  const keys: PackageKey[] = ["start", "plus"];
  return (
    <div>
      <ul className="grid max-w-3xl gap-6 md:grid-cols-2">
        {keys.map((k) => (
          <li key={k} className={`rounded-3xl p-8 ${k === "plus" ? "bg-ink text-white" : "bg-mist"}`}>
            <h3 className="font-display text-3xl font-black">{p.names[k]}</h3>
            <p className="mt-3 text-xs font-bold uppercase tracking-widest opacity-70">{p.from}</p>
            <p className={`font-display text-3xl font-bold ${k === "plus" ? "text-soft" : "text-signal"}`}>{p.prices[k]}</p>
            <ul className="mt-5 space-y-2">
              {p.includes[k].map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-3xl text-sm italic text-steel">{p.note}</p>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      {/* Hero: solda başlık, sağda değerlendirme formu (en üstte, plan gereği) */}
      <HeroVideo
        // Gerçek klinik videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[84svh]"
        fallbackClassName="bg-mist"
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
        backdrop={
          <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="presentation">
            <rect width="1200" height="700" fill="#f3f5f7" />
            <circle cx="260" cy="560" r="320" fill="#d9f3ea" opacity="0.7" />
            <circle cx="980" cy="120" r="200" fill="#e7edf2" />
            <path d="M0 640 Q300 560 600 620 T1200 590 V700 H0Z" fill="#e1e5ea" />
          </svg>
        }
      >
        <Container className="grid w-full items-center gap-10 py-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-signal">{c.hero.eyebrow}</p>
            <h1 className="font-display text-5xl font-black leading-[1] tracking-tight md:text-7xl">{c.hero.title}</h1>
            <p className="mt-6 max-w-lg text-xl text-steel">{c.hero.text}</p>
          </div>
          <div className="rounded-3xl bg-paper p-7 shadow-xl ring-1 ring-line">
            <p className="mb-4 text-steel">{c.assess.lead}</p>
            <AssessForm ctx={ctx} />
          </div>
        </Container>
      </HeroVideo>

      <Container className="py-24">
        <h2 className="mb-10 font-display text-4xl font-black tracking-tight md:text-5xl">{c.steps.title}</h2>
        <Steps t={c.steps} />
      </Container>

      <div className="bg-mist py-24">
        <Container>
          <h2 className="font-display text-4xl font-black tracking-tight md:text-5xl">{c.photos.title}</h2>
          <p className="mb-10 mt-4 max-w-2xl text-xl text-steel">{c.photos.lead}</p>
          <PhotoGuide c={c} />
        </Container>
      </div>

      <Container className="py-24">
        <h2 className="mb-4 font-display text-4xl font-black tracking-tight md:text-5xl">{c.beforeAfter.title}</h2>
        <p className="mb-10 max-w-2xl text-xl text-steel">{c.beforeAfter.lead}</p>
        <BeforeAfterBlock ctx={ctx} />
      </Container>

      <Container className="pb-4">
        <MapBlock site={siteConfig} labels={dict.map} />
        <p className="mt-10">
          <Link href={`/${lang}/nasil-calisir`} className="font-bold text-signal underline underline-offset-4">
            {c.steps.title} →
          </Link>
        </p>
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "nasil-calisir",
    title: (c) => c.steps.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.steps.title} lead={c.steps.lead} />
        <Container className="space-y-20 py-12">
          <Steps t={c.steps} />
          <div>
            <h2 className="font-display text-4xl font-black tracking-tight">{c.photos.title}</h2>
            <p className="mb-8 mt-3 max-w-2xl text-lg text-steel">{c.photos.lead}</p>
            <PhotoGuide c={c} />
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "once-sonra",
    title: (c) => c.beforeAfter.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.beforeAfter.title} lead={ctx.c.beforeAfter.lead} />
        <Container className="py-12">
          <BeforeAfterBlock ctx={ctx} />
        </Container>
      </>
    ),
  },
  {
    slug: "paketler",
    only: ["en"],
    title: (c) => c.packages?.title ?? "",
    render: ({ c }) => (
      <>
        <PageTop title={c.packages?.title ?? ""} lead={c.packages?.lead} />
        <Container className="py-12">
          <PackageCards c={c} />
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.contact.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
        <Container className="grid gap-14 py-12 md:grid-cols-2">
          <div className="rounded-3xl bg-mist p-7">
            <AssessForm ctx={ctx} />
          </div>
          <MapBlock site={siteConfig} labels={ctx.dict.map} />
        </Container>
      </>
    ),
  },
]);
