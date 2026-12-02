import { createRequire } from "module"; import fs from "fs";
const require = createRequire(import.meta.url);
const kuromoji = require("kuromoji"), wanakana = require("wanakana"), Engine = require("../engine.js");
const tokenizer = await new Promise((ok, no) => kuromoji.builder({ dicPath: "node_modules/kuromoji/dict" }).build((e, t) => e ? no(e) : ok(t)));
Engine.init({ async http(u, p) { return await (await fetch(u + "?" + new URLSearchParams(p), { headers: { "User-Agent": "Mozilla/5.0" } })).text(); },
  tokenize: t => tokenizer.tokenize(t).map(x => ({ surface: x.surface_form, reading: x.reading, pos: x.pos })), toRomaji: k => wanakana.toRomaji(k) });
const songs = JSON.parse(fs.readFileSync("../songs.json", "utf8")).songs, recs = JSON.parse(fs.readFileSync("../data/sources.json", "utf8"));
const bad = {};
for (const id of process.argv[2].split(",")) {
  const s = songs.find(x => x.id === id), r = await Engine.lyrics(s, recs[id]), mine = JSON.parse(fs.readFileSync(`../data/lyrics/${id}.json`, "utf8"));
  const a = r.lines.flatMap(l => l.w), b = mine.flatMap(l => l.w), ja = mine.flatMap(l => l.jp.split(""));
  a.forEach((w, i) => { if (Engine.tag(w[2]) !== Engine.tag(b[i][2])) { const k = w[2] + " <- " + b[i][2]; bad[k] = (bad[k] || 0) + 1; } });
}
console.log(Object.entries(bad).sort((x, y) => y[1] - x[1]).slice(0, 60).map(([k, v]) => v + "x " + k).join("\n"));
