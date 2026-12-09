import { writeFileSync } from "node:fs";

const list = await (await fetch("http://127.0.0.1:9222/json/list")).json();
const page = list.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

let id = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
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
async function tap(x, y) {
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 });
}

// 1. scroll first -> header gains backdrop-blur (the bug trigger)
await evalJs(`window.scrollTo(0, 700)`);
await sleep(600);
const scrolled = await evalJs(`(() => {
  const h = document.querySelector("header");
  return { scrollY: window.scrollY, headerBackdropFilter: getComputedStyle(h).backdropFilter, headerClass: h.className.includes("backdrop-blur") };
})()`);
console.log("SCROLLED STATE:", JSON.stringify(scrolled));

// 2. tap hamburger
const btn = await evalJs(`(() => {
  const r = document.querySelector('button[aria-controls="mobile-navigation"]').getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
})()`);
await tap(btn.x, btn.y);
await sleep(900);

const after = await evalJs(`(() => {
  const panel = document.getElementById("mobile-navigation");
  if (!panel) return { panel: null };
  const pr = panel.getBoundingClientRect();
  return {
    panelRect: { x: Math.round(pr.x), y: Math.round(pr.y), w: Math.round(pr.width), h: Math.round(pr.height) },
    viewportH: window.innerHeight,
    links: [...panel.querySelectorAll("a")].map((a) => {
      const r = a.getBoundingClientRect();
      return { text: a.textContent.trim().slice(0, 24), y: Math.round(r.y), h: Math.round(r.height) };
    }),
  };
})()`);
console.log("AFTER TAP (post-scroll):", JSON.stringify(after));
await shot(".shot/mobile-open-scrolled.png");

// 3. tap "Programmes" link -> menu should close and navigate to section
const target = await evalJs(`(() => {
  const a = [...document.querySelectorAll('#mobile-navigation a')].find((el) => el.textContent.includes("Programmes"));
  const r = a.getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
})()`);
await tap(target.x, target.y);
await sleep(1400);
const nav = await evalJs(`(() => ({
  url: location.href,
  panelStillOpen: !!document.getElementById("mobile-navigation"),
  sectionTop: Math.round(document.getElementById("program-section")?.getBoundingClientRect().top ?? -9999),
}))()`);
console.log("AFTER LINK TAP:", JSON.stringify(nav));
await shot(".shot/mobile-after-nav.png");
ws.close();
process.exit(0);
