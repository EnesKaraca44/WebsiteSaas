"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { Photo, type PhotoKey } from "./Photo";

type Item = { photo: PhotoKey; caption: string; cell: string; ratio: string };

// Fotoğrafa tıklayınca tam ekran açılır; ok tuşları ve Esc çalışır.
export function GalleryGrid({ items, close, prev, next }: { items: Item[]; close: string; prev: string; next: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  const cur = open === null ? null : items[open];

  return (
    <>
      <ul className="grid gap-5 md:grid-cols-12">
        {items.map((g, i) => (
          <li key={g.caption} className={`reveal ${g.cell}`}>
            <button type="button" onClick={() => setOpen(i)} className={`zoom relative block w-full cursor-zoom-in bg-stone ${g.ratio}`} aria-label={g.caption}>
              <Photo name={g.photo} alt={g.caption} sizes="(min-width: 768px) 60vw, 100vw" />
            </button>
            <p className="mt-3 flex gap-3 text-sm text-ink/70">
              <span className="text-terra">{String(i + 1).padStart(2, "0")}</span>
              {g.caption}
            </p>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === ref.current) setOpen(null);
        }}
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/95"
      >
        {cur ? (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-4 md:p-12">
            <div className="relative h-[78svh] w-full max-w-6xl">
              <Photo name={cur.photo} alt={cur.caption} sizes="100vw" className="object-contain" />
            </div>
            <p className="mt-5 flex gap-4 text-chalk">
              <span className="tabular-nums text-chalk/55">
                {String(open! + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              {cur.caption}
            </p>
            <button type="button" onClick={() => setOpen(null)} className="absolute right-4 top-4 h-11 border border-chalk/50 px-5 text-[13px] uppercase tracking-[0.16em] text-chalk hover:bg-chalk hover:text-ink">
              {close}
            </button>
            <button
              type="button"
              aria-label={prev}
              onClick={() => setOpen((open! - 1 + items.length) % items.length)}
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-chalk/50 text-chalk hover:bg-chalk hover:text-ink"
            >
              <Icon name="arrow" className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              aria-label={next}
              onClick={() => setOpen((open! + 1) % items.length)}
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-chalk/50 text-chalk hover:bg-chalk hover:text-ink"
            >
              <Icon name="arrow" className="h-5 w-5" />
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
