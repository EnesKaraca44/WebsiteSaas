import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "@/kit/config";

type Payload = Record<string, unknown>;

// Basit, tek sunuculu hız sınırı (bot koruması için ilk önlem).
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Kayıt: Resend ayarlıysa e-posta, değilse yalnızca geliştirmede yerel dosya.
// Canlıda ikisi de yoksa 503 döner: müşteri kaydı sessizce kaybolmasın.
async function deliver(subject: string, record: Record<string, string>) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL;

  if (apiKey && to && from) {
    const html = Object.entries(record)
      .map(([k, v]) => `<p><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</p>`)
      .join("");
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ from, to, subject, html }),
    });
    return response.ok;
  }

  if (process.env.NODE_ENV !== "production") {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "leads.jsonl"),
      JSON.stringify({ at: new Date().toISOString(), subject, ...record }) +
        "\n",
    );
    return true;
  }

  return false;
}

// Forma özel ek alanlar (tarih, kişi sayısı, daire tipi ...): en fazla 12 alan.
function extraFields(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object") return {};
  const out: Record<string, string> = {};
  for (const [key, v] of Object.entries(value as Payload).slice(0, 12)) {
    const k = key.replace(/[^\p{L}\p{N}_ -]/gu, "").slice(0, 40);
    const val = str(v, 300);
    if (k && val) out[k] = val;
  }
  return out;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (tooMany(ip)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const type = str(body.type, 20);

  // WhatsApp / Ara tıklaması: kişisel veri yok.
  if (type === "whatsapp" || type === "call") {
    await deliver(`${siteConfig.name}: ${type} tıklaması`, {
      tür: type,
      sayfa: str(body.page, 200),
    }).catch(() => false);
    return NextResponse.json({ ok: true });
  }

  if (type !== "form") {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Bot tuzağı doluysa sessizce başarılı gibi davran.
  if (str(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = str(body.name, 100);
  const phone = str(body.phone, 30);
  const message = str(body.message, 2000);
  const kind = str(body.kind, 30) || "form";
  const phoneValid = /^\+?[\d\s()-]{6,30}$/.test(phone);

  if (name.length < 2 || !phoneValid || body.consent !== true) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const ok = await deliver(`${siteConfig.name}: yeni ${kind}`, {
    tür: kind,
    ad: name,
    telefon: phone,
    ...(message ? { mesaj: message } : {}),
    ...extraFields(body.fields),
    sektör: str(body.sector, 50),
    dil: str(body.locale, 5),
    sayfa: str(body.page, 200),
    onay: "evet",
  }).catch(() => false);

  return NextResponse.json({ ok }, { status: ok ? 200 : 503 });
}
