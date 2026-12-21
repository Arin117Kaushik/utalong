// Phone home screen: what to play next, instead of opening straight into a song. Only the Android app loads this file.
(function () {
  const css = `
#home{position:fixed;inset:0 0 var(--bar) 0;z-index:6;overflow-y:auto;overscroll-behavior:contain;padding:calc(18px + env(safe-area-inset-top,0px)) 0 28px;background:linear-gradient(hsl(var(--h) 36% 15%),#0b0b0d 380px),#0b0b0d}
body:not(.home) #home{display:none}
#home h1{margin:6px 20px 16px;font-size:28px;font-weight:800;line-height:1.15}
#home .hs{display:block;width:calc(100% - 40px);height:46px;margin:0 20px 14px;padding:0 14px;border:1px solid #ffffff24;border-radius:8px;background:#ffffff12;color:#fff}
#home .hs::placeholder{color:var(--soft)}
#home .quick{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 20px}
#home .quick[hidden]{display:none}
#home .quick button{display:flex;align-items:center;gap:10px;min-height:56px;padding:0 14px;border-radius:8px;background:#ffffff14;color:#fff;font-weight:700;text-align:left}
#home .quick svg{width:22px;height:22px;flex:none;fill:currentColor}
#home .quick small{display:block;font-weight:500;color:var(--soft)}
#home h2{margin:26px 20px 12px;font-size:20px;font-weight:800}
#home .row{display:flex;gap:12px;padding:0 20px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding-left:20px;scrollbar-width:none}
#home .row::-webkit-scrollbar{display:none}
#home .card{flex:0 0 140px;padding:0;color:#fff;text-align:left;scroll-snap-align:start}
#home .cv{width:140px;height:140px;overflow:hidden;border-radius:6px;background:#1d1d22}
#home .cv img{display:block;width:100%;height:100%;object-fit:cover;scale:1.34} /* the cover sits inside black bars in the thumbnail */
#home .card b{display:-webkit-box;margin-top:8px;overflow:hidden;font-size:14px;line-height:1.25;-webkit-line-clamp:2;-webkit-box-orient:vertical}
#home .card small{display:block;margin-top:2px;overflow:hidden;color:var(--soft);font-size:12px;text-overflow:ellipsis;white-space:nowrap}
#home .res{display:flex;align-items:center;gap:12px;width:100%;padding:8px 20px;border-radius:0;color:#fff;text-align:left}
#home .res .cv{width:48px;height:48px;border-radius:4px;flex:none}
#home .res span{min-width:0}
#home .res b,#home .res small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#home .res small{color:var(--soft);font-size:13px}
#home .none,#lib .none{margin:12px 20px;color:var(--soft);line-height:1.5}
#home .quick .wide{grid-column:1/-1}
#lib,#pl{position:fixed;inset:0;z-index:6;overflow-y:auto;overscroll-behavior:contain;padding:calc(8px + env(safe-area-inset-top,0px)) 0 calc(var(--mini) + 24px);background:#0b0b0d}
#pl{background:linear-gradient(hsl(var(--h) 36% 18%),#0b0b0d 380px),#0b0b0d}
#lib .top{display:flex;align-items:center;gap:4px;padding:0 8px 8px}
#lib h1,#pl h1{padding:0;font-size:24px;font-weight:800;line-height:1.2}
#lib .ic,#pl .ic{width:48px;height:48px;color:#fff}
#lib .hs{display:block;width:calc(100% - 40px);height:46px;margin:0 20px 8px;padding:0 14px;border:1px solid #ffffff24;border-radius:8px;background:#ffffff12;color:#fff}
#lib .res,#pl .res{display:flex;align-items:center;gap:12px;width:100%;padding:8px 20px;border-radius:0;color:#fff;text-align:left;content-visibility:auto;contain-intrinsic-size:auto 64px}
.res .cv{width:48px;height:48px;overflow:hidden;border-radius:4px;flex:none;background:#1d1d22}
.res .cv img{display:block;width:100%;height:100%;object-fit:cover;scale:1.34}
.res>span{min-width:0}
.res b,.res small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.res small{color:var(--soft);font-size:13px}
#pl .head{padding:0 20px 12px}
#pl .head .cv{width:180px;height:180px;margin:0 auto 16px;overflow:hidden;border-radius:8px}
#pl .head .cv img{width:100%;height:100%;object-fit:cover;scale:1.34}
#pl .head p{margin:4px 0 12px;color:var(--soft);font-size:14px}
#pl .acts{display:flex;gap:10px}
#pl .acts button{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:24px;background:#ffffff1f;color:#fff;font-weight:800}
#pl .acts button:first-child{background:#fff;color:#111}
#pl .acts svg{width:20px;height:20px;fill:currentColor}`;
  const css2 = `
/* redesign: hero, tiles, ranked shelves */
#home{background:radial-gradient(120% 60% at 20% 0,hsl(var(--h) 52% 24%),#0b0b0d 62%),#0b0b0d;transition:background .6s}
#home .hello{display:flex;flex-direction:column;gap:2px;margin:6px 20px 16px}
#home .hello h1{margin:0;padding:0;font-size:32px;font-weight:900;letter-spacing:-.02em;line-height:1.05}
#home .hello p{color:var(--soft);font-size:14px}
#home .sbox{position:relative;margin:0 20px 16px}
#home .sbox .hs{width:100%;height:50px;margin:0;padding:0 18px 0 48px;border-radius:25px;border-color:#ffffff1f;background:#ffffff14;font-size:15px}
#home .sbox svg{position:absolute;left:18px;top:50%;translate:0 -50%;width:20px;height:20px;fill:none;stroke:#ffffffb8;stroke-width:2;stroke-linecap:round;pointer-events:none}
#home .hero{position:relative;display:flex;align-items:center;gap:14px;width:calc(100% - 40px);margin:0 20px 18px;padding:12px;overflow:hidden;border-radius:20px;background:#00000040;text-align:left;color:#fff;isolation:isolate;transition:scale .25s cubic-bezier(.3,1.3,.5,1)}
#home .hero:active{scale:.975}
#home .hero::before{content:"";position:absolute;inset:-30px;z-index:-2;background:var(--art) center/cover;filter:blur(26px) saturate(1.5) brightness(.6);scale:1.2}
#home .hero::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:20px;box-shadow:inset 0 0 0 1px #ffffff1f}
#home .hero .cv{flex:none;width:92px;height:92px;border-radius:12px;box-shadow:0 8px 22px #0006}
#home .hero .ht{flex:1;min-width:0}
#home .hero small{display:block;font-size:12px;font-weight:700;color:#ffffffb8}
#home .hero b{display:-webkit-box;margin:2px 0 1px;overflow:hidden;font-size:19px;font-weight:900;line-height:1.2;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}
#home .hero em{display:block;overflow:hidden;font-style:normal;font-size:14px;color:var(--soft);text-overflow:ellipsis;white-space:nowrap}
#home .hero .go{flex:none;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#fff;color:#111;transition:scale .25s cubic-bezier(.3,1.3,.5,1)}
#home .hero .go:active{scale:.88}
#home .hero .go svg{width:28px;height:28px;fill:currentColor}
#home .quick{grid-template-columns:repeat(3,1fr);gap:10px}
#home .quick button,#home .quick .wide{grid-column:auto;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:12px;min-height:92px;padding:12px;border-radius:16px;background:#ffffff12;box-shadow:inset 0 0 0 1px #ffffff14;transition:scale .25s cubic-bezier(.3,1.3,.5,1)}
#home .quick button:active{scale:.94}
#home .quick .ico{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:hsl(var(--h) 80% 70%);color:#111}
#home .quick .ico svg{width:18px;height:18px}
#home .quick span:not(.ico){font-size:14px;line-height:1.2}
#home .quick small{font-size:12px}
#home h2{margin:28px 20px 12px;font-size:22px;font-weight:900;letter-spacing:-.01em}
#home .card{flex-basis:148px;transition:scale .25s cubic-bezier(.3,1.3,.5,1)}
#home .card:active{scale:.95}
#home .cv{width:148px;height:148px;border-radius:14px;box-shadow:0 8px 20px #0005}
#home .card .cv{position:relative}
#home .card .rank{position:absolute;left:8px;bottom:6px;font-size:34px;font-weight:900;line-height:1;color:#fff;text-shadow:0 2px 10px #000b}
#home .go-in .card,#home .go-in .quick button,#home .go-in .hero{animation:rise .5s cubic-bezier(.22,1,.36,1) backwards}
#home .go-in .card:nth-child(2){animation-delay:.05s}#home .go-in .card:nth-child(3){animation-delay:.1s}#home .go-in .card:nth-child(n+4){animation-delay:.15s}
@keyframes rise{from{opacity:0;translate:0 14px}}
@media(prefers-reduced-motion:reduce){#home .go-in *{animation:none!important}}`;
  document.head.append(Object.assign(document.createElement("style"), { textContent: css }), Object.assign(document.createElement("style"), { textContent: css2 }));

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const home = el("div"); home.id = "home"; document.body.append(home);

  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
  const open = id => { queue = null; play(id, true); Now.open("Search"); };
  const card = (id, onpick, big, small, rank) => {
    const s = cat.songs[id], b = el("button", "card"), im = new Image();
    im.alt = ""; im.width = im.height = 148; im.loading = "lazy"; im.src = s.art;
    const cv = el("div", "cv"); cv.append(im); if (rank) cv.append(el("span", "rank", rank));
    b.append(cv, el("b", "", big || s.title), el("small", "", small != null ? small : s.artist)); b.onclick = onpick; return b;
  };
  const shelf = (title, nodes) => { if (!nodes.length) return null; const sec = el("section"), row = el("div", "row"); row.append(...nodes); sec.append(el("h2", "", title), row); return sec; };
  const picks = (title, ids, ranked) => shelf(title, ids.map((id, k) => card(id, () => { queue = ids; play(id, true); Now.open(title); }, null, null, ranked ? k + 1 : 0)));

  // one playlist per franchise. Sequels and films join the shorter name, and the Japanese and English names join each other
  let lists = null;
  function playlists() {
    if (lists) return lists;
    const all = library(), names = id => [words(cat.songs[id].anime), words(cat.songs[id].en)].filter(Boolean);
    const keys = new Set(all.flatMap(names)), up = new Map();
    const base = k => { const p = k.split(" "); for (let i = 1; i < p.length; i++) { const h = p.slice(0, i).join(" "); if (h.length >= 6 && keys.has(h)) return h; } return k; };
    const root = k => { while (up.has(k)) k = up.get(k); return k; };
    for (const id of all) { const [a, b] = names(id).map(base).map(root); if (b && a !== b) up.set(b, a); }
    const g = new Map();
    for (const id of all) {
      const s = cat.songs[id], own = names(id)[0]; if (!own) continue;
      const key = root(base(own)), e = g.get(key) || { ids: [], v: 0, said: new Map() }, name = s.anime || s.en;
      e.ids.push(id); e.v += s.views || 0; e.said.set(name, (e.said.get(name) || 0) + 1); g.set(key, e);
    }
    for (const e of g.values()) {
      // the name most songs use, the shortest if they tie
      e.label = [...e.said].sort((a, b) => b[1] - a[1] || a[0].length - b[0].length)[0][0];
      e.ids.sort((a, b) => !!cat.songs[b].theme - !!cat.songs[a].theme);
    }
    return (lists = [...g.values()]);
  }
  const count = n => n + (n === 1 ? " song" : " songs");
  const animeTiles = () => playlists().slice().sort((a, b) => b.v - a.v).slice(0, 16).map(e => card(e.ids[0], () => openList(e), e.label, count(e.ids.length)));

  const row = (id, name, sub, onpick) => {
    const b = el("button", "res"), cv = el("div", "cv"), im = new Image(), t = el("span");
    im.alt = ""; im.loading = "lazy"; im.src = cat.songs[id].art; cv.append(im); t.append(el("b", "", name), el("small", "", sub)); b.append(cv, t); b.onclick = onpick; return b;
  };
  const iconBtn = (label, d, onclick) => { const b = el("button", "ic"); b.setAttribute("aria-label", label); b.innerHTML = svg(d); b.onclick = onclick; return b; };

  const lib = el("div"); lib.id = "lib"; lib.hidden = true;
  const pl = el("div"); pl.id = "pl"; pl.hidden = true;
  document.body.append(lib, pl);

  function openLib() {
    if (!lib.firstChild) {
      const top = el("div", "top"); top.append(iconBtn("Back to home", I.back, () => back()), el("h1", "", "Anime playlists"));
      const q = el("input", "hs"); q.type = "search"; q.placeholder = "Find an anime"; q.setAttribute("aria-label", "Find an anime");
      const none = el("p", "none", "No anime by that name."); none.hidden = true;
      const items = playlists().slice().sort((a, b) => a.label.localeCompare(b.label)).map(e => ({ b: row(e.ids[0], e.label, count(e.ids.length), () => openList(e)), n: norm(e.label + e.ids.map(i => cat.songs[i].en).join(" ")) }));
      q.oninput = () => { const v = norm(q.value); let n = 0; for (const i of items) { i.b.hidden = !i.n.includes(v); if (!i.b.hidden) n++; } none.hidden = n > 0; };
      lib.append(top, q, none, ...items.map(i => i.b));
    }
    lib.hidden = false;
  }

  function openList(e) {
    const start = (id) => { queue = e.ids; heard = new Set(); play(id, true); Now.open(e.label); };
    const head = el("div", "head"), cv = el("div", "cv"), im = new Image(); im.alt = ""; im.src = cat.songs[e.ids[0]].art; cv.append(im);
    const acts = el("div", "acts"), a = el("button"), b = el("button");
    a.innerHTML = svg(I.play) + "Play"; b.innerHTML = svg(I.shuffle) + "Shuffle";
    a.onclick = () => { if (shuffle) doShuffle(); start(e.ids[0]); };
    b.onclick = () => { if (!shuffle) doShuffle(); start(e.ids[Math.floor(Math.random() * e.ids.length)]); };
    acts.append(a, b); head.append(cv, el("h1", "", e.label), el("p", "", count(e.ids.length)), acts);
    pl.replaceChildren(iconBtn("Back", I.back, () => back()), head, ...e.ids.map(id => row(id, cat.songs[id].title, cat.songs[id].artist, () => start(id))));
    pl.hidden = false; pl.scrollTop = 0;
  }

  // the Android back button and the arrows: playlist, then the anime list, then home
  function back() { if (!pl.hidden) pl.hidden = true; else if (!lib.hidden) lib.hidden = true; else return false; return true; }

  function results(q) {
    const box = el("div"), n = norm(q);
    const hits = library().filter(i => { const s = cat.songs[i]; return norm(s.title + s.artist + s.anime + (s.en || "")).includes(n); }).slice(0, 40);
    if (!hits.length) box.append(el("p", "none", `No songs match "${q}". Try an anime name or an artist.`));
    for (const id of hits) {
      const s = cat.songs[id], b = el("button", "res"), im = new Image(), t = el("span");
      im.alt = ""; im.src = s.art; t.append(el("b", "", s.title), el("small", "", s.artist + (s.anime ? " · " + s.anime : "")));
      const cv = el("div", "cv"); cv.append(im); b.append(cv, t); b.onclick = () => open(id); box.append(b);
    }
    return box;
  }

  // the song count is a welcome for the first launch only
  let welcome = null;
  function intro(n, m) {
    if (welcome === null) { try { welcome = !localStorage.getItem("ut.welcome"); localStorage.setItem("ut.welcome", "1"); } catch (e) { welcome = false; } }
    return welcome ? n + " songs from " + m + " anime" : "";
  }

  function build() {
    const all = library(), h = new Date().getHours();
    const hello = h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
    const search = el("input", "hs"); search.type = "search"; search.placeholder = "Search song, artist or anime"; search.autocomplete = "off"; search.setAttribute("aria-label", "Search songs");
    const body = el("div"), quick = el("div", "quick"), sbox = el("div", "sbox");
    sbox.append(search); sbox.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>');
    const liked$ = all.filter(i => liked.has(i)), recent$ = recent.filter(i => checks[i] && checks[i].ok && cat.songs[i]).slice(0, 12);
    const tile = (d, name, sub) => { const b = el("button"), ic = el("span", "ico"); ic.innerHTML = svg(d); const t = el("span", "", name); t.append(el("small", "", sub)); b.append(ic, t); return b; };
    const q1 = tile(I.heart, "Liked songs", liked$.length + (liked$.length === 1 ? " song" : " songs"));
    q1.onclick = () => { view = "liked"; anime = null; $("q").value = ""; render(); $("list").scrollTop = 0; if (!sideOpen()) side(); };
    const q2 = tile(I.shuffle, "Shuffle all", all.length + " songs");
    q2.onclick = () => { if (!shuffle) doShuffle(); queue = null; play(all[Math.floor(Math.random() * all.length)], true); Now.open("Shuffle all"); };
    const q3 = tile(I.list, "Anime playlists", playlists().length + " anime"); q3.onclick = openLib;
    quick.append(q1, q2, q3);
    const fill = () => {
      body.replaceChildren(...[picks("Jump back in", recent$), picks("Your liked songs", liked$.slice().reverse().slice(0, 15)), picks("Top songs", all.slice(0, 15), true), shelf("Browse by anime", animeTiles())].filter(Boolean));
    };
    fill();
    search.oninput = () => { const v = search.value.trim(); quick.hidden = !!v; if (v) body.replaceChildren(results(v)); else fill(); };
    const hi = el("div", "hello"); hi.append(el("h1", "", hello)); const hint = intro(all.length, playlists().length); if (hint) hi.append(el("p", "", hint));
    const cs = cat.songs[cur], hero = el("button", "hero");
    if (cs) {
      const cv = el("div", "cv"), im = new Image(), ht = el("div", "ht"), go = el("span", "go");
      im.alt = ""; im.src = cs.art; cv.append(im); go.innerHTML = svg(ready && player.getPlayerState() === 1 ? I.pause : I.play); go.setAttribute("aria-hidden", "true");
      ht.append(el("small", "", "Continue listening"), el("b", "", cs.title), el("em", "", cs.artist));
      hero.style.setProperty("--art", `url("${cs.art}")`); hero.append(cv, ht, go);
      hero.setAttribute("aria-label", `Open ${cs.title} by ${cs.artist}`);
      hero.onclick = e => { if (e.target.closest(".go")) { buzz(12); toggle(); go.innerHTML = svg(ready && player.getPlayerState() === 1 ? I.play : I.pause); return; } Now.open("Your library"); };
    }
    home.replaceChildren(hi, sbox, ...(cs ? [hero] : []), quick, body);
  }

  function show() { build(); document.documentElement.classList.remove("boot"); home.classList.add("go-in"); document.body.classList.add("home"); home.scrollTop = 0; }
  // coming back from the player: refresh the shelves without jumping to the top
  function refresh() { const top = home.scrollTop; build(); home.classList.remove("go-in"); home.scrollTop = top; }
  window.Home = { show, refresh, back };
})();
