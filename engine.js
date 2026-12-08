// Lyric engine for the phone app: fetches the timed lyrics from the public lyric services, cuts them into the
// words recorded in songs.json, writes each word in romaji and puts the checked timing on it.
// It mirrors build.py (parse_*, words, humanise, apply_timing), so the phone shows what the laptop checked.
(function (root) {
  const JA = /[぀-ヿ㐀-鿿ｦ-ﾟ々]/;
  const KRC_KEY = [64, 71, 97, 119, 94, 50, 116, 71, 81, 54, 49, 45, 206, 210, 110, 105];
  const CREDIT = /^\s*(词|詞|曲|编|編|作|制|歌|唱|Lyric|Music|Compos|Produc|Vocal|Arrang|Guitar|Bass|Drum|Mix|Master)[^:：]{0,24}[:：]/i;
  let deps = null; // { http(url, params) -> text, tokenize(text) -> [{surface, reading, pos, pos1}], toRomaji(kana) }

  const letters = s => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const chars = s => Array.from(s);

  // ---- tag of a word: 12 bits, so a copy of the lyrics can be lined up with the checked one (same as build.tag)
  const CRC = (() => { const t = new Int32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c; } return t; })();
  function crc32(str) { const b = new TextEncoder().encode(str); let c = -1; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; }
  const tag = w => (crc32(letters(w)) & 0xfff).toString(16).padStart(3, "0");

  // ---- parsers: each returns lines of units [text, startSeconds, endSeconds, humanRomaji]
  function parseKrc(txt) {
    let roma = null;
    const m = /\[language:(.*?)\]/.exec(txt);
    if (m && m[1]) {
      const j = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1]), c => c.charCodeAt(0))));
      for (const c of j.content) if (c.type === 0) roma = c.lyricContent;
    }
    const off = +((/\[offset:(-?\d+)\]/.exec(txt) || [0, 0])[1]);
    const out = []; let i = 0;
    for (const ln of txt.split(/\r?\n/)) {
      const lm = /^\[(\d+),(\d+)\](.*)/.exec(ln);
      if (!lm) continue;
      const base = +lm[1] + off, r = roma && i < roma.length ? roma[i] : [];
      const units = [...lm[3].matchAll(/<(\d+),(\d+),\d+>((?:(?!<\d+,\d+,\d+>).)*)/g)];
      out.push(units.map((u, k) => [u[3], (base + +u[1]) / 1000, (base + +u[1] + +u[2]) / 1000, k < r.length ? r[k] : ""]));
      i++;
    }
    return out;
  }
  function parseYrc(txt) {
    const out = [];
    for (const ln of txt.split(/\r?\n/)) {
      if (!/^\[\d+,\d+\]/.test(ln)) continue;
      out.push([...ln.matchAll(/\((\d+),(\d+),\d+\)((?:(?!\(\d+,\d+,\d+\)).)*)/g)].map(u => [u[3], +u[1] / 1000, (+u[1] + +u[2]) / 1000, ""]));
    }
    return out;
  }
  function parseLrc(txt) {
    const rows = [];
    for (const ln of (txt || "").split(/\r?\n/)) {
      const m = /^\[(\d+):(\d+(?:\.\d+)?)\](.*)/.exec(ln);
      if (m) rows.push([+m[1] * 60 + parseFloat(m[2]), m[3].trim()]);
    }
    return rows;
  }
  const lrcLines = txt => parseLrc(txt).filter(r => r[1]).map(r => [[r[1], r[0], r[0], ""]]);

  // ---- one source line -> the text the words were cut from (build.words)
  function lineText(units) {
    let text = units.map(u => u[0]).join("");
    const n = text.normalize("NFKC");
    if (n !== text && chars(n).length === chars(text).length) text = n;
    else if (/[ｦ-ﾟ]/.test(text)) text = chars(text).filter(c => c !== "ﾞ" && c !== "ﾟ").map(c => c.normalize("NFKC")).join("");
    return text;
  }

  // ---- reading of a Japanese word as romaji (what cutlet gives on the laptop)
  function romajiOf(sub) {
    let out = "";
    const toks = deps.tokenize(sub);
    toks.forEach((t, i) => {
      let kana = t.reading && t.reading !== "*" ? t.reading : t.surface;
      if (t.pos === "助詞" && t.surface === "は") kana = "ワ";
      else if (t.pos === "助詞" && t.surface === "へ") kana = "エ";
      else if (t.surface === "何" && toks[i + 1] && /^[だでてとのなら]/.test(toks[i + 1].surface)) kana = "ナン"; // nan da, nan no
      out += deps.toRomaji(kana);
    });
    return out;
  }

  // ---- difflib.SequenceMatcher(autojunk=False).get_matching_blocks, for aligning generated and human romaji
  function matchingBlocks(a, b) {
    const b2j = new Map();
    for (let j = 0; j < b.length; j++) { const c = b[j]; if (!b2j.has(c)) b2j.set(c, []); b2j.get(c).push(j); }
    const longest = (alo, ahi, blo, bhi) => {
      let bi = alo, bj = blo, bs = 0, j2 = new Map();
      for (let i = alo; i < ahi; i++) {
        const nj = new Map();
        for (const j of b2j.get(a[i]) || []) {
          if (j < blo) continue; if (j >= bhi) break;
          const k = (j2.get(j - 1) || 0) + 1; nj.set(j, k);
          if (k > bs) { bi = i - k + 1; bj = j - k + 1; bs = k; }
        }
        j2 = nj;
      }
      return [bi, bj, bs];
    };
    const q = [[0, a.length, 0, b.length]], blocks = [];
    while (q.length) {
      const [alo, ahi, blo, bhi] = q.pop(), [i, j, k] = longest(alo, ahi, blo, bhi);
      if (k) { blocks.push([i, j, k]); if (alo < i && blo < j) q.push([alo, i, blo, j]); if (i + k < ahi && j + k < bhi) q.push([i + k, ahi, j + k, bhi]); }
    }
    return blocks.sort((x, y) => x[0] - y[0]);
  }

  // build.humanise: swap generated readings for human ones, keeping the word breaks
  function humanise(words, human) {
    const gen = words.map(w => letters(w.r)), G = gen.join(""), Hs = letters(human);
    if (!Hs) return 0;
    const map = new Int32Array(G.length + 1).fill(-1);
    for (const [i, j, k] of matchingBlocks(Array.from(G), Array.from(Hs))) for (let n = 0; n <= k; n++) map[i + n] = j + n;
    let p = 0, n = 0;
    words.forEach((w, idx) => {
      const g = gen[idx], a = map[p], b = map[p + g.length]; p += g.length;
      if (w.ja && a >= 0 && b >= 0) {
        const h = Hs.slice(a, b);
        if (h && 0.4 * g.length <= h.length && h.length <= 2.5 * g.length + 2) { w.r = h; n++; }
      }
    });
    return n / Math.max(1, words.filter(w => w.ja).length);
  }

  // ---- the services
  async function inflate(bytes) {
    const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate"));
    return new TextDecoder().decode(await new Response(s).arrayBuffer());
  }
  async function getJson(url, params) { return JSON.parse(await deps.http(url, params)); }

  async function netease(id) {
    const r = await getJson("https://music.163.com/api/song/lyric/v1", { id, lv: 0, yv: 0, rv: 0, yrv: 0, tv: 0, cp: "false" });
    if (![200, 404, undefined].includes(r.code)) throw new Error("netease " + r.code);
    const f = k => (r[k] && r[k].lyric) || "";
    return { lrc: f("lrc"), yrc: f("yrc"), romalrc: f("romalrc"), yromalrc: f("yromalrc") };
  }
  async function krc(kg, ak) {
    const d = await getJson("http://lyrics.kugou.com/download", { ver: 1, client: "pc", id: kg.id, accesskey: ak, fmt: "krc", charset: "utf8" });
    if (!d.content) throw new Error("kugou refused");
    const raw = Uint8Array.from(atob(d.content), c => c.charCodeAt(0)).slice(4);
    for (let i = 0; i < raw.length; i++) raw[i] ^= KRC_KEY[i % 16];
    return parseKrc(await inflate(raw));
  }
  async function kugou(kg) {
    try { return await krc(kg, kg.ak); }
    catch { // the access key may have expired: ask again for the same lyric
      const s = await getJson("http://krcs.kugou.com/search", { ver: 1, man: "yes", client: "mobi", keyword: kg.q, duration: kg.dur, hash: "" });
      const c = (s.candidates || []).find(x => String(x.id) === String(kg.id));
      if (!c) throw new Error("kugou lyric gone");
      return await krc(kg, c.accesskey);
    }
  }

  // The same choice build.lyrics makes: word-timed Kugou with romaji, then Netease word timing, then Kugou, then line timing.
  async function source(rec) {
    const ne = rec.ne ? await netease(rec.ne) : {};
    let klines = null, kroma = false;
    if (rec.kg) { klines = await kugou(rec.kg); kroma = klines.some(l => l.some(u => u[3])); }
    const nehuman = () => parseLrc(ne.yromalrc || ne.romalrc).map(r => r[1]).join(" ");
    if (klines && kroma) return { raw: klines, human: klines.flat().map(u => u[3]).join(" ") };
    if (ne.yrc) return { raw: parseYrc(ne.yrc), human: nehuman() };
    if (klines) return { raw: klines, human: nehuman() };
    let lrc = ne.lrc;
    if (!parseLrc(lrc).length && rec.lr) lrc = (await getJson("https://lrclib.net/api/get/" + rec.lr)).syncedLyrics;
    if (!lrc) throw new Error("no timed lyrics");
    return { raw: lrcLines(lrc), human: nehuman() };
  }

  // ---- the whole song: lines in the player's format [{jp, w:[[start, end, romaji]]}] plus how many words agree with the laptop
  async function lyrics(song, rec) {
    if (!rec || !rec.sp) throw new Error("no recorded sources");
    const { raw, human } = await source(rec);
    const lines = [], words = [];
    for (const sp of rec.sp) {
      const units = raw[sp[0]];
      if (!units) throw new Error("source changed");
      const cs = chars(lineText(units)), line = { jp: cs.join("").trim(), w: [] };
      for (let k = 1; k < sp.length; k += 2) {
        const sub = cs.slice(sp[k], sp[k + 1]).join(""), ja = JA.test(sub);
        const w = { r: ja ? romajiOf(sub) : sub, ja };
        if (k === 1 && ja && w.r) w.r = w.r[0].toUpperCase() + w.r.slice(1); // cutlet capitalises the first word
        line.w.push(w); words.push(w);
      }
      lines.push(line);
    }
    humanise(words, human);
    const t = song.t, h = song.h || "";
    const times = timing(words.map(w => tag(w.r)), t, h);
    let i = 0;
    const out = lines.map(l => ({ jp: l.jp, w: l.w.map(w => [times.at[i][0], times.at[i++][1], w.r]) }));
    return { lines: out, agree: h ? times.agree : null };
  }

  // build.apply_timing: put the checked times on matching words; the odd ones share the gap between their neighbours
  function timing(mine, t, h) {
    const theirs = h && h.length / 3 * 2 === t.length ? h.match(/.{3}/g) : null;
    if (!theirs && mine.length * 2 !== t.length) throw new Error("word count differs");
    const at = new Array(mine.length).fill(null);
    let hit = 0;
    if (theirs) for (const [a, b, n] of matchingBlocks(mine, theirs)) for (let k = 0; k < n; k++, hit++) at[a + k] = [t[2 * (b + k)] / 100, t[2 * (b + k) + 1] / 100];
    else at.forEach((_, k) => { at[k] = [t[2 * k] / 100, t[2 * k + 1] / 100]; hit++; });
    for (let k = 0; k < at.length; k++) {
      if (at[k]) continue;
      let end = k; while (end < at.length && !at[end]) end++;
      const from = k ? at[k - 1][1] : Math.max(0, (at[end] ? at[end][0] : 0) - 0.3 * (end - k));
      const to = at[end] ? Math.max(from, at[end][0]) : from + 0.3 * (end - k), step = (to - from) / (end - k);
      for (let n = 0; k + n < end; n++) at[k + n] = [from + step * n, from + step * (n + 1)];
    }
    return { at, agree: hit / mine.length };
  }

  const api = { init: d => { deps = d; }, lyrics, timing, tag, parseKrc, parseYrc, parseLrc, lrcLines, lineText, humanise, matchingBlocks, romajiOf };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Engine = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
