"use client";

import { trackClick } from "../track";

type Props = {
  whatsapp: string;
  phone: string;
  message: string;
  labels: { whatsapp: string; call: string };
  dark?: boolean; // Koyu temalı sitelerde çubuk da koyu olur
};

// Sadece telefonda, ekranın altında sabit durur.
export function WhatsAppBar({ whatsapp, phone, message, labels, dark = false }: Props) {
  const waHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
  const base =
    "flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-base font-semibold";

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t p-3 backdrop-blur md:hidden ${
        dark ? "border-white/10 bg-black/85" : "border-black/10 bg-white/95"
      }`}
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackClick("whatsapp")}
        className={`${base} bg-[#25D366] text-black`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4 5.2 5.2 0 0 0 3.2.7 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
        </svg>
        {labels.whatsapp}
      </a>
      <a
        href={`tel:${phone}`}
        onClick={() => trackClick("call")}
        className={`${base} ${dark ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-black text-white"}`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
        </svg>
        {labels.call}
      </a>
    </div>
  );
}
