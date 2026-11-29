import Link from "next/link";
import QRCode from "qrcode";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, formatTRY, menu, type Texts } from "./content";
import { Photo, type PhotoKey } from "./Photo";

type Ctx = PageCtx<Texts>;

// Hakkımızda sayfasındaki üç kartın fotoğrafları (alt metinler: c.photos.points, aynı sırayla)
const pointPhotos: PhotoKey[] = ["roasting", "croissants", "sunlit-corner"];

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-5xl px-4 ${className}`}>{children}</div>;
}

function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-8">
      <h2 className="font-display text-5xl font-bold md:text-6xl">{title}</h2>
      {lead ? <p className="mt-1 text-lg text-roast">{lead}</p> : null}
    </div>
  );
}

function Button({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-12 items-center rounded-full bg-tomato px-8 text-lg font-bold text-paper shadow-[3px_3px_0_#3b2616] transition hover:translate-x-px hover:translate-y-px hover:shadow-none"
    >
      {children}
    </Link>
  );
}

// Tebeşir tahtası menü: koyu yeşil zemin, tebeşir yazı, noktalı fiyat çizgisi.
function Board({ ctx, only }: { ctx: Ctx; only?: string[] }) {
  const { lang, c } = ctx;
  const cats = only ? menu.filter((m) => only.includes(m.id)) : menu;
  return (
    <div className="rounded-3xl border-[10px] border-[#8a5d36] bg-board p-6 text-chalk md:p-10">
      <div className="grid gap-10 md:grid-cols-2">
        {cats.map((cat) => (
          <section key={cat.id} className={cat.items.length > 5 ? "md:row-span-2" : ""}>
            <h3 className="font-display text-4xl font-bold text-[#f3c97a]">{cat.title[lang]}</h3>
            <ul className="mt-3 space-y-3">
              {cat.items.map((item) => (
                <li key={item.name.tr}>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold">{item.name[lang]}</span>
                    <span aria-hidden="true" className="flex-1 border-b border-dotted border-chalk/40" />
                    <span className="font-display text-2xl">{formatTRY(item.price, lang)}</span>
                  </div>
                  {item.note ? <p className="text-sm text-chalk/70">{item.note[lang]}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-8 text-sm text-chalk/70">{c.menuPage.priceNote}</p>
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
        className="h-28 w-28 shrink-0"
        // Üretilen SVG güvenilir kaynaktan (qrcode paketi), kullanıcı girdisi içermez.
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <div>
        <h3 className="font-display text-4xl font-bold">{c.menuPage.qrTitle}</h3>
        <p>{c.menuPage.qrText}</p>
      </div>
    </div>
  );
}

function ContactBlock({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  return (
    <div className="grid gap-12 md:grid-cols-2">
      <div>
        <h2 className="mb-4 font-display text-4xl font-bold">{c.contact.hoursTitle}</h2>
        <MapBlock site={siteConfig} labels={dict.map} />
      </div>
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="mesaj"
        title={c.contact.formTitle}
        submitLabel={c.contact.submit}
        labels={dict.form}
        classes={{
          title: "font-display text-4xl font-bold",
          label: "block text-base font-bold",
          input: "mt-1 w-full rounded-xl border-2 border-bean/40 bg-paper px-4 py-3 text-lg",
          button: "h-12 w-full rounded-full bg-bean px-6 text-lg font-bold text-paper hover:bg-roast disabled:opacity-60",
          form: "space-y-4",
        }}
      />
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  const favs = menu.flatMap((m) => m.items).filter((i) => i.fav);
  return (
    <>
      <HeroVideo
        // Gerçek kahve dökülme videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                       mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[70svh]"
        fallbackClassName="kraft"
        backdrop={<Photo name="latte" alt="" priority position="72% 45%" />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        {/* Telefonda alttan, geniş ekranda soldan kraft rengi geçiş: yazı her zaman açık zeminde durur. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#e3cfa9] from-55% via-[#e3cfa9]/85 via-70% to-transparent md:via-50% md:bg-gradient-to-r md:from-[#e3cfa9] md:from-30% md:via-[#e3cfa9]/80 md:to-transparent"
        />
        <Container className="w-full pb-16 pt-56 md:pt-16">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-tomato">{c.hero.eyebrow}</p>
          <h1 className="max-w-lg font-display text-7xl font-bold leading-[0.95] md:text-9xl">{c.hero.title}</h1>
          <p className="mt-5 max-w-md text-xl">{c.hero.text}</p>
          <div className="mt-8">
            <Button href={`/${lang}/menu`}>{c.hero.cta}</Button>
          </div>
        </Container>
      </HeroVideo>

      <Container className="py-20">
        <Heading title={c.favs.title} lead={c.favs.lead} />
        <ul className="grid gap-5 sm:grid-cols-3">
          {favs.map((f, i) => (
            <li
              key={f.name.tr}
              className={`kraft rounded-2xl p-3 pb-6 shadow-[4px_4px_0_#3b2616] ${i % 2 ? "rotate-1" : "-rotate-1"}`}
            >
              {f.photo ? (
                <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl bg-roast">
                  <Photo name={f.photo} alt={f.name[lang]} sizes="(min-width: 640px) 20rem, 100vw" />
                </div>
              ) : null}
              <h3 className="px-3 font-display text-4xl font-bold">{f.name[lang]}</h3>
              <p className="mt-2 px-3 font-display text-3xl text-tomato">{formatTRY(f.price, lang)}</p>
            </li>
          ))}
        </ul>
      </Container>

      <section className="relative isolate mb-20 flex min-h-[55svh] items-end overflow-hidden bg-bean">
        <Photo name="cafe-interior" alt={c.photos.interior} position="50% 60%" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bean/60 to-transparent" />
        <Container className="relative w-full pb-6 text-sm text-paper/90">{c.legal.render}</Container>
      </section>

      <Container className="pb-20">
        <Heading title={c.menuPage.title} lead={c.menuPage.lead} />
        <Board ctx={ctx} only={["kahve", "soguk"]} />
        <div className="mt-8">
          <Button href={`/${lang}/menu`}>{c.menuPage.all}</Button>
        </div>
      </Container>

      <Container>
        <ContactBlock ctx={ctx} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "menu",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <Container className="space-y-10 py-16">
        <Heading title={ctx.c.menuPage.title} lead={ctx.c.menuPage.lead} />
        <Board ctx={ctx} />
        <QrMenu ctx={ctx} />
      </Container>
    ),
  },
  {
    slug: "hakkimizda",
    title: (c) => c.nav.items[1].label,
    render: ({ c }) => (
      <Container className="py-16">
        <Heading title={c.about.title} lead={c.about.lead} />
        <div className="max-w-2xl space-y-4 text-xl">
          {c.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-3">
          {c.about.points.map((p, i) => (
            <li key={p.title} className="kraft overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3] bg-roast">
                <Photo name={pointPhotos[i]} alt={c.photos.points[i]} sizes="(min-width: 640px) 20rem, 100vw" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-4xl font-bold">{p.title}</h3>
                <p className="mt-1">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[2].label,
    render: (ctx) => (
      <Container className="py-16">
        <Heading title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
        <ContactBlock ctx={ctx} />
      </Container>
    ),
  },
]);
