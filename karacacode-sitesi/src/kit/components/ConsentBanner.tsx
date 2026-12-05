"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Script from "next/script";

const KEY = "kit-consent-v1";
const CHANGE_EVENT = "kit:consent-change";
const OPEN_EVENT = "kit:consent-open";

export type Consent = { analytics: boolean; marketing: boolean };

type Labels = {
  title: string;
  text: string;
  acceptAll: string;
  rejectAll: string;
  settings: string;
  save: string;
  necessary: string;
  necessaryDesc: string;
  analytics: string;
  analyticsDesc: string;
  marketing: string;
  marketingDesc: string;
};

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function useStoredConsent(): Consent | null {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<Consent>;
    return { analytics: !!parsed.analytics, marketing: !!parsed.marketing };
  } catch {
    return null;
  }
}

function saveConsent(consent: Consent) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(consent));
  } catch {
    // Depolama kapalıysa tercih sadece bu sayfa açıkken geçerlidir.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Üç buton aynı boyut ve aynı vurguda: Kabul / Reddet / Ayarlar.
const buttonClass =
  "h-11 flex-1 rounded border border-line/15 bg-transparent px-3 text-sm font-semibold text-ink hover:border-sky hover:bg-sky/5";

export function ConsentBanner({ labels }: { labels: Labels }) {
  const stored = useStoredConsent();
  const [forceOpen, setForceOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [draft, setDraft] = useState<Consent>({
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const open = () => {
      setForceOpen(true);
      setShowSettings(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  // Sunucuda hydrated=false: HTML'de kutu yoktur. Böylece daha önce karar vermiş
  // ziyaretçi kutuyu bir an bile görmez.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const visible = hydrated && (stored === null || forceOpen);
  if (!visible) return null;

  const decide = (consent: Consent) => {
    saveConsent(consent);
    setForceOpen(false);
    setShowSettings(false);
  };

  return (
    <div
      role="dialog"
      aria-label={labels.title}
      className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-xl rounded-lg border border-line/10 bg-high p-4 text-ink shadow-[0_8px_32px_-4px_rgba(11,31,58,0.12),0_0_1px_1px_rgba(229,56,59,0.15)] md:bottom-4"
    >
      <h2 className="font-display text-base font-semibold">{labels.title}</h2>
      <p className="mt-1 text-sm text-mute">{labels.text}</p>

      {showSettings ? (
        <div className="mt-3 space-y-3 text-sm">
          <label className="flex items-start gap-3 opacity-70">
            <input type="checkbox" checked disabled className="mt-1" />
            <span>
              <strong>{labels.necessary}</strong>
              <br />
              {labels.necessaryDesc}
            </span>
          </label>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={draft.analytics}
              onChange={(e) =>
                setDraft((d) => ({ ...d, analytics: e.target.checked }))
              }
              className="mt-1"
            />
            <span>
              <strong>{labels.analytics}</strong>
              <br />
              {labels.analyticsDesc}
            </span>
          </label>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={draft.marketing}
              onChange={(e) =>
                setDraft((d) => ({ ...d, marketing: e.target.checked }))
              }
              className="mt-1"
            />
            <span>
              <strong>{labels.marketing}</strong>
              <br />
              {labels.marketingDesc}
            </span>
          </label>
          <button
            type="button"
            className={`${buttonClass} w-full`}
            onClick={() => decide(draft)}
          >
            {labels.save}
          </button>
        </div>
      ) : null}

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          className={buttonClass}
          onClick={() => decide({ analytics: true, marketing: true })}
        >
          {labels.acceptAll}
        </button>
        <button
          type="button"
          className={buttonClass}
          onClick={() => decide({ analytics: false, marketing: false })}
        >
          {labels.rejectAll}
        </button>
        <button
          type="button"
          className={buttonClass}
          onClick={() => setShowSettings((v) => !v)}
        >
          {labels.settings}
        </button>
      </div>
    </div>
  );
}

// Altbilgide "Çerez tercihleri" bağlantısı için: kutuyu yeniden açar.
export function ConsentReopenButton({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      {label}
    </button>
  );
}

// İstatistik kodu sadece "İstatistik" izni verilmişse yüklenir.
export function AnalyticsGate({ analyticsId }: { analyticsId?: string }) {
  const consent = useStoredConsent();
  if (!analyticsId || !consent?.analytics) return null;
  if (!/^[A-Za-z0-9-]+$/.test(analyticsId)) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${analyticsId}');`}
      </Script>
    </>
  );
}
