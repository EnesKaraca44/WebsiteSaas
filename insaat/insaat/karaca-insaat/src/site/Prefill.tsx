"use client";

import { useEffect } from "react";

// İletişim formunda: adresteki ?konu=… değerini "Konu" alanına yazar
// (örn. kentsel dönüşüm sayfasından gelince konu seçili gelir).
const fieldFor: Record<string, string> = {
  konu: "konu",
};

export function PrefillFromQuery() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    for (const [key, name] of Object.entries(fieldFor)) {
      const value = params.get(key);
      const el = document.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${name}"]`);
      if (value && el) el.value = value;
    }
  }, []);
  return null;
}
