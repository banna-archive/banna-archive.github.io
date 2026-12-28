import fs from "node:fs";
const NS = "bn7f3c9a";
const B = "https://abacus.jasoncameron.dev/get/" + NS + "/";
const OUT = "k9f3m2x7/d.json";
const PAGES = ["home","sira","mosques","mosque","library","qiraat","photos","quotes","sources","other"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const get = async (k, tries = 3) => {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(B + k, { cache: "no-store" });
      if (r.status === 404) return 0;
      if (r.ok) { const j = await r.json(); return Number(j.value) || 0; }
    } catch {}
    await sleep(400 * (i + 1));
  }
  return 0;
};
const cairo = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
const key = (d) => d.replace(/-/g, "");
const today = new Date();
const days = [];
for (let i = 0; i < 14; i++) { const d = new Date(today.getTime() - i * 86400000); days.push(cairo(d)); }
const visitorsAll = await get("newvisitors");
const pages = [];
let total = 0;
for (const p of PAGES) { await sleep(120); const v = await get("v-" + p); total += v; if (v) pages.push({ page: p, v }); }
pages.sort((a, b) => b.v - a.v);
const dayRows = [];
for (const d of days) { await sleep(120); dayRows.push({ day: d, v: await get("d-" + key(d)), u: await get("dn-" + key(d)) }); }
const out = {
  views: total,
  visitors: visitorsAll,
  today: dayRows[0].v,
  todayVisitors: dayRows[0].u,
  days: dayRows,
  pages,
  updated: new Date().toLocaleString("en-GB", { timeZone: "Africa/Cairo" }),
};
fs.writeFileSync(OUT, JSON.stringify(out));
console.log(JSON.stringify(out).slice(0, 300));
