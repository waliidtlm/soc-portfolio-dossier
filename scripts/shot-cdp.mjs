// Accurate screenshot via CDP with a real device-metrics override.
// Usage: node scripts/shot-cdp.mjs <url> <width> <outPath>
import { writeFileSync } from "node:fs";
const [, , url = "http://localhost:4321/", width = "390", out = "shot.png"] = process.argv;
const w = parseInt(width, 10);
const base = "http://localhost:9333";
const targets = await (await fetch(`${base}/json`)).json();
const t = targets.find((x) => x.type === "page") || targets[0];
const ws = new WebSocket(t.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const send = (method, params = {}) =>
  new Promise((res) => { const m = ++id; pending.set(m, res); ws.send(JSON.stringify({ id: m, method, params })); });
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg.result); pending.delete(msg.id); }
});
await new Promise((r) => ws.addEventListener("open", r));
await send("Page.enable");
if (process.env.NOJS === "1") await send("Emulation.setScriptExecutionDisabled", { value: true });
if (process.env.RM === "1")
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await send("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 700 });
await send("Page.navigate", { url });
await new Promise((r) => setTimeout(r, parseInt(process.env.DELAY || "1600", 10)));
const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, fromSurface: true });
writeFileSync(out, Buffer.from(data, "base64"));
console.log("wrote", out, w + "px");
ws.close();
