"""Builds data/: word-timed romaji lyrics matched to official YouTube Music audio."""
import base64, colorsys, difflib, io, json, re, sys, threading, time, unicodedata, zlib
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import cutlet, requests
from PIL import Image
from ytmusicapi import YTMusic

ROOT = Path(__file__).parent
DATA = ROOT / "data"
CATALOG = DATA / "catalog.json"
LOCK, SAVE = threading.Lock(), threading.Lock()
H = {"User-Agent": "Mozilla/5.0"}
KRC_KEY = bytes([64, 71, 97, 119, 94, 50, 116, 71, 81, 54, 49, 45, 206, 210, 110, 105])
JA = re.compile(r"[぀-ヿ㐀-鿿ｦ-ﾟ々]")
CREDIT = re.compile(r"^\s*(词|詞|曲|编|編|作|制|歌|唱|Lyric|Music|Compos|Produc|Vocal|Arrang|Guitar|Bass|Drum|Mix|Master)[^:：]{0,24}[:：]", re.I)
kk = cutlet.Cutlet()
kk.use_foreign_spelling = False

def get(url, **p):
    for attempt in range(3):
        try:
            return requests.get(url, params=p, headers=H, timeout=30).json()
        except (requests.RequestException, ValueError):
            if attempt == 2:
                raise
            time.sleep(2 + attempt * 3)

def similar(name, others):
    """Loose name match that ignores case, spacing and punctuation."""
    norm = lambda s: re.sub(r"[\W_]+", "", unicodedata.normalize("NFKC", s).lower())
    a = norm(name)
    return any(a and b and (a == b or (min(len(a), len(b)) > 2 and (a in b or b in a))) for b in map(norm, others))

def letters(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())

