"use client";

import { Icon } from "./Icons";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-11 items-center gap-2.5 bg-ink px-5 text-[13px] font-medium uppercase tracking-[0.16em] text-chalk transition hover:bg-terra"
    >
      <Icon name="download" className="h-4 w-4" />
      {label}
    </button>
  );
}
