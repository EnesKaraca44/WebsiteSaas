import type { ReactNode } from "react";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, features, groupKeys, licenses, type Texts } from "./content";
import { FIELD, FillLink, OfficeChip, PreRegForm, Quiz, TermBoard } from "./Live";
import { Photo } from "./Photo";
import { fill, Icon, Plate, TrafficLight } from "./ui";

// TEK SAYFA. Sıra, ehliyet almak isteyen birinin aklındaki sorulara göre:
// Hangi ehliyet? → Süreç nasıl işliyor? → Ne zaman başlarım? → Sınava hazır mıyım? → Neden burası? → Belgeler, sorular → Ön kayıt.

type Ctx = PageCtx<Texts>;

const waHref = (message: string) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
const directionsHref = siteConfig.geo
  ? `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.geo.lat},${siteConfig.geo.lng}`
  : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.address.street)}`;
const phoneLabel = siteConfig.phone.replace(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/, "0$1 $2 $3 $4");

// ---------- Ortak parçalar ----------

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 md:px-8 ${className}`}>{children}</div>;
}

function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[13px] font-semibold uppercase tracking-[0.22em] ${light ? "text-lane" : "text-mute"}`}>
      <span aria-hidden="true" className="flex gap-1">
        <span className="h-1 w-4 bg-lane" />
        <span className="h-1 w-4 bg-lane" />
      </span>
      {children}
    </p>
  );
}

function Heading({ kicker, title, lead, light = false, className = "" }: { kicker: string; title: string; lead?: string; light?: boolean; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <Kicker light={light}>{kicker}</Kicker>
      <h2 className="mt-4 font-display text-[2.9rem] font-bold uppercase leading-[0.92] tracking-tight text-balance md:text-[4.25rem]">{title}</h2>
      {lead ? <p className={`mt-5 text-lg leading-relaxed md:text-xl ${light ? "text-white/70" : "text-mute"}`}>{lead}</p> : null}
    </div>
  );
}

function Button({ href, children, variant = "lane" }: { href: string; children: ReactNode; variant?: "lane" | "ghost" | "ink" }) {
  const style = {
    lane: "bg-lane text-ink hover:bg-white",
    ghost: "border-2 border-white/25 text-white hover:border-white",
    ink: "bg-ink text-white hover:bg-road",
  }[variant];
  return (
    <a href={href} className={`inline-flex h-14 items-center gap-2.5 rounded-full px-7 text-[17px] font-bold transition ${style}`}>
      {children}
    </a>
  );
}

// Başlıktaki son kelime sarı, altında kesik şerit
function LaneWord({ text }: { text: string }) {
  const words = text.split(" ");
  const last = words.pop();
  return (
    <>
      {words.join(" ")}{" "}
      <span className="relative inline-block whitespace-nowrap text-lane">
        {last}
        <span aria-hidden="true" className="lane-line absolute -bottom-1 left-0 right-0 text-lane md:-bottom-2" />
      </span>
    </>
  );
}

// Ehliyet sınıfı rozeti: AB ehliyetindeki sınıf simgeleri gibi koyu kare, sarı harf
function ClassBadge({ code, auto }: { code: string; auto?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3 py-1.5 shadow-lg ring-1 ring-white/20">
      <span className="font-mono text-2xl font-semibold leading-none text-lane">{code}</span>
      {auto ? <span className="rounded bg-lane px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-ink">{auto}</span> : null}
    </span>
  );
}

// ---------- Bölümler ----------

function Hero({ c }: { c: Texts }) {
  return (
    <section className="asphalt relative overflow-hidden text-white">
      {/* Perspektifte akan yol: fotoğraf sütununun altından ufka uzanır, fotoğraf yolun ucunda durur */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="mx-auto grid h-full max-w-7xl grid-rows-[100%] px-5 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          <div className="hidden lg:block" />
          <div
            className="relative flex h-full min-h-0 items-end justify-center overflow-visible"
            style={{ maskImage: "linear-gradient(to top, black 35%, transparent 85%)", WebkitMaskImage: "linear-gradient(to top, black 35%, transparent 85%)" }}
          >
            <div className="road-3d relative h-[1500px] w-[34rem] shrink-0 opacity-80 md:w-[46rem]" />
          </div>
        </div>
      </div>

      <Container className="relative grid items-center gap-14 pb-16 pt-10 md:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-24">
        <div>
          <OfficeChip t={c.office} className="rounded-full bg-white/[0.06] px-4 text-sm font-medium text-white/85 ring-1 ring-white/10" />
          <p className="mt-7 font-mono text-[13px] font-semibold uppercase tracking-[0.16em] text-lane sm:tracking-[0.22em]">{c.hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-[clamp(3.6rem,9vw,7.4rem)] font-bold uppercase leading-[0.86] tracking-tight">
            <LaneWord text={c.hero.title} />
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/75 md:text-xl">{c.hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#on-kayit">
              {c.hero.cta} <Icon name="arrow" className="h-5 w-5" />
            </Button>
            <Button href="#deneme" variant="ghost">
              {c.hero.secondary}
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/15 sm:aspect-square lg:aspect-[4/5]">
            <Photo name="ders" alt={c.photos.ders} priority sizes="(min-width: 1024px) 40vw, 100vw" position="45% 50%" />
            <div className="absolute inset-0 bg-gradient-to-t from-asphalt/60 via-transparent to-transparent" />
          </div>
          <div className="absolute -right-2 top-6 flex items-center gap-3 rounded-2xl bg-asphalt/90 p-3 pr-5 shadow-2xl ring-1 ring-white/10 backdrop-blur md:-right-6">
            <TrafficLight />
            <div>
              <p className="font-display text-2xl font-bold uppercase leading-none text-go">{c.hero.light}</p>
              <p className="mt-1 max-w-[11rem] text-sm leading-snug text-white/75">{c.hero.lightSub}</p>
            </div>
          </div>
          <Plate text="35 ŞRT 01" className="absolute -bottom-5 left-5 -rotate-3 md:-left-6" />
        </div>
      </Container>

      <div className="relative border-t border-white/10 bg-asphalt/60 backdrop-blur-sm">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {c.hero.facts.map((f, i) => (
              <div key={f.label} className={`flex flex-col-reverse py-6 ${i % 2 ? "border-l border-white/10 pl-5" : "pr-5"} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-5" : ""}`}>
                <dt className="mt-1 text-sm text-white/60">{f.label}</dt>
                <dd className="flex items-center gap-2.5 font-display text-[1.7rem] font-bold uppercase leading-none tracking-wide md:text-[2.1rem]">
                  <span aria-hidden="true" className="h-2.5 w-5 shrink-0 rounded-sm bg-lane" />
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}

