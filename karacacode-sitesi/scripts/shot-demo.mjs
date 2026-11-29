// Örnek sitelerin vitrin görüntüsü (public/works/<slug>.jpg ve <slug>-m.jpg). Bu site açıkken (npm run dev):
//   node scripts/shot-demo.mjs http://localhost:3000/demo/<slug>/tr public/works/<slug>.jpg 1440 900
//   node scripts/shot-demo.mjs http://localhost:3000/demo/<slug>/tr public/works/<slug>-m.jpg 390 844 mobile
// İsteğe bağlı SHOT_TIME=2026-12-01T08:15:00Z: sayfanın saati o andan başlar ("şu an açık" rozetleri için).
// Chrome'u başsız açar, çerez tercihini önceden kaydeder (banner görünmesin), ekran görüntüsünü JPEG kaydeder.
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const [url, out, w, h, mobile] = process.argv.slice(2);
const width = Number(w);
const height = Number(h);
const port = 9300 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(path.join(tmpdir(), "shot-"));
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  "--hide-scrollbars",
  "--no-first-run",
  "--no-default-browser-check",
  "about:blank",
]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let targets;
for (let i = 0; i < 50; i++) {
  try {
    targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    if (targets.some((t) => t.type === "page")) break;
  } catch {}
  await sleep(200);
}
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
const waiters = [];
ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  } else if (msg.method) {
    for (const wtr of waiters.splice(0)) if (wtr.method === msg.method) wtr.resolve();
      else waiters.push(wtr);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const n = ++id;
    pending.set(n, resolve);
    ws.send(JSON.stringify({ id: n, method, params }));
  });
const once = (method) => new Promise((resolve) => waiters.push({ method, resolve }));

await send("Page.enable");
// SHOT_TIME=2026-12-01T08:15:00Z → sayfa saati o andan başlar (canlı rozetler okul saatinde görünsün diye)
if (process.env.SHOT_TIME) {
  const source = `(() => { const R = Date; const off = R.parse(${JSON.stringify(process.env.SHOT_TIME)}) - R.now();
    class D extends R { constructor(...a) { if (a.length) super(...a); else super(R.now() + off); } static now() { return R.now() + off; } }
    window.Date = D; })();`;
  await send("Page.addScriptToEvaluateOnNewDocument", { source });
}
await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: mobile === "mobile" });
if (mobile === "mobile") await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
let loaded = once("Page.loadEventFired");
await send("Page.navigate", { url });
await loaded;
await send("Runtime.evaluate", { expression: `localStorage.setItem("kit-consent-v1", JSON.stringify({analytics:false,marketing:false}))` });
loaded = once("Page.loadEventFired");
await send("Page.reload", { ignoreCache: true });
await loaded;
await sleep(3500);
const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 86 });
writeFileSync(out, Buffer.from(shot.result.data, "base64"));
console.log("saved", out);
ws.close();
chrome.kill();
await sleep(500);
try {
  rmSync(profile, { recursive: true, force: true });
} catch {}
process.exit(0);
