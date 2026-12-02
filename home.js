// Phone home screen: what to play next, instead of opening straight into a song. Only the Android app loads this file.
(function () {
  const css = `
#home{position:fixed;inset:0 0 var(--bar) 0;z-index:6;overflow-y:auto;overscroll-behavior:contain;padding:calc(18px + env(safe-area-inset-top,0px)) 0 28px;background:linear-gradient(hsl(var(--h) 36% 15%),#0b0b0d 380px),#0b0b0d}
body:not(.home) #home,body.home #songs,body.home #clock,body.home main{display:none}
#homeb{position:fixed;top:calc(14px + env(safe-area-inset-top,0px));left:60px;z-index:4}
body.home #homeb,aside.open~#homeb{display:none}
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
#home .none{margin:12px 20px;color:var(--soft);line-height:1.5}`;
  document.head.append(Object.assign(document.createElement("style"), { textContent: css }));

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const home = el("div"); home.id = "home"; document.body.append(home);
  const homeb = el("button", "ic"); homeb.id = "homeb"; homeb.setAttribute("aria-label", "Home"); homeb.title = "Home";
  homeb.innerHTML = svg("M12 3 3 10.5V21h6v-6h6v6h6V10.5z"); document.body.append(homeb);

  const open = id => { queue = null; hide(); play(id, true); };
  const card = (id, onpick, big, small) => {
    const s = cat.songs[id], b = el("button", "card"), im = new Image();
    im.alt = ""; im.width = im.height = 140; im.loading = "lazy"; im.src = s.art;
    const cv = el("div", "cv"); cv.append(im);
    b.append(cv, el("b", "", big || s.title), el("small", "", small != null ? small : s.artist)); b.onclick = onpick; return b;
  };
  const shelf = (title, nodes) => { if (!nodes.length) return null; const sec = el("section"), row = el("div", "row"); row.append(...nodes); sec.append(el("h2", "", title), row); return sec; };
  const picks = (title, ids) => shelf(title, ids.map(id => card(id, () => { queue = ids; hide(); play(id, true); })));

  // franchises, biggest first: a tile opens that anime's songs in the list
  function animeTiles(all) {
    const g = new Map();
    for (const id of all) {
      const s = cat.songs[id], key = words(s.anime || s.en); if (!key) continue;
      const e = g.get(key) || { key, label: s.anime || s.en, id, n: 0, v: 0 }; e.n++; e.v += s.views || 0; g.set(key, e);
    }
    return [...g.values()].sort((a, b) => b.v - a.v).slice(0, 16).map(e => card(e.id, () => {
      anime = { label: e.label, names: [e.key] }; $("q").value = ""; render(); $("list").scrollTop = 0; hide(); if (!sideOpen()) side();
    }, e.label, e.n + (e.n === 1 ? " song" : " songs")));
  }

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

  function build() {
    const all = library(), h = new Date().getHours();
    const hello = h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
    const search = el("input", "hs"); search.type = "search"; search.placeholder = "Search song, artist or anime"; search.autocomplete = "off"; search.setAttribute("aria-label", "Search songs");
    const body = el("div"), quick = el("div", "quick");
    const liked$ = all.filter(i => liked.has(i)), recent$ = recent.filter(i => checks[i] && checks[i].ok && cat.songs[i]).slice(0, 12);
    const q1 = el("button"); q1.innerHTML = svg(I.heart); const t1 = el("span", "", "Liked songs"); t1.append(el("small", "", liked$.length + (liked$.length === 1 ? " song" : " songs"))); q1.append(t1);
    q1.onclick = () => { view = "liked"; anime = null; $("q").value = ""; render(); $("list").scrollTop = 0; hide(); if (!sideOpen()) side(); };
    const q2 = el("button"); q2.innerHTML = svg(I.shuffle); const t2 = el("span", "", "Shuffle all"); t2.append(el("small", "", all.length + " songs")); q2.append(t2);
    q2.onclick = () => { if (!shuffle) doShuffle(); queue = null; hide(); play(all[Math.floor(Math.random() * all.length)], true); };
    quick.append(q1, q2);
    const fill = () => {
      body.replaceChildren(...[picks("Jump back in", recent$), picks("Your liked songs", liked$.slice().reverse().slice(0, 15)), picks("Popular", all.slice(0, 15)), shelf("Browse by anime", animeTiles(all))].filter(Boolean));
    };
    fill();
    search.oninput = () => { const v = search.value.trim(); quick.hidden = !!v; if (v) body.replaceChildren(results(v)); else fill(); };
    home.replaceChildren(el("h1", "", hello), search, quick, body);
  }

  function show() { build(); document.body.classList.add("home"); home.scrollTop = 0; }
  function hide() { document.body.classList.remove("home"); setTimeout(() => window.dispatchEvent(new Event("resize")), 50); }
  homeb.onclick = show;
  $("now").addEventListener("click", e => { if (document.body.classList.contains("home") && !e.target.closest(".like")) hide(); });
  window.Home = { show, hide, shown: () => document.body.classList.contains("home") };
})();
