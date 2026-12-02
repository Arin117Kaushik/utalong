// Assembles app/www: the player, the lyric engine, the dictionary and the song list.
import fs from "fs";
import path from "path";
const root = path.resolve(import.meta.dirname, "..");
const out = path.join(import.meta.dirname, "www");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "vendor"), { recursive: true });
const copy = (from, to) => fs.cpSync(from, path.join(out, to), { recursive: true });
for (const f of ["index.html", "engine.js", "app.js", "home.js", "now.js", "songs.json"]) copy(path.join(root, f), f);
// Android unpacks and renames *.gz assets, so the dictionary ships as .dz and kuromoji is told to ask for that
fs.writeFileSync(path.join(out, "vendor/kuromoji.js"), fs.readFileSync(path.join(import.meta.dirname, "node_modules/kuromoji/build/kuromoji.js"), "utf8").replaceAll(".dat.gz", ".dat.dz"));
copy(path.join(import.meta.dirname, "node_modules/wanakana/wanakana.min.js"), "vendor/wanakana.min.js");
copy(path.join(import.meta.dirname, "node_modules/kuromoji/dict"), "dict");
for (const f of fs.readdirSync(path.join(out, "dict"))) fs.renameSync(path.join(out, "dict", f), path.join(out, "dict", f.replace(/\.gz$/, ".dz")));
// sources.json comes from verify-engine.mjs: only songs the phone reproduces faithfully
copy(path.join(import.meta.dirname, "sources.json"), "sources.json");
const keep = JSON.parse(fs.readFileSync(path.join(out, "sources.json"), "utf8"));
const mb = f => (fs.statSync(path.join(out, f)).size / 1e6).toFixed(1);
console.log(`www ready: ${Object.keys(keep).length} songs with sources, songs.json ${mb("songs.json")} MB, sources.json ${mb("sources.json")} MB`);
