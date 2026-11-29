import Link from "next/link";
import type { ReactNode } from "react";
import { LeadForm } from "@/kit/components/LeadForm";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { classes, classOption, content, daySlots, schoolHours, weekMenu, type Texts } from "./content";
import { ClassFinder, DayTimeline, NowChip, PrefillFromQuery, TodayMenu, WeekMenu } from "./Live";
import { Photo } from "./Photo";
import { fill, Kite, tones, Wave } from "./ui";

type Ctx = PageCtx<Texts>;

const waHref = (message: string) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
const directionsHref = siteConfig.geo
  ? `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.geo.lat},${siteConfig.geo.lng}`
  : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.address.street)}`;
const phoneLabel = siteConfig.phone.replace(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/, "0$1 $2 $3 $4");

// ---------- Veri yardımcıları ----------

const slotsFor = (c: Texts, withText = true) =>
  daySlots.map((s, i) => ({ ...s, title: c.day.slots[i].title, text: withText ? c.day.slots[i].text : undefined }));

const menuRows = (ctx: Ctx) => weekMenu.map((d) => ({ breakfast: d.breakfast[ctx.lang], lunch: d.lunch[ctx.lang], snack: d.snack[ctx.lang] }));

const menuLabels = (c: Texts) => ({ breakfast: c.menu.breakfast, lunch: c.menu.lunch, snack: c.menu.snack, today: c.menu.today, next: c.menu.next });

const finderClasses = (c: Texts) =>
  classes.map((k) => ({ ...k, ...c.classNames[k.key], option: classOption(c, k.key) }));

// ---------- Ortak parçalar ----------

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>;
}

function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-2 font-hand text-[1.75rem] leading-none ${light ? "text-sun" : "text-coral"}`}>
      <Kite tail={false} className="h-6 w-4 -rotate-12" />
      {children}
    </p>
  );
}

function Heading({ kicker, title, lead, light = false, as = "h2" }: { kicker?: string; title: string; lead?: string; light?: boolean; as?: "h1" | "h2" }) {
  const H = as;
  return (
    <div className="max-w-2xl">
      {kicker ? <Kicker light={light}>{kicker}</Kicker> : null}
      <H className="mt-3 font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-balance md:text-[3.6rem]">{title}</H>
      {lead ? <p className={`mt-4 text-lg leading-relaxed md:text-xl ${light ? "text-white/85" : "text-slate"}`}>{lead}</p> : null}
    </div>
  );
}

function Button({ href, children, variant = "sky" }: { href: string; children: ReactNode; variant?: "sky" | "coral" | "outline" | "light" }) {
  const style = {
    sky: "bg-sky text-white shadow-[0_4px_0_#1f2b45] hover:translate-y-0.5 hover:shadow-[0_2px_0_#1f2b45]",
    coral: "bg-coral text-ink shadow-[0_4px_0_#1f2b45] hover:translate-y-0.5 hover:shadow-[0_2px_0_#1f2b45]",
    outline: "border-2 border-ink bg-paper text-ink hover:bg-ink hover:text-paper",
    light: "bg-paper text-ink shadow-[0_4px_0_#1f2b45] hover:translate-y-0.5 hover:shadow-[0_2px_0_#1f2b45]",
  }[variant];
  return (
    <Link href={href} className={`inline-flex h-14 items-center gap-2 rounded-full px-7 text-base font-extrabold transition ${style}`}>
      {children}
    </Link>
  );
}

