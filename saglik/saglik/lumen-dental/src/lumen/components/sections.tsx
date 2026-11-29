import Link from "next/link";
import type { ReactNode } from "react";
import type { Doctor, Step, Tier, Treatment } from "../content";
import { Photo, type PhotoKey } from "./Photo";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>
  );
}

export function SectionHead({
  title,
  lead,
  eyebrow,
}: {
  title: string;
  lead?: string;
  eyebrow?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-oak">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
        {title}
      </h2>
      <span aria-hidden="true" className="mt-4 block h-px w-16 bg-gold" />
      {lead ? <p className="mt-5 text-lg text-ink/75">{lead}</p> : null}
    </div>
  );
}

// photo verilirse başlığın yanında (telefonda altında) temsilî bir mekân fotoğrafı durur.
export function PageTitle({
  title,
  lead,
  photo,
  photoLabel,
  position,
  photoClassName,
}: {
  title: string;
  lead?: string;
  photo?: PhotoKey;
  photoLabel?: string;
  position?: string;
  photoClassName?: string; // örn. yakınlaştırma: "origin-bottom scale-125"
}) {
  return (
    <div className="border-b border-ink/10 bg-sand">
      <Container
        className={
          photo
            ? "grid gap-10 py-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center md:py-16"
            : "py-16 md:py-20"
        }
      >
        <div>
          <h1 className="font-display text-5xl font-semibold md:text-6xl">
            {title}
          </h1>
          <span aria-hidden="true" className="mt-5 block h-px w-20 bg-gold" />
          {lead ? (
            <p className="mt-5 max-w-2xl text-lg text-ink/75">{lead}</p>
          ) : null}
        </div>
        {photo ? (
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink/5 shadow-xl md:aspect-[4/3]">
            <Photo
              name={photo}
              alt=""
              priority
              sizes="(min-width: 1152px) 32rem, (min-width: 768px) 45vw, 100vw"
              position={position}
              className={photoClassName}
            />
            {photoLabel ? (
              <span className="absolute bottom-4 left-4 rounded-full border border-white/50 bg-ink/70 px-3 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur">
                {photoLabel}
              </span>
            ) : null}
          </div>
        ) : null}
      </Container>
    </div>
  );
}

export function ValueCards({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {items.map((v, i) => (
        <li key={v.title} className="rounded-2xl bg-sand p-7">
          <span className="font-display text-3xl text-gold">0{i + 1}</span>
          <h3 className="mt-3 text-lg font-semibold">{v.title}</h3>
          <p className="mt-2 text-ink/75">{v.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function TreatmentCards({
  lang,
  items,
  more,
}: {
  lang: string;
  items: Treatment[];
  more: string;
}) {
  const treatmentPhotos: Record<string, PhotoKey> = {
    implant: "implant",
    "gulus-tasarimi": "smile",
    beyazlatma: "whitening",
    "seffaf-plak": "aligner",
    dolgu: "filling",
  };

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <li key={t.slug}>
          <Link
            href={`/${lang}/tedaviler/${t.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <Photo
                name={treatmentPhotos[t.slug] ?? "klinik"}
                alt=""
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-ink shadow-sm backdrop-blur">
                {lang === "tr" ? "3D konsept görsel" : "3D concept visual"}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-2xl font-semibold">{t.title}</h3>
              <p className="mt-2 flex-1 text-ink/75">{t.summary}</p>
              <span className="mt-5 text-sm font-semibold text-oak underline-offset-4 group-hover:underline">
                {more} →
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function initials(name: string) {
  return name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

// Doktor fotoğrafı yerine baş harfler. Yapay zekâ ile sahte doktor görseli yapılmaz.
export function DoctorCards({ items }: { items: Doctor[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {items.map((d) => (
        <li key={d.name} className="rounded-2xl border border-ink/10 bg-white p-6">
          <div
            aria-hidden="true"
            className="flex h-20 w-20 items-center justify-center rounded-full bg-sand font-display text-3xl text-oak"
          >
            {initials(d.name)}
          </div>
          <h3 className="mt-5 text-lg font-semibold">{d.name}</h3>
          <p className="text-sm font-semibold uppercase tracking-wider text-oak">
            {d.title}
          </p>
          <p className="mt-3 text-ink/75">{d.bio}</p>
        </li>
      ))}
    </ul>
  );
}

export function ProcessList({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative space-y-8 border-l border-gold/60 pl-8">
      {steps.map((s, i) => (
        <li key={s.title} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[2.85rem] flex h-8 w-8 items-center justify-center rounded-full bg-ink text-sm font-semibold text-cream"
          >
            {i + 1}
          </span>
          <h3 className="text-lg font-semibold">{s.title}</h3>
          <p className="mt-1 max-w-xl text-ink/75">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function PackageCards({
  tiers,
  popular,
}: {
  tiers: Tier[];
  popular: string;
}) {
  return (
    <ul className="grid items-stretch gap-6 md:grid-cols-3">
      {tiers.map((t) => (
        <li
          key={t.name}
          className={`flex flex-col rounded-2xl border p-7 ${
            t.highlight
              ? "border-gold bg-white shadow-lg md:-my-3 md:py-10"
              : "border-ink/10 bg-white"
          }`}
        >
          {t.highlight ? (
            <span className="mb-3 w-fit rounded-full bg-ink px-3 py-1 text-xs font-semibold text-cream">
              {popular}
            </span>
          ) : null}
          <h3 className="font-display text-3xl font-semibold">{t.name}</h3>
          <p className="mt-2 text-xl text-oak">{t.price}</p>
          <ul className="mt-6 space-y-3 text-ink/80">
            {t.includes.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="text-gold">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
            {f.q}
            <span
              aria-hidden="true"
              className="text-2xl text-gold transition group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl text-ink/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const style =
    variant === "primary"
      ? "bg-ink text-cream hover:bg-oak"
      : "border border-ink/40 text-ink hover:bg-ink hover:text-cream";
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center rounded-full px-7 text-base font-semibold transition ${style}`}
    >
      {children}
    </Link>
  );
}
