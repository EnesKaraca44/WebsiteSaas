import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { siteConfig } from "@/kit/config";
import type { Content } from "../content";

type Props = { c: Content; consentLabel: string };

export function SiteFooter({ c, consentLabel }: Props) {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-sand">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-12 text-sm text-ink/80">
        <p className="font-display text-2xl text-ink">
          Lumen<span className="text-gold">.</span>{" "}
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-oak">
            Dental İstanbul
          </span>
        </p>
        <address className="not-italic">
          {siteConfig.address.street}, {siteConfig.address.city}
        </address>

        <div className="space-y-1 border-t border-ink/10 pt-6">
          <p>{c.legal.disclaimer}</p>
          {c.legal.authorization ? <p>{c.legal.authorization}</p> : null}
          <p>{c.legal.updated}</p>
          <p>{c.legal.editor}</p>
          <p className="italic">{c.legal.concept}</p>
        </div>

        <ConsentReopenButton
          label={consentLabel}
          className="underline underline-offset-4"
        />
      </div>
    </footer>
  );
}
