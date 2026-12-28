import fs from "node:fs";
import path from "node:path";

const TOPIC = process.env.NTFY_TOPIC || "bn7f3c9a-k2m9x4q";
const OUT = "k9f3m2x7/d.json";
const PAGES = new Set(["home","sira","mosques","mosque","library","qiraat","photos","quotes","sources","other"]);

const file = path.resolve(OUT);
let state = { days: {}, seen: {}, last: "", recent: [], updated: null };
try { state = { ...state, ...JSON.parse(fs.readFileSync(file, "utf8")) }; } catch {}

const since = state.last || "all";
const url = `https://ntfy.sh/${TOPIC}/json?poll=1&since=${encodeURIComponent(since)}`;
const res = await fetch(url);
const text = await res.text();
const msgs = text.split("\n").filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } })
  .filter((m) => m && m.event === "message");

const recent = new Set(state.recent || []);
let added = 0, last = state.last;
for (const m of msgs) {
  if (recent.has(m.id)) { last = m.id; continue; }
  let d = null;
  try { d = JSON.parse(m.message); } catch {}
  const page = d && PAGES.has(String(d.p)) ? String(d.p) : "other";
  const vid = d ? String(d.v || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40) : "";
  if (vid.length >= 6) {
    const day = new Date(m.time * 1000).toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" });
    const dd = (state.days[day] ||= {});
    const pg = (dd[page] ||= { v: 0, ids: {} });
    pg.v += 1; pg.ids[vid] = (pg.ids[vid] || 0) + 1;
    if (!state.seen[vid]) state.seen[vid] = day;
    added++;
  }
  recent.add(m.id);
  last = m.id;
}
state.recent = [...recent].slice(-500);
state.last = last;
state.updated = new Date().toLocaleString("en-GB", { timeZone: "Africa/Cairo" });
fs.writeFileSync(file, JSON.stringify(state));
console.log(`messages=${msgs.length} added=${added} last=${last}`);
