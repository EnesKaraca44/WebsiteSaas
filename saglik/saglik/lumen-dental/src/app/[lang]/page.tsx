import { siteConfig } from "@/kit/config";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { BeforeAfter } from "@/lumen/components/BeforeAfter";
import { Photo } from "@/lumen/components/Photo";
import {
  ButtonLink,
  Container,
  DoctorCards,
  PackageCards,
  ProcessList,
  SectionHead,
  TreatmentCards,
  ValueCards,
} from "@/lumen/components/sections";
import { loadPage } from "@/lumen/page-helpers";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang, dict, c } = await loadPage(params);
  const ba = c.beforeAfter.items[0];

  return (
    <>
      <HeroVideo
        // Gerçek videolar gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                          mobileSrc="/video/acilis-9x16.mp4"
        //                          poster="/video/acilis-poster.webp"
        heightClassName="min-h-[88svh]"
        className="lg:items-center"
        fallbackClassName="bg-sand"
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
        // Video gelene kadar zeminde aydınlık klinik fotoğrafı (temsilî, kişi yok).
        backdrop={
          <Photo name="hero" alt="" priority sizes="100vw" position="62% 50%" />
        }
      >
        {/* Yazı okunur kalsın diye açık renkli örtü: telefonda alttan (yazı altta),
            bilgisayarda soldan (yazı solda); fotoğrafın sağ yarısı açık kalır. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-cream from-35% via-cream/80 to-cream/10 lg:bg-gradient-to-r lg:from-cream lg:from-30% lg:via-cream/80 lg:to-cream/0"
        />
        <Container className="w-full pb-20 pt-8 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12 lg:py-16">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-oak">
              {c.hero.eyebrow}
            </p>
            <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
              {c.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink/80">{c.hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href={`/${lang}/iletisim`}>{c.hero.cta}</ButtonLink>
              <ButtonLink href={`/${lang}/tedaviler`} variant="secondary">
                {c.hero.secondary}
              </ButtonLink>
            </div>
          </div>
        </Container>
        <span className="absolute bottom-4 right-4 rounded-full border border-white/60 bg-ink/55 px-3 py-1.5 text-xs text-white shadow backdrop-blur">
          {lang === "tr" ? "Konsept klinik görseli" : "Concept clinic visual"}
        </span>
      </HeroVideo>

      <Container className="py-20">
        <ValueCards items={c.values} />
      </Container>

      <Container className="py-12">
        <SectionHead
          title={c.sections.treatmentsTitle}
          lead={c.sections.treatmentsLead}
        />
        <TreatmentCards
          lang={lang}
          items={c.treatments}
          more={c.sections.more}
        />
      </Container>

      <Container className="py-20">
        <SectionHead
          title={c.sections.doctorsTitle}
          lead={c.sections.doctorsLead}
        />
        <DoctorCards items={c.doctors} />
        <p className="mt-4 text-sm italic text-ink/65">
          {c.sections.doctorsPlaceholder}
        </p>
      </Container>

      <div className="bg-sand">
        <Container className="grid gap-12 py-20 md:grid-cols-2 md:items-center">
          <div>
            <SectionHead
              title={c.sections.beforeAfterTitle}
              lead={c.sections.beforeAfterLead}
            />
            <p className="text-sm text-ink/70">{c.legal.disclaimer}</p>
          </div>
          <div>
            <BeforeAfter
              title={ba.title}
              before={c.beforeAfter.before}
              after={c.beforeAfter.after}
              procedureDate={ba.procedureDate}
              photoDate={ba.photoDate}
              procedureLabel={c.beforeAfter.procedureDate}
              photoLabel={c.beforeAfter.photoDate}
              placeholder={c.beforeAfter.placeholder}
              locale={lang}
              beforeImage="compareBefore"
              afterImage="compareAfter"
              conceptOnly
            />
            <div className="mt-6">
              <ButtonLink href={`/${lang}/iletisim`}>{c.hero.cta}</ButtonLink>
            </div>
          </div>
        </Container>
      </div>

      <Container className="grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center">
        <div>
          <SectionHead
            title={c.sections.processTitle}
            lead={c.sections.processLead}
          />
          <ProcessList steps={c.process} />
          <p className="mt-8 max-w-xl text-sm text-ink/70">{c.travelNote}</p>
        </div>
        {/* Sağ sütun boş kalmasın: sakin bekleme alanı (temsilî fotoğraf). */}
        {/* Fotoğrafın üstü düz tavan: biraz yakınlaştırıp oturma grubuna odaklanır. */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand lg:aspect-square">
          <Photo
            name="bekleme"
            alt=""
            sizes="(min-width: 1024px) 60vw, 130vw"
            position="50% 80%"
            className="origin-[55%_92%] scale-[1.35] lg:scale-[1.5]"
          />
        </div>
      </Container>

      {/* Paketler ve fiyat: sadece yabancı dil sürümünde (yasal kural). */}
      {c.packages ? (
        <div className="bg-sand">
          <Container className="py-20">
            <SectionHead
              title={c.sections.packagesTitle}
              lead={c.sections.packagesLead}
            />
            <PackageCards
              tiers={c.packages.tiers}
              popular={c.packages.popular}
            />
            <p className="mt-6 text-sm italic text-ink/65">{c.packages.note}</p>
          </Container>
        </div>
      ) : null}

      <Container className="grid gap-12 py-20 md:grid-cols-2">
        <LeadForm
          locale={lang}
          sector={siteConfig.sector}
          labels={dict.form}
        />
        <MapBlock site={siteConfig} labels={dict.map} />
      </Container>
    </>
  );
}
