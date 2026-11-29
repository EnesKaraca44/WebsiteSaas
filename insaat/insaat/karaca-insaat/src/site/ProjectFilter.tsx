"use client";

import { useState } from "react";
import type { Locale } from "@/kit/locales";
import { projects, type ProjectKind, type Texts } from "./content";
import { ProjectCard } from "./ProjectCard";

const kinds: ProjectKind[] = ["housing", "commercial", "renewal", "contract"];

// Projeler sayfası: türe göre süzülen, fotoğraflı proje kartları.
export function ProjectFilter({ lang, t }: { lang: Locale; t: Texts["labels"] }) {
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const list = projects.filter((p) => p.photo && (kind === "all" || p.kind === kind));
  const count = (k: ProjectKind | "all") => projects.filter((p) => p.photo && (k === "all" || p.kind === k)).length;

  return (
    <div>
      <div role="tablist" aria-label={t.type} className="mb-10 flex flex-wrap gap-2">
        {(["all", ...kinds] as const).map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={kind === k}
            onClick={() => setKind(k)}
            disabled={count(k) === 0}
            className={`flex h-11 items-center gap-2 px-5 text-[14px] font-semibold transition disabled:opacity-40 ${
              kind === k ? "bg-ink text-white" : "border border-ink/15 bg-white hover:border-ink"
            }`}
          >
            {k === "all" ? t.all : t.kind[k]}
            <span className={`text-xs ${kind === k ? "text-signal" : "text-steel"}`}>{count(k)}</span>
          </button>
        ))}
      </div>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <ProjectCard p={p} lang={lang} t={t} />
          </li>
        ))}
      </ul>
    </div>
  );
}
