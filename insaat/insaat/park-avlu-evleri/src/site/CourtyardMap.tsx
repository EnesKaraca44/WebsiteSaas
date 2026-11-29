"use client";

import { useState } from "react";
import { Photo } from "./Photo";

export type Spot = { id: string; title: string; text: string; x: number; y: number };

// Avluyu tepeden gösteren fotoğraf; üzerindeki noktalara basınca o alanı anlatır.
export function CourtyardMap({ spots, render }: { spots: Spot[]; render: string }) {
  const [active, setActive] = useState(spots[0].id);
  const cur = spots.find((s) => s.id === active) ?? spots[0];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="relative mx-auto aspect-[3/4] w-full max-w-xl overflow-hidden rounded-md bg-sage lg:col-span-6 lg:max-w-none">
        <Photo name="hero" alt="" sizes="(min-width: 1024px) 50vw, 100vw" />
        {spots.map((s) => {
          const on = s.id === active;
          return (
            <button
              key={s.id}
              type="button"
              aria-label={s.title}
              aria-pressed={on}
              onClick={() => setActive(s.id)}
              onMouseEnter={() => setActive(s.id)}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <span
                className={`block h-5 w-5 rounded-full border-2 border-paper shadow-lg transition ${
                  on ? "scale-150 bg-marigold" : "bg-forest/80 hover:bg-marigold"
                }`}
              />
              {on ? <span aria-hidden="true" className="absolute inset-0 -z-10 animate-ping rounded-full bg-marigold/70" /> : null}
            </button>
          );
        })}
        <span className="absolute bottom-3 left-3 rounded-sm bg-paper/90 px-3 py-1 text-xs text-ink/70">{render}</span>
      </div>

      <div className="lg:col-span-6">
        <div aria-live="polite" className="rounded-md bg-forest p-8 text-paper md:p-10">
          <h3 className="text-4xl md:text-5xl">{cur.title}</h3>
          <p className="mt-4 text-lg text-paper/80">{cur.text}</p>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {spots.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setActive(s.id)}
                aria-pressed={s.id === active}
                className={`h-11 rounded-sm px-5 font-medium transition ${
                  s.id === active ? "bg-forest text-paper" : "border border-ink/25 hover:border-ink hover:bg-sage"
                }`}
              >
                {s.title}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
