import { writeFileSync } from "node:fs";

const list = await (await fetch("http://127.0.0.1:9222/json/list")).json();
const page = list.find((t) => t.type === "page");
if (!page) throw new Error("no page target");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

let id = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) rej(new Error(JSON.stringify(msg.error)));
    else res(msg.result);
  }
};
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const mid = ++id;
    pending.set(mid, { res, rej });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 390, height: 844, deviceScaleFactor: 2, mobile: true,
});
await send("Page.navigate", { url: "http://localhost:3000/" });
await sleep(3000);

async function evalJs(expr) {
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 600));
  return r.result.value;
}
async function shot(name) {
  const r = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(name, Buffer.from(r.data, "base64"));
  console.log("saved", name);
}

const before = await evalJs(`(() => {
  const btn = document.querySelector('button[aria-controls="mobile-navigation"]');
  const nav = document.querySelector('nav[aria-label="Primary"]');
  const r = btn.getBoundingClientRect();
  return {
    innerWidth: window.innerWidth,
    btnRect: { x: r.x, y: r.y, w: r.width, h: r.height },
    btnDisplay: getComputedStyle(btn).display,
    desktopNavDisplay: nav ? getComputedStyle(nav).display : "none-nav",
    expanded: btn.getAttribute("aria-expanded"),
  };
})()`);
console.log("BEFORE:", JSON.stringify(before));
await shot(".shot/mobile-closed.png");

// real mouse tap on the hamburger center
const { x, y } = before.btnRect;
const cx = x + before.btnRect.w / 2, cy = y + before.btnRect.h / 2;
await send("Input.dispatchMouseEvent", { type: "mousePressed", x: cx, y: cy, button: "left", clickCount: 1 });
await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: cx, y: cy, button: "left", clickCount: 1 });
await sleep(900);

const after = await evalJs(`(() => {
  const panel = document.getElementById("mobile-navigation");
  const btn = document.querySelector('button[aria-controls="mobile-navigation"]');
  if (!panel) return { panel: null, expanded: btn.getAttribute("aria-expanded") };
  const pr = panel.getBoundingClientRect();
  const cs = getComputedStyle(panel);
  const links = [...panel.querySelectorAll("a")].map((a) => {
    const r = a.getBoundingClientRect();
    const cs2 = getComputedStyle(a);
    const el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return {
      text: a.textContent.trim().slice(0, 30),
      rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
      opacity: cs2.opacity, visibility: cs2.visibility,
      hitTop: el === a || a.contains(el) || el?.closest?.("a") === a,
    };
  });
  return {
    expanded: btn.getAttribute("aria-expanded"),
    panelRect: { x: pr.x, y: pr.y, w: pr.width, h: pr.height },
    panelOpacity: cs.opacity, panelTransform: cs.transform,
    headerTransform: getComputedStyle(document.querySelector("header")).transform,
    links,
  };
})()`);
console.log("AFTER:", JSON.stringify(after, null, 1));
await shot(".shot/mobile-open.png");
ws.close();
process.exit(0);
