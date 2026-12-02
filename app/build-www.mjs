// Assembles app/www: the player, the lyric engine, the dictionary and the song list.
import fs from "fs";
import path from "path";
const root = path.resolve(import.meta.dirname, "..");
const out = path.join(import.meta.dirname, "www");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "vendor"), { recursive: true });
const copy = (from, to) => fs.cpSync(from, path.join(out, to), { recursive: true });
for (const f of ["index.html", "engine.js", "app.js", "songs.json"]) copy(path.join(root, f), f);
copy(path.join(import.meta.dirname, "node_modules/kuromoji/build/kuromoji.js"), "vendor/kuromoji.js");
copy(path.join(import.meta.dirname, "node_modules/wanakana/wanakana.min.js"), "vendor/wanakana.min.js");
copy(path.join(import.meta.dirname, "node_modules/kuromoji/dict"), "dict");
// only what the phone needs from the recorded sources
const src = JSON.parse(fs.readFileSync(path.join(root, "data/sources.json"), "utf8")), keep = {};
for (const [id, r] of Object.entries(src)) if (r.sp && r.same !== false) keep[id] = { ne: r.ne, kg: r.kg, lr: r.lr, sp: r.sp };
fs.writeFileSync(path.join(out, "sources.json"), JSON.stringify(keep));
const mb = f => (fs.statSync(path.join(out, f)).size / 1e6).toFixed(1);
console.log(`www ready: ${Object.keys(keep).length} songs with sources, songs.json ${mb("songs.json")} MB, sources.json ${mb("sources.json")} MB`);
