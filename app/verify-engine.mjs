// Runs the phone engine on every recorded song, keeps the ones that match the laptop's checked copy, writes app/sources.json.
import { createRequire } from "module";
import fs from "fs";
const require = createRequire(import.meta.url);
const kuromoji = require("kuromoji"), wanakana = require("wanakana"), Engine = require("../engine.js");
const tokenizer = await new Promise((ok, no) => kuromoji.builder({ dicPath: "node_modules/kuromoji/dict" }).build((e, t) => e ? no(e) : ok(t)));
let pause = 0;
Engine.init({
  async http(url, params) {
    for (let a = 0; a < 4; a++) {
      try { const r = await fetch(url + "?" + new URLSearchParams(params), { headers: { "User-Agent": "Mozilla/5.0" } }); if (r.ok) return await r.text(); } catch {}
      await new Promise(r => setTimeout(r, 1500 * (a + 1)));
    }
    throw new Error("network");
  },
  tokenize: t => tokenizer.tokenize(t).map(x => ({ surface: x.surface_form, reading: x.reading, pos: x.pos })),
  toRomaji: k => wanakana.toRomaji(k),
});
const songs = JSON.parse(fs.readFileSync("../songs.json", "utf8")).songs;
const recs = JSON.parse(fs.readFileSync("../data/sources.json", "utf8"));
const MIN = +(process.env.MIN || 0.85), read = (f, d) => !process.env.ALL && fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : d;
const keep = read("sources.json", {}), report = read("../data/engine-report.json", {});
const queue = songs.filter(s => !keep[s.id] && recs[s.id] && recs[s.id].sp);
let done = 0;
async function worker() {
  while (queue.length) {
    const s = queue.pop(), rec = recs[s.id];
    try {
      const r = await Engine.lyrics(s, rec);
      report[s.id] = { agree: +(r.agree ?? 0).toFixed(3) };
      if ((r.agree ?? 0) >= MIN) keep[s.id] = { ne: rec.ne, kg: rec.kg, lr: rec.lr, sp: rec.sp };
    } catch (e) { report[s.id] = { error: e.message.slice(0, 40) }; }
    if (++done % 200 === 0) console.log(done, "tested");
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
fs.writeFileSync("sources.json", JSON.stringify(keep));
fs.writeFileSync("../data/engine-report.json", JSON.stringify(report));
const vals = Object.values(report), ok = vals.filter(v => v.agree >= MIN).length;
const errs = {}; vals.filter(v => v.error).forEach(v => errs[v.error] = (errs[v.error] || 0) + 1);
console.log(`songs tested ${vals.length}; kept ${ok} (agreement >= ${MIN}); below ${vals.filter(v => v.agree < MIN).length}; errors ${vals.filter(v => v.error).length}`, errs);
console.log("size MB", (fs.statSync("sources.json").size / 1e6).toFixed(1));
