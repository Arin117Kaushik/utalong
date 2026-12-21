// Phone player screens, loaded only by the Android app:
//   mini player on the home screen -> Now Playing (cover, controls, lyrics card) -> full-screen lyrics.
// It drives the same player and functions as the desktop page; it only adds screens.
(function () {
  const css = `
html.app{--bar:0px;--mini:calc(72px + env(safe-area-inset-bottom,0px));--lyrtop:calc(68px + env(safe-area-inset-top,0px));--lyrbot:calc(138px + env(safe-area-inset-bottom,0px));--mh:calc(100dvh - var(--lyrtop) - var(--lyrbot))}
html.app footer,html.app #clock,html.app #dim,html.app #bg{display:none}
html.app .on .w,html.app .gap.on svg{filter:none}
html.app #songs{display:none;z-index:21}
html.app aside.open~#songs{display:grid}
html.app aside{z-index:20}
html.app #home{bottom:0;padding-bottom:calc(var(--mini) + 24px)}
html.app #tools{z-index:30;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));width:auto;translate:none}

/* mini player */
#mini{position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:7;display:flex;align-items:center;gap:10px;height:56px;padding:0 6px 0 8px;overflow:hidden;border-radius:8px;background:hsl(var(--h) 38% 22%);color:#fff;cursor:pointer}
body.np #mini,body.lyr #mini{visibility:hidden}
#mini .cv{width:40px;height:40px;overflow:hidden;border-radius:4px;flex:none;background:#1d1d22}
#mini .cv img{display:block;width:100%;height:100%;object-fit:cover;scale:1.34}
#mini .t{flex:1;min-width:0}
#mini .t b,#mini .t span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mini .t b{font-size:14px;line-height:1.3}
#mini .t span{font-size:12px;color:var(--soft)}
#mini .ic{color:#fff}
#mini .ic svg{width:26px;height:26px;fill:currentColor}
#mini .bar{position:absolute;left:8px;right:8px;bottom:0;height:2px;border-radius:1px;background:#ffffff40}
#mini .bar i{display:block;height:100%;width:var(--pct,0%);background:#fff}

/* shared bits */
.npbtns{display:flex;align-items:center;justify-content:space-between}
.npbtns .ic{width:48px;height:48px;color:#fff}
.npbtns .ic svg{width:26px;height:26px;fill:currentColor}
.npbtns .ic[aria-pressed=false]{color:#ffffffb8}
.npbtns .ic[aria-pressed=true]{color:var(--accent)}
.npbtns .play{width:64px;height:64px;border-radius:50%;background:#fff;color:#111!important}
.npbtns .play svg{width:30px;height:30px}
.npbtns .play:active{background:#e8e8e8}
.seekw input{display:block;width:100%;height:28px;margin:0;background:none;-webkit-appearance:none;appearance:none}
.seekw input::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:linear-gradient(90deg,#fff var(--pct,0%),#ffffff4d var(--pct,0%))}
.seekw input::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;margin-top:-4px;border-radius:50%;background:#fff}
.seekw .times{display:flex;justify-content:space-between;margin-top:2px;font-size:12px;color:var(--soft);font-variant-numeric:tabular-nums}

/* now playing */
#np{position:fixed;inset:0;z-index:8;display:flex;flex-direction:column;background:linear-gradient(hsl(var(--h) 46% 26%),hsl(var(--h) 50% 12%) 70%);color:#fff;transform:translateY(100%);visibility:hidden;transition:transform .4s cubic-bezier(.22,1,.36,1),visibility 0s .4s}
body.np #np{transform:none;visibility:visible;transition:transform .4s cubic-bezier(.22,1,.36,1),visibility 0s}
#np .nptop{display:flex;align-items:center;justify-content:space-between;padding:calc(8px + env(safe-area-inset-top,0px)) 8px 4px;flex:none}
#np .nptop .ic{width:48px;height:48px;color:#fff}
#np .nptop svg,#lyrbar svg{width:28px;height:28px;fill:currentColor}
#np .from{text-align:center;min-width:0}
#np .from small{display:block;font-size:11px;letter-spacing:.08em;color:var(--soft)}
#np .from b{display:block;overflow:hidden;font-size:14px;text-overflow:ellipsis;white-space:nowrap}
#np .sp{width:48px}
#np .npscroll{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:8px 24px calc(28px + env(safe-area-inset-bottom,0px));scrollbar-width:none}
#np .npscroll::-webkit-scrollbar{display:none}
#np .npart{width:100%;max-width:56vh;aspect-ratio:1;margin:0 auto;overflow:hidden;border-radius:8px;background:#1d1d22;box-shadow:0 12px 32px #00000066}
#np .npart img{display:block;width:100%;height:100%;object-fit:cover;scale:1.34}
#np .npsnip{min-height:2.5em;margin:18px 0 10px;font-size:18px;font-weight:800;line-height:1.25;color:#fff}
#np .npmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
#np .npmeta>div{min-width:0}
#np .npmeta b,#np .npmeta span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#np .npmeta b{font-size:22px;font-weight:800;line-height:1.25}
#np .npmeta span{font-size:16px;color:var(--soft)}
#np .npmeta .like{color:#fff}
#np .npmeta .like[aria-pressed=true]{color:var(--accent)}
#np .npmeta .like svg{width:28px;height:28px}
#np .npbtns{margin-top:6px}
#np .npcard{display:block;width:100%;margin-top:28px;padding:16px 18px 20px;border-radius:12px;background:hsl(var(--h) 44% 34%);color:#fff;text-align:left}
#np .npcard:active{background:hsl(var(--h) 44% 30%)}
#np .cardh{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
#np .cardh b{font-size:16px}
#np .cardh svg{width:22px;height:22px;fill:currentColor}
#np .cardl span{display:block;margin:2px 0;font-size:19px;font-weight:800;line-height:1.3;color:#ffffff8c}
#np .cardl span.on{color:#fff}
#np .cardl .none{font-size:15px;font-weight:500}

/* full-screen lyrics */
#lyrbg{position:fixed;inset:0;z-index:9;background:linear-gradient(hsl(var(--h) 46% 26%),hsl(var(--h) 50% 14%));display:none}
body.lyr #lyrbg{display:block}
html.app main{display:none}
html.app body.lyr main{display:block;z-index:10;inset:var(--lyrtop) 0 var(--lyrbot) 0}
html.app #track{width:calc(100% - 44px);padding:calc(var(--mh)*.4) 0 calc(var(--mh)*.6)}
html.app .line{text-align:left;transform-origin:left center;padding:.28em 0;font-size:calc(clamp(30px,8.6vw,38px)*var(--fs));line-height:1.16;opacity:.8;transform:scale(.9);filter:none!important}
html.app .line.on{opacity:1;transform:scale(1)}
html.app .gap{justify-content:flex-start;padding:.28em 0;font-size:calc(clamp(30px,8.6vw,38px)*var(--fs));transform-origin:left center}
#lyrbar,#lyrctl{position:fixed;left:0;right:0;z-index:11;display:none;color:#fff}
body.lyr #lyrbar{display:flex}
body.lyr #lyrctl{display:block}
#lyrbar{top:0;align-items:center;justify-content:space-between;height:var(--lyrtop);padding:env(safe-area-inset-top,0px) 8px 0;background:linear-gradient(hsl(var(--h) 46% 26%) 70%,#0000)}
#lyrbar .ic{width:48px;height:48px;color:#fff}
#lyrbar .lt{min-width:0;text-align:center}
#lyrbar .lt b,#lyrbar .lt span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#lyrbar .lt b{font-size:15px}
#lyrbar .lt span{font-size:13px;color:var(--soft)}
#lyrctl{bottom:0;height:var(--lyrbot);padding:20px 24px calc(10px + env(safe-area-inset-bottom,0px));background:linear-gradient(#0000,hsl(var(--h) 50% 14%) 30%)}
#lyrctl .npbtns{justify-content:center;gap:24px;margin-top:2px}`;
  const css2 = `/* redesign: art backdrop, playing state, gestures */
#np{overflow:hidden;touch-action:pan-y}
#np .npbg{position:absolute;inset:-40px;z-index:-1;background:var(--art) center/cover;filter:blur(46px) saturate(1.6) brightness(.5);scale:1.25;opacity:.9;pointer-events:none}
#np .nptop,#np .npscroll{position:relative}
#np .npart{touch-action:pan-y;transition:transform .55s cubic-bezier(.3,1.3,.5,1),box-shadow .55s;border-radius:14px}
body:not(.playing) #np .npart{transform:scale(.86);box-shadow:0 6px 16px #00000055}
body.playing #np .npart{box-shadow:0 18px 44px hsl(var(--h) 80% 40% / .55)}
#np .npart.out-l{transform:translateX(-60%) scale(.8)!important;opacity:0;transition:transform .22s ease-in,opacity .22s}
#np .npart.out-r{transform:translateX(60%) scale(.8)!important;opacity:0;transition:transform .22s ease-in,opacity .22s}
#np .npart.in-l{animation:inl .35s cubic-bezier(.22,1,.36,1)}#np .npart.in-r{animation:inr .35s cubic-bezier(.22,1,.36,1)}
@keyframes inl{from{transform:translateX(60%) scale(.8);opacity:0}}@keyframes inr{from{transform:translateX(-60%) scale(.8);opacity:0}}
#np .npart{position:relative}
#np .npmeta b{font-size:24px;letter-spacing:-.01em}
#np .npbtns .play{width:72px;height:72px;transition:scale .25s cubic-bezier(.3,1.3,.5,1)}
#np .npbtns .play:active{scale:.9}
#np .npcard{border-radius:18px;background:linear-gradient(160deg,hsl(var(--h) 44% 36%),hsl(var(--h) 46% 26%));box-shadow:inset 0 0 0 1px #ffffff1a}
#np .cardl span{font-size:21px}
#np .npmeta .like{position:relative;width:48px;height:48px;overflow:visible}
#np .npmeta .like svg{position:absolute;inset:10px;width:28px;height:28px;stroke:none}
#np .npmeta .like .ol{fill:none;stroke:#fff;stroke-width:2;stroke-linejoin:round}
#np .npmeta .like .fl{fill:var(--accent);clip-path:inset(100% 0 0 0);transition:clip-path .6s cubic-bezier(.3,.9,.3,1)}
#np .npmeta .like[aria-pressed=true] .fl{clip-path:inset(0)}
#np .npmeta .like[aria-pressed=true] .ol{stroke:var(--accent);transition:stroke .3s .15s}
#np .npsnip{transition:color .3s}
#np .npsnip.up{color:#ffffff7a}
#np .tip{position:absolute;left:50%;bottom:12px;translate:-50% 10px;max-width:calc(100% - 24px);padding:8px 14px;border-radius:999px;white-space:nowrap;background:#000b;box-shadow:inset 0 0 0 1px var(--accent);font-size:13px;font-weight:700;text-align:center;opacity:0;pointer-events:none;transition:opacity .4s,translate .5s cubic-bezier(.3,1.3,.5,1)}
#np .tip.on{opacity:1;translate:-50% 0}
#np .fx{position:absolute;pointer-events:none;z-index:3}
#np .fx svg{display:block;width:100%;height:100%;overflow:visible}
#mini{border-radius:14px;background:linear-gradient(90deg,hsl(var(--h) 40% 24%),hsl(var(--h) 36% 18%));box-shadow:0 8px 24px #0008,inset 0 0 0 1px #ffffff1a;touch-action:pan-y;transition:translate .3s cubic-bezier(.3,1.3,.5,1),opacity .3s}
#mini:active{scale:.985}
body.playing #mini .cv{animation:none;box-shadow:0 0 0 2px hsl(var(--h) 90% 74%)}
@media(prefers-reduced-motion:reduce){#np .npart{transition:none!important}};`;
  document.head.append(Object.assign(document.createElement("style"), { textContent: css }), Object.assign(document.createElement("style"), { textContent: css2 }));

  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const btn = (cls, label, d) => { const b = el("button", cls); b.setAttribute("aria-label", label); b.innerHTML = svg(d); return b; };
  const CHEV = "M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z";
  const EXPAND = "M14 4h6v6h-2V7.4l-4.3 4.3-1.4-1.4L16.6 6H14zM10 20H4v-6h2v2.6l4.3-4.3 1.4 1.4L7.4 18H10z";
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
  const cls = (c, on) => document.body.classList.toggle(c, on);
  const dur = () => (ready && player.getDuration()) || (cat.songs[cur] && cat.songs[cur].dur) || 0;
  let src = "Your library", drag = false;

  // a seek bar and a row of buttons, built twice: on Now Playing and on the lyrics screen
  function seekbar() {
    const w = el("div", "seekw"), r = el("input"), t = el("div", "times"), a = el("span", "", "0:00"), b = el("span", "", "0:00");
    r.type = "range"; r.min = 0; r.max = 1000; r.value = 0; r.setAttribute("aria-label", "Seek"); t.append(a, b); w.append(r, t);
    r.oninput = () => { drag = true; r.style.setProperty("--pct", r.value / 10 + "%"); a.textContent = clock(r.value / 1000 * dur()); };
    r.onchange = () => { unloop(); jump(r.value / 1000 * dur()); drag = false; };
    return { w, r, a, b };
  }
  function controls(short) {
    const row = el("div", "npbtns"), sh = btn("ic", "Shuffle", I.shuffle), pv = btn("ic", "Previous song", I.prev), pl = btn("ic play", "Play", I.play), nx = btn("ic", "Next song", I.next), rp = btn("ic", "Repeat", I.repeat);
    sh.onclick = () => { buzz(10); doShuffle(); }; pv.onclick = () => { buzz(10); back(); }; pl.onclick = () => { buzz(14); toggle(); }; nx.onclick = () => { buzz(10); step(1); }; rp.onclick = () => { buzz(10); doRepeat(); };
    row.append(...(short ? [pv, pl, nx] : [sh, pv, pl, nx, rp]));
    return { row, sh, pl, rp };
  }

  // ---- Now Playing
  const np = el("div"); np.id = "np"; np.setAttribute("role", "dialog"); np.setAttribute("aria-label", "Now playing");
  const down = btn("ic", "Close player", CHEV), fromB = el("b"), from = el("div", "from"), top = el("div", "nptop");
  from.append(el("small", "", "PLAYING FROM"), fromB); top.append(down, from, el("span", "sp"));
  const sc = el("div", "npscroll"), art = el("div", "npart"), img = new Image(), npbg = el("div", "npbg"); img.alt = ""; art.append(img);
  const snip = el("p", "npsnip"), meta = el("div", "npmeta"), tt = el("div"), title = el("b"), artist = el("span"), like = el("button", "like");
  tt.append(title, artist); like.innerHTML = `<svg viewBox="0 0 24 24" class="ol"><path d="${I.heart}"/></svg><svg viewBox="0 0 24 24" class="fl"><path d="${I.heart}"/></svg>`; like.onclick = () => doLike(like); meta.append(tt, like);
  const sk = seekbar(), c1 = controls(false);
  const card = el("button", "npcard"), cardh = el("div", "cardh"), cardl = el("div", "cardl"), ex = el("span"); ex.innerHTML = svg(EXPAND);
  cardh.append(el("b", "", "Lyrics"), ex); card.append(cardh, cardl); card.setAttribute("aria-label", "Open lyrics");
  sc.append(art, snip, meta, sk.w, c1.row, card); np.append(npbg, top, sc); document.body.append(np);

  // ---- mini player on the home screen
  const mini = el("div"); mini.id = "mini"; mini.setAttribute("role", "button"); mini.setAttribute("aria-label", "Open player"); mini.tabIndex = 0;
  const mcv = el("div", "cv"), mimg = new Image(), mt = el("div", "t"), mtitle = el("b"), martist = el("span"), mplay = btn("ic", "Play", I.play), mbar = el("div", "bar"), mfill = el("i");
  mimg.alt = ""; mcv.append(mimg); mt.append(mtitle, martist); mbar.append(mfill); mini.append(mcv, mt, mplay, mbar); document.body.append(mini);
  mplay.onclick = e => { e.stopPropagation(); toggle(); };
  mini.onclick = () => open();
  mini.onkeydown = e => { if (e.key === "Enter") open(); };

  // ---- full-screen lyrics: the page's own lyric view, with a bar on top and the controls below
  const lbg = el("div"); lbg.id = "lyrbg";
  const lbar = el("div"); lbar.id = "lyrbar"; const lback = btn("ic", "Back to player", CHEV), lt = el("div", "lt"), ltitle = el("b"), lartist = el("span");
  lt.append(ltitle, lartist); lbar.append(lback, lt, $("toolsb")); // the lyric tools button moves here
  const lctl = el("div"); lctl.id = "lyrctl"; const lsk = seekbar(), c2 = controls(true); lctl.append(lsk.w, c2.row);
  document.body.append(lbg, lbar, lctl);

  // ---- liking: the heart fills like a glass on the button; on the cover it bursts, and an unlike breaks it in two
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  const ease = "cubic-bezier(.3,1.3,.5,1)";
  const heartSvg = (cls, fill) => `<svg viewBox="0 0 24 24" class="${cls || ""}" style="fill:${fill}"><path d="${I.heart}"/></svg>`;
  function fx(host, w, x, y, html) { const e = el("span", "fx"); e.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${w}px;margin:${-w / 2}px 0 0 ${-w / 2}px`; e.innerHTML = html; host.append(e); return e; }
  function sparks(host, x, y, n, r, color) {
    for (let k = 0; k < n; k++) {
      const a = k / n * Math.PI * 2 + Math.random() * .5, d = r * (.7 + Math.random() * .6), s = 6 + Math.random() * 6;
      const e = fx(host, s, x, y, `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" style="fill:${color}"/></svg>`);
      e.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(.2)`, opacity: 0 }], { duration: 520 + Math.random() * 200, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => e.remove();
    }
  }
  function coverFx(on) {
    const r = art.getBoundingClientRect(), x = r.width / 2, y = r.height / 2;
    if (on) {
      const ring = fx(art, 150, x, y, `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" style="fill:none;stroke:#fff;stroke-width:1.2"/></svg>`);
      ring.animate([{ transform: "scale(.3)", opacity: .9 }, { transform: "scale(1.5)", opacity: 0 }], { duration: 650, easing: "ease-out" }).onfinish = () => ring.remove();
      const h = fx(art, 110, x, y, heartSvg("", "var(--accent)")); h.style.filter = "drop-shadow(0 6px 18px #0009)";
      h.animate([{ transform: "scale(0) rotate(-14deg)", opacity: 0, easing: ease }, { transform: "scale(1.2) rotate(4deg)", opacity: 1, offset: .3, easing: "ease-out" }, { transform: "scale(1) rotate(0)", opacity: 1, offset: .72, easing: "ease-in" }, { transform: "scale(1.04) translateY(-16px)", opacity: 0 }], { duration: 950, easing: "linear" }).onfinish = () => h.remove();
      sparks(art, x, y, 9, 92, "var(--accent)");
    } else {
      for (const side of [0, 1]) {
        const half = fx(art, 100, x, y, heartSvg("", "#fff"));
        half.style.clipPath = side ? "inset(0 0 0 50%)" : "inset(0 50% 0 0)";
        const sx = side ? 1 : -1;
        half.animate([{ transform: "translate(0,0) rotate(0)", opacity: .95, easing: "ease-out" }, { transform: `translate(${sx * 5}px,0) rotate(${sx * 3}deg)`, opacity: .95, offset: .25, easing: "cubic-bezier(.5,0,.9,.5)" }, { transform: `translate(${sx * 30}px,130px) rotate(${sx * 28}deg)`, opacity: 0 }], { duration: 850, easing: "linear" }).onfinish = () => half.remove();
      }
    }
  }
  function doLike(from) {
    if (!cur) return;
    const on = !liked.has(cur); toggleLike(cur);
    buzz(on ? [10, 30, 14] : 8);
    if (still.matches) return;
    like.animate([{ transform: "scale(1)" }, { transform: "scale(.72)", offset: .25 }, { transform: "scale(1.22)", offset: .6 }, { transform: "scale(1)" }], { duration: 480, easing: "ease-out" });
    if (on) { const r = like.getBoundingClientRect(), m = meta.getBoundingClientRect(); sparks(meta, r.left - m.left + r.width / 2, r.top - m.top + r.height / 2, 7, 38, "var(--accent)"); }
    if (from === art) coverFx(on);
  }

  // ---- first-time tip, once, like a game: it fades on its own and never comes back
  function tip() {
    try { if (localStorage.getItem("ut.tip1")) return; localStorage.setItem("ut.tip1", "1"); } catch (e) { return; }
    const t = el("div", "tip", "Swipe to skip, double tap to like"); art.append(t);
    setTimeout(() => t.classList.add("on"), 900); setTimeout(() => { t.classList.remove("on"); setTimeout(() => t.remove(), 600); }, 6500);
  }

  // ---- gestures: swipe the cover for next or previous, double tap to like, pull Now Playing down to close, swipe the mini player
  function swipe(node, { move, end, axis }) {
    let x0 = 0, y0 = 0, on = false, locked = null;
    node.addEventListener("touchstart", e => { if (e.touches.length !== 1) return; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; on = true; locked = null; }, { passive: true });
    node.addEventListener("touchmove", e => {
      if (!on) return; const dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
      if (!locked && Math.hypot(dx, dy) > 10) locked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (locked === axis && move) move(dx, dy);
    }, { passive: true });
    const done = e => { if (!on) return; on = false; const t = e.changedTouches && e.changedTouches[0]; if (!t) return; if (locked === axis) end(t.clientX - x0, t.clientY - y0); else if (move) end(0, 0, true); };
    node.addEventListener("touchend", done, { passive: true }); node.addEventListener("touchcancel", () => { on = false; if (move) end(0, 0, true); }, { passive: true });
  }
  const skip = dir => { buzz(10); art.classList.add(dir > 0 ? "out-l" : "out-r"); setTimeout(() => { step(dir); art.classList.remove("out-l", "out-r"); art.classList.add(dir > 0 ? "in-l" : "in-r"); setTimeout(() => art.classList.remove("in-l", "in-r"), 400); }, 200); };
  swipe(art, { axis: "x", move: dx => { art.style.transition = "none"; art.style.transform = `translateX(${dx * .6}px) rotate(${dx / 40}deg)`; }, end: (dx, dy, cancel) => { art.style.transition = ""; art.style.transform = ""; if (!cancel && Math.abs(dx) > 70) skip(dx < 0 ? 1 : -1); } });
  let lastTap = 0;
  art.addEventListener("click", () => { const n = Date.now(); if (n - lastTap < 320) { lastTap = 0; doLike(art); } else lastTap = n; });
  swipe(np, { axis: "y", move: (dx, dy) => { if (sc.scrollTop > 2 || dy < 0) return; np.style.transition = "none"; np.style.transform = `translateY(${dy}px)`; }, end: (dx, dy, cancel) => { np.style.transition = ""; np.style.transform = ""; if (!cancel && sc.scrollTop <= 2 && dy > 110) { buzz(8); close(); } } });
  swipe(mini, { axis: "x", move: dx => { mini.style.transition = "none"; mini.style.translate = dx * .5 + "px 0"; mini.style.opacity = 1 - Math.min(.5, Math.abs(dx) / 300); }, end: (dx, dy, cancel) => { mini.style.transition = ""; mini.style.translate = ""; mini.style.opacity = ""; if (!cancel && Math.abs(dx) > 90) { buzz(10); step(dx < 0 ? 1 : -1); } } });
  swipe(mini, { axis: "y", end: (dx, dy, cancel) => { if (!cancel && dy < -40) open(); } });

  // ---- moving between screens
  function open(label) { if (label) src = label; fromB.textContent = src; cls("np", true); tip(); }
  function close() { cls("np", false); if (window.Home) Home.refresh(); }
  function lyr(on) { cls("lyr", on); if (on) setTimeout(() => { window.dispatchEvent(new Event("resize")); follow(); }, 60); }
  const state = () => document.body.classList.contains("lyr") ? "lyr" : document.body.classList.contains("np") ? "np" : "home";
  down.onclick = close; lback.onclick = () => lyr(false); card.onclick = () => lyr(true);
  window.Now = { open, close, lyr, state, back: () => state() === "lyr" ? lyr(false) : close() };

  // ---- keep everything in step with the player, four times a second
  let seen = {};
  const lineText = l => l.words.map(w => w.el.textContent).join(" ");
  function sync() {
    const s = cat.songs[cur]; if (!s || bg) return;
    if (seen.cur !== cur) {
      seen.cur = cur; img.src = mimg.src = s.art; npbg.style.setProperty("--art", `url("${s.art}")`); title.textContent = mtitle.textContent = ltitle.textContent = s.title;
      artist.textContent = martist.textContent = lartist.textContent = s.artist + (s.anime ? " · " + s.anime : "");
    }
    const st = ready ? player.getPlayerState() : -1, playing = st === 1 || (st === 3 && want);
    if (seen.playing !== playing) {
      seen.playing = playing; cls("playing", playing);
      for (const b of [c1.pl, c2.pl, mplay]) { b.innerHTML = svg(playing ? I.pause : I.play); b.setAttribute("aria-label", playing ? "Pause" : "Play"); }
    }
    const lk = cur + liked.has(cur); if (seen.lk !== lk) { seen.lk = lk; heart(like, cur, s.title); }
    const md = shuffle + repeat; if (seen.md !== md) {
      seen.md = md; c1.sh.setAttribute("aria-pressed", shuffle); c1.rp.setAttribute("aria-pressed", repeat !== "off"); c1.rp.innerHTML = svg(repeat === "one" ? I.one : I.repeat);
    }
    const d = dur(), t = ready ? player.getCurrentTime() || 0 : 0, f = d ? Math.min(1, t / d) : 0;
    mfill.style.setProperty("--pct", f * 100 + "%");
    if (!drag) for (const k of [sk, lsk]) { k.r.value = f * 1000; k.r.style.setProperty("--pct", f * 100 + "%"); k.a.textContent = clock(t); }
    for (const k of [sk, lsk]) k.b.textContent = clock(d);
    // while no line is sung (the intro, an instrumental), the next one waits there, dimmed
    const live = active >= 0 && gapAt < 0 && lines[active], nxt = lines[gapAt >= 0 ? active + 1 : 0], want$ = live ? lineText(lines[active]) : nxt ? lineText(nxt) : "";
    if (snip.textContent !== want$) snip.textContent = want$;
    snip.classList.toggle("up", !live);
    const key = cur + ":" + lines.length + ":" + active + ":" + gapAt;
    if (seen.key !== key || (lines.length && !cardl.firstChild)) {
      seen.key = key;
      if (!lines.length) { cardl.replaceChildren(el("span", "none", "Loading lyrics…")); return; }
      const from = Math.max(0, active), rows = [];
      for (let i = from; i < Math.min(lines.length, from + 4); i++) rows.push(el("span", i === active ? "on" : "", lineText(lines[i])));
      cardl.replaceChildren(...rows);
    }
  }
  setInterval(sync, 250);
})();
