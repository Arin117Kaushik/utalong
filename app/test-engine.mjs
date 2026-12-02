// Runs the phone's lyric engine on this computer and compares it with what the laptop checked.
import { createRequire } from "module";
import fs from "fs";
const require = createRequire(import.meta.url);
const kuromoji = require("kuromoji"), wanakana = require("wanakana"), Engine = require("../engine.js");
const tokenizer = await new Promise((ok, no) => kuromoji.builder({ dicPath: "node_modules/kuromoji/dict" }).build((e, t) => e ? no(e) : ok(t)));
Engine.init({
  async http(url, params) {
    const r = await fetch(url + "?" + new URLSearchParams(params), { headers: { "User-Agent": "Mozilla/5.0" } });
    return await r.text();
  },
  tokenize: t => tokenizer.tokenize(t).map(x => ({ surface: x.surface_form, reading: x.reading, pos: x.pos })),
  toRomaji: k => wanakana.toRomaji(k),
});
const songs = JSON.parse(fs.readFileSync("../songs.json", "utf8")).songs;
const recs = JSON.parse(fs.readFileSync(`../data/${process.env.SRC || "sources"}.json`, "utf8"));
const want = process.argv[2] ? process.argv[2].split(",") : Object.keys(recs).filter(i => recs[i].same && recs[i].sp).slice(0, +(process.env.N || 10));
let sumAgree = 0, n = 0;
for (const id of want) {
  const s = songs.find(x => x.id === id);
  try {
    const t0 = Date.now(), r = await Engine.lyrics(s, recs[id]);
    const mine = JSON.parse(fs.readFileSync(`../data/lyrics/${id}.json`, "utf8"));
    const a = r.lines.flatMap(l => l.w), b = mine.flatMap(l => l.w);
    let same = 0, exact = 0;
    a.forEach((w, i) => { if (b[i] && Engine.tag(w[2]) === Engine.tag(b[i][2])) same++; if (b[i] && w[2] === b[i][2]) exact++; });
    const timeOk = a.every((w, i) => b[i] && Math.abs(w[0] - b[i][0]) < 0.011);
    console.log(`${(s.title + "").slice(0, 26).padEnd(27)} ${s.timing.padEnd(8)} words ${a.length}/${b.length}  tags ${(100 * same / a.length).toFixed(1)}%  exact ${(100 * exact / a.length).toFixed(1)}%  times ${timeOk ? "ok" : "DIFF"}  ${Date.now() - t0}ms`);
    sumAgree += same / a.length; n++;
  } catch (e) { console.log(`${(s.title + "").slice(0, 26).padEnd(27)} FAIL ${e.message}`); }
}
console.log(`average tag agreement ${(100 * sumAgree / Math.max(1, n)).toFixed(1)}% over ${n} songs`);
