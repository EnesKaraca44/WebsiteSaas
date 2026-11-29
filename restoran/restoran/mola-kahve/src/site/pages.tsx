import Link from "next/link";
import QRCode from "qrcode";
import type { ReactNode } from "react";
import { LeadForm } from "@/kit/components/LeadForm";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, formatTRY, menu, schedule, type Texts } from "./content";
import { OpenStatus, OrderBuilder } from "./Live";
import { Photo, type PhotoKey } from "./Photo";

type Ctx = PageCtx<Texts>;

// Hakkımızda sayfasındaki üç kartın fotoğrafları (alt metinler: c.photos.points, aynı sırayla)
const pointPhotos: PhotoKey[] = ["roasting", "croissants", "sunlit-corner"];

const waHref = (message: string) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
const directionsHref = siteConfig.geo
  ? `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.geo.lat},${siteConfig.geo.lng}`
  : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.address.street)}`;
const phoneLabel = siteConfig.phone.replace(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/, "0$1 $2 $3 $4");

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>;
}

function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`font-hand text-3xl leading-none ${light ? "text-[#f3c97a]" : "text-tomato"}`}>{children}</p>;
}

function Heading({ kicker, title, lead, light = false }: { kicker?: string; title: string; lead?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      {kicker ? <Kicker light={light}>{kicker}</Kicker> : null}
      <h2 className="mt-2 font-display text-5xl leading-[1.02] text-balance md:text-6xl">{title}</h2>
      {lead ? <p className={`mt-4 text-lg leading-relaxed ${light ? "text-chalk/80" : "text-roast"}`}>{lead}</p> : null}
    </div>
  );
}

function Button({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "outline" | "light" }) {
  const style = {
    solid: "bg-tomato text-paper shadow-[3px_3px_0_#3b2616] hover:translate-x-px hover:translate-y-px hover:shadow-none",
    outline: "border-2 border-bean text-bean hover:bg-bean hover:text-paper",
    light: "bg-paper text-bean shadow-[3px_3px_0_#b24a28] hover:translate-x-px hover:translate-y-px hover:shadow-none",
  }[variant];
  return (
    <Link href={href} className={`inline-flex h-13 items-center gap-2 rounded-full px-7 text-base font-bold transition ${style}`}>
      {children}
    </Link>
  );
}

function AmenityIcon({ icon }: { icon: Texts["amenities"][number]["icon"] }) {
  const paths: Record<typeof icon, ReactNode> = {
    wifi: <path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01" />,
    plug: <path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7ZM12 17v5" />,
    leaf: <path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15ZM5 19l7-7" />,
    paw: <path d="M8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM16 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM19 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM12 13c-3 0-5 3-5 5.5 0 1.5 1.5 2 2.5 1.5S11 19 12 19s1.5.5 2.5 1 2.5 0 2.5-1.5C17 16 15 13 12 13Z" />,
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[icon]}
    </svg>
  );
}

// Tebeşir tahtası menü: koyu yeşil zemin, el yazısı başlıklar, noktalı fiyat çizgisi.
function Board({ ctx, only }: { ctx: Ctx; only?: string[] }) {
  const { lang, c } = ctx;
  const cats = only ? menu.filter((m) => only.includes(m.id)) : menu;
  return (
    <div className="rounded-[2rem] border-[12px] border-[#8a5d36] bg-board p-6 text-chalk shadow-[0_30px_60px_-30px_rgba(59,38,22,0.6)] md:p-12">
      <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
        {cats.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-28">
            <h3 className="font-hand text-5xl leading-none text-[#f3c97a]">{cat.title[lang]}</h3>
            {cat.note ? <p className="mt-2 text-sm text-chalk/60">{cat.note[lang]}</p> : null}
            <ul className="mt-5 space-y-4">
              {cat.items.map((item) => (
                <li key={item.id}>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold">
                      {item.name[lang]}
                      {item.veg ? (
                        <abbr title={c.menuPage.veg} className="ml-2 inline-block -translate-y-0.5 rounded-full border border-[#9fc59a]/60 px-1.5 text-[10px] font-bold text-[#9fc59a] no-underline">
                          V
                        </abbr>
                      ) : null}
                    </span>
                    <span aria-hidden="true" className="flex-1 border-b border-dotted border-chalk/30" />
                    <span className="text-lg font-bold tabular-nums">{formatTRY(item.price, lang)}</span>
                  </div>
                  {item.note ? <p className="text-sm text-chalk/65">{item.note[lang]}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-10 border-t border-chalk/15 pt-5 text-sm text-chalk/60">{c.menuPage.priceNote}</p>
    </div>
  );
}

async function QrMenu({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const svg = await QRCode.toString(`${siteConfig.url}/${lang}/menu`, {
    type: "svg",
    margin: 0,
    color: { dark: "#3b2616", light: "#00000000" },
  });
  return (
    <div className="kraft flex items-center gap-6 rounded-3xl p-6">
      <div
        role="img"
        aria-label={c.menuPage.qrTitle}
        className="h-28 w-28 shrink-0 rounded-xl bg-paper p-2.5"
        // Üretilen SVG güvenilir kaynaktan (qrcode paketi), kullanıcı girdisi içermez.
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <div>
        <h3 className="font-display text-3xl">{c.menuPage.qrTitle}</h3>
        <p className="mt-1 text-roast">{c.menuPage.qrText}</p>
      </div>
    </div>
  );
}

function InfoBlock({ c }: { c: Texts }) {
  const t = c.info;
  return (
    <div className="space-y-7">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-tomato">{t.hoursTitle}</h3>
        <dl className="mt-3 divide-y divide-bean/10 border-y border-bean/10">
          {t.hours.map((h) => (
            <div key={h.day} className="flex justify-between gap-6 py-3 text-lg">
              <dt>{h.day}</dt>
              <dd className="font-bold tabular-nums">{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-tomato">{t.addressTitle}</h3>
          <address className="mt-2 text-lg not-italic">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
          <p className="mt-1 text-sm text-roast">{t.transport}</p>
          <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex h-10 items-center rounded-full border-2 border-bean/30 px-4 text-sm font-bold hover:border-bean">
            {t.directions} ↗
          </a>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-tomato">{t.phoneTitle}</h3>
          <a href={`tel:${siteConfig.phone}`} className="mt-2 block font-display text-3xl tabular-nums hover:text-tomato">
            {phoneLabel}
          </a>
          <a href={waHref(c.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-bold text-tomato underline underline-offset-4">
            {t.whatsapp} ↗
          </a>
        </div>
      </div>
    </div>
  );
}

function ContactForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  return (
    <LeadForm
      locale={lang}
      sector={siteConfig.sector}
      kind="mesaj"
      title={c.contact.formTitle}
      submitLabel={c.contact.submit}
      labels={dict.form}
      classes={{
        title: "font-display text-4xl",
        label: "block text-base font-bold",
        input: "mt-1.5 w-full rounded-2xl border-2 border-bean/20 bg-paper px-4 py-3 text-lg outline-none focus:border-bean",
        button: "h-13 w-full rounded-full bg-bean px-6 text-lg font-bold text-paper transition hover:bg-tomato disabled:opacity-60",
        form: "space-y-5",
        consent: "flex items-start gap-3 text-sm text-roast",
        status: "font-bold text-tomato",
      }}
    />
  );
}

function home(ctx: Ctx) {
  const { lang, c } = ctx;
  const favs = menu.flatMap((m) => m.items).filter((i) => i.fav);
  return (
    <>
      {/* ---------- Açılış ---------- */}
      <section className="kraft overflow-hidden">
        <Container className="grid items-center gap-12 py-14 md:grid-cols-[1.05fr_1fr] md:py-20">
          <div>
            <OpenStatus schedule={schedule} labels={c.status} className="rounded-full bg-paper/70 px-4 text-sm font-bold" />
            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-tomato">{c.hero.eyebrow}</p>
            <h1 className="mt-3 font-display text-[clamp(3.6rem,9vw,7rem)] leading-[0.95]">{c.hero.title}</h1>
            <p className="mt-6 max-w-md text-xl leading-relaxed text-bean/85">{c.hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={`/${lang}/siparis`}>{c.hero.cta}</Button>
              <Button href={`/${lang}/menu`} variant="outline">
                {c.hero.secondary}
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-bean/80">
              {c.amenities.map((a) => (
                <li key={a.label} className="flex items-center gap-2">
                  <AmenityIcon icon={a.icon} />
                  {a.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-roast shadow-[10px_10px_0_#3b2616]">
              <Photo name="barista" alt={c.photos.barista} priority sizes="(min-width: 768px) 45vw, 100vw" position="50% 50%" />
            </div>
            <Link
              href={`/${lang}/menu#cekirdek`}
              className="absolute -bottom-6 -left-4 rotate-[-3deg] rounded-2xl bg-paper px-5 py-4 shadow-[4px_4px_0_#3b2616] transition hover:rotate-0 md:-left-10"
            >
              <span className="block font-hand text-2xl leading-none text-tomato">{c.bean.kicker}</span>
              <span className="mt-1 block font-display text-xl">{c.bean.title}</span>
            </Link>
          </div>
        </Container>
      </section>

      {/* ---------- Favoriler ---------- */}
      <Container className="py-24">
        <Heading kicker={c.favs.tag} title={c.favs.title} lead={c.favs.lead} />
        <ul className="mt-12 grid gap-6 sm:grid-cols-3">
          {favs.map((f, i) => (
            <li key={f.id} className={`kraft rounded-3xl p-3 pb-6 shadow-[5px_5px_0_#3b2616] transition hover:rotate-0 ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
              {f.photo ? (
                <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl bg-roast">
                  <Photo name={f.photo} alt={f.name[lang]} sizes="(min-width: 640px) 22rem, 100vw" />
                </div>
              ) : null}
              <div className="flex items-baseline justify-between gap-3 px-3">
                <h3 className="font-display text-3xl">{f.name[lang]}</h3>
                <p className="text-xl font-bold text-tomato tabular-nums">{formatTRY(f.price, lang)}</p>
              </div>
              {f.note ? <p className="mt-1 px-3 text-roast">{f.note[lang]}</p> : null}
            </li>
          ))}
        </ul>
      </Container>

      {/* ---------- Günün çekirdeği ---------- */}
      <section className="bg-board text-chalk">
        <Container className="grid items-center gap-12 py-24 md:grid-cols-2">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
            <Photo name="roasting" alt={c.photos.roasting} sizes="(min-width: 768px) 45vw, 100vw" />
          </div>
          <div>
            <Kicker light>{c.bean.kicker}</Kicker>
            <h2 className="mt-2 font-display text-5xl md:text-6xl">{c.bean.title}</h2>
            <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-chalk/60">{c.bean.origin}</p>
            <p className="mt-6 text-lg leading-relaxed text-chalk/80">{c.bean.text}</p>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {c.bean.specs.map((s) => (
                <div key={s.label} className="rounded-2xl border border-chalk/15 p-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-chalk/55">{s.label}</dt>
                  <dd className="mt-1 font-bold">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-chalk/55">{c.bean.notesTitle}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {c.bean.notes.map((n) => (
                <li key={n} className="rounded-full bg-[#f3c97a] px-4 py-1.5 font-bold text-bean">
                  {n}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button href={`/${lang}/siparis`} variant="light">
                {c.bean.cta} →
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Kahvaltı ---------- */}
      <Container className="grid items-center gap-12 py-24 md:grid-cols-[1fr_1.2fr]">
        <div>
          <Heading kicker={c.breakfast.kicker} title={c.breakfast.title} lead={c.breakfast.text} />
          <p className="mt-6 inline-flex rounded-full bg-kraft px-4 py-2 font-bold">{c.breakfast.hours}</p>
          <div className="mt-8">
            <Button href={`/${lang}/menu#kahvalti`} variant="outline">
              {c.breakfast.cta} →
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-roast">
            <Photo name="kahvalti" alt={c.photos.breakfast} sizes="(min-width: 768px) 25vw, 50vw" position="45% 50%" />
          </div>
          <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-3xl bg-roast">
            <Photo name="granola" alt={c.photos.granola} sizes="(min-width: 768px) 25vw, 50vw" position="35% 50%" />
          </div>
        </div>
      </Container>

      {/* ---------- Gel-al sipariş ---------- */}
      <section className="bg-tomato text-paper">
        <Container className="py-20">
          <div className="grid items-end gap-10 md:grid-cols-[1.2fr_1fr]">
            <Heading kicker={c.order.teaser.kicker} title={c.order.teaser.title} lead={c.order.teaser.text} light />
            <div className="md:text-right">
              <Button href={`/${lang}/siparis`} variant="light">
                {c.order.teaser.cta} →
              </Button>
            </div>
          </div>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {c.order.steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-paper/10 p-6 ring-1 ring-paper/20">
                <span className="font-hand text-5xl leading-none text-[#f3c97a]">{i + 1}</span>
                <h3 className="mt-2 font-display text-2xl">{s.title}</h3>
                <p className="mt-1 text-paper/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Salon ---------- */}
      <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden bg-bean">
        <Photo name="cafe-interior" alt={c.photos.interior} position="50% 60%" className="-z-20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-bean/85 via-bean/30 to-transparent" />
        <Container className="pb-14 text-paper">
          <p className="max-w-3xl font-display text-4xl leading-tight md:text-6xl">“{c.room.quote}”</p>
          <p className="mt-5 max-w-xl text-lg text-paper/85">{c.room.text}</p>
          <p className="mt-6 text-xs text-paper/60">{c.legal.render}</p>
        </Container>
      </section>

      {/* ---------- Menü ---------- */}
      <Container className="py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading kicker={c.menuPage.title} title={c.menuPage.lead} />
          <Button href={`/${lang}/menu`} variant="outline">
            {c.menuPage.all} →
          </Button>
        </div>
        <div className="mt-12">
          <Board ctx={ctx} only={["kahve", "soguk"]} />
        </div>
      </Container>

      {/* ---------- Evinize çekirdek ---------- */}
      <Container className="pb-24">
        <div className="kraft grid items-center gap-10 overflow-hidden rounded-[2.5rem] md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[420px]">
            <Photo name="cekirdek-paket" alt={c.photos.beans} sizes="(min-width: 768px) 45vw, 100vw" position="35% 50%" />
          </div>
          <div className="p-8 md:p-12">
            <Heading kicker={c.takeHome.kicker} title={c.takeHome.title} lead={c.takeHome.text} />
            <div className="mt-8">
              <Button href={`/${lang}/siparis`}>{c.takeHome.cta} →</Button>
            </div>
          </div>
        </div>
      </Container>

      {/* ---------- İletişim ---------- */}
      <section className="border-t-2 border-dashed border-bean/20">
        <Container className="grid gap-14 py-24 md:grid-cols-2">
          <div>
            <h2 className="mb-8 font-display text-5xl">{c.contact.hoursTitle}</h2>
            <InfoBlock c={c} />
          </div>
          <ContactForm ctx={ctx} />
        </Container>
      </section>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "menu",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <Container className="space-y-10 py-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading kicker={ctx.c.hero.eyebrow} title={ctx.c.menuPage.title} lead={ctx.c.menuPage.lead} />
          <Button href={`/${ctx.lang}/siparis`}>{ctx.c.menuPage.order} →</Button>
        </div>
        <nav aria-label={ctx.c.menuPage.title} className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none]">
          <ul className="flex gap-2">
            {menu.map((m) => (
              <li key={m.id} className="shrink-0">
                <a href={`#${m.id}`} className="inline-flex h-10 items-center rounded-full border-2 border-bean/20 px-4 font-bold hover:border-bean">
                  {m.title[ctx.lang]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Board ctx={ctx} />
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <QrMenu ctx={ctx} />
          <div className="relative min-h-48 overflow-hidden rounded-3xl bg-roast">
            <Photo name="vitrin" alt={ctx.c.photos.vitrin} sizes="(min-width: 768px) 30vw, 100vw" position="50% 70%" />
          </div>
        </div>
      </Container>
    ),
  },
  {
    slug: "siparis",
    title: (c) => c.nav.items[1].label,
    render: ({ lang, c }) => (
      <Container className="py-16">
        <Heading kicker={c.order.teaser.kicker} title={c.order.title} lead={c.order.lead} />
        <ol className="mt-10 grid gap-3 sm:grid-cols-3">
          {c.order.steps.map((s, i) => (
            <li key={s.title} className="kraft flex items-start gap-4 rounded-2xl p-5">
              <span className="font-hand text-4xl leading-none text-tomato">{i + 1}</span>
              <span>
                <span className="block font-bold">{s.title}</span>
                <span className="block text-sm text-roast">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <OrderBuilder
            locale={lang}
            whatsapp={siteConfig.whatsapp}
            labels={c.order}
            groups={menu.map((g) => ({
              id: g.id,
              title: g.title[lang],
              note: g.note?.[lang],
              items: g.items.map((i) => ({ id: i.id, name: i.name[lang], note: i.note?.[lang], price: i.price })),
            }))}
          />
        </div>
        <p className="mt-10 text-sm text-roast">{c.menuPage.priceNote}</p>
      </Container>
    ),
  },
  {
    slug: "hakkimizda",
    title: (c) => c.nav.items[2].label,
    render: ({ lang, c }) => (
      <>
        <Container className="grid items-center gap-12 py-16 md:grid-cols-2">
          <div>
            <Heading kicker={c.about.quote} title={c.about.title} lead={c.about.lead} />
            <div className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed">
              {c.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-10">
              <Button href={`/${lang}/menu`} variant="outline">
                {c.hero.secondary} →
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-roast shadow-[10px_10px_0_#3b2616]">
            <Photo name="vitrin" alt={c.photos.vitrin} priority sizes="(min-width: 768px) 45vw, 100vw" position="50% 60%" />
          </div>
        </Container>
        <Container className="pb-8">
          <ul className="grid gap-6 sm:grid-cols-3">
            {c.about.points.map((p, i) => (
              <li key={p.title} className="kraft overflow-hidden rounded-3xl">
                <div className="relative aspect-[4/3] bg-roast">
                  <Photo name={pointPhotos[i]} alt={c.photos.points[i]} sizes="(min-width: 640px) 22rem, 100vw" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-3xl">{p.title}</h3>
                  <p className="mt-1 text-roast">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[3].label,
    render: (ctx) => (
      <Container className="py-16">
        <Heading kicker={ctx.c.hero.eyebrow} title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
        <div className="mt-12 grid gap-14 md:grid-cols-2">
          <InfoBlock c={ctx.c} />
          <ContactForm ctx={ctx} />
        </div>
      </Container>
    ),
  },
]);