def playlist(pid):
    t = requests.get(f"https://open.spotify.com/embed/playlist/{pid}", headers=H, timeout=30).text
    d = json.loads(re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', t, re.S)[1])
    return d["props"]["pageProps"]["state"]["data"]["entity"]["trackList"]

# ---- parsers: each returns [[(text, start_s, end_s, human_romaji), ...], ...]
def parse_krc(txt):
    m = re.search(r"\[language:(.*?)\]", txt)
    roma = None
    if m and m[1]:
        for c in json.loads(base64.b64decode(m[1]))["content"]:
            if c["type"] == 0:
                roma = c["lyricContent"]
    off = re.search(r"\[offset:(-?\d+)\]", txt)
    off = int(off[1]) if off else 0
    out, i = [], 0
    for ln in txt.splitlines():
        m = re.match(r"\[(\d+),(\d+)\](.*)", ln)
        if not m:
            continue
        base = int(m[1]) + off
        units = re.findall(r"<(\d+),(\d+),\d+>((?:(?!<\d+,\d+,\d+>).)*)", m[3])
        r = roma[i] if roma and i < len(roma) else []
        out.append([(t, (base + int(a)) / 1000, (base + int(a) + int(d)) / 1000, r[k] if k < len(r) else "")
                    for k, (a, d, t) in enumerate(units)])
        i += 1
    return out

def parse_yrc(txt):
    out = []
    for ln in txt.splitlines():
        if not re.match(r"\[\d+,\d+\]", ln):
            continue
        u = re.findall(r"\((\d+),(\d+),\d+\)((?:(?!\(\d+,\d+,\d+\)).)*)", ln)
        out.append([(t, int(a) / 1000, (int(a) + int(d)) / 1000, "") for a, d, t in u])
    return out

def parse_lrc(txt):
    rows = []
    for ln in txt.splitlines():
        m = re.match(r"\[(\d+):(\d+(?:\.\d+)?)\](.*)", ln)
        if m:
            rows.append((int(m[1]) * 60 + float(m[2]), m[3].strip()))
    return rows

def lrc_lines(txt):
    """Line-synced fallback. Word times are estimated from romaji length."""
    rows, out = parse_lrc(txt), []
    for i, (t, s) in enumerate(rows):
        if not s:
            continue
        nxt = rows[i + 1][0] if i + 1 < len(rows) else t + 6
        # ponytail: ~0.17 s per romaji letter; forced alignment on audio if this drifts too much
        dur = min((nxt - t) * 0.96, len(letters(kk.romaji(s))) * 0.17 + 0.8)
        out.append([(s, t, t + max(dur, 0.4), "")])
    return out

def netease(artist, title, dur, titles=(), artists=()):
    songs = get("https://music.163.com/api/search/get", s=f"{artist} {title}", type=1, limit=10).get("result", {}).get("songs", [])
    best = {}
    songs = [s for s in songs if abs(s["duration"] - dur * 1000) <= 3000
             and (not titles or similar(s["name"], titles) or any(similar(a["name"], artists) for a in s["artists"]))]
    for s in songs[:4]:
        r = get("https://music.163.com/api/song/lyric/v1", id=s["id"], lv=0, yv=0, rv=0, yrv=0, tv=0, cp="false")
        d = {k: r.get(k, {}).get("lyric", "") for k in ("lrc", "yrc", "romalrc", "yromalrc")}
        d["name"], d["artist"] = s["name"], s["artists"][0]["name"]
        if not best or (bool(d["yrc"]), bool(d["romalrc"])) > (bool(best["yrc"]), bool(best["romalrc"])):
            best = d
    return best

def kugou(ne, dur):
    ref = "".join(JA.findall(ne.get("lrc", "")))
    found = None
    for q in (f'{ne["artist"]} - {ne["name"]}', ne["name"]):
        c = get("http://krcs.kugou.com/search", ver=1, man="yes", client="mobi", keyword=q, duration=int(dur * 1000), hash="").get("candidates", [])
        for x in [x for x in c if abs(x["duration"] - dur * 1000) <= 2500][:6]:
            d = get("http://lyrics.kugou.com/download", ver=1, client="pc", id=x["id"], accesskey=x["accesskey"], fmt="krc", charset="utf8")
            raw = base64.b64decode(d["content"])[4:]
            lines = parse_krc(zlib.decompress(bytes(b ^ KRC_KEY[i % 16] for i, b in enumerate(raw))).decode("utf-8", "replace"))
            ja = "".join(JA.findall("".join(u[0] for l in lines for u in l)))
            if difflib.SequenceMatcher(None, ref, ja, autojunk=False).ratio() < 0.5:
                continue  # wrong song or wrong language version
            roma = any(u[3] for l in lines for u in l)
            if roma:
                return lines, True
            found = found or lines
    return found, False

def words(line):
    """Split one timed line into singable words with generated romaji and times."""
    text, times = "", []
    for t, s, e, _ in line:
        for k in range(len(t)):
            times.append((s + (e - s) * k / len(t), s + (e - s) * (k + 1) / len(t)))
        text += t
    out = []  # [char_a, char_b, romaji, is_japanese]
    for m in re.finditer(r"[A-Za-z0-9À-ɏ'’\-]+|[^A-Za-z0-9À-ɏ'’\-\s　]+", text):
        run = m[0]
        if not JA.search(run):
            if re.search(r"[A-Za-z0-9]", run):
                out.append([m.start(), m.end(), run, False])
            continue
        toks = kk.tagger(run)
        pos, first = m.start(), True
        for w, r in zip(toks, kk.romaji_tokens(toks)):
            a = text.find(w.surface, pos)
            pos = b = a + len(w.surface)
            if not JA.search(w.surface):
                continue
            glue = w.feature.pos1 in ("助動詞", "接尾辞") or w.feature.pos2 == "接続助詞" or w.surface[0] in "っッんン"
            if glue and not first:
                out[-1][1] = b
                out[-1][2] += r.surface
            else:
                out.append([a, b, r.surface, True])
            first = False
    res = [{"s": times[a][0], "e": times[b - 1][1], "r": r.strip(), "ja": j} for a, b, r, j in out if r.strip()]
    return text.strip(), res

def humanise(lines, human):
    """Swap generated readings for human ones (lyrics often read kanji unusually), keeping word breaks."""
    ws = [w for l in lines for w in l["w"]]
    gen = [letters(w["r"]) for w in ws]
    G, Hs = "".join(gen), letters(human)
    if not Hs:
        return 0
    ops = difflib.SequenceMatcher(None, G, Hs, autojunk=False).get_opcodes()
    def at(p):
        for tag, i1, i2, j1, j2 in ops:
            if tag == "equal" and i1 <= p <= i2:
                return j1 + p - i1
    p = n = 0
    for w, g in zip(ws, gen):
        a, b = at(p), at(p + len(g))
        p += len(g)
        if w["ja"] and a is not None and b is not None:
            h = Hs[a:b]
            if 0.4 * len(g) <= len(h) <= 2.5 * len(g) + 2 and h:
                w["r"] = h
                n += 1
    return n / max(1, sum(w["ja"] for w in ws))

def accent(url):
    im = Image.open(io.BytesIO(requests.get(url, timeout=30).content)).convert("RGB").resize((48, 48))
    bins = {}
    for r, g, b in im.getdata():
        h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        bins[int(h * 24)] = bins.get(int(h * 24), 0) + s * s * v
    return max(bins, key=bins.get) * 15 + 7

def lyrics(artist, title, dur, titles=(), artists=()):
    """Timed romaji lines for a song, and whether word timing is real ("word") or "estimated"."""
    ne = netease(artist, title, dur, titles, artists)
    klines, kroma = kugou(ne, dur) if ne else (None, False)
    if klines and kroma:
        raw, src = klines, "word"
    elif ne.get("yrc"):
        raw, src = parse_yrc(ne["yrc"]), "word"
    elif klines:
        raw, src = klines, "word"
    else:
        lrc = ne.get("lrc")
        if not parse_lrc(lrc or ""):
            found = get("https://lrclib.net/api/search", q=f"{artist} {title}")
            lrc = next((x["syncedLyrics"] for x in found if x.get("syncedLyrics") and abs((x.get("duration") or 0) - dur) <= 3
                        and (not titles or similar(x.get("trackName", ""), titles))), None)
        if not lrc:
            raise LookupError("no timed lyrics")
        with LOCK:
            raw, src = lrc_lines(lrc), "estimated"
    with LOCK:  # the Japanese tokenizer is shared between threads
        lines = []
        for line in raw:
            text, w = words(line)
            if not w or CREDIT.match(text) or (w[0]["s"] < 20 and " - " in text and title.lower() in text.lower()):
                continue
            lines.append({"jp": text, "w": w})
        if kroma:
            human = " ".join(u[3] for l in klines for u in l)
        else:
            human = " ".join(s for _, s in parse_lrc(ne.get("yromalrc") or ne.get("romalrc") or ""))
        humanise(lines, human)
    if len(lines) < 8:
        raise LookupError(f"only {len(lines)} lyric lines")
    lines.sort(key=lambda l: l["w"][0]["s"])
    assert all(w["e"] >= w["s"] for l in lines for w in l["w"]), "negative word duration"
    return [{"jp": l["jp"], "w": [[round(w["s"], 3), round(w["e"], 3), w["r"]] for w in l["w"]]} for l in lines], src

# ---- storage: data/catalog.json (index) + data/lyrics/<youtube id>.json
def load_catalog():
    if CATALOG.exists():
        return json.loads(CATALOG.read_text(encoding="utf-8"))
    return {"playlist": [], "songs": {}}

def save(cat, vid=None, lines=None):
    (DATA / "lyrics").mkdir(parents=True, exist_ok=True)
    if lines:
        (DATA / "lyrics" / f"{vid}.json").write_text(json.dumps(lines, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    tmp = CATALOG.with_suffix(".tmp")
    tmp.write_text(json.dumps(cat, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    tmp.replace(CATALOG)

def art_of(hit, vid):
    if hit and hit.get("thumbnails"):
        return re.sub(r"=w\d+-h\d+", "=w480-h480", hit["thumbnails"][-1]["url"])
    return f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg"

def meta(yt, vid, title, artist, dur, art, src, anime=""):
    try:
        views = int(yt.get_song(vid)["videoDetails"]["viewCount"])
    except Exception:
        views = 0
    try:
        hue = accent(art)
    except Exception:
        hue = 260
    return {"title": title, "artist": artist, "anime": anime, "dur": round(dur), "art": art, "hue": hue, "timing": src, "views": views}

def official(results, dur=None):
    return next((x for x in results if x.get("videoId") and (dur is None or abs((x.get("duration_seconds") or 0) - dur) <= 3)), None)

def add(yt, link, label="", anime=""):
    """Add one YouTube link. label = "Artist - Title" when the video title is messy."""
    m = re.search(r"(?:v=|youtu\.be/|shorts/|^)([\w-]{11})(?:$|[?&])", link)
    if not m:
        raise ValueError("that does not look like a YouTube link")
    vid = m[1]
    d = yt.get_song(vid)["videoDetails"]
    dur = int(d["lengthSeconds"])
    artist, title = (label.split(" - ", 1) if " - " in label else (d["author"].replace(" - Topic", ""), d["title"]))
    lines, src = lyrics(artist, title, dur, titles=[title], artists=[artist])
    hit = official(yt.search(f"{artist} {title}", filter="songs", limit=5))
    cat = load_catalog()
    cat["songs"][vid] = meta(yt, vid, title, artist, dur, art_of(hit, vid), src, anime)
    save(cat, vid, lines)
    return vid, cat

def from_playlist(yt):
    cfg = json.loads((ROOT / "config.json").read_text(encoding="utf-8"))
    ids = []
    for t in playlist(cfg["playlist"]):
        title, artist, dur = t["title"], t["subtitle"].replace("\xa0", " "), t["duration"] / 1000
        try:
            swap = cfg.get("replace", {}).get(title)
            if swap:  # a video picked by hand beats the automatic match
                vid, _ = add(yt, swap["yt"], f'{swap["artist"]} - {title}', swap.get("anime", ""))
            else:
                lines, src = lyrics(artist, title.split(" - ")[0], dur)
                hit = official(yt.search(f"{artist} {title}", filter="songs", limit=8), dur)
                if not hit:
                    raise LookupError("no official YouTube Music upload")
                vid = hit["videoId"]
                cat = load_catalog()
                anime = cat["songs"].get(vid, {}).get("anime", "")
                cat["songs"][vid] = meta(yt, vid, title, artist, dur, art_of(hit, vid), src, anime)
                save(cat, vid, lines)
            ids.append(vid)
            print(f"OK   {title}", flush=True)
        except Exception as e:
            print(f"FAIL {title}: {e!r}", flush=True)
    cat = load_catalog()
    cat["playlist"] = ids
    save(cat)
    print(f"playlist: {len(ids)} songs")

BAD = re.compile(r"instrumental|karaoke|off vocal|remix|\blive\b|cover|tv.?size|english ver|piano|acoustic", re.I)

def sounds_like(ja, q, hit, title):
    """Same artist is not enough: the Japanese title, read aloud, must match the song we asked for."""
    j = next((x for x in ja.search(q, filter="songs", limit=10) if x.get("videoId") == hit["videoId"]), None)
    if not j:
        return False
    with LOCK:
        said = letters(kk.romaji(j["title"]))
    return difflib.SequenceMatcher(None, said, letters(title)).ratio() >= 0.6

def from_library():
    en, ja = YTMusic(), YTMusic(language="ja")
    seeds = [[p.strip() for p in l.split("|")] for l in (ROOT / "seed.txt").read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
    cat = load_catalog()
    done = {s.get("seed") for s in cat["songs"].values()}

    def one(seed):
        anime, title, artist = seed
        key = f"{title}|{artist}"
        if key in done:
            return
        try:
            q = f"{artist} {title}"
            names = [a for a in re.split(r"\s+(?:x|feat\.?)\s+", artist) if a]
            hits = [x for x in en.search(q, filter="songs", limit=10) if x.get("videoId") and 80 <= (x.get("duration_seconds") or 0) <= 420
                    and (not BAD.search(x["title"]) or BAD.search(title))]
            mine = [x for x in hits if any(similar(a["name"], names) for a in x["artists"])]
            hit = next((x for x in mine if similar(x["title"], [title])), None)
            if not hit and mine and sounds_like(ja, q, mine[0], title):  # listed under a translated title
                hit = mine[0]
            hit = hit or next((x for x in hits if similar(x["title"], [title])), None)
            if not hit:
                raise LookupError("no official upload")
            vid, dur = hit["videoId"], hit["duration_seconds"]
            jhits = ja.search(q, filter="songs", limit=10)
            j = next((x for x in jhits if x.get("videoId") == vid), None) or official(jhits, dur) or hit
            jartist = j["artists"][0]["name"]
            titles = [title, hit["title"], j["title"]]
            artists = names + [a["name"] for a in hit["artists"] + j["artists"]]
            try:
                lines, src = lyrics(jartist, j["title"], dur, titles, artists)
            except LookupError:
                lines, src = lyrics(artist, title, dur, titles, artists)
            m = meta(en, vid, title, artist, dur, art_of(hit, vid), src, anime)
            m["seed"] = key
            with SAVE:
                c = load_catalog()
                if vid in c["songs"]:  # already there from the playlist
                    c["songs"][vid].update(anime=anime, seed=key)
                    save(c)
                else:
                    c["songs"][vid] = m
                    save(c, vid, lines)
            print(f"OK   {anime}: {title} ({src})", flush=True)
        except Exception as e:
            print(f"SKIP {anime}: {title}: {e}", flush=True)

    with ThreadPoolExecutor(5) as pool:
        list(pool.map(one, seeds))
    songs = load_catalog()["songs"].values()
    print(f"library: {len(songs)} songs, {sum(s['timing'] == 'word' for s in songs)} with word timing, from {len(seeds)} seeds")

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "playlist":
        from_playlist(YTMusic())
    elif cmd == "library":
        from_library()
    elif cmd == "add" and len(sys.argv) > 2:
        vid, cat = add(YTMusic(), sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "")
        cat["playlist"] += [vid] if vid not in cat["playlist"] else []
        save(cat)
        print(f'Added {cat["songs"][vid]["title"]}')
    else:
        print('python build.py playlist | library | add <youtube link> ["Artist - Title"]')
