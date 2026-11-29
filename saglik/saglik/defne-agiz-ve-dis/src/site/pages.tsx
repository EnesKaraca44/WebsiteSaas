import Link from "next/link";
import type { ReactNode } from "react";
import { LeadForm } from "@/kit/components/LeadForm";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { LeafMark, PhoneIcon, prettyPhone } from "./Chrome";
import { content, type ServiceIcon, type Texts } from "./content";
import { Photo, type PhotoKey } from "./Photo";

type Ctx = PageCtx<Texts>;

const waHref = (message: string) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
const directionsHref = () => {
  const { street, city } = siteConfig.address;
  const destination = siteConfig.geo ? `${siteConfig.geo.lat},${siteConfig.geo.lng}` : `${street}, ${city}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
};

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 md:px-6 ${className}`}>{children}</div>;
}

function Eyebrow({ children, tone = "sage" }: { children: ReactNode; tone?: "sage" | "butter" | "cream" }) {
  const tones = {
    sage: "bg-sage text-olive",
    butter: "bg-butter text-ink",
    cream: "bg-cream text-clay",
  };
  return (
    <p className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold ${tones[tone]}`}>
      <LeafMark className="h-4 w-4" />
      {children}
    </p>
  );
}

function SectionHead({ eyebrow, title, lead, center = false }: { eyebrow: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 font-display text-4xl leading-[1.1] md:text-5xl">{title}</h2>
      {lead ? <p className="mt-4 text-lg text-muted">{lead}</p> : null}
    </div>
  );
}

function Button({ href, children, variant = "clay" }: { href: string; children: ReactNode; variant?: "clay" | "outline" | "cream" }) {
  const styles = {
    clay: "bg-clay text-cream shadow-[0_10px_24px_-10px_rgba(196,87,47,0.8)] hover:bg-clay-dark",
    outline: "border-2 border-ink/20 hover:border-ink hover:bg-ink hover:text-cream",
    cream: "bg-cream text-clay hover:bg-white",
  };
  return (
    <Link href={href} className={`inline-flex h-14 items-center gap-2 rounded-full px-7 text-lg font-bold transition ${styles[variant]}`}>
      {children}
    </Link>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 font-bold text-clay underline decoration-2 underline-offset-[6px] hover:text-clay-dark">
      {children}
      <span aria-hidden="true" className="transition group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

function CheckDot() {
  return (
    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage text-olive">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 12 4.5 4.5L19 7" />
      </svg>
    </span>
  );
}

const servicePaths: Record<ServiceIcon, ReactNode> = {
  // diş aynası
  check: (
    <>
      <circle cx="15" cy="9" r="5" />
      <path d="M11.5 12.5 4 20" />
    </>
  ),
  // diş ve dolgu
  filling: (
    <>
      <path d="M8 3c-3 0-4.5 2.2-4.5 5 0 3.6 2 5 2 9.5 0 2.4 1.2 4.5 2.4 4.5 1.9 0 1.3-5 4.1-5s2.2 5 4.1 5c1.2 0 2.4-2.1 2.4-4.5 0-4.5 2-5.9 2-9.5 0-2.8-1.5-5-4.5-5-2.4 0-2.4 1.3-4 1.3S10.4 3 8 3Z" />
      <circle cx="12" cy="9.5" r="1.6" />
    </>
  ),
  // balon
  child: (
    <>
      <path d="M12 3c3.3 0 6 2.6 6 6.2 0 3.8-3 6.8-6 6.8s-6-3-6-6.8C6 5.6 8.7 3 12 3Z" />
      <path d="m11 16-1 2h4l-1-2M12 18c0 1.5-2 2-1 3.5" />
    </>
  ),
  // pırıltı
  sparkle: (
    <>
      <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Z" />
      <path d="M19 16.5c.2 1.3.9 2 2.2 2.2-1.3.2-2 .9-2.2 2.2-.2-1.3-.9-2-2.2-2.2 1.3-.2 2-.9 2.2-2.2Z" />
    </>
  ),
  // implant vidası
  implant: (
    <>
      <path d="M7 3h10v4H7z" />
      <path d="M9 7v10l3 4 3-4V7M9 10l6 1.5M9 13l6 1.5" />
    </>
  ),
  // şimşek
  urgent: <path d="M13 2 5 13h6l-1 9 8-11h-6l1-9Z" />,
};

function ServiceList({ t, conceptLabel }: { t: Texts["services"]; conceptLabel: string }) {
  const photos: Record<ServiceIcon, PhotoKey> = {
    check: "service-exam",
    filling: "service-restorative",
    child: "service-pediatric",
    sparkle: "service-aesthetic",
    implant: "service-implant",
    urgent: "service-urgent",
  };

  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {t.items.map((s, i) => (
        <li key={s.title} className="group overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="relative aspect-[16/10] overflow-hidden bg-sage/30">
            <Photo
              name={photos[s.icon]}
              alt=""
              sizes="(min-width: 1024px) 28rem, (min-width: 640px) 45vw, 100vw"
              className="transition duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-white/60 bg-ink/65 px-3 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-sm">
              {conceptLabel}
            </span>
            <span
              aria-hidden="true"
              className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-2xl shadow-sm ${i % 3 === 0 ? "bg-blush text-clay" : i % 3 === 1 ? "bg-sage text-olive" : "bg-butter text-ink"}`}
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {servicePaths[s.icon]}
              </svg>
            </span>
          </div>
          <div className="p-5 md:p-6">
            <h3 className="font-display text-2xl leading-tight">{s.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted">{s.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Approach({ t }: { t: Texts["approach"] }) {
  return (
    <div className="rounded-[2.5rem] bg-olive px-6 py-14 text-cream md:px-14 md:py-20">
      <div className="max-w-2xl">
        <Eyebrow tone="butter">{t.eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.1] md:text-5xl">{t.title}</h2>
      </div>
      <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {t.steps.map((s, i) => (
          <li key={s.title} className="relative">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-butter font-display text-2xl text-ink">{i + 1}</span>
            <h3 className="mt-5 font-display text-2xl">{s.title}</h3>
            <p className="mt-2 text-lg text-cream/80">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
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
  const tones = ["bg-blush text-clay", "bg-sage text-olive", "bg-butter/70 text-ink"];
  return (
    <div>
      <ul className="grid gap-6 md:grid-cols-3">
        {t.members.map((m, i) => (
          <li key={m.name} className="rounded-[2rem] bg-cream p-6 text-center ring-1 ring-ink/5 md:p-8">
            {/* Fotoğraf yerine baş harfler: yapay zekâ ile sahte kişi görseli yapılmaz. */}
            <div
              aria-hidden="true"
              className={`mx-auto flex aspect-[4/5] w-40 items-end justify-center rounded-t-[999px] rounded-b-[1.25rem] pb-7 ${tones[i % tones.length]}`}
            >
              <span className="font-display text-5xl">{initials(m.name)}</span>
            </div>
            <h3 className="mt-6 font-display text-2xl">{m.name}</h3>
            <p className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-clay">{m.role}</p>
            <p className="mt-3 text-muted">{m.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm italic text-muted">{t.note}</p>
    </div>
  );
}

function Faq({ items }: { items: Texts["guide"]["items"] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="group rounded-3xl bg-cream px-6 py-1 ring-1 ring-ink/5 open:ring-clay/30">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-xl">
            {f.q}
            <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blush text-2xl leading-none text-clay transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-2xl pb-6 text-lg text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function Hours({ t, className = "" }: { t: Texts["open"]; className?: string }) {
  return (
    <div className={`rounded-3xl bg-cream p-6 ring-1 ring-ink/5 ${className}`}>
      <p className="font-display text-xl">{t.title}</p>
      <dl className="mt-4 divide-y divide-ink/10">
        {t.rows.map(([day, time]) => (
          <div key={day} className="flex justify-between gap-4 py-2.5">
            <dt className="text-muted">{day}</dt>
            <dd className="font-semibold">{time}</dd>
          </div>
        ))}
      </dl>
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
        title: "font-display text-3xl",
        label: "block text-base font-bold",
        input: "mt-1.5 w-full rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 text-lg font-normal outline-none transition focus:border-clay [color-scheme:light]",
        button: "h-14 w-full rounded-full bg-clay px-6 text-lg font-bold text-cream transition hover:bg-clay-dark disabled:opacity-60",
        form: "space-y-5 [&>label:has([type=checkbox])]:font-normal [&>label:has([type=checkbox])]:text-muted",
        status: "text-base font-semibold text-olive",
      }}
    />
  );
}

// Randevu paneli: solda doğrudan iletişim, sağda form.
function Appointment({ ctx }: { ctx: Ctx }) {
  const { c } = ctx;
  return (
    <div id="randevu" className="scroll-mt-28 grid gap-10 rounded-[2.5rem] bg-clay p-6 text-cream md:p-12 lg:grid-cols-2 lg:gap-14">
      <div className="lg:py-4">
        <Eyebrow tone="cream">{c.contact.eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.1] md:text-5xl">{c.contact.title}</h2>
        <p className="mt-4 max-w-md text-lg text-cream/85">{c.contact.lead}</p>
        <p className="mt-10 text-sm font-bold uppercase tracking-[0.16em] text-butter">{c.contact.or}</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={`tel:${siteConfig.phone}`} className="inline-flex h-14 items-center gap-3 rounded-full bg-cream px-6 text-lg font-bold text-clay transition hover:bg-white">
            <PhoneIcon className="h-5 w-5" />
            {prettyPhone(siteConfig.phone)}
          </a>
          <a
            href={waHref(c.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-3 rounded-full border-2 border-cream/40 px-6 text-lg font-bold transition hover:border-cream"
          >
            WhatsApp
          </a>
        </div>
        <dl className="mt-10 max-w-sm divide-y divide-cream/20 border-y border-cream/20">
          {c.open.rows.map(([day, time]) => (
            <div key={day} className="flex justify-between gap-4 py-2.5">
              <dt className="text-cream/75">{day}</dt>
              <dd className="font-semibold">{time}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="rounded-[2rem] bg-cream p-6 text-ink md:p-8">
        <ContactForm ctx={ctx} />
      </div>
    </div>
  );
}

function Neighborhood({ ctx }: { ctx: Ctx }) {
  const { dict, c } = ctx;
  const n = c.neighborhood;
  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-blush lg:col-span-5">
        <Photo name="moda-tramvay" alt="" sizes="(min-width: 1024px) 28rem, 100vw" position="50% 60%" />
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <Eyebrow>{n.eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.1] md:text-5xl">{n.title}</h2>
        <p className="mt-4 text-lg text-muted">{n.text}</p>
        <address className="mt-6 not-italic text-lg font-semibold">
          {siteConfig.address.street}, {siteConfig.address.city}
        </address>
        <ul className="mt-6 space-y-3">
          {n.transit.map((t) => (
            <li key={t} className="flex items-center gap-3">
              <CheckDot />
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <Hours t={c.open} />
          <a
            href={directionsHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center rounded-full border-2 border-ink/20 px-6 font-bold transition hover:border-ink hover:bg-ink hover:text-cream"
          >
            {dict.map.directions}
          </a>
        </div>
      </div>
    </div>
  );
}

// İç sayfaların üstü: solda başlık, sağda kemer biçimli temsilî fotoğraf.
function PageTop({ eyebrow, title, lead, photo, position, photoLabel }: { eyebrow: string; title: string; lead?: string; photo: PhotoKey; position?: string; photoLabel?: string }) {
  return (
    <Container className="grid items-center gap-10 pt-10 pb-16 md:pt-14 lg:grid-cols-12 lg:pb-20">
      <div className="lg:col-span-7">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 font-display text-5xl leading-[1.05] md:text-6xl">{title}</h1>
        {lead ? <p className="mt-5 max-w-xl text-xl text-muted">{lead}</p> : null}
      </div>
      <div className="relative aspect-[5/4] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-blush lg:col-span-5">
        <Photo name={photo} alt="" priority sizes="(min-width: 1024px) 30rem, 100vw" position={position} />
        {photoLabel ? (
          <span className="absolute bottom-4 left-4 rounded-full border border-white/60 bg-ink/65 px-3 py-1.5 text-xs font-semibold text-white shadow backdrop-blur-sm">
            {photoLabel}
          </span>
        ) : null}
      </div>
    </Container>
  );
}

function home(ctx: Ctx) {
  const { lang, c } = ctx;
  const [l1, l2, l3] = c.hero.title;
  return (
    <>
      {/* 1. Açılış: başlık ve kemer biçimli fotoğraf */}
      <Container className="grid items-center gap-14 pt-10 pb-20 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        <div className="lg:col-span-7">
          <Eyebrow>{c.hero.eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-[2.6rem] leading-[1.08] sm:text-6xl lg:text-[3.4rem] xl:text-[4rem]">
            {l1}{" "}
            <span className="bg-[linear-gradient(transparent_58%,var(--color-butter)_58%,var(--color-butter)_90%,transparent_90%)] [box-decoration-break:clone]">
              {l2}
            </span>{" "}
            {l3}
          </h1>
          <p className="mt-6 max-w-xl text-xl text-muted">{c.hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={`/${lang}/iletisim#randevu`}>{c.hero.cta}</Button>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-ink/20 px-7 text-lg font-bold transition hover:border-ink hover:bg-ink hover:text-cream"
            >
              <PhoneIcon className="h-5 w-5" />
              {prettyPhone(siteConfig.phone)}
            </a>
          </div>
          <ul className="mt-10 space-y-3">
            {c.hero.promises.map((p) => (
              <li key={p} className="flex items-center gap-3 font-semibold">
                <CheckDot />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative lg:col-span-5">
          <div className="relative ml-auto aspect-[4/5] w-[88%] max-w-[500px] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-blush">
            <Photo name="hero" alt="" priority sizes="(min-width: 1024px) 34rem, 88vw" position="67% 55%" />
            <span className="absolute bottom-5 right-5 rounded-full border border-white/60 bg-ink/60 px-3 py-1.5 text-xs font-semibold text-white shadow backdrop-blur-sm">
              {lang === "tr" ? "Temsili klinik konsepti" : "Illustrative clinic concept"}
            </span>
          </div>
          <div className="absolute bottom-6 left-0 aspect-square w-[40%] max-w-[220px] overflow-hidden rounded-full border-[10px] border-paper bg-sage">
            <Photo name="bekleme" alt="" sizes="(min-width: 1024px) 14rem, 40vw" position="40% 60%" />
          </div>
          <div className="absolute right-0 top-8 max-w-[230px] rotate-2 rounded-3xl bg-butter p-5 shadow-[0_18px_40px_-18px_rgba(43,33,27,0.5)] md:right-[-0.5rem]">
            <p className="font-display text-xl">{c.urgent.title}</p>
            <p className="mt-1 text-sm">{c.urgent.text}</p>
            <a href={`tel:${siteConfig.phone}`} className="mt-3 inline-flex items-center gap-2 font-bold text-clay-dark underline underline-offset-4">
              <PhoneIcon />
              {prettyPhone(siteConfig.phone)}
            </a>
          </div>
        </div>
      </Container>

      {/* 2. Nasıl çalışırız */}
      <Container>
        <Approach t={c.approach} />
      </Container>

      {/* 3. Hizmetler */}
      <Container className="grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHead eyebrow={c.services.eyebrow} title={c.services.title} lead={c.services.lead} />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-blush">
              <Photo name="muayene" alt="" sizes="(min-width: 1024px) 30rem, 100vw" position="45% 60%" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <ServiceList t={c.services} conceptLabel={lang === "tr" ? "Temsili konsept görsel" : "Illustrative concept visual"} />
          <p className="mt-6 text-sm text-muted">{c.legal.disclaimer}</p>
        </div>
      </Container>

      {/* 4. Çocuklar için */}
      <Container>
        <div className="grid overflow-hidden rounded-[2.5rem] bg-butter md:grid-cols-2">
          <div className="p-8 md:p-14">
            <Eyebrow tone="cream">{c.kids.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.1] md:text-5xl">{c.kids.title}</h2>
            <p className="mt-5 text-lg">{c.kids.text}</p>
            <p className="mt-8 flex gap-3 rounded-3xl bg-cream/80 p-5 text-base">
              <span aria-hidden="true" className="font-display text-2xl leading-none text-clay">
                ?
              </span>
              {c.kids.note}
            </p>
          </div>
          <div className="relative min-h-[300px]">
            <Photo name="service-pediatric" alt="" sizes="(min-width: 768px) 40rem, 100vw" position="50% 50%" />
            <span className="absolute bottom-4 right-4 rounded-full border border-white/60 bg-ink/60 px-3 py-1.5 text-xs font-semibold text-white shadow backdrop-blur-sm">
              {lang === "tr" ? "Temsili konsept görsel" : "Illustrative concept visual"}
            </span>
          </div>
        </div>
      </Container>

      {/* 5. Ekip */}
      <Container className="py-24 md:py-32">
        <SectionHead eyebrow={c.team.eyebrow} title={c.team.title} lead={c.team.lead} />
        <TeamGrid t={c.team} />
      </Container>

      {/* 6. Mahalle */}
      <div className="bg-blush/50 py-24 md:py-32">
        <Container>
          <Neighborhood ctx={ctx} />
        </Container>
      </div>

      {/* 7. Sık sorulanlar */}
      <Container className="grid gap-10 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>{c.guide.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.1] md:text-5xl">{c.guide.title}</h2>
          <div className="mt-8">
            <TextLink href={`/${lang}/hasta-rehberi`}>{c.guide.more}</TextLink>
          </div>
        </div>
        <div className="lg:col-span-8">
          <Faq items={c.guide.items.slice(0, 3)} />
        </div>
      </Container>

      {/* 8. Randevu */}
      <Container className="pb-24 md:pb-32">
        <Appointment ctx={ctx} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "hizmetler",
    title: (c) => c.nav.items[0].label,
    render: ({ lang, c }) => (
      <>
        <PageTop eyebrow={c.services.eyebrow} title={c.services.title} lead={c.services.lead} photo="hero" position="67% 55%" photoLabel={lang === "tr" ? "Temsili klinik konsepti" : "Illustrative clinic concept"} />
        <Container className="grid gap-12 pb-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ServiceList t={c.services} conceptLabel={lang === "tr" ? "Temsili konsept görsel" : "Illustrative concept visual"} />
            <p className="mt-6 max-w-2xl text-sm text-muted">{c.legal.disclaimer}</p>
          </div>
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl bg-butter p-6">
              <p className="font-display text-2xl">{c.urgent.title}</p>
              <p className="mt-2">{c.urgent.text}</p>
              <a href={`tel:${siteConfig.phone}`} className="mt-4 inline-flex items-center gap-2 font-bold text-clay-dark underline underline-offset-4">
                <PhoneIcon />
                {prettyPhone(siteConfig.phone)}
              </a>
            </div>
            <Hours t={c.open} />
            <Button href={`/${lang}/iletisim#randevu`}>{c.nav.cta}</Button>
          </aside>
        </Container>
        <Container className="pb-24">
          <Approach t={c.approach} />
        </Container>
      </>
    ),
  },
  {
    slug: "ekibimiz",
    title: (c) => c.nav.items[1].label,
    render: ({ c }) => (
      <>
        <PageTop eyebrow={c.team.eyebrow} title={c.team.title} lead={c.team.lead} photo="bekleme" position="50% 65%" />
        <Container className="pb-20">
          <TeamGrid t={c.team} />
        </Container>
        <Container className="pb-24">
          <h2 className="font-display text-3xl md:text-4xl">{c.team.place}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {(["bekleme-gunes", "muayene", "unite"] as const).map((p, i) => (
              <li key={p} className={`relative aspect-[4/5] overflow-hidden bg-blush ${i === 1 ? "rounded-t-[999px] rounded-b-[2rem]" : "rounded-[2rem]"}`}>
                <Photo name={p} alt="" sizes="(min-width: 768px) 25rem, 100vw" position={p === "bekleme-gunes" ? "62% 60%" : "50% 55%"} />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{c.legal.photos}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "hasta-rehberi",
    title: (c) => c.nav.items[2].label,
    render: ({ lang, c }) => (
      <>
        <PageTop eyebrow={c.guide.eyebrow} title={c.guide.title} lead={c.guide.lead} photo="fircalar" position="40% 50%" />
        <Container className="grid gap-12 pb-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Faq items={c.guide.items} />
          </div>
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl bg-sage p-6">
              <p className="font-display text-2xl text-olive">{c.guide.bring.title}</p>
              <ul className="mt-4 space-y-3">
                {c.guide.bring.items.map((i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream text-olive">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12 4.5 4.5L19 7" />
                      </svg>
                    </span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-butter p-6">
              <p className="font-display text-2xl">{c.urgent.title}</p>
              <p className="mt-2">{c.urgent.text}</p>
              <a href={`tel:${siteConfig.phone}`} className="mt-4 inline-flex items-center gap-2 font-bold text-clay-dark underline underline-offset-4">
                <PhoneIcon />
                {prettyPhone(siteConfig.phone)}
              </a>
            </div>
            <Button href={`/${lang}/iletisim#randevu`}>{c.nav.cta}</Button>
          </aside>
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[3].label,
    render: (ctx) => (
      <>
        <PageTop eyebrow={ctx.c.contact.eyebrow} title={ctx.c.nav.items[3].label} lead={ctx.c.contact.lead} photo="hero" position="67% 55%" photoLabel={ctx.lang === "tr" ? "Temsili klinik konsepti" : "Illustrative clinic concept"} />
        <Container className="pb-24">
          <Appointment ctx={ctx} />
        </Container>
        <Container className="pb-24">
          <Neighborhood ctx={ctx} />
        </Container>
      </>
    ),
  },
]);
