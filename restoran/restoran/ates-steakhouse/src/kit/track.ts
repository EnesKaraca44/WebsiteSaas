// Kişisel veri taşımayan, hafif tıklama bildirimi (WhatsApp / Ara).
// sendBeacon sayfa kapanırken bile gider ve sayfayı yavaşlatmaz.
export function trackClick(kind: "whatsapp" | "call") {
  try {
    const body = JSON.stringify({ type: kind, page: window.location.pathname });
    navigator.sendBeacon(
      "/api/lead",
      new Blob([body], { type: "application/json" }),
    );
  } catch {
    // Takip başarısız olursa kullanıcı akışı bozulmasın.
  }
}
