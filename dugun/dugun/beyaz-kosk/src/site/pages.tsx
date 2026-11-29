import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { AvailabilityCalendar } from "./AvailabilityCalendar";
import { content, formatTRY, halls, pricePdf, type HallKey, type Texts } from "./content";

type Ctx = PageCtx<Texts>;

// Gerçek video ve fotoğraflar gelene kadar yer tutan çizim: avizeli, uzun pencereli salon.
function Chandelier({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1="0" y1="-120" x2="0" y2="0" stroke="#a8864a" strokeWidth="2" />
      <path d="M-50 0 Q0 40 50 0Z" fill="#a8864a" opacity="0.8" />
      {[-40, -20, 0, 20, 40].map((dx) => (
        <g key={dx}>
          <line x1={dx} y1="4" x2={dx} y2="26" stroke="#c9b27a" strokeWidth="2" />
          <circle cx={dx} cy="30" r="5" fill="#fff3cf" />
          <circle cx={dx} cy="30" r="14" fill="#fff3cf" opacity="0.3" />
        </g>
      ))}
    </g>
  );
}

function HallScene() {
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="presentation">
      <defs>
        <linearGradient id="bk-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#faf8f3" />
          <stop offset="1" stopColor="#efe9dd" />
        </linearGradient>
        <linearGradient id="bk-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bcd3e8" />
          <stop offset="1" stopColor="#7ea5cb" />
        </linearGradient>
      </defs>
      <rect width="1440" height="760" fill="url(#bk-wall)" />
      {/* Uzun pencereler ve boğaz manzarası */}
      {[170, 480, 790, 1100].map((x) => (
        <g key={x}>
          <path d={`M${x} 620 V240 Q${x} 150 ${x + 85} 150 Q${x + 170} 150 ${x + 170} 240 V620Z`} fill="url(#bk-water)" stroke="#a8864a" strokeWidth="5" />
          <line x1={x + 85} y1="150" x2={x + 85} y2="620" stroke="#a8864a" strokeWidth="3" />
          <rect x={x} y="470" width="170" height="150" fill="#7ea5cb" opacity="0.6" />
        </g>
      ))}
      <rect y="620" width="1440" height="140" fill="#e6dfd0" />
      {/* Uzun masa */}
      <rect x="260" y="660" width="920" height="14" fill="#fff" />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={320 + i * 90} cy="650" r="8" fill="#a8864a" opacity="0.7" />
      ))}
      <Chandelier x={420} y={140} />
      <Chandelier x={720} y={110} s={1.25} />
      <Chandelier x={1020} y={140} />
    </svg>
  );
}

function HallTile({ variant, className = "" }: { variant: HallKey; className?: string }) {
  const tone = { glass: ["#e8eef5", "#bcd3e8"], garden: ["#e6efe3", "#bcd3e8"], crystal: ["#faf8f3", "#e6dfd0"] }[variant];
  const id = `bk-h-${variant}`;
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={tone[0]} />
            <stop offset="1" stopColor={tone[1]} />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id})`} />
        {variant === "glass" ? (
          <>
            {[60, 160, 260].map((x) => (
              <path key={x} d={`M${x} 250 V110 Q${x} 60 ${x + 40} 60 Q${x + 80} 60 ${x + 80} 110 V250Z`} fill="#9bbbd8" stroke="#a8864a" strokeWidth="3" />
            ))}
            <Chandelier x={200} y={90} s={0.5} />
          </>
        ) : null}
        {variant === "garden" ? (
          <>
            <rect y="170" width="400" height="130" fill="#9bbbd8" />
            <rect y="230" width="400" height="70" fill="#d6e5cd" />
            {[70, 170, 270, 340].map((x) => (
              <circle key={x} cx={x} cy="228" r="22" fill="#8fb386" />
            ))}
          </>
        ) : null}
        {variant === "crystal" ? (
          <>
            <Chandelier x={200} y={120} s={0.9} />
            <rect y="230" width="400" height="70" fill="#e6dfd0" />
          </>
        ) : null}
      </svg>
    </div>
  );
}

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-5xl px-4 lg:px-10 ${className}`}>{children}</div>;
}

function Heading({ title, lead, center = false }: { title: string; lead?: string; center?: boolean }) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 className="font-display text-4xl font-light italic md:text-5xl">{title}</h2>
      <div aria-hidden="true" className={`mt-4 h-px w-16 bg-gold ${center ? "mx-auto" : ""}`} />
      {lead ? <p className="mt-5 text-lg text-slate">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="border-b border-gold/30 bg-ivory">
      <Container className="py-16 text-center md:py-24">
        <h1 className="font-display text-5xl font-light italic md:text-7xl">{title}</h1>
        <div aria-hidden="true" className="mx-auto mt-5 h-px w-20 bg-gold" />
        {lead ? <p className="mx-auto mt-5 max-w-2xl text-lg text-slate">{lead}</p> : null}
      </Container>
    </div>
  );
}

