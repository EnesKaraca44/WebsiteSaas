import { siteConfig } from "../config";
import type { Dictionary } from "../dictionaries";
import { AnalyticsGate, ConsentBanner } from "./ConsentBanner";
import { ConceptNote } from "./ConceptNote";
import { JsonLd } from "./JsonLd";
import { WhatsAppBar } from "./WhatsAppBar";
import { WhatsAppSplit } from "./WhatsAppSplit";

// Her sitede aynı olan görünmez parçalar: WhatsApp çubuğu ve hat dağıtımı, çerez kutusu,
// istatistik kapısı, işletme bilgisi (schema) ve "Konsept çalışma" etiketi.
// Layout'un body'sinin sonuna konur.
export function KitShell({
  dict,
  whatsappMessage,
}: {
  dict: Dictionary;
  whatsappMessage?: string; // Projeye özel hazır WhatsApp mesajı
}) {
  return (
    <>
      {siteConfig.isConcept ? <ConceptNote label={dict.notes.concept} /> : null}
      <WhatsAppBar
        whatsapp={siteConfig.whatsapp}
        phone={siteConfig.phone}
        message={whatsappMessage ?? dict.whatsappMessage}
        labels={dict.common}
      />
      <WhatsAppSplit numbers={siteConfig.whatsappNumbers} />
      <ConsentBanner labels={dict.consent} />
      <AnalyticsGate analyticsId={siteConfig.analyticsId} />
      <JsonLd site={siteConfig} />
    </>
  );
}
