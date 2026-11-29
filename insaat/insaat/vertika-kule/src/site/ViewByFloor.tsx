"use client";

import { useEffect, useState } from "react";
import { Photo, type PhotoKey } from "./Photo";

type Props = {
  floors: { floor: number; photo: PhotoKey; position?: string }[];
  captions: string[];
  floorLabel: string;
  rulerLabel: string;
  render: string;
};

// Her bölüm bir kat. Sağdaki dikey kat cetveli hangi katta olduğunu gösterir, tıklayınca o kata kaydırır.
export function ViewByFloor({ floors, captions, floorLabel, rulerLabel, render }: Props) {
  const [active, setActive] = useState(floors[0].floor);

  useEffect(() => {
    const els = floors.map((f) => document.getElementById(`kat-${f.floor}`)).filter((e): e is HTMLElement => e !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number(entry.target.getAttribute("data-floor")));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [floors]);

  const go = (floor: number) => document.getElementById(`kat-${floor}`)?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div className="relative">
      <nav
        aria-label={rulerLabel}
        className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col-reverse gap-1 border border-line bg-night/80 px-1.5 py-3 backdrop-blur md:flex"
      >
        {floors.map((f) => (
          <button
            key={f.floor}
            onClick={() => go(f.floor)}
            aria-current={active === f.floor ? "true" : undefined}
            aria-label={`${floorLabel} ${f.floor}`}
            className={`h-10 w-10 text-sm transition ${active === f.floor ? "bg-champagne text-night" : "text-mist hover:text-snow"}`}
          >
            {f.floor}
          </button>
        ))}
      </nav>

      <div className="space-y-4">
        {floors.map((f, i) => (
          <section key={f.floor} id={`kat-${f.floor}`} data-floor={f.floor} className="relative isolate h-[78svh] min-h-96 overflow-hidden bg-deep">
            <Photo name={f.photo} alt={captions[i]} sizes="100vw" position={f.position} />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-14">
              <p className="text-8xl font-extralight leading-none md:text-9xl">
                {f.floor}
                <span className="ml-3 text-lg font-light text-mist">{floorLabel}</span>
              </p>
              <p className="mt-4 max-w-md text-lg text-snow/90">{captions[i]}</p>
            </div>
            <span className="absolute right-4 top-4 bg-night/70 px-2 py-1 text-[11px] text-mist">{render}</span>
          </section>
        ))}
      </div>
    </div>
  );
}