function HallList({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.halls;
  return (
    <ul className="space-y-16">
      {halls.map((h, i) => (
        <li key={h.key} className="grid items-center gap-8 md:grid-cols-2">
          <HallTile variant={h.key} className={`aspect-[4/3] ${i % 2 ? "md:order-2" : ""}`} />
          <div className="text-center md:text-left">
            <h3 className="font-display text-3xl font-light italic">{t.names[h.key].name}</h3>
            <p className="mt-3 text-slate">{t.names[h.key].text}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.25em] text-slate">
              {t.capacity}: {h.capacity} {t.guests}
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.25em] text-slate">{t.from}</p>
            <p className="font-display text-3xl font-light">{formatTRY(h.perGuest, lang)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function MenuFlow({ c }: { c: Texts }) {
  return (
    <ol className="grid gap-px bg-gold/40 md:grid-cols-3">
      {c.menus.items.map((m, i) => (
        <li key={m.title} className="bg-ivory p-8 text-center">
          <span className="font-display text-3xl font-light italic text-gold">{["I", "II", "III"][i]}</span>
          <h3 className="mt-2 font-display text-2xl italic">{m.title}</h3>
          <ul className="mt-4 space-y-1 text-slate">
            {m.courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function DownloadCard({ c }: { c: Texts }) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border border-gold/50 bg-white p-8">
      <p className="max-w-md text-slate">{c.menus.downloadText}</p>
      <a href={pricePdf} download className="inline-flex h-12 items-center bg-navy px-8 text-xs uppercase tracking-[0.25em] text-ivory hover:bg-gold">
        {c.menus.download}
      </a>
    </div>
  );
}

function VisitForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const v = c.contact;
  return (
    <div>
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="gezi randevusu"
        title={v.formTitle}
        submitLabel={v.submit}
        labels={dict.form}
        extra={[
          { name: "gezi tarihi", label: v.date, type: "date", required: true },
          { name: "saat", label: v.time, type: "select", options: v.times, required: true },
          { name: "düğün tarihi", label: v.weddingDate, type: "date" },
          { name: "davetli sayısı", label: v.guests, type: "number", min: 20, max: 300 },
        ]}
        classes={{
          title: "font-display text-3xl font-light italic",
          label: "block text-xs uppercase tracking-[0.2em] text-slate",
          input: "mt-1 w-full border-0 border-b border-navy/40 bg-transparent px-0 py-3 text-base normal-case tracking-normal focus:border-gold focus:outline-none",
          button: "h-12 w-full bg-navy px-6 text-xs uppercase tracking-[0.25em] text-ivory hover:bg-gold disabled:opacity-60",
          form: "space-y-6",
        }}
      />
      <p className="mt-4 text-sm text-slate">{v.note}</p>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek salon videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                               mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[88svh]"
        fallbackClassName="bg-ivory"
        backdrop={<HallScene />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-white via-white/45 to-transparent" />
        <Container className="w-full pb-20 text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-slate">{c.hero.eyebrow}</p>
          <h1 className="mx-auto max-w-3xl font-display text-5xl font-light italic leading-[1.05] md:text-7xl">{c.hero.title}</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate">{c.hero.text}</p>
          <div className="mt-9">
            <Link
              href={`/${lang}/iletisim`}
              className="inline-flex h-12 items-center bg-navy px-9 text-xs uppercase tracking-[0.25em] text-ivory hover:bg-gold"
            >
              {c.hero.cta}
            </Link>
          </div>
        </Container>
      </HeroVideo>

      <Container className="py-16">
        <dl className="grid grid-cols-3 divide-x divide-gold/40 text-center">
          {c.facts.map((f) => (
            <div key={f.label} className="px-3 py-4">
              <dd className="font-display text-4xl font-light italic">{f.value}</dd>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-slate">{f.label}</dt>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="py-12">
        <Heading title={c.halls.title} lead={c.halls.lead} center />
        <HallList ctx={ctx} />
        <p className="mt-10 text-center text-sm text-slate">{c.halls.note}</p>
      </Container>

      <Container className="py-16">
        <Heading title={c.menus.title} lead={c.menus.lead} center />
        <MenuFlow c={c} />
        <DownloadCard c={c} />
      </Container>

      <Container className="py-16">
        <Heading title={c.calendar.title} lead={c.calendar.lead} center />
        <AvailabilityCalendar t={c.calendar} lang={lang} />
      </Container>

      <Container className="grid gap-14 pb-4 md:grid-cols-2">
        <VisitForm ctx={ctx} />
        <MapBlock site={siteConfig} labels={dict.map} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "salonlar",
    title: (c) => c.halls.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.halls.title} lead={ctx.c.halls.lead} />
        <Container className="py-16">
          <HallList ctx={ctx} />
          <p className="mt-12 text-center text-sm text-slate">{ctx.c.halls.note}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "paketler",
    title: (c) => c.menus.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.menus.title} lead={c.menus.lead} />
        <Container className="py-16">
          <MenuFlow c={c} />
          <DownloadCard c={c} />
        </Container>
      </>
    ),
  },
  {
    slug: "takvim",
    title: (c) => c.calendar.title,
    render: ({ lang, c }) => (
      <>
        <PageTop title={c.calendar.title} lead={c.calendar.lead} />
        <Container className="py-16">
          <AvailabilityCalendar t={c.calendar} lang={lang} />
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
        <Container className="grid gap-14 py-16 md:grid-cols-2">
          <VisitForm ctx={ctx} />
          <MapBlock site={siteConfig} labels={ctx.dict.map} />
        </Container>
      </>
    ),
  },
]);
