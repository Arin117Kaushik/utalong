// Phone app data layer: the song list is bundled, the lyrics are fetched on the phone when a song is opened.
(function () {
  const cap = window.Capacitor;
  const plugin = cap.Plugins && cap.Plugins.CapacitorHttp;
  let songs = {}, sources = {}, tokenizer = null, ready = null, db = null;

  const http = async (url, params) => {
    const q = {}; for (const [k, v] of Object.entries(params || {})) q[k] = String(v);
    const r = await plugin.get({ url, params: q, headers: { "User-Agent": "Mozilla/5.0" }, responseType: "text" });
    if (r.status >= 400) throw new Error("http " + r.status);
    return typeof r.data === "string" ? r.data : JSON.stringify(r.data);
  };
  const load = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error("missing " + src)); document.head.append(s); });

  // reading Japanese needs a dictionary (17 MB, bundled); it loads once, in the background
  function engine() {
    return ready || (ready = (async () => {
      await Promise.all([load("engine.js"), load("vendor/kuromoji.js"), load("vendor/wanakana.min.js")]);
      tokenizer = await new Promise((ok, no) => kuromoji.builder({ dicPath: "dict/" }).build((e, t) => e ? no(e) : ok(t)));
      Engine.init({ http, tokenize: t => tokenizer.tokenize(t).map(x => ({ surface: x.surface_form, reading: x.reading, pos: x.pos })), toRomaji: k => wanakana.toRomaji(k) });
    })());
  }

  // lyrics already fetched stay on the phone
  const open = () => db || (db = new Promise((ok, no) => { const r = indexedDB.open("utalong", 1); r.onupgradeneeded = () => r.result.createObjectStore("lyrics"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const idb = async (mode, fn) => { const d = await open(); return new Promise((ok, no) => { const t = d.transaction("lyrics", mode), r = fn(t.objectStore("lyrics")); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }); };

  async function lyrics(id) {
    const hit = await idb("readonly", s => s.get(id));
    if (hit) return hit;
    await engine();
    const out = await Engine.lyrics(songs[id], sources[id]);
    await idb("readwrite", s => s.put(out.lines, id));
    return out.lines;
  }

  // the accent colour of a cover, found the way build.py does it
  function hue(id) {
    return new Promise(ok => {
      const im = new Image(); im.crossOrigin = "anonymous";
      im.onload = () => { try {
        const c = document.createElement("canvas"); c.width = c.height = 48; const x = c.getContext("2d"); x.drawImage(im, im.width * .13, im.height * .13, im.width * .74, im.height * .74, 0, 0, 48, 48);
        const d = x.getImageData(0, 0, 48, 48).data, bins = new Array(24).fill(0);
        for (let i = 0; i < d.length; i += 4) { const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), df = mx - mn;
          let h = df === 0 ? 0 : mx === r ? ((g - b) / df + 6) % 6 : mx === g ? (b - r) / df + 2 : (r - g) / df + 4; bins[Math.min(23, Math.floor(h / 6 * 24))] += (mx ? df / mx : 0) ** 2 * mx; }
        ok(bins.indexOf(Math.max(...bins)) * 15 + 7);
      } catch { ok(null); } };
      im.onerror = () => ok(null); im.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
    });
  }

  async function catalog() {
    const [a, b] = await Promise.all([fetch("songs.json").then(r => r.json()), fetch("sources.json").then(r => r.json())]);
    sources = b; const cat = { songs: {} }, checks = {};
    for (const s of a.songs) {
      songs[s.id] = s;
      cat.songs[s.id] = { title: s.title, artist: s.artist, anime: s.anime || "", en: s.en || "", dur: s.dur, rank: s.rank || 0, views: s.views || 0, theme: !!s.theme,
        art: "https://i.ytimg.com/vi/" + s.id + "/hqdefault.jpg", hue: (parseInt(s.id.slice(0, 3), 36) % 24) * 15 + 7, timing: s.timing, rev: 0 };
      checks[s.id] = { ok: !!(sources[s.id] && sources[s.id].sp), status: s.status };
    }
    engine().catch(() => {}); // warm up the dictionary while the list is shown
    return { cat, checks };
  }
  window.AppData = { catalog, lyrics, hue };
})();
