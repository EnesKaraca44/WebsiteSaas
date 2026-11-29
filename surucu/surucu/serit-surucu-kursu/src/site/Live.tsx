"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { LeadForm } from "@/kit/components/LeadForm";
import { classSize, groupKeys, officeHours, quiz, seatPlan, termMondays, type SignKind, type Texts } from "./content";
import { fill, Icon, RoadSign } from "./ui";

// Tarayıcıda çalışan parçalar: dönem panosu, üst şerit, "şu an açığız" rozeti, deneme sınavı,
// ön kayıt formu ve formu dolduran bağlantılar. Saatler hep İstanbul saatidir (sabit UTC+3).

// ---------- Saat ----------

const IST_OFFSET = 3 * 60 * 60 * 1000;

// Dakika değişince yeniden çizilir. Sunucuda null döner: statik HTML ile ilk çizim aynı olsun.
const subscribeClock = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60_000);
function useMinute() {
  return useSyncExternalStore(subscribeClock, minuteNow, () => null);
}

function istanbulParts(ms: number) {
  const t = new Date(ms + IST_OFFSET);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate(), wd: t.getUTCDay(), min: t.getUTCHours() * 60 + t.getUTCMinutes() };
}

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

// ---------- Dönem takvimi ----------

type Term = { y: number; m: number; d: number; startsAt: number }; // startsAt: başlangıç günü 00:00 (İstanbul), ms

function nthMonday(y: number, m: number, n: number) {
  const wd = new Date(Date.UTC(y, m, 1)).getUTCDay();
  return 1 + ((8 - wd) % 7) + (n - 1) * 7;
}

// Bugünden sonraki ilk `count` dönem (her ayın termMondays'deki pazartesileri).
function termsAt(ms: number, count = 3): Term[] {
  const now = istanbulParts(ms);
  const today = Date.UTC(now.y, now.m, now.d);
  const out: Term[] = [];
  for (let i = 0; out.length < count && i < 6; i++) {
    const y = now.y + Math.floor((now.m + i) / 12);
    const m = (now.m + i) % 12;
    for (const n of termMondays) {
      const d = nthMonday(y, m, n);
      const day = Date.UTC(y, m, d);
      if (day > today && out.length < count) out.push({ y, m, d, startsAt: day - IST_OFFSET });
    }
  }
  return out;
}

const localeOf = (lang: string) => (lang === "tr" ? "tr-TR" : "en-GB");

// Formdaki "dönem" seçeneği ve üst şeritte kullanılan uzun ad: "1 Aralık Pazartesi"
function termLabel(t: Term, lang: string) {
  return new Intl.DateTimeFormat(localeOf(lang), { day: "numeric", month: "long", weekday: "long", timeZone: "UTC" }).format(Date.UTC(t.y, t.m, t.d));
}

function termShort(t: Term, lang: string) {
  const date = Date.UTC(t.y, t.m, t.d);
  return {
    day: String(t.d).padStart(2, "0"),
    month: new Intl.DateTimeFormat(localeOf(lang), { month: "short", timeZone: "UTC" }).format(date).replace(".", ""),
    weekday: new Intl.DateTimeFormat(localeOf(lang), { weekday: "short", timeZone: "UTC" }).format(date),
  };
}

// ---------- Formu doldurma ----------

export const FIELD = { license: "ehliyet sınıfı", group: "grup", term: "dönem" } as const;
const FILLED_EVENT = "serit:filled";