function Licenses({ c }: { c: Texts }) {
  const t = c.licensesSection;
  return (
    <section id="ehliyetler" className="bg-concrete py-20 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading kicker={t.kicker} title={t.title} lead={t.lead} />
          <p className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-mute ring-1 ring-ink/10">
            <Icon name="phone" className="h-4 w-4 text-ink" />
            {t.others}
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {licenses.map((l) => {
            const n = c.licenseNames[l.key];
            return (
              <article key={l.key} className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,22,27,0.5)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-chalk">
                  <Photo name={l.photo} alt={c.photos[l.photo]} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" position={l.position} className="transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4">
                    <ClassBadge code={l.code} auto={l.key === "bOto" ? t.auto : undefined} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-mute">
                    {n.tag} · {fill(t.age, { n: l.minAge })}
                  </p>
                  <h3 className="mt-2 font-display text-[2rem] font-bold uppercase leading-none">{n.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-mute">{n.text}</p>
                  <ul className="mt-5 space-y-2 border-t border-dashed border-ink/15 pt-5 text-[15px]">
                    {n.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-go" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <FillLink
                    values={{ [FIELD.license]: n.option }}
                    className="mt-6 inline-flex h-12 items-center justify-between rounded-full bg-ink pl-5 pr-2 font-bold text-white transition group-hover:bg-lane group-hover:text-ink"
                  >
                    {t.cta}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 group-hover:bg-ink/10">
                      <Icon name="arrow" className="h-4 w-4" />
                    </span>
                  </FillLink>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function RoadSteps({ c }: { c: Texts }) {
  const t = c.road;
  const last = t.steps.length - 1;
  return (
    <section id="surec" className="bg-white py-20 md:py-28">
      <Container>
        <Heading kicker={t.kicker} title={t.title} lead={t.lead} />
        <ol className="relative mt-14 grid gap-y-9 lg:mt-20 lg:grid-cols-6 lg:gap-x-6">
          {/* Yol: telefonda dikey, geniş ekranda yatay. Duraklar yolun üstünde. */}
          <li aria-hidden="true" className="absolute bottom-4 left-0 top-4 w-14 rounded-full bg-asphalt lg:bottom-auto lg:left-0 lg:right-0 lg:top-0 lg:h-14 lg:w-auto">
            <span className="absolute bottom-6 left-1/2 top-6 w-[3px] -translate-x-1/2 bg-[linear-gradient(#fff_0_55%,transparent_55%_100%)] bg-[length:3px_22px] lg:bottom-auto lg:left-8 lg:right-8 lg:top-1/2 lg:h-[3px] lg:w-auto lg:-translate-y-1/2 lg:translate-x-0 lg:bg-[linear-gradient(90deg,#fff_0_55%,transparent_55%_100%)] lg:bg-[length:22px_3px]" />
          </li>
          {t.steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-6 lg:block">
              <span className="flex w-14 shrink-0 justify-center lg:w-auto lg:justify-start lg:pl-1.5">
                <span
                  className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full font-mono text-base font-semibold ring-4 ring-asphalt lg:mt-1.5 ${
                    i === last ? "bg-go text-white" : "bg-lane text-ink"
                  }`}
                >
                  {i === last ? <Icon name="flag" className="h-5 w-5" /> : String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <div className="pt-1 lg:mt-7 lg:pt-0">
                <h3 className="font-display text-[1.65rem] font-bold uppercase leading-none tracking-wide">{s.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-mute">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-14 flex items-center gap-3 rounded-2xl bg-concrete px-5 py-4 text-[15px] font-semibold md:inline-flex">
          <Icon name="clock" className="h-5 w-5 shrink-0" />
          {t.note}
        </p>
      </Container>
    </section>
  );
}

function Terms({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.terms;
  return (
    <section id="donemler" className="asphalt relative overflow-hidden py-20 text-white md:py-28">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <Heading kicker={t.kicker} title={t.title} lead={t.lead} light />
          <ul className="grid gap-2 text-sm text-white/75 sm:grid-cols-3 lg:grid-cols-1">
            {groupKeys.map((g) => (
              <li key={g} className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-2.5 ring-1 ring-white/10">
                <Icon name="calendar" className="h-4 w-4 text-lane" />
                <span>
                  <strong className="font-semibold text-white">{c.groupNames[g].name}</strong> · <span className="font-mono text-[13px]">{c.groupNames[g].days} {c.groupNames[g].time}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12">
          <TermBoard lang={lang} t={t} groupNames={c.groupNames} />
        </div>
      </Container>
    </section>
  );
}

function PracticeTest({ c }: { c: Texts }) {
  const t = c.quiz;
  return (
    <section id="deneme" className="bg-concrete py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <Heading kicker={t.kicker} title={t.title} lead={t.lead} />
          <div className="relative mt-10 overflow-hidden rounded-3xl">
            <div className="relative aspect-[16/10]">
              <Photo name="test-kagidi" alt={c.photos["test-kagidi"]} sizes="(min-width: 1024px) 40vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/70 to-asphalt/10" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <h3 className="font-display text-2xl font-bold uppercase">{t.asideTitle}</h3>
              <ul className="mt-3 grid gap-1.5 text-[15px] text-white/85 sm:grid-cols-2">
                {t.aside.map((a) => (
                  <li key={a} className="flex gap-2">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-lane" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="lg:pt-6">
          <Quiz t={t} />
        </div>
      </Container>
    </section>
  );
}

function Why({ c }: { c: Texts }) {
  const t = c.why;
  const spans = ["md:col-span-2", "", "", "", "", "md:col-span-2"];
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <Heading kicker={t.kicker} title={t.title} lead={t.lead} />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const item = t.items[i];
            return (
              <article key={item.title} className={`group relative flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-3xl bg-asphalt p-6 text-white md:min-h-[22rem] ${spans[i]}`}>
                <Photo name={f.photo} alt={c.photos[f.photo]} sizes={spans[i] ? "(min-width: 1024px) 48vw, (min-width: 768px) 92vw, 100vw" : "(min-width: 1024px) 24vw, (min-width: 768px) 46vw, 100vw"} position={f.position} className="transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/55 to-asphalt/0" />
                <div className="relative">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lane text-ink">
                    <Icon name={f.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-[1.75rem] font-bold uppercase leading-none tracking-wide">{item.title}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-white/80">{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function Faq({ c }: { c: Texts }) {
  const t = c.faq;
  return (
    <section id="sss" className="bg-concrete py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div>
          <Heading kicker={t.kicker} title={t.title} />
          <div className="asphalt mt-10 rounded-3xl p-7 text-white">
            <h3 className="flex items-center gap-3 font-display text-2xl font-bold uppercase">
              <Icon name="doc" className="h-6 w-6 text-lane" />
              {t.docsTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {t.docs.map((d, i) => (
                <li key={d} className="flex items-center gap-4 border-b border-dashed border-white/15 pb-3 last:border-0 last:pb-0">
                  <span className="font-mono text-sm text-lane">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[17px]">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {t.items.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.45rem] font-semibold leading-tight md:text-[1.6rem]">
                {f.q}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-ink/10 transition group-open:rotate-45 group-open:bg-lane">
                  <Icon name="plus" className="h-4 w-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-[17px] leading-relaxed text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Contact({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const t = c.contact;
  const i = c.info;
  return (
    <section id="iletisim" className="asphalt relative overflow-hidden py-20 text-white md:py-28">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <Heading kicker={t.kicker} title={t.title} lead={t.lead} light />
          <OfficeChip t={c.office} className="mt-8 rounded-full bg-white/[0.06] px-4 text-sm font-medium text-white/85 ring-1 ring-white/10" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-fog">{i.phoneTitle}</h3>
              <a href={`tel:${siteConfig.phone}`} className="mt-2 block font-display text-[2.1rem] font-bold tabular-nums tracking-wide hover:text-lane">
                {phoneLabel}
              </a>
              <a href={waHref(c.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 font-semibold text-go hover:underline">
                {i.whatsapp} ↗
              </a>
            </div>
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-fog">{i.addressTitle}</h3>
              <address className="mt-2 text-lg not-italic leading-snug">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city}
              </address>
              <p className="mt-1 text-sm text-fog">{i.transport}</p>
              <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex h-10 items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-semibold hover:border-white">
                <Icon name="pin" className="h-4 w-4 text-lane" />
                {i.directions}
              </a>
            </div>
          </div>
          <div className="mt-10">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-fog">{i.hoursTitle}</h3>
            <dl className="mt-3 divide-y divide-dashed divide-white/15 border-y border-dashed border-white/15">
              {i.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-6 py-3 text-[17px]">
                  <dt className="text-white/75">{h.day}</dt>
                  <dd className="font-semibold tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div id="on-kayit" className="scroll-mt-32">
          <PreRegForm
            lang={lang}
            sector={siteConfig.sector}
            labels={dict.form}
            t={t}
            licenseOptions={licenses.map((l) => c.licenseNames[l.key].option)}
            groupOptions={groupKeys.map((g) => c.groupNames[g].name)}
          />
        </div>
      </Container>
    </section>
  );
}

// ---------- Ana sayfa ----------

function home(ctx: Ctx) {
  const { c } = ctx;
  return (
    <>
      <Hero c={c} />
      <Licenses c={c} />
      <RoadSteps c={c} />
      <Terms ctx={ctx} />
      <PracticeTest c={c} />
      <Why c={c} />
      <Faq c={c} />
      <Contact ctx={ctx} />
    </>
  );
}

// Tek sayfa: iç sayfa yok, yalnızca /tr ve /en.
export const site = makeSite(content, home, []);
