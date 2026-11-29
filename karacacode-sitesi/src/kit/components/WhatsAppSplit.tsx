"use client";

import { useEffect } from "react";

const KEY = "kc-whatsapp-line";

// Sitedeki tüm WhatsApp bağlantıları HTML'de ilk numarayla yazılır. Ziyaretçi tıkladığı anda
// bağlantı, o ziyaretçiye rastgele atanmış hatta çevrilir. Atama tarayıcıda saklanır:
// aynı kişi siteye tekrar gelirse yine aynı hatta yazar. Yeni bir WhatsApp düğmesi eklemek
// için ek bir şey gerekmez; wa.me bağlantısı bu numaralardan birini içermesi yeterli.
export function WhatsAppSplit({ numbers }: { numbers?: string[] }) {
  useEffect(() => {
    if (!numbers || numbers.length < 2) return;

    let line: string | null = null;
    try {
      line = window.localStorage.getItem(KEY);
    } catch {}
    if (!line || !numbers.includes(line)) {
      line = numbers[Math.floor(Math.random() * numbers.length)];
      try {
        window.localStorage.setItem(KEY, line);
      } catch {}
    }
    const chosen = line;

    const reroute = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (!link) return;
      const match = link.href.match(/wa\.me\/(\d+)/);
      if (match && numbers.includes(match[1]) && match[1] !== chosen) {
        link.href = link.href.replace(`wa.me/${match[1]}`, `wa.me/${chosen}`);
      }
    };
    // Yakalama aşamasında: bağlantı açılmadan önce adres değişsin. auxclick = orta tuş / yeni sekme.
    document.addEventListener("click", reroute, true);
    document.addEventListener("auxclick", reroute, true);
    return () => {
      document.removeEventListener("click", reroute, true);
      document.removeEventListener("auxclick", reroute, true);
    };
  }, [numbers]);

  return null;
}