// Ön kayıt formundaki alanları doldurur ve forma kaydırır.
export function fillForm(values: Record<string, string>, target = "on-kayit") {
  for (const [name, value] of Object.entries(values)) {
    const radio = document.querySelector<HTMLInputElement>(`input[type="radio"][name="${name}"][value="${CSS.escape(value)}"]`);
    if (radio) {
      radio.checked = true;
      continue;
    }
    const el = document.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${name}"]:not([type="radio"])`);
    if (el) el.value = value;
  }
  document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${target}`);
  window.dispatchEvent(new CustomEvent(FILLED_EVENT));
}

export function FillLink({ values, className, children }: { values: Record<string, string>; className?: string; children: ReactNode }) {
  return (
    <a
      href="#on-kayit"
      className={className}
      onClick={(e: MouseEvent) => {
        e.preventDefault();
        fillForm(values);
      }}
    >
      {children}
    </a>
  );
}

// Telefon menüsü: bir bağlantıya dokununca kapanır (tek sayfa, adres değişmez).
export function AnchorMenu({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details
      ref={ref}
      className={className}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) ref.current?.removeAttribute("open");
      }}
    >
      {children}
    </details>
  );
}

// ---------- Üst şerit ----------

type GroupNames = Texts["groupNames"];

export function Ribbon({ lang, t, groupNames }: { lang: string; t: Texts["ribbon"]; groupNames: GroupNames }) {
  const minute = useMinute();
  const term = minute === null ? null : termsAt(minute * 60_000, 1)[0];
  // Sıradaki dönemde yeri en az kalan (ama dolmamış) grup
  const tight = groupKeys.filter((g) => seatPlan[g][0] > 0).sort((a, b) => seatPlan[a][0] - seatPlan[b][0])[0];
  const group = lang === "tr" ? groupNames[tight].name : groupNames[tight].name.toLocaleLowerCase("en");
  return (
    <a href="#donemler" className="group flex min-h-10 items-center justify-center gap-x-2 bg-lane px-4 py-2 text-center text-[13px] font-semibold text-ink sm:text-sm">
      <span aria-hidden="true" className="hidden h-2 w-2 shrink-0 rounded-full bg-go sm:inline-block" />
      <span>
        {term ? (
          <>
            <strong className="font-bold">{fill(t.starts, { date: termLabel(term, lang) })}</strong>
            <span className="hidden md:inline"> · {fill(t.seats, { group, n: seatPlan[tight][0] })}</span>
          </>
        ) : (
          <strong className="font-bold">{t.open}</strong>
        )}
      </span>
      <span className="hidden font-bold underline decoration-2 underline-offset-4 group-hover:no-underline sm:inline">{t.cta} →</span>
    </a>
  );
}

// ---------- Ofis: şu an açık mı? ----------

export function OfficeChip({ t, className = "" }: { t: Texts["office"]; className?: string }) {
  const minute = useMinute();
  let text: string | null = null;
  let open = false;
  if (minute !== null) {
    const now = istanbulParts(minute * 60_000);
    const today = officeHours.find((h) => h.days.includes(now.wd));
    const tomorrow = officeHours.find((h) => h.days.includes((now.wd + 1) % 7));
    if (today && now.min >= toMin(today.opens) && now.min < toMin(today.closes)) {
      open = true;
      text = fill(t.open, { time: today.closes });
    } else if (today && now.min < toMin(today.opens)) {
      text = fill(t.closedToday, { time: today.opens });
    } else if (tomorrow) {
      text = fill(t.closedTomorrow, { time: tomorrow.opens });
    }
  }
  return (
    <p className={`inline-flex min-h-9 items-center gap-2.5 ${className} ${text ? "" : "invisible"}`} aria-live="polite">
      {text ? (
        <>
          <span aria-hidden="true" className="relative flex h-2.5 w-2.5 shrink-0">
            {open ? <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-go opacity-70" /> : null}
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${open ? "bg-go" : "bg-stop"}`} />
          </span>
          {text}
        </>
      ) : null}
    </p>
  );
}

// ---------- Dönem panosu ----------

