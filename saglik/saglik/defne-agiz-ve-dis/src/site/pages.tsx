import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { ToothIcon } from "./Chrome";
import { content, type Texts } from "./content";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>;
}

function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-3xl font-bold text-clay-dark md:text-4xl">{title}</h2>
      {lead ? <p className="mt-3 text-lg">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="bg-sand">
      <Container className="py-14 md:py-20">
        <h1 className="font-display text-4xl font-bold text-clay-dark md:text-6xl">{title}</h1>
        {lead ? <p className="mt-4 max-w-2xl text-xl">{lead}</p> : null}
      </Container>
    </div>
  );
}

function Button({ href, children, ghost = false }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center rounded-full px-8 text-lg font-bold transition ${
        ghost ? "border-2 border-bark/50 hover:bg-bark hover:text-cream" : "bg-clay text-cream hover:bg-clay-dark"
      }`}
    >
      {children}
    </Link>
  );
}

function ServiceGrid({ t }: { t: Texts["services"] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {t.items.map((s, i) => (
        <li key={s.title} className="rounded-3xl bg-cream p-6 shadow-sm ring-1 ring-bark/10">
          <span aria-hidden="true" className={`flex h-12 w-12 items-center justify-center rounded-2xl ${i % 2 ? "bg-sand text-clay" : "bg-olive/15 text-olive"}`}>
            <ToothIcon className="h-7 w-7" />
          </span>
          <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
          <p className="mt-2 text-bark/80">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

function TeamGrid({ t }: { t: Texts["team"] }) {
  const initials = (name: string) =>
    name
      .replace(/^Dt\.?\s*/i, "")
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("");
  return (
    <div>
      <ul className="grid gap-6 md:grid-cols-3">
        {t.members.map((m) => (
          <li key={m.name} className="rounded-3xl bg-cream p-6 text-center shadow-sm ring-1 ring-bark/10">
            {/* Fotoğraf yerine baş harfler: yapay zekâ ile sahte kişi görseli yapılmaz. */}
            <div aria-hidden="true" className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-sand font-display text-3xl font-bold text-clay">
              {initials(m.name)}
            </div>
            <h3 className="mt-4 font-display text-xl font-bold">{m.name}</h3>
            <p className="text-sm font-bold uppercase tracking-wider text-olive">{m.role}</p>
            <p className="mt-2 text-bark/80">{m.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm italic text-bark/70">{t.note}</p>
    </div>
  );
}

function Guide({ t }: { t: Texts["guide"] }) {
  return (
    <div className="divide-y divide-bark/15 border-y border-bark/15">
      {t.items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold">
            {f.q}
            <span aria-hidden="true" className="text-3xl text-clay transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl text-lg text-bark/85">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function ContactForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const t = c.contact;
  return (
    <LeadForm
      locale={lang}
      sector={siteConfig.sector}
      kind="randevu"
      title={t.formTitle}
      submitLabel={t.submit}
      labels={dict.form}
      extra={[
        { name: "randevu nedeni", label: t.reason, type: "select", options: t.reasons },
        { name: "uygun gün", label: t.day, type: "date" },
      ]}
      classes={{
        title: "font-display text-3xl font-bold text-clay-dark",
        label: "block text-base font-bold",
        input: "mt-1 w-full rounded-2xl border-2 border-bark/25 bg-cream px-4 py-3 text-lg focus:border-clay",
        button: "h-14 w-full rounded-full bg-clay px-6 text-lg font-bold text-cream hover:bg-clay-dark disabled:opacity-60",
        form: "space-y-5",
      }}
    />
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <Container className="pt-6">
        <HeroVideo
          // Gerçek klinik videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
          //                                mobileSrc="/video/acilis-9x16.mp4"
          className="rounded-[2.5rem]"
          heightClassName="min-h-[66svh]"
          fallbackClassName="bg-sand"
          aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
          backdrop={
            // Yazı kartı solda duruyor; sahnenin tamamı sağda (x > 780) ve sağa yaslı (xMax),
            // böylece bilgisayarda kanepe ve bitki kartın arkasına girmez.
            <svg viewBox="0 0 1200 700" preserveAspectRatio="xMaxYMid slice" className="h-full w-full" role="presentation">
              <rect width="1200" height="700" fill="#ecdfc6" />
              <rect y="470" width="1200" height="230" fill="#c9a77c" />
              {/* Pencere, önünde kanepe, yanında bitki: sıcak bir resepsiyon */}
              <rect x="885" y="85" width="230" height="230" rx="16" fill="#fff6e0" stroke="#a8553a" strokeWidth="8" />
              <line x1="1000" y1="85" x2="1000" y2="315" stroke="#a8553a" strokeWidth="6" />
              <line x1="885" y1="200" x2="1115" y2="200" stroke="#a8553a" strokeWidth="6" />
              <rect x="870" y="400" width="270" height="70" rx="20" fill="#a8553a" />
              <rect x="870" y="360" width="270" height="60" rx="26" fill="#bc6a4c" />
              <rect x="856" y="382" width="38" height="88" rx="18" fill="#a8553a" />
              <rect x="1116" y="382" width="38" height="88" rx="18" fill="#a8553a" />
              <path d="M820 470 q-50 -130 10 -230 q60 90 10 230z" fill="#5f6e36" />
              <path d="M855 470 q10 -150 90 -190 q-10 120 -90 190z" fill="#738444" />
              <rect x="790" y="470" width="100" height="70" rx="12" fill="#a8553a" />
            </svg>
          }
        >
          <div className="w-full p-4 md:p-8">
            {/* Telefonda ve tablette kart sahnenin önüne biniyor: orada tam opak, arkası görünmesin. */}
            <div className="max-w-xl rounded-[2rem] bg-cream p-7 shadow-xl lg:bg-cream/95">
              <p className="text-sm font-bold uppercase tracking-wider text-olive">{c.hero.eyebrow}</p>
              <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-clay-dark md:text-5xl">{c.hero.title}</h1>
              <p className="mt-3 text-lg text-bark/85">{c.hero.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`/${lang}/iletisim`}>{c.hero.cta}</Button>
                <Button href={`/${lang}/hizmetler`} ghost>
                  {c.hero.secondary}
                </Button>
              </div>
            </div>
          </div>
        </HeroVideo>
      </Container>

      <Container className="pt-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-3xl bg-olive/15 px-6 py-5">
          <span className="font-display text-xl font-bold text-olive">{c.open.title}</span>
          <span className="font-semibold">{c.open.today}</span>
          <span className="text-bark/75">{c.open.note}</span>
        </div>
      </Container>

      <Container className="py-24">
        <Heading title={c.services.title} lead={c.services.lead} />
        <ServiceGrid t={c.services} />
      </Container>

      <div className="bg-sand/70 py-24">
        <Container>
          <Heading title={c.team.title} lead={c.team.lead} />
          <TeamGrid t={c.team} />
        </Container>
      </div>

      <Container className="grid gap-14 py-24 md:grid-cols-2">
        <ContactForm ctx={ctx} />
        <MapBlock site={siteConfig} labels={dict.map} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "hizmetler",
    title: (c) => c.services.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.services.title} lead={c.services.lead} />
        <Container className="py-14">
          <ServiceGrid t={c.services} />
          <p className="mt-8 max-w-2xl text-sm text-bark/75">{c.legal.disclaimer}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "ekibimiz",
    title: (c) => c.team.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.team.title} lead={c.team.lead} />
        <Container className="py-14">
          <TeamGrid t={c.team} />
        </Container>
      </>
    ),
  },
  {
    slug: "hasta-rehberi",
    title: (c) => c.guide.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.guide.title} lead={c.guide.lead} />
        <Container className="max-w-3xl py-14">
          <Guide t={c.guide} />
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
        <Container className="grid gap-14 py-14 md:grid-cols-2">
          <ContactForm ctx={ctx} />
          <MapBlock site={siteConfig} labels={ctx.dict.map} />
        </Container>
      </>
    ),
  },
]);