function InfoBlock({ c }: { c: Texts }) {
  const t = c.info;
  return (
    <div className="space-y-7">
      <div>
        <h3 className="text-sm font-extrabold uppercase tracking-[0.18em] text-sky">{t.hoursTitle}</h3>
        <dl className="mt-3 divide-y-2 divide-dashed divide-ink/10 border-y-2 border-dashed border-ink/10">
          {t.hours.map((h) => (
            <div key={h.day} className="flex justify-between gap-6 py-3 text-lg">
              <dt>{h.day}</dt>
              <dd className="text-right font-extrabold tabular-nums">{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.18em] text-sky">{t.addressTitle}</h3>
          <address className="mt-2 text-lg not-italic">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
          <p className="mt-1 text-sm text-slate">{t.transport}</p>
          <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex h-10 items-center rounded-full border-2 border-ink/25 px-4 text-sm font-extrabold hover:border-ink">
            {t.directions} ↗
          </a>
        </div>
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.18em] text-sky">{t.phoneTitle}</h3>
          <a href={`tel:${siteConfig.phone}`} className="mt-2 block font-display text-3xl font-semibold tabular-nums hover:text-sky">
            {phoneLabel}
          </a>
          <a href={waHref(c.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-extrabold text-sky underline underline-offset-4">
            {t.whatsapp} ↗
          </a>
        </div>
      </div>
    </div>
  );
}

const formClasses = {
  title: "font-display text-4xl font-semibold",
  label: "block text-base font-extrabold",
  input: "mt-1.5 w-full rounded-2xl border-2 border-ink/15 bg-paper px-4 py-3 text-lg font-normal outline-none transition focus:border-sky",
  button: "h-14 w-full rounded-full bg-sky px-6 text-lg font-extrabold text-white shadow-[0_4px_0_#1f2b45] transition hover:translate-y-0.5 hover:shadow-[0_2px_0_#1f2b45] disabled:opacity-60",
  form: "space-y-5",
  consent: "flex items-start gap-3 text-sm text-slate",
  status: "font-extrabold text-ink",
  chips: "mt-2 flex flex-wrap gap-2",
  chip: "cursor-pointer rounded-full border-2 border-ink/15 bg-paper px-4 py-2 text-base font-bold transition hover:border-ink has-checked:border-ink has-checked:bg-sun",
};

function ContactForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  return (
    <div className="rounded-[2rem] border-2 border-ink bg-white p-6 shadow-[8px_8px_0_#ffc93c] md:p-8">
      <LeadForm locale={lang} sector={siteConfig.sector} kind="mesaj" title={c.contact.formTitle} submitLabel={c.contact.submit} labels={dict.form} classes={formClasses} />
    </div>
  );
}

function TourForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  return (
    <div className="rounded-[2rem] border-2 border-ink bg-white p-6 shadow-[8px_8px_0_#2f5fd0] md:p-8">
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="okul gezisi"
        title={c.tour.title}
        submitLabel={c.tour.submit}
        labels={dict.form}
        extra={[
          { name: "sınıf", label: c.tour.klass, type: "select", options: [...classes.map((k) => classOption(c, k.key)), c.tour.unsure], required: true, wide: true },
          { name: "başlangıç", label: c.tour.start, type: "chips", options: c.tour.startOptions, required: true, defaultValue: c.tour.startOptions[1], wide: true },
          { name: "çocuğun yaşı", label: c.tour.childAge, placeholder: c.tour.childAgePlaceholder },
          { name: "gezi günü", label: c.tour.date, type: "date", min: "today", required: true },
          { name: "saat", label: c.tour.time, type: "chips", options: c.tour.times, required: true, wide: true },
        ]}
        classes={{ ...formClasses, grid: "grid gap-5 sm:grid-cols-2" }}
      />
      <p className="mt-4 flex items-start gap-2 text-sm text-slate">
        <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rotate-45 bg-leaf" />
        {c.tour.privacy}
      </p>
    </div>
  );
}

function Finder({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  return <ClassFinder lang={lang} classes={finderClasses(c)} labels={c.finder} ratio={c.classesSection.ratio} startOptions={c.tour.startOptions} />;
}

// Başlıktaki son kelimenin altına pastel boya çizgisi
function Scribble({ text }: { text: string }) {
  const words = text.split(" ");
  const last = words.pop();
  return (
    <>
      {words.join(" ")}{" "}
      <span className="relative inline-block whitespace-nowrap">
        <span className="relative z-10">{last}</span>
        <svg aria-hidden="true" viewBox="0 0 220 24" preserveAspectRatio="none" className="absolute -bottom-1 left-0 z-0 h-4 w-full text-sun md:h-5">
          <path d="M3 15c40-9 80-11 120-8s65 5 94 0" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
        </svg>
      </span>
    </>
  );
}

function ClassCard({ ctx, k }: { ctx: Ctx; k: (typeof classes)[number] }) {
  const { lang, c } = ctx;
  const t = c.classNames[k.key];
  return (
    <Link href={`/${lang}/siniflar#${k.key}`} className={`group block overflow-hidden rounded-[2rem] border-2 border-ink bg-paper transition hover:-translate-y-1 ${tones[k.tone].shadow}`}>
      <div className="relative aspect-[4/3] bg-cream">
        <Photo name={k.photo} alt={c.photos[k.photo]} sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 100vw" />
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-sm font-extrabold ${tones[k.tone].solid}`}>{t.ages}</span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-3xl font-semibold">{t.name}</h3>
        <p className="mt-1 text-slate">{t.tagline}</p>
        <p className="mt-4 text-sm font-extrabold text-ink/70">{fill(c.classesSection.ratio, { t: k.teachers, n: k.size })}</p>
      </div>
    </Link>
  );
}

// ---------- Ana sayfa ----------

function home(ctx: Ctx) {
  const { lang, c } = ctx;
  return (
    <>
      {/* ---------- Açılış ---------- */}
      <section className="grid-paper relative overflow-hidden">
        <Kite className="kite-float pointer-events-none absolute left-[46%] top-10 hidden h-24 w-16 lg:block" />
        <svg aria-hidden="true" viewBox="0 0 200 300" className="pointer-events-none absolute left-[47.5%] top-28 hidden h-64 w-40 text-ink/25 lg:block">
          <path d="M20 4C10 80 90 120 60 190s40 90 110 106" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 7" />
        </svg>
        <Container className="grid items-center gap-16 pb-16 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-16">
          <div className="relative">
            <NowChip slots={slotsFor(c, false)} hours={schoolHours} labels={c.live} className="rounded-full bg-paper px-4 text-sm font-bold ring-2 ring-ink/10" />
            <p className="mt-7 text-sm font-extrabold uppercase tracking-[0.1em] text-sky sm:tracking-[0.2em]">{c.hero.eyebrow}</p>
            <h1 className="mt-3 font-display text-[clamp(3.3rem,8vw,6.2rem)] font-semibold leading-[0.98] tracking-tight">
              <Scribble text={c.hero.title} />
            </h1>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-slate">{c.hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={`/${lang}/kayit#gezi`} variant="coral">
                {c.hero.cta} →
              </Button>
              <Button href={`/${lang}/siniflar`} variant="outline">
                {c.hero.secondary}
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <div className="relative aspect-[4/5] rotate-[1.5deg] overflow-hidden rounded-[3rem] border-[6px] border-white bg-cream shadow-[8px_8px_0_#2f5fd0] md:shadow-[14px_14px_0_#2f5fd0]">
              <Photo name="sinif" alt={c.photos.sinif} priority sizes="(min-width: 768px) 45vw, 100vw" position="40% 50%" />
            </div>
            <figure className="absolute -bottom-10 -left-4 w-40 -rotate-[8deg] bg-white p-2 pb-3 shadow-[0_18px_40px_-12px_rgba(31,43,69,0.45)] md:-left-12 md:w-52">
              <div className="relative aspect-square overflow-hidden bg-cream">
                <Photo name="boyama" alt={c.photos.boyama} sizes="13rem" />
              </div>
              <figcaption className="mt-2 text-center font-hand text-xl leading-none text-ink/80">{c.workshops.items[0].title} ✿</figcaption>
            </figure>
            <p className="absolute -right-2 -top-7 flex h-32 w-32 rotate-12 items-center justify-center rounded-full bg-sun p-4 text-center font-display text-[15px] font-semibold leading-tight shadow-[0_10px_25px_-10px_rgba(31,43,69,0.5)] ring-4 ring-white md:-right-6 md:h-36 md:w-36 md:text-base">
              {c.hero.sticker}
            </p>
          </div>
        </Container>
        <Container className="pb-14">
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {c.hero.facts.map((f, i) => (
              <div key={f.label} className="flex flex-col-reverse rounded-3xl border-2 border-ink/10 bg-paper p-5">
                <dt className="mt-1 text-sm font-bold text-slate">{f.label}</dt>
                <dd className="flex items-center gap-2 whitespace-nowrap font-display text-[1.45rem] font-semibold tabular-nums sm:text-3xl md:text-4xl">
                  <span aria-hidden="true" className={`h-3 w-3 shrink-0 rotate-45 ${["bg-sky", "bg-sun", "bg-leaf", "bg-coral"][i % 4]}`} />
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ---------- Sınıf bulucu ---------- */}
      <section className="bg-mist">
        <Wave className="text-paper" flip />
        <Container className="py-16 md:py-20">
          <Heading kicker={c.finder.kicker} title={c.finder.title} lead={c.finder.lead} />
          <div className="mt-10">
            <Finder ctx={ctx} />
          </div>
        </Container>
        <Wave className="text-paper" />
      </section>

      {/* ---------- Sınıflar ---------- */}
      <Container className="py-20 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading kicker={c.classesSection.kicker} title={c.classesSection.title} lead={c.classesSection.lead} />
          <Button href={`/${lang}/siniflar`} variant="outline">
            {c.classesSection.more} →
          </Button>
        </div>
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {classes.map((k) => (
            <ClassCard key={k.key} ctx={ctx} k={k} />
          ))}
        </div>
      </Container>

      {/* ---------- Bir günümüz ---------- */}
      <section className="bg-cream">
        <Wave className="text-paper" flip />
        <Container className="grid gap-14 py-16 md:grid-cols-[1fr_1.05fr] md:py-20">
          <div>
            <Heading kicker={c.day.kicker} title={c.day.title} lead={c.day.lead} />
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2.5rem] border-[6px] border-white shadow-[10px_10px_0_#3fa66b]">
              <Photo name="oyun-salonu" alt={c.photos["oyun-salonu"]} sizes="(min-width: 768px) 45vw, 100vw" />
            </div>
            <div className="mt-8 rounded-3xl bg-paper p-6 ring-2 ring-ink/10">
              <h3 className="font-display text-2xl font-semibold">{c.day.pickup.title}</h3>
              <p className="mt-1 text-slate">{c.day.pickup.text}</p>
            </div>
            <div className="mt-8">
              <Button href={`/${lang}/bir-gunumuz`} variant="outline">
                {c.day.more} →
              </Button>
            </div>
          </div>
          <div className="rounded-[2.25rem] bg-paper p-4 ring-2 ring-ink/10 md:p-6">
            <DayTimeline slots={slotsFor(c, false)} hours={schoolHours} labels={c.live} />
          </div>
        </Container>
        <Wave className="text-ink" />
      </section>

      {/* ---------- Bahçe ---------- */}
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-ink">
        <Photo name="orman" alt={c.photos.orman} position="50% 55%" className="-z-20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
        <Container className="pb-16 text-paper">
          <Kite className="kite-float mb-6 h-20 w-14" />
          <p className="max-w-3xl font-display text-4xl font-semibold leading-tight md:text-6xl">“{c.outdoor.quote}”</p>
          <p className="mt-5 max-w-xl text-lg text-paper/85">{c.outdoor.text}</p>
          <p className="mt-6 text-xs text-paper/60">{c.legal.photos}</p>
        </Container>
      </section>

      {/* ---------- Atölyeler ---------- */}
      <Container className="py-20 md:py-24">
        <Heading kicker={c.workshops.kicker} title={c.workshops.title} lead={c.workshops.lead} />
        <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {c.workshops.items.map((w, i) => (
            <li key={w.title} className={`rounded-[2rem] bg-white p-3 pb-6 shadow-[0_20px_40px_-24px_rgba(31,43,69,0.55)] ring-2 ring-ink/5 transition hover:rotate-0 ${i % 2 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]"}`}>
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-cream">
                <Photo name={w.photo} alt={c.photos[w.photo]} sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 100vw" />
              </div>
              <h3 className="mt-5 px-3 font-display text-2xl font-semibold">{w.title}</h3>
              <p className="mt-1 px-3 text-slate">{w.text}</p>
            </li>
          ))}
        </ul>
      </Container>

      {/* ---------- Yemek ---------- */}
      <section className="bg-[#fff1c9]">
        <Wave className="text-paper" flip />
        <Container className="grid items-center gap-12 py-16 md:grid-cols-[1.1fr_1fr] md:py-20">
          <div>
            <Heading kicker={c.menu.kicker} title={c.menu.title} lead={c.menu.lead} />
            <div className="mt-10">
              <TodayMenu days={c.menu.days} rows={menuRows(ctx)} labels={menuLabels(c)} />
            </div>
            <div className="mt-8">
              <Button href={`/${lang}/yemek-listesi`} variant="outline">
                {c.menu.more} →
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] border-[6px] border-white shadow-[12px_12px_0_#ff7a59]">
              <Photo name="yemek" alt={c.photos.yemek} sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
            <ul className="absolute -bottom-6 left-4 right-4 flex flex-wrap justify-center gap-2 md:-left-8 md:right-auto md:justify-start">
              {c.menu.principles.map((p, i) => (
                <li key={p.title} className={`rounded-full border-2 border-ink px-4 py-2 font-extrabold shadow-[3px_3px_0_#1f2b45] ${["bg-leaf", "bg-sun", "bg-coral"][i]}`}>
                  {p.title}
                </li>
              ))}
            </ul>
          </div>
        </Container>
        <Wave className="text-paper" />
      </section>

      {/* ---------- Veliler için ---------- */}
      <Container className="grid gap-14 py-20 md:grid-cols-[1fr_1.2fr] md:py-24">
        <div>
          <Heading kicker={c.parents.kicker} title={c.parents.title} lead={c.parents.lead} />
          <div className="relative mt-10 aspect-[5/4] -rotate-2 overflow-hidden rounded-[2.5rem] border-[6px] border-white shadow-[10px_10px_0_#ffc93c]">
            <Photo name="resim-duvari" alt={c.photos["resim-duvari"]} sizes="(min-width: 768px) 40vw, 100vw" />
          </div>
        </div>
        <ul className="grid content-center gap-5 sm:grid-cols-2">
          {c.parents.items.map((p, i) => (
            <li key={p.title} className="rounded-[2rem] border-2 border-ink/10 bg-paper p-6">
              <span aria-hidden="true" className={`flex h-11 w-11 items-center justify-center rounded-2xl font-display text-xl font-semibold ${[tones.sky.solid, tones.sun.solid, tones.coral.solid, tones.leaf.solid][i % 4]}`}>
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-1 text-slate">{p.text}</p>
            </li>
          ))}
        </ul>
      </Container>

      {/* ---------- Kayıt ---------- */}
      <section className="relative overflow-hidden bg-sky text-white">
        <Kite className="pointer-events-none absolute -right-10 -top-6 h-72 w-52 rotate-12 opacity-25" />
        <Container className="relative py-20">
          <div className="grid items-end gap-10 md:grid-cols-[1.3fr_1fr]">
            <Heading kicker={c.enroll.kicker} title={c.enroll.title} lead={c.enroll.lead} light />
            <div className="md:text-right">
              <Button href={`/${lang}/kayit#gezi`} variant="light">
                {c.enroll.cta} →
              </Button>
            </div>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.enroll.steps.map((s, i) => (
              <li key={s.title} className="rounded-[1.75rem] bg-white/10 p-6 ring-2 ring-white/20">
                <span className="font-hand text-5xl leading-none text-sun">{i + 1}</span>
                <h3 className="mt-2 font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mt-1 text-white/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- İletişim ---------- */}
      <Container className="grid gap-14 py-20 md:grid-cols-2 md:py-24">
        <div>
          <h2 className="mb-8 font-display text-5xl font-semibold">{c.contact.hoursTitle}</h2>
          <InfoBlock c={c} />
        </div>
        <ContactForm ctx={ctx} />
      </Container>
    </>
  );
}

// ---------- İç sayfalar ----------

export const site = makeSite(content, home, [
  {
    slug: "siniflar",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => {
      const { lang, c } = ctx;
      return (
        <>
          <section className="grid-paper">
            <Container className="pb-12 pt-14">
              <Heading as="h1" kicker={c.classesSection.kicker} title={c.classesSection.title} lead={c.classesSection.lead} />
              <nav aria-label={c.classesSection.kicker} className="mt-8 flex flex-wrap gap-2">
                {classes.map((k) => (
                  <a key={k.key} href={`#${k.key}`} className={`rounded-full border-2 border-ink px-4 py-2 font-extrabold transition hover:-translate-y-0.5 ${tones[k.tone].solid}`}>
                    {c.classNames[k.key].name} · {c.classNames[k.key].ages}
                  </a>
                ))}
              </nav>
            </Container>
          </section>
          <Container className="space-y-20 py-16 md:space-y-28">
            {classes.map((k, i) => {
              const t = c.classNames[k.key];
              return (
                <article key={k.key} id={k.key} className="grid scroll-mt-36 items-center gap-10 md:grid-cols-2 md:gap-16">
                  <div className={`relative aspect-[5/4] overflow-hidden rounded-[2.75rem] border-[6px] border-white ${tones[k.tone].shadow} ${i % 2 ? "md:order-2 rotate-[1.5deg]" : "-rotate-[1.5deg]"}`}>
                    <Photo name={k.photo} alt={c.photos[k.photo]} sizes="(min-width: 768px) 45vw, 100vw" />
                  </div>
                  <div>
                    <span className={`inline-block rounded-full px-3 py-1 text-sm font-extrabold ${tones[k.tone].solid}`}>{t.ages}</span>
                    <h2 className="mt-3 font-display text-5xl font-semibold md:text-6xl">{t.name}</h2>
                    <p className="mt-3 font-display text-2xl text-slate">{t.tagline}</p>
                    <ul className="mt-6 space-y-2.5 text-lg">
                      {t.focus.map((f) => (
                        <li key={f} className="flex gap-3">
                          <span aria-hidden="true" className={`mt-2.5 h-2.5 w-2.5 shrink-0 rotate-45 ${tones[k.tone].solid}`} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap gap-2 text-sm font-extrabold">
                      <span className="rounded-full bg-paper px-4 py-2 ring-2 ring-ink/10">{fill(c.classesSection.ratio, { t: k.teachers, n: k.size })}</span>
                      <span className={`inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 ring-2 ${k.seats > 0 ? "ring-leaf" : "ring-coral"}`}>
                        <span aria-hidden="true" className={`h-2 w-2 rounded-full ${k.seats > 0 ? "bg-leaf" : "bg-coral"}`} />
                        {k.seats > 0 ? fill(c.finder.seats, { n: k.seats }) : c.finder.full}
                      </span>
                    </div>
                    {k.key === "tomurcuk" ? (
                      <p className="mt-6 rounded-2xl bg-[#fff1c9] p-4 text-slate">
                        <strong className="text-ink">{c.day.smallNote.title}.</strong> {c.day.smallNote.text}
                      </p>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </Container>
          <section className="bg-mist">
            <Wave className="text-paper" flip />
            <Container className="py-16">
              <Heading kicker={c.finder.kicker} title={c.finder.title} lead={c.finder.lead} />
              <div className="mt-10">
                <Finder ctx={ctx} />
              </div>
              <p className="mt-10 text-center">
                <Link href={`/${lang}/bir-gunumuz`} className="font-extrabold text-sky underline underline-offset-4">
                  {c.day.more} →
                </Link>
              </p>
            </Container>
          </section>
        </>
      );
    },
  },
  {
    slug: "bir-gunumuz",
    title: (c) => c.nav.items[1].label,
    render: (ctx) => {
      const { lang, c } = ctx;
      return (
        <>
          <section className="grid-paper">
            <Container className="pb-12 pt-14">
              <Heading as="h1" kicker={c.day.kicker} title={c.day.title} lead={c.day.lead} />
              <NowChip slots={slotsFor(c, false)} hours={schoolHours} labels={c.live} className="mt-8 rounded-full bg-paper px-4 text-base font-bold ring-2 ring-ink/10" />
            </Container>
          </section>
          <Container className="grid gap-12 py-14 lg:grid-cols-[1.35fr_1fr]">
            <div className="rounded-[2.25rem] bg-paper p-4 ring-2 ring-ink/10 md:p-7">
              <DayTimeline slots={slotsFor(c)} hours={schoolHours} labels={c.live} />
            </div>
            <aside className="space-y-6 lg:sticky lg:top-36 lg:self-start">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] border-[6px] border-white shadow-[10px_10px_0_#ff7a59]">
                <Photo name="parasut" alt={c.photos.parasut} sizes="(min-width: 1024px) 30vw, 100vw" />
              </div>
              <div className="rounded-[2rem] bg-[#fff1c9] p-6">
                <h2 className="font-display text-2xl font-semibold">{c.day.smallNote.title}</h2>
                <p className="mt-1 text-slate">{c.day.smallNote.text}</p>
              </div>
              <div className="rounded-[2rem] bg-mist p-6">
                <h2 className="font-display text-2xl font-semibold">{c.day.pickup.title}</h2>
                <p className="mt-1 text-slate">{c.day.pickup.text}</p>
              </div>
            </aside>
          </Container>
          <section className="bg-cream">
            <Wave className="text-paper" flip />
            <Container className="py-16">
              <Heading kicker={c.workshops.kicker} title={c.workshops.title} lead={c.workshops.lead} />
              <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                {c.workshops.items.map((w) => (
                  <li key={w.title} className="overflow-hidden rounded-[2rem] bg-paper ring-2 ring-ink/10">
                    <div className="relative aspect-[4/3] bg-cream">
                      <Photo name={w.photo} alt={c.photos[w.photo]} sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 100vw" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-2xl font-semibold">{w.title}</h3>
                      <p className="mt-1 text-slate">{w.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-12 text-center">
                <Button href={`/${lang}/kayit#gezi`} variant="coral">
                  {c.enroll.cta} →
                </Button>
              </div>
            </Container>
          </section>
        </>
      );
    },
  },
  {
    slug: "yemek-listesi",
    title: (c) => c.nav.items[2].label,
    render: (ctx) => {
      const { c } = ctx;
      return (
        <>
          <section className="grid-paper">
            <Container className="pb-12 pt-14">
              <Heading as="h1" kicker={c.menu.kicker} title={c.menu.title} lead={c.menu.lead} />
            </Container>
          </section>
          <Container className="py-12">
            <WeekMenu days={c.menu.days} rows={menuRows(ctx)} labels={menuLabels(c)} />
          </Container>
          <Container className="pb-20 pt-8">
            <h2 className="font-display text-4xl font-semibold">{c.menu.principlesTitle}</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {c.menu.principles.map((p, i) => (
                <li key={p.title} className={`rounded-[2rem] border-2 border-ink p-6 ${[tones.leaf.soft, tones.sun.soft, tones.coral.soft][i]}`}>
                  <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-1 text-slate">{p.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-14 grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-cream md:grid-cols-2">
              <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[380px]">
                <Photo name="beslenme" alt={c.photos.beslenme} sizes="(min-width: 768px) 45vw, 100vw" />
              </div>
              <div className="p-8 md:p-12">
                <Kicker>{c.menu.kicker}</Kicker>
                <h2 className="mt-3 font-display text-4xl font-semibold">{c.menu.allergyTitle}</h2>
                <p className="mt-4 text-lg leading-relaxed text-slate">{c.menu.allergyText}</p>
              </div>
            </div>
          </Container>
        </>
      );
    },
  },
  {
    slug: "kayit",
    title: (c) => c.nav.items[3].label,
    render: (ctx) => {
      const { c } = ctx;
      return (
        <>
          <PrefillFromQuery />
          <section className="grid-paper">
            <Container className="pb-14 pt-14">
              <Heading as="h1" kicker={c.enroll.kicker} title={c.enroll.title} lead={c.enroll.lead} />
              <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {c.enroll.steps.map((s, i) => (
                  <li key={s.title} className="flex items-start gap-4 rounded-[1.5rem] border-2 border-ink/10 bg-paper p-5">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-xl font-semibold ${[tones.sky.solid, tones.sun.solid, tones.coral.solid, tones.leaf.solid][i % 4]}`}>
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-display text-xl font-semibold">{s.title}</span>
                      <span className="block text-sm text-slate">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </Container>
          </section>
          <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_1.15fr]">
            <div className="order-2 space-y-10 lg:order-1">
              <div className="relative aspect-[4/3] -rotate-[1.5deg] overflow-hidden rounded-[2.5rem] border-[6px] border-white shadow-[10px_10px_0_#ffc93c]">
                <Photo name="oyun-parki" alt={c.photos["oyun-parki"]} sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
              <div>
                <h2 className="font-display text-3xl font-semibold">{c.enroll.docsTitle}</h2>
                <ul className="mt-5 space-y-3">
                  {c.enroll.docs.map((d) => (
                    <li key={d} className="flex gap-3 text-lg">
                      <span aria-hidden="true" className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-leaf text-sm font-black text-ink">
                        ✓
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div id="gezi" className="order-1 scroll-mt-36 lg:order-2">
              <p className="mb-5 text-lg text-slate">{c.tour.lead}</p>
              <TourForm ctx={ctx} />
            </div>
          </Container>
          <section className="bg-cream">
            <Wave className="text-paper" flip />
            <Container className="py-16">
              <h2 className="font-display text-4xl font-semibold md:text-5xl">{c.enroll.faqTitle}</h2>
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {c.enroll.faq.map((f) => (
                  <details key={f.q} className="group rounded-[1.75rem] bg-paper p-6 ring-2 ring-ink/10 open:ring-ink">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-xl font-semibold">
                      {f.q}
                      <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sun text-xl leading-none transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-slate">{f.a}</p>
                  </details>
                ))}
              </div>
            </Container>
          </section>
        </>
      );
    },
  },
  {
    slug: "hakkimizda",
    title: (c) => c.nav.items[4].label,
    render: (ctx) => {
      const { lang, c } = ctx;
      return (
        <>
          <section className="grid-paper">
            <Container className="grid items-center gap-14 py-14 md:grid-cols-2">
              <div>
                <Heading as="h1" kicker={c.about.title} title={c.about.lead} />
                <div className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed">
                  {c.about.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="relative aspect-[4/5] rotate-[1.5deg] overflow-hidden rounded-[3rem] border-[6px] border-white shadow-[12px_12px_0_#3fa66b]">
                  <Photo name="resim-duvari" alt={c.photos["resim-duvari"]} priority sizes="(min-width: 768px) 45vw, 100vw" />
                </div>
                <figure className="absolute -bottom-8 -left-4 w-40 -rotate-6 bg-white p-2 pb-3 shadow-xl md:-left-10 md:w-48">
                  <div className="relative aspect-square bg-cream">
                    <Photo name="el-izi" alt={c.photos["el-izi"]} sizes="12rem" />
                  </div>
                </figure>
              </div>
            </Container>
          </section>
          <Container className="py-20">
            <h2 className="font-display text-4xl font-semibold md:text-5xl">{c.about.valuesTitle}</h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {c.about.values.map((v, i) => (
                <li key={v.title} className={`rounded-[2rem] border-2 border-ink bg-paper p-7 ${[tones.sky.shadow, tones.sun.shadow, tones.coral.shadow][i]}`}>
                  <Kite tail={false} className="h-9 w-6" />
                  <h3 className="mt-4 font-display text-2xl font-semibold">{v.title}</h3>
                  <p className="mt-1 text-slate">{v.text}</p>
                </li>
              ))}
            </ul>
          </Container>
          <section className="bg-mist">
            <Wave className="text-paper" flip />
            <Container className="grid gap-12 py-16 md:grid-cols-[1.3fr_1fr]">
              <div>
                <Heading kicker={c.about.teamTitle} title={c.about.teamHeadline} lead={c.about.teamLead} />
                <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {c.about.team.map((m) => (
                    <div key={m.label} className="flex flex-col-reverse rounded-3xl bg-paper p-5 ring-2 ring-ink/10">
                      <dt className="mt-1 text-sm font-bold text-slate">{m.label}</dt>
                      <dd className="font-display text-4xl font-semibold text-sky">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="self-end rounded-[2rem] border-2 border-ink bg-paper p-7 shadow-[8px_8px_0_#1f2b45]">
                <h2 className="font-display text-3xl font-semibold">{c.about.safetyTitle}</h2>
                <ul className="mt-5 space-y-3">
                  {c.about.safety.map((s) => (
                    <li key={s} className="flex gap-3">
                      <span aria-hidden="true" className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-sky text-sm font-black text-white">
                        ✓
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t-2 border-dashed border-ink/10 pt-4 text-sm text-slate">{c.legal.license}</p>
              </div>
            </Container>
          </section>
          <Container className="py-20 text-center">
            <p className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-tight md:text-5xl">“{c.about.quote}”</p>
            <div className="mt-10">
              <Button href={`/${lang}/kayit#gezi`} variant="coral">
                {c.enroll.cta} →
              </Button>
            </div>
          </Container>
        </>
      );
    },
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[5].label,
    render: (ctx) => (
      <>
        <section className="grid-paper">
          <Container className="pb-12 pt-14">
            <Heading as="h1" kicker={ctx.c.hero.eyebrow} title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
          </Container>
        </section>
        <Container className="grid gap-14 py-14 md:grid-cols-2">
          <div className="space-y-10">
            <InfoBlock c={ctx.c} />
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2.25rem] border-[6px] border-white shadow-[10px_10px_0_#2f5fd0]">
              <Photo name="oyun-parki" alt={ctx.c.photos["oyun-parki"]} sizes="(min-width: 768px) 45vw, 100vw" />
            </div>
          </div>
          <ContactForm ctx={ctx} />
        </Container>
      </>
    ),
  },
]);
