"use client";

import { trackClick } from "../track";

type Props = {
  whatsapp: string;
  phone: string;
  message: string;
  labels: { whatsapp: string; call: string };
};

// Sadece telefonda, ekranın altında sabit durur.
export function WhatsAppBar({ whatsapp, phone, message, labels }: Props) {
  const waHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
  const base =
    "flex h-12 flex-1 items-center justify-center rounded text-base font-semibold";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-white/10 bg-canvas/95 p-3 backdrop-blur md:hidden">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackClick("whatsapp")}
        className={`${base} bg-[#25D366] text-[#04150c]`}
      >
        {labels.whatsapp}
      </a>
      <a
        href={`tel:${phone}`}
        onClick={() => trackClick("call")}
        className={`${base} border border-white/15 bg-card text-ink`}
      >
        {labels.call}
      </a>
    </div>
  );
}