export function TermBoard({ lang, t, groupNames }: { lang: string; t: Texts["terms"]; groupNames: GroupNames }) {
  const minute = useMinute();
  const [picked, setPicked] = useState<string | null>(null);
  const terms = minute === null ? [] : termsAt(minute * 60_000, 3);

  // Geri sayım: sıradaki dönemin başlangıcına kalan süre
  let countdown: { d: number; h: number; m: number } | null = null;
  if (minute !== null && terms[0]) {
    const left = Math.max(0, Math.floor((terms[0].startsAt - minute * 60_000) / 60_000));
    countdown = { d: Math.floor(left / 1440), h: Math.floor((left % 1440) / 60), m: left % 60 };
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f13] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      {/* Pano başlığı */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-white/10 bg-tar px-5 py-4 md:px-6">
        <p className="flex items-center gap-3 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-lane">
          <span className="flex items-center gap-1.5 rounded bg-go/15 px-2 py-0.5 text-[11px] tracking-[0.15em] text-go">
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-go" />
            {t.live}
          </span>
          {t.board}
        </p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fog">
          <span>{t.closesIn}</span>
          <span className="flex gap-1.5 font-mono text-base font-semibold text-white" aria-live="off">
            {countdown ? (
              <>
                <Digit value={countdown.d} unit={t.day} />
                <Digit value={countdown.h} unit={t.hour} />
                <Digit value={countdown.m} unit={t.minute} />
              </>
            ) : (
              <span className="text-fog">—</span>
            )}
          </span>
        </p>
      </div>

      {/* Sütun başlıkları (geniş ekranda) */}
      <div className="hidden grid-cols-[8.5rem_1.2fr_1fr_1.1fr_8rem] gap-4 border-b border-white/10 px-6 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-fog/70 md:grid">
        <span>{t.cols.start}</span>
        <span>{t.cols.group}</span>
        <span>{t.cols.time}</span>
        <span>{t.cols.seats}</span>
        <span />
      </div>

      <ol className="divide-y divide-white/[0.07] [perspective:600px]">
        {terms.length === 0
          ? Array.from({ length: 9 }, (_, i) => <li key={i} className="h-[7.5rem] md:h-[4.25rem]" />)
          : terms.flatMap((term, ti) =>
              groupKeys.map((g, gi) => {
                const short = termShort(term, lang);
                const seats = seatPlan[g][ti];
                const id = `${term.y}-${term.m}-${term.d}-${g}`;
                const isPicked = picked === id;
                const first = gi === 0;
                const name = groupNames[g];
                return (
                  <li
                    key={id}
                    className={`board-row grid grid-cols-[4.25rem_1fr] items-center gap-x-4 gap-y-1.5 px-5 py-4 transition md:grid-cols-[8.5rem_1.2fr_1fr_1.1fr_8rem] md:px-6 md:py-3.5 ${
                      isPicked ? "bg-lane/10" : ""
                    } ${first && ti > 0 ? "border-t-2 !border-t-white/15" : ""}`}
                    style={{ animationDelay: `${(ti * 3 + gi) * 70}ms` }}
                  >
                    {/* Başlangıç: geniş ekranda dönemin ilk satırında, telefonda her satırda yazılır */}
                    <span className={`row-span-3 self-start font-mono leading-none md:row-span-1 md:self-center ${first ? "" : "md:invisible"}`}>
                      <span className="block text-2xl font-semibold text-lane md:text-[1.7rem]">
                        {short.day} <span className="text-base uppercase md:text-lg">{short.month}</span>
                      </span>
                      <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-fog">
                        {ti === 0 && first ? <span className="text-go">{t.next} · </span> : null}
                        {short.weekday}
                      </span>
                    </span>
                    <span className="font-display text-xl font-semibold uppercase leading-none tracking-wide text-white">{name.name}</span>
                    <span className="font-mono text-[13px] text-fog md:text-sm">
                      {name.days} · {name.time}
                    </span>
                    <span className="mt-1 flex items-center justify-between gap-3 md:contents">
                      <Seats seats={seats} labels={t} />
                      <BoardButton
                        full={seats === 0}
                        picked={isPicked}
                        labels={t}
                        onClick={() => {
                          setPicked(id);
                          fillForm({ [FIELD.term]: termLabel(term, lang), [FIELD.group]: name.name });
                        }}
                      />
                    </span>
                  </li>
                );
              }),
            )}
      </ol>
      <p className="border-t border-white/10 px-5 py-3 text-xs text-fog md:px-6">{t.note}</p>
    </div>
  );
}

function Digit({ value, unit }: { value: number; unit: string }) {
  return (
    <span className="rounded bg-white/10 px-1.5 py-0.5 tabular-nums">
      {String(value).padStart(2, "0")}
      <span className="ml-0.5 text-[11px] font-normal text-fog">{unit}</span>
    </span>
  );
}

function Seats({ seats, labels }: { seats: number; labels: Texts["terms"] }) {
  const tone = seats === 0 ? "text-stop" : seats <= 3 ? "text-lane" : "text-go";
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden="true" className="hidden gap-[2px] lg:flex">
        {Array.from({ length: 10 }, (_, i) => {
          const filled = i < Math.round(((classSize - seats) / classSize) * 10);
          return <span key={i} className={`h-3 w-1.5 rounded-[1px] ${filled ? "bg-white/25" : seats <= 3 ? "bg-lane" : "bg-go"}`} />;
        })}
      </span>
      <span className={`font-mono text-[13px] font-semibold uppercase tracking-wider md:text-sm ${tone}`}>
        {seats === 0 ? labels.full : seats <= 3 ? fill(labels.last, { n: seats }) : fill(labels.seats, { n: seats })}
      </span>
    </span>
  );
}

