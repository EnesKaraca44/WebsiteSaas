import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, courses, formatTRY, type Texts } from "./content";
import { Photo, type PhotoKey } from "./Photo";

type Ctx = PageCtx<Texts>;

// Ana sayfadaki üçlü tabak dizisi (alt metinler: c.photos.dishes, aynı sırayla)
const dishPhotos: PhotoKey[] = ["dish-greens", "dish-starter", "dish-dessert"];

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-5xl px-4 ${className}`}>{children}</div>;
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <Container className="pb-8 pt-24 text-center">
      <h1 className="font-display text-5xl font-light italic md:text-7xl">{title}</h1>
      {lead ? <p className="mx-auto mt-6 max-w-xl text-lg text-quiet">{lead}</p> : null}
    </Container>
  );
}

function Button({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-12 items-center border border-ink px-8 text-sm uppercase tracking-[0.2em] transition hover:bg-ink hover:text-paper"
    >
      {children}
    </Link>
  );
}

// Kurs listesi: büyük numara, isim, ince çizgi.
function CourseList({ lang, limit }: { lang: Ctx["lang"]; limit?: number }) {
  const list = limit ? courses.slice(0, limit) : courses;
  return (
    <ol className="divide-y divide-hair border-y border-hair">
      {list.map((course, i) => (
        <li key={course.name.tr} className="grid grid-cols-[3.5rem_1fr] items-baseline gap-4 py-6 md:grid-cols-[5rem_1fr_2fr]">
          <span className="font-display text-4xl font-light italic text-sage">{i + 1}</span>
          <h3 className="font-display text-2xl">{course.name[lang]}</h3>
          <p className="col-start-2 text-quiet md:col-start-3">{course.desc[lang]}</p>
        </li>
      ))}
    </ol>
  );
}

function MenuOptions({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  return (
    <div className="grid divide-hair border-y border-hair md:grid-cols-3 md:divide-x">
      {c.menu.options.map((o) => (
        <div key={o.label} className="px-6 py-8 text-center">
          <h3 className="font-display text-3xl font-light italic">{o.label}</h3>
          <p className="mt-1 text-sm text-quiet">{o.note}</p>
          <p className="mt-4 font-display text-3xl">{formatTRY(o.price, lang)}</p>
        </div>
      ))}
    </div>
  );
}

function ReservationForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const r = c.reservation;
  return (
    <div>
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="rezervasyon"
        title={r.formTitle}
        submitLabel={r.submit}
        labels={{ ...dict.form, message: r.notes }}
        extra={[
          { name: "tarih", label: r.date, type: "date", required: true },
          { name: "saat", label: r.time, type: "select", options: r.times, required: true },
          { name: "kişi sayısı", label: r.people, type: "number", min: 1, max: 8, required: true },
          { name: "menü", label: r.menuLabel, type: "select", options: r.menuOptions, required: true },
        ]}
        classes={{
          title: "font-display text-3xl font-light italic",
          label: "block text-sm text-quiet",
          input: "mt-1 w-full border-0 border-b border-ink/40 bg-transparent px-0 py-2 text-base text-ink focus:border-sage focus:outline-none",
          button: "h-12 w-full border border-ink text-sm uppercase tracking-[0.2em] hover:bg-ink hover:text-paper disabled:opacity-60",
          form: "space-y-6",
        }}
      />
      <p className="mt-4 text-sm text-quiet">{r.note}</p>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek gün ışığı videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                   mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[78svh]"
        fallbackClassName="bg-paper"
        backdrop={<Photo name="dining-room" alt="" priority position="72% 60%" />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        {/* Telefonda alttan, geniş ekranda soldan beyaz geçiş: yazı her zaman açık zeminde durur. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-paper from-45% via-paper/80 to-paper/10 md:bg-gradient-to-r md:from-paper md:from-25% md:via-paper/80 md:to-transparent"
        />
        <Container className="w-full pb-24 pt-48 md:pt-24">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-sage">{c.hero.eyebrow}</p>
          <h1 className="max-w-2xl font-display text-6xl font-light italic leading-[1.02] md:text-8xl">
            {c.hero.title}
          </h1>
          <p className="mt-8 max-w-md text-lg text-quiet">{c.hero.text}</p>
          <div className="mt-10">
            <Button href={`/${lang}/rezervasyon`}>{c.hero.cta}</Button>
          </div>
        </Container>
      </HeroVideo>

      <Container className="py-28 text-center">
        <p className="mx-auto max-w-3xl font-display text-3xl font-light italic leading-snug md:text-4xl">
          {c.intro}
        </p>
      </Container>

      <Container className="pb-28">
        <ul className="grid grid-cols-3 gap-2 md:gap-5">
          {dishPhotos.map((name, i) => (
            <li key={name} className="relative aspect-[4/5] overflow-hidden bg-hair">
              <Photo name={name} alt={c.photos.dishes[i]} sizes="(min-width: 1024px) 20rem, 33vw" />
            </li>
          ))}
        </ul>
      </Container>

      <Container className="pb-28">
        <h2 className="mb-8 text-center text-xs uppercase tracking-[0.4em] text-sage">{c.menu.preview}</h2>
        <CourseList lang={lang} limit={3} />
        <div className="mt-10 text-center">
          <Button href={`/${lang}/tadim-menusu`}>{c.menu.all}</Button>
        </div>
      </Container>

      <section className="relative isolate mb-28 flex min-h-[60svh] items-end overflow-hidden bg-ink">
        <Photo name="plating" alt={c.photos.plating} position="50% 45%" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        <Container className="relative w-full pb-6 text-sm text-paper/85">{c.legal.render}</Container>
      </section>

      <Container className="grid gap-16 pb-4 md:grid-cols-2">
        <ReservationForm ctx={ctx} />
        <MapBlock site={siteConfig} labels={dict.map} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "tadim-menusu",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.menu.title} lead={ctx.c.menu.lead} />
        <Container className="pt-4">
          <div className="relative aspect-[16/10] overflow-hidden bg-hair md:aspect-[2/1]">
            <Photo name="dish-seafood" alt={ctx.c.photos.seafood} sizes="(min-width: 1024px) 64rem, 100vw" position="50% 60%" />
          </div>
        </Container>
        <Container className="space-y-14 pb-8 pt-14">
          <MenuOptions ctx={ctx} />
          <CourseList lang={ctx.lang} />
          <div className="space-y-1 text-sm text-quiet">
            <p>{ctx.c.menu.wineNote}</p>
            <p>{ctx.c.menu.veg}</p>
            <p>{ctx.c.menu.priceNote}</p>
            <p>{ctx.c.menu.ageNote}</p>
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "sef",
    title: (c) => c.nav.items[1].label,
    render: ({ c }) => (
      <>
        <PageTop title={c.chef.title} lead={c.chef.lead} />
        <Container className="grid gap-14 py-12 md:grid-cols-[1fr_1.4fr]">
          <div>
            {/* Şef fotoğrafı yerine baş harfler: yapay zekâ ile sahte kişi görseli yapılmaz. */}
            <div aria-hidden="true" className="flex aspect-[4/5] items-center justify-center border border-hair font-display text-8xl font-light italic text-sage">
              DA
            </div>
            <p className="mt-3 text-sm text-quiet">{c.chef.note}</p>
          </div>
          <div>
            <h2 className="font-display text-4xl font-light italic">{c.chef.name}</h2>
            <p className="text-sm uppercase tracking-[0.3em] text-sage">{c.chef.role}</p>
            <p className="mt-6 text-lg text-quiet">{c.chef.text}</p>
            <dl className="mt-10 divide-y divide-hair border-y border-hair">
              {c.chef.principles.map((p) => (
                <div key={p.title} className="py-5">
                  <dt className="font-display text-2xl">{p.title}</dt>
                  <dd className="mt-1 text-quiet">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "rezervasyon",
    title: (c) => c.nav.items[2].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.reservation.title} lead={ctx.c.reservation.lead} />
        <Container className="grid gap-16 py-12 md:grid-cols-2">
          <ReservationForm ctx={ctx} />
          <div>
            <div className="relative mb-10 aspect-[4/3] overflow-hidden bg-hair">
              <Photo name="table-setting" alt={ctx.c.photos.table} sizes="(min-width: 768px) 30rem, 100vw" />
            </div>
            <h2 className="font-display text-3xl font-light italic">{ctx.c.reservation.rulesTitle}</h2>
            <ul className="mt-6 divide-y divide-hair border-y border-hair">
              {ctx.c.reservation.rules.map((rule) => (
                <li key={rule} className="py-4 text-quiet">
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[3].label,
    render: ({ dict, c }) => (
      <>
        <PageTop title={c.contact.title} lead={c.contact.lead} />
        <Container className="max-w-xl py-12">
          <MapBlock site={siteConfig} labels={dict.map} />
        </Container>
      </>
    ),
  },
]);
