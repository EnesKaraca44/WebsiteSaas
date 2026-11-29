"use client";

import { useEffect } from "react";

// Rezervasyon ve hediye formlarında: adresteki ?menu=…&saat=… değerlerini forma yazar.
// Çip (radyo düğmesi) alanlarda doğru seçenek işaretlenir, diğerlerinde değer yazılır.
export function PrefillFromQuery({ fields }: { fields: Record<string, string> }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    for (const [key, name] of Object.entries(fields)) {
      const value = params.get(key);
      if (!value) continue;
      const radio = document.querySelector<HTMLInputElement>(
        `input[type="radio"][name="${name}"][value="${CSS.escape(value)}"]`,
      );
      if (radio) {
        radio.checked = true;
        continue;
      }
      const el = document.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${name}"]:not([type="radio"])`);
      if (el) el.value = value;
    }
  }, [fields]);
  return null;
}