function BoardButton({ full, picked, labels, onClick }: { full: boolean; picked: boolean; labels: Texts["terms"]; onClick: () => void }) {
  const base = "inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full px-4 text-[13px] font-bold transition md:h-10 md:w-full md:text-sm";
  if (picked) return <span className={`${base} bg-go text-ink`}>{labels.picked}</span>;
  return (
    <button
      type="button"
      onClick={onClick}
      className={full ? `${base} border border-white/25 text-white/85 hover:border-white hover:text-white` : `${base} bg-lane text-ink hover:bg-white`}
    >
      {full ? labels.waitlist : labels.pick}
    </button>
  );
}

// ---------- Deneme sınavı ----------

type QuizTexts = Texts["quiz"];

export function Quiz({ t }: { t: QuizTexts }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const total = quiz.length;

  if (done) {
    const message = score >= total - 1 ? t.great : score >= Math.ceil(total / 2) ? t.good : t.low;
    return (
      <div className="flex min-h-[30rem] flex-col items-center justify-center rounded-3xl border border-ink/10 bg-white p-8 text-center shadow-[0_24px_60px_-30px_rgba(20,22,27,0.45)] md:p-12">
        <ScoreDial score={score} total={total} />
        <p className="mt-6 font-display text-4xl font-bold uppercase tracking-tight">{fill(t.score, { s: score, n: total })}</p>
        <p className="mt-3 max-w-sm text-lg text-mute">{message}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#on-kayit" className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-white transition hover:bg-road">
            {t.cta} <Icon name="arrow" className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setIndex(0);
              setPicked(null);
              setScore(0);
              setDone(false);
            }}
            className="inline-flex h-12 items-center rounded-full border-2 border-ink/15 px-6 font-bold transition hover:border-ink"
          >
            {t.retry}
          </button>
        </div>
      </div>
    );
  }

  const item = quiz[index];
  const q = t.questions[index];
  const answered = picked !== null;
  const right = picked === item.answer;

  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-5 shadow-[0_24px_60px_-30px_rgba(20,22,27,0.45)] md:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-mute">{fill(t.counter, { i: index + 1, n: total })}</p>
        <ol aria-hidden="true" className="flex gap-1">
          {quiz.map((_, i) => (
            <li key={i} className={`h-1.5 w-6 rounded-full ${i < index ? "bg-ink" : i === index ? "bg-lane" : "bg-ink/10"}`} />
          ))}
        </ol>
      </div>

      <div className="mt-6 grid items-center gap-6 sm:grid-cols-[8.5rem_1fr]">
        <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-2xl bg-concrete sm:h-[8.5rem] sm:w-[8.5rem]">
          <SignFor kind={item.sign} />
        </div>
        <h3 className="font-display text-[1.65rem] font-semibold leading-tight md:text-3xl">{q.q}</h3>
      </div>

      <ul className="mt-6 grid gap-2.5">
        {q.options.map((o, i) => {
          const isAnswer = i === item.answer;
          const isPicked = i === picked;
          const state = !answered
            ? "border-ink/12 hover:border-ink hover:bg-concrete"
            : isAnswer
              ? "border-go bg-go/10"
              : isPicked
                ? "border-stop bg-stop/10"
                : "border-ink/10 opacity-55";
          return (
            <li key={o}>
              <button
                type="button"
                disabled={answered}
                onClick={() => {
                  setPicked(i);
                  if (i === item.answer) setScore((s) => s + 1);
                }}
                className={`flex w-full items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left text-lg font-semibold transition ${state}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold ${
                    answered && isAnswer ? "bg-go text-white" : answered && isPicked ? "bg-stop text-white" : "bg-ink/[0.06]"
                  }`}
                >
                  {answered && isAnswer ? "✓" : answered && isPicked ? "✕" : "ABCD"[i]}
                </span>
                {o}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 min-h-[5.5rem]" aria-live="polite">
        {answered ? (
          <div className="flex flex-col gap-4 rounded-2xl bg-concrete p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[15px] leading-snug">
              <strong className={right ? "text-go" : "text-stop"}>{right ? t.correct : fill(t.wrong, { a: q.options[item.answer] })}</strong> <span className="text-mute">{q.why}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                if (index + 1 >= total) setDone(true);
                else {
                  setIndex(index + 1);
                  setPicked(null);
                }
              }}
              className="inline-flex h-11 shrink-0 items-center gap-2 self-end rounded-full bg-ink px-5 font-bold text-white transition hover:bg-road sm:self-auto"
            >
              {index + 1 >= total ? t.finish : t.next} <Icon name="arrow" className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function SignFor({ kind }: { kind: SignKind }) {
  return <RoadSign kind={kind} className="h-24 w-24 drop-shadow-[0_6px_10px_rgba(20,22,27,0.25)] sm:h-28 sm:w-28" />;
}

// Sonuç: hız göstergesi gibi yarım daire
function ScoreDial({ score, total }: { score: number; total: number }) {
  const ratio = score / total;
  const angle = -90 + ratio * 180;
  const color = ratio >= 0.8 ? "#19b05c" : ratio >= 0.5 ? "#ffc400" : "#e5332a";
  return (
    <svg aria-hidden="true" viewBox="0 0 200 116" className="w-56">
      <path d="M20 100a80 80 0 0 1 160 0" fill="none" stroke="#e6e2d9" strokeWidth="16" strokeLinecap="round" />
      <path d="M20 100a80 80 0 0 1 160 0" fill="none" stroke={color} strokeWidth="16" strokeLinecap="round" pathLength={100} strokeDasharray={`${ratio * 100} 100`} />
      {Array.from({ length: total + 1 }, (_, i) => {
        const a = (Math.PI * i) / total;
        return <line key={i} x1={100 - Math.cos(a) * 62} y1={100 - Math.sin(a) * 62} x2={100 - Math.cos(a) * 54} y2={100 - Math.sin(a) * 54} stroke="#14161b" strokeOpacity=".35" strokeWidth="2" />;
      })}
      <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "100px 100px", transition: "transform 0.8s cubic-bezier(.2,.9,.3,1.2)" }}>
        <path d="M97 100 100 40l3 60Z" fill="#14161b" />
      </g>
      <circle cx="100" cy="100" r="8" fill="#14161b" />
    </svg>
  );
}

// ---------- Ön kayıt formu ----------

const formClasses = {
  form: "space-y-5",
  title: "font-display text-3xl font-bold uppercase tracking-tight md:text-4xl",
  grid: "grid gap-5 sm:grid-cols-2",
  label: "block text-[15px] font-bold",
  input: "mt-1.5 w-full rounded-xl border-2 border-ink/12 bg-concrete/60 px-4 py-3 text-lg font-normal outline-none transition focus:border-ink focus:bg-white",
  chips: "mt-2 flex flex-wrap gap-2",
  chip: "cursor-pointer rounded-full border-2 border-ink/12 bg-white px-4 py-2 text-[15px] font-semibold transition hover:border-ink has-checked:border-ink has-checked:bg-lane",
  consent: "flex items-start gap-3 text-sm text-mute",
  button: "h-14 w-full rounded-full bg-ink px-6 text-lg font-bold text-white transition hover:bg-road disabled:opacity-60",
  status: "font-bold text-ink",
};

export function PreRegForm({
  lang,
  sector,
  labels,
  t,
  licenseOptions,
  groupOptions,
}: {
  lang: string;
  sector: string;
  labels: Parameters<typeof LeadForm>[0]["labels"];
  t: Texts["contact"];
  licenseOptions: string[];
  groupOptions: string[];
}) {
  const minute = useMinute();
  const terms = minute === null ? [] : termsAt(minute * 60_000, 3).map((term) => termLabel(term, lang));
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    let timer = 0;
    const on = () => {
      setFlash(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setFlash(false), 3200);
    };
    window.addEventListener(FILLED_EVENT, on);
    return () => {
      window.removeEventListener(FILLED_EVENT, on);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className={`relative rounded-3xl bg-white p-6 text-ink transition-shadow duration-500 md:p-8 ${flash ? "shadow-[0_0_0_4px_#ffc400,0_30px_80px_-30px_rgba(0,0,0,0.8)]" : "shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"}`}>
      <p
        aria-live="polite"
        className={`absolute -top-4 right-6 flex items-center gap-1.5 rounded-full bg-lane px-3 py-1.5 text-sm font-bold text-ink shadow-lg transition duration-300 ${flash ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}
      >
        <Icon name="check" className="h-4 w-4" />
        {flash ? t.filled : ""}
      </p>
      <LeadForm
        locale={lang}
        sector={sector}
        kind="ön kayıt"
        title={t.formTitle}
        submitLabel={t.submit}
        labels={labels}
        extra={[
          { name: FIELD.license, label: t.license, type: "chips", options: [...licenseOptions, t.unsure], required: true, wide: true },
          { name: FIELD.group, label: t.group, type: "chips", options: groupOptions, wide: true },
          { name: FIELD.term, label: t.term, type: "select", options: [t.termFirst, ...terms], defaultValue: t.termFirst, wide: true },
        ]}
        classes={formClasses}
      />
      <p className="mt-4 flex items-start gap-2 text-sm text-mute">
        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-go" />
        {t.privacy}
      </p>
    </div>
  );
}
