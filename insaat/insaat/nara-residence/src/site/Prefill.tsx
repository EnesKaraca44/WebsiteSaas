"use client";

import { useEffect } from "react";

// İletişim formunda: adresteki ?tip=…&daire=… değerlerini forma yazar.
// Daire seçicideki "Bu daire için randevu alın" düğmesi buraya bu değerlerle gelir.
const fieldFor: Record<string, string> = {
  tip: "daire tipi",
  daire: "daire no",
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
