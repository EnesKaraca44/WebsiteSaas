// Sunucu ve proxy tarafından paylaşılan dil listesi. Yeni dil eklemek için
// buraya kodu yaz ve dictionaries/ altına aynı anahtarlı bir json ekle.
export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";

export const localeLabels: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
};

// Paylaşım önizlemeleri (WhatsApp, LinkedIn...) için dil-bölge kodu.
export const ogLocales: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_US",
};

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

// RTL diller (Arapça) eklenirse buraya "ar" yazılır.
export const rtlLocales: readonly string[] = [];
