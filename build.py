"""Builds data/: word-timed romaji lyrics matched to official YouTube Music audio.

build.py seeds            list openings and endings of the most popular anime (seeds.tsv)
build.py library          every song in seed.txt and seeds.tsv (resumable)
build.py add <link>       one YouTube link
build.py setup            fetch every shared song with its checked timing (songs.json)
build.py retry            try other lyrics for songs that failed the audio check
build.py export           write songs.json and the song list in README.md
"""
import functools
import base64, colorsys, difflib, hashlib, io, json, re, sys, threading, time, unicodedata, webbrowser, zlib
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import cutlet, requests
from PIL import Image
from ytmusicapi import YTMusic

ROOT = Path(__file__).parent
DATA = ROOT / "data"
CATALOG, FAILED = DATA / "catalog.json", DATA / "failed.json"
LOCK, SAVE = threading.Lock(), threading.RLock()
H = {"User-Agent": "Mozilla/5.0"}
KRC_KEY = bytes([64, 71, 97, 119, 94, 50, 116, 71, 81, 54, 49, 45, 206, 210, 110, 105])
JA = re.compile(r"[぀-ヿ㐀-鿿ｦ-ﾟ々]")
CREDIT = re.compile(r"^\s*(词|詞|曲|编|編|作|制|歌|唱|Lyric|Music|Compos|Produc|Vocal|Arrang|Guitar|Bass|Drum|Mix|Master)[^:：]{0,24}[:：]", re.I)
kk = cutlet.Cutlet()
kk.use_foreign_spelling = False

META = threading.local()  # which lyric sources the last lookup used, so another app can ask them directly

class Busy(Exception):
    """A lyric service asked us to slow down: try this song again on a later run."""

def get(url, **p):
    for attempt in range(4):
        try:
            r = requests.get(url, params=p, headers=H, timeout=30).json()
            if "163.com" in url and r.get("code", 200) not in (200, 404):
                raise Busy(f"netease code {r.get('code')}")
            return r
        except (requests.RequestException, ValueError, Busy) as e:
            if attempt == 3:
                raise Busy(str(e))
            time.sleep(3 + attempt * 8)

def norm(s):
    return re.sub(r"[\W_]+", "", unicodedata.normalize("NFKC", s).lower())

def similar(name, others):
    """Loose name match that ignores case, spacing and punctuation."""
    a = norm(name)
    return any(a and b and (a == b or (min(len(a), len(b)) > 2 and (a in b or b in a))) for b in map(norm, others))

def spoken(s):
    """Romaji spelling differences (shoujo/shojo, wo/o) should not count as a different title."""
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]", "", s).replace("ou", "o").replace("uu", "u").replace("oo", "o").replace("wo", "o")

def bare(title):
    return re.sub(r"\s*[\(\[（【~～].*?[\)\]）】~～]|\s+-\s+.*$|\s+(feat|ft)\..*$", "", title, flags=re.I).strip() or title

def forms(title):
    """"紅蓮華 - Gurenge" and "Homura (炎)" carry two names: every one of them counts."""
    extra = re.split(r"\s+[-–/]\s+|[\(\)\[\]（）【】]", title)
    return [bare(title)] + [p.strip() for p in extra if p.strip() and not re.match(r"(?i)(from|feat|ft\.|remaster|\d{4})", p.strip())]

def same_title(a, b):
    for p in forms(a):
        for q in forms(b):
            x, y = norm(p), norm(q)
            if x and x == y:
                return True
            x, y = spoken(p), spoken(q)
            if x and y and difflib.SequenceMatcher(None, x, y).ratio() >= 0.88:
                return True
    return False

def same_artist(a, names):
    words = lambda s: sorted(spoken(w) for w in re.split(r"[\s\-_.]+", s) if spoken(w))
    return similar(a, names) or any(words(a) and words(a) == words(n) for n in names)

def name_sounds(heard, name):
    """Japanese uploads write the family name first, credits often the other way round."""
    words = [w for w in re.split(r"[\s\-_.]+", name) if w]
    return any(difflib.SequenceMatcher(None, spoken(heard), spoken("".join(w))).ratio() >= 0.8
               for w in (words, words[::-1]) if w)

def credits(artist):
    """"A feat. B (CV: C), D" -> every name that could appear on the upload."""
    cv = re.findall(r"\(CV[.:：]?\s*([^)]+)\)", artist)
    parts = re.split(r"\s*(?:,| x | × |&| feat\.? | ft\.? | with | and |/)\s*", re.sub(r"\([^)]*\)", "", artist), flags=re.I)
    return [p.strip() for p in [artist, *parts, *cv] if len(p.strip()) > 1]

def letters(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())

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
    """Line-synced fallback. Word times are estimated here and replaced by verify.py from the audio."""
    rows, out = parse_lrc(txt), []
    for i, (t, s) in enumerate(rows):
        if not s:
            continue
        nxt = rows[i + 1][0] if i + 1 < len(rows) else t + 6
        dur = min((nxt - t) * 0.96, len(letters(kk.romaji(s))) * 0.17 + 0.8)
        out.append([(s, t, t + max(dur, 0.4), "")])
    return out

def netease(artist, title, dur, titles=(), artists=()):
    songs = get("https://music.163.com/api/search/get", s=f"{artist} {title}", type=1, limit=10).get("result", {}).get("songs", [])
    best = {}
    songs = [s for s in songs if abs(s["duration"] - dur * 1000) <= 3000]
    if titles:
        rank = lambda s: 2 * similar(s["name"], titles) + any(similar(a["name"], artists) for a in s["artists"])
        songs = sorted((s for s in songs if rank(s)), key=rank, reverse=True)
    for s in songs[:4]:
        r = get("https://music.163.com/api/song/lyric/v1", id=s["id"], lv=0, yv=0, rv=0, yrv=0, tv=0, cp="false")
        d = {k: r.get(k, {}).get("lyric", "") for k in ("lrc", "yrc", "romalrc", "yromalrc")}
        d["name"], d["artist"], d["id"] = s["name"], s["artists"][0]["name"], s["id"]
        if not parse_lrc(d["lrc"]) and not d["yrc"]:
            continue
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
            try:
                raw = base64.b64decode(d["content"])[4:]
                lines = parse_krc(zlib.decompress(bytes(b ^ KRC_KEY[i % 16] for i, b in enumerate(raw))).decode("utf-8", "replace"))
            except (KeyError, ValueError, zlib.error):
                continue
            ja = "".join(JA.findall("".join(u[0] for l in lines for u in l)))
            if difflib.SequenceMatcher(None, ref, ja, autojunk=False).ratio() < 0.5:
                continue  # wrong song or wrong language version
            roma = any(u[3] for l in lines for u in l)
            if roma:
                META.kg = {"q": q, "id": x["id"], "ak": x["accesskey"], "dur": int(dur * 1000)}
                return lines, True
            if not found:
                META.kg = {"q": q, "id": x["id"], "ak": x["accesskey"], "dur": int(dur * 1000)}
            found = found or lines
    return found, False

def words(line):
    """Split one timed line into singable words with generated romaji and times."""
    text, times = "", []
    for t, s, e, _ in line:
        for k in range(len(t)):
            times.append((s + (e - s) * k / len(t), s + (e - s) * (k + 1) / len(t)))
        text += t
    if unicodedata.normalize("NFKC", text) != text and len(unicodedata.normalize("NFKC", text)) == len(text):
        text = unicodedata.normalize("NFKC", text)
    elif re.search(r"[\uff66-\uff9f]", text):  # folding changes the length: keep the timing per character
        wide = [(unicodedata.normalize("NFKC", c), at) for c, at in zip(text, times) if c not in "\uff9e\uff9f"]
        text, times = "".join(c for c, _ in wide), [at for c, at in wide for _ in c]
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
    res = [{"s": times[a][0], "e": times[b - 1][1], "r": r.strip(), "ja": j, "a": a, "b": b} for a, b, r, j in out if r.strip()]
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

def lyrics(artist, title, dur, titles=(), artists=()):
    """Timed romaji lines for a song, and whether word timing is real ("word") or "estimated"."""
    META.kg = META.lr = None
    ne = netease(artist, title, dur, titles, artists)
    META.ne = ne.get("id") if ne else None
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
            found = [x for x in found if x.get("syncedLyrics") and abs((x.get("duration") or 0) - dur) <= 3
                     and (not titles or similar(x.get("trackName", ""), titles))]
            # prefer the Japanese-script upload: its readings can be generated, romanised ones vary
            found.sort(key=lambda x: not JA.search(x["syncedLyrics"]))
            lrc = found[0]["syncedLyrics"] if found else None
            META.lr = found[0]["id"] if found else None
        if not lrc:
            raise LookupError("no timed lyrics")
        with LOCK:
            raw, src = lrc_lines(lrc), "estimated"
    with LOCK:  # the Japanese tokenizer is shared between threads
        lines = []
        for k, line in enumerate(raw):
            text, w = words(line)
            if not w or CREDIT.match(text) or (w[0]["s"] < 20 and " - " in text and title.lower() in text.lower()):
                continue
            lines.append({"jp": text, "w": w, "k": k})
        if kroma:
            human = " ".join(u[3] for l in klines for u in l)
        else:
            human = " ".join(s for _, s in parse_lrc(ne.get("yromalrc") or ne.get("romalrc") or ""))
        humanise(lines, human)
    if len(lines) < 8:
        raise LookupError(f"only {len(lines)} lyric lines")
    if len(JA.findall("".join(l["jp"] for l in lines))) and not re.search(r"[぀-ヿ]", "".join(l["jp"] for l in lines)):
        raise LookupError("lyrics are Chinese, not Japanese")
    lines.sort(key=lambda l: l["w"][0]["s"])
    META.sp = [[l["k"]] + [x for w in l["w"] for x in (w["a"], w["b"])] for l in lines]  # where each word sits in its source line
    return [{"jp": l["jp"], "w": [[round(w["s"], 3), round(max(w["s"], w["e"]), 3), w["r"]] for w in l["w"]]} for l in lines], src

# ---- storage: data/catalog.json (index), data/lyrics/<id>.json, data/art/<id>.jpg
def read(path, default):
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else default

def write(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    for attempt in range(40):  # Windows refuses the swap while the player is reading the file
        try:
            return tmp.replace(path)
        except PermissionError:
            time.sleep(0.25)
    tmp.replace(path)

def load_catalog():
    return read(CATALOG, {"songs": {}})

def cover(vid, hit):
    """Saves the album art locally (hotlinked images get rate limited) and returns its path and accent hue."""
    path = DATA / "art" / f"{vid}.jpg"
    urls = []
    if hit and hit.get("thumbnails"):
        urls.append(re.sub(r"=w\d+-h\d+", "=w480-h480", hit["thumbnails"][-1]["url"]))
    urls += [f"https://i.ytimg.com/vi/{vid}/{n}.jpg" for n in ("maxresdefault", "hqdefault")]
    for url in urls:
        for attempt in range(4):
            r = requests.get(url, headers=H, timeout=30)
            if r.status_code != 429:
                break
            time.sleep(5 + attempt * 10)
        if r.status_code != 200:
            continue
        im = Image.open(io.BytesIO(r.content)).convert("RGB")
        if "ytimg" in url:  # square crop removes the bars on video thumbnails
            side = round(min(im.size) * (0.74 if "hqdefault" in url else 1))
            im = im.crop(((im.width - side) // 2, (im.height - side) // 2, (im.width + side) // 2, (im.height + side) // 2))
        im.thumbnail((480, 480))
        path.parent.mkdir(parents=True, exist_ok=True)
        im.save(path, quality=86)
        bins = {}
        for r_, g, b in im.resize((48, 48)).getdata():
            h, s, v = colorsys.rgb_to_hsv(r_ / 255, g / 255, b / 255)
            bins[int(h * 24)] = bins.get(int(h * 24), 0) + s * s * v
        return f"data/art/{vid}.jpg", max(bins, key=bins.get) * 15 + 7
    raise Busy("no cover art could be fetched")

def store(yt, vid, title, artist, dur, hit, lines, src, **extra):
    try:
        views = int(yt.get_song(vid)["videoDetails"]["viewCount"])
    except Exception:
        views = 0
    art, hue = cover(vid, hit)
    with SAVE:
        cat = load_catalog()
        old = cat["songs"].get(vid, {})
        write(DATA / "lyrics" / f"{vid}.json", lines)
        cat["songs"][vid] = {**old, "title": title, "artist": artist, "dur": round(dur), "art": art, "hue": hue,
                             "timing": src, "views": views, "rev": int(time.time()), **extra}
        cat["songs"][vid].setdefault("anime", "")
        write(CATALOG, cat)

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
    store(yt, vid, title, artist, dur, hit, lines, src, **({"anime": anime} if anime else {}))
    return vid

# other recordings of a song: their timing would not match the lyrics
BAD = re.compile(r"instrumental|karaoke|off.?vocal|remix|\blive\b|\bcover|tv.?(size|edit|ver)|anime.?ver|game.?size|short.?ver|ショートサイズ|TVサイズ|"
                 r"english|piano|acoustic|orchestra|first take|8.?bit|music box|sped.?up|nightcore", re.I)

def sounds_like(ja_hits, vid, title, artist_names):
    """For uploads listed in Japanese or under a translated title: read the Japanese aloud and compare."""
    j = next((x for x in ja_hits if x.get("videoId") == vid), None)
    if not j:
        return False, False
    with LOCK:
        t = spoken(kk.romaji(bare(j["title"])))
        names = [kk.romaji(a["name"]) for a in j.get("artists", [])]
    title_ok = difflib.SequenceMatcher(None, t, spoken(bare(title))).ratio() >= 0.75
    artist_ok = any(name_sounds(n, a) for n in names for a in artist_names)
    return title_ok, artist_ok

@functools.lru_cache(maxsize=4096)
def artist_ids(en, name):
    """YouTube Music's own artist pages for a name: it knows that Riko Azuna is 安月名莉子, a tokenizer does not."""
    found = en.search(name, filter="artists", limit=3)
    return frozenset(x["browseId"] for x in found[:2] if x.get("browseId"))

def match(en, ja, title, artist):
    """The official upload of exactly this song by exactly this artist, or LookupError."""
    q, names = f"{artist} {title}", credits(artist)
    hits = [x for x in en.search(q, filter="songs", limit=10) if x.get("videoId") and 100 <= (x.get("duration_seconds") or 0) <= 420
            and (not BAD.search(x["title"]) or BAD.search(title))]
    by_artist = {x["videoId"] for x in hits if any(same_artist(a["name"], names) for a in x.get("artists", []))}
    for x in hits:
        if x["videoId"] in by_artist and same_title(x["title"], title):
            return x, None
    if not hits:
        raise LookupError("not on YouTube Music")
    jhits = ja.search(q, filter="songs", limit=10)
    for x in hits[:5]:
        title_ok, artist_ok = sounds_like(jhits, x["videoId"], title, names)
        if (title_ok or same_title(x["title"], title)) and (artist_ok or x["videoId"] in by_artist):
            return x, jhits
    ids = frozenset().union(*(artist_ids(en, n) for n in names[:3]))
    for x in hits[:5]:
        if ids & {a.get("id") for a in x.get("artists", [])} and (same_title(x["title"], title) or sounds_like(jhits, x["videoId"], title, names)[0]):
            return x, jhits
    raise LookupError("no upload matching both title and artist")

def lyrics_for(ja, hit, jhits, title, artist, vid, dur):
    """Searches under the Japanese names of the upload first, then under the names we were given."""
    jhits = jhits or ja.search(f"{artist} {title}", filter="songs", limit=10)
    j = next((x for x in jhits if x.get("videoId") == vid), None) or official(jhits, dur) or hit
    names = credits(artist) + [a["name"] for x in (hit, j) if x for a in x.get("artists", [])]
    titles = [title.split(" - ")[0]] + [bare(x["title"]) for x in (hit, j) if x]
    if j:
        try:
            return lyrics((j.get("artists") or [{"name": artist}])[0]["name"], j["title"], dur, titles, names)
        except LookupError:
            pass
    return lyrics(artist, titles[0], dur, titles, names)

def seeds():
    out, seen = [], set()
    manual = [[0, a, a, "", t, ar] for a, t, ar in
              ([p.strip() for p in l.split("|")] for l in (ROOT / "seed.txt").read_text(encoding="utf-8").splitlines()
               if l.strip() and not l.startswith("#"))]
    tsv = ROOT / "seeds.tsv"
    auto = [l.split("\t") for l in tsv.read_text(encoding="utf-8").splitlines()] if tsv.exists() else []
    for rank, anime, en, kind, title, artist in sorted(manual + auto, key=lambda r: int(r[0])):
        k = (spoken(title) or norm(title), spoken(artist) or norm(artist))
        if k not in seen:
            seen.add(k)
            out.append({"rank": int(rank), "anime": anime, "en": en, "title": title, "artist": artist})
    return out

def make_seeds(pages=24):
    """Openings, endings and movie songs of the most popular anime (AniList popularity, AnisongDB credits)."""
    anime = []
    q = "query($p:Int){Page(page:$p,perPage:50){media(type:ANIME,sort:POPULARITY_DESC){idMal title{romaji english}}}}"
    for page in range(1, pages + 1):
        r = requests.post("https://graphql.anilist.co", json={"query": q, "variables": {"p": page}}, timeout=30)
        if r.status_code == 429:
            time.sleep(int(r.headers.get("Retry-After", 60)) + 1)
            r = requests.post("https://graphql.anilist.co", json={"query": q, "variables": {"p": page}}, timeout=30)
        anime += [m for m in r.json()["data"]["Page"]["media"] if m["idMal"]]
        time.sleep(2.2)
    rank = {m["idMal"]: i + 1 for i, m in enumerate(anime)}
    rows = []
    for i in range(0, len(anime), 40):
        for attempt in range(8):  # this server drops connections now and then
            try:
                r = requests.post("https://anisongdb.com/api/mal_ids_request", json={"mal_ids": [m["idMal"] for m in anime[i:i + 40]]}, headers=H, timeout=120)
                r.raise_for_status()
                break
            except requests.RequestException:
                if attempt == 7:
                    raise
                time.sleep(5 + attempt * 10)
        for s in r.json():
            mal = s["linked_ids"].get("myanimelist")
            wanted = s["songType"].startswith(("Opening", "Ending")) or s.get("animeType") == "Movie"
            if mal in rank and wanted and not s.get("isDub") and s.get("songCategory") != "Instrumental":
                clean = lambda v: re.sub(r"\s+", " ", v or "").strip()
                rows.append([str(rank[mal]), clean(s["animeJPName"]), clean(s["animeENName"]), s["songType"], clean(s["songName"]), clean(s["songArtist"])])
        time.sleep(1)
    rows.sort(key=lambda r: int(r[0]))
    (ROOT / "seeds.tsv").write_text("".join("\t".join(r) + "\n" for r in rows), encoding="utf-8", newline="\n")
    print(f"{len(rows)} theme songs from {len(anime)} anime -> seeds.tsv, {len(seeds())} unique with seed.txt")

def from_library(limit=0):
    local = threading.local()
    todo, failed = seeds(), read(FAILED, {})
    done = {s.get("seed") for s in load_catalog()["songs"].values()}
    todo = [s for s in todo if f'{s["title"]}|{s["artist"]}' not in done | failed.keys()]
    todo = todo[:limit] if limit else todo
    print(f"{len(todo)} songs to try", flush=True)
    count = [0]

    def one(s):
        key = f'{s["title"]}|{s["artist"]}'
        if not hasattr(local, "en"):
            local.en, local.ja = YTMusic(), YTMusic(language="ja")
        en, ja = local.en, local.ja
        try:
            hit, jhits = match(en, ja, s["title"], s["artist"])
            vid, dur = hit["videoId"], hit["duration_seconds"]
            with SAVE:
                cat = load_catalog()
                if vid in cat["songs"]:  # already there from another anime
                    song = cat["songs"][vid]
                    song.update(anime=song.get("anime") or s["anime"], en=song.get("en") or s["en"], seed=song.get("seed") or key)
                    write(CATALOG, cat)
                    if song["seed"] != key:
                        failed[key] = "same recording as another entry"
                        write(FAILED, failed)
                    return
            lines, src = lyrics_for(ja, hit, jhits, s["title"], s["artist"], vid, dur)
            store(en, vid, s["title"], s["artist"], dur, hit, lines, src, anime=s["anime"], en=s["en"], seed=key, rank=s["rank"])
            print(f'OK   {s["anime"]}: {s["title"]} ({src})', flush=True)
        except LookupError as e:
            with SAVE:
                failed[key] = str(e)
                write(FAILED, failed)
            print(f'SKIP {s["anime"]}: {s["title"]}: {e}', flush=True)
        except Exception as e:  # network trouble: left for the next run
            print(f'RETRY {s["anime"]}: {s["title"]}: {e!r}'[:200], flush=True)
        finally:
            count[0] += 1
            if count[0] % 100 == 0:
                print(f"--- {count[0]}/{len(todo)}", flush=True)

    with ThreadPoolExecutor(5) as pool:
        list(pool.map(one, todo))
    print(f"library: {len(load_catalog()['songs'])} songs")

# ---- sharing: songs.json holds the checked song list and timings (numbers only, never lyric text)
SHARED = ROOT / "songs.json"

def tag(word):
    """12 bit tag of a word, so another copy of the lyrics can be lined up with the checked one. Not the word itself."""
    return f"{zlib.crc32(letters(word).encode()) & 0xfff:03x}"

def fingerprint(lines):
    return hashlib.sha1("|".join(w[2] for l in lines for w in l["w"]).encode()).hexdigest()[:12]

def export():
    """Writes songs.json from the songs that passed the audio check."""
    cat, checks = load_catalog(), read(DATA / "checks.json", {})
    out = []
    for vid, s in cat["songs"].items():
        c = checks.get(vid, {})
        if not (c.get("ok") and c.get("rev") == s["rev"]):
            continue
        lines = read(DATA / "lyrics" / f"{vid}.json", [])
        keep = {k: s[k] for k in ("title", "artist", "anime", "en", "dur", "rank", "alt", "ja", "theme", "views") if s.get(k)}
        times = [round(x * 100) for l in lines for w in l["w"] for x in w[:2]]  # hundredths of a second
        out.append({"id": vid, **keep, "timing": c.get("timing", s["timing"]), "status": c["status"],
                    "key": fingerprint(lines), "h": "".join(tag(w[2]) for l in lines for w in l["w"]), "t": times})
    out.sort(key=lambda s: (s.get("rank", 0), s["id"]))
    write(SHARED, {"songs": out})
    print(f"songs.json: {len(out)} songs, {SHARED.stat().st_size / 1e6:.1f} MB")

def apply_timing(lines, shared):
    """Puts the checked timings onto freshly fetched lyrics. When a few words differ, the rest are still lined up
    word by word and the odd ones follow their neighbours. False if too little matches to trust."""
    found = [w for l in lines for w in l["w"]]
    mine = [tag(w[2]) for w in found]
    theirs = [shared["h"][k:k + 3] for k in range(0, len(shared["h"]), 3)] if shared.get("h") else None
    if theirs is None or len(theirs) * 2 != len(shared["t"]):
        theirs = None
    if theirs is None:  # a list from before word tags: same word count or nothing
        if len(found) * 2 != len(shared["t"]):
            return False
        pairs = {k: k for k in range(len(found))}
    else:
        pairs = {}
        for b in difflib.SequenceMatcher(None, mine, theirs, autojunk=False).get_matching_blocks():
            pairs.update({b.a + n: b.b + n for n in range(b.size)})
        if len(pairs) < 0.85 * len(found):
            return False
    shift = None  # how far the checked time is from this copy's own time, carried over to words with no partner
    todo = []
    for k, w in enumerate(found):
        if k in pairs:
            new = (shared["t"][2 * pairs[k]] / 100, shared["t"][2 * pairs[k] + 1] / 100)
            shift = new[0] - w[0]
            for q in todo:  # words before the first partner take the first shift
                found[q][0], found[q][1] = found[q][0] + shift, found[q][1] + shift
            todo = []
            w[0], w[1] = new
        elif shift is None:
            todo.append(k)
        else:
            w[0], w[1] = w[0] + shift, w[1] + shift
    return True

def setup(limit=0, show=True):
    """For a new computer: fetches every song in songs.json and applies the timing that was checked against the audio."""
    shared, checks_path = read(SHARED, None), DATA / "checks.json"
    cat = load_catalog()
    write(CATALOG, cat)
    todo = sorted((s for s in shared["songs"] if s["id"] not in cat["songs"]), key=lambda s: s.get("rank", 0))[:limit or None]
    print(f"{len(todo)} songs to fetch.", flush=True)
    local, done, skipped = threading.local(), [], []

    def one(s):
        vid, title, artist, dur = s["id"], s["title"], s["artist"], s["dur"]
        if not hasattr(local, "en"):
            local.en, local.ja = YTMusic(), YTMusic(language="ja")
        for attempt in range(3):
            try:
                hits = local.en.search(f"{artist} {title}", filter="songs", limit=10)
                hit = next((x for x in hits if x.get("videoId") == vid), None)
                lines, src = checked_lyrics(local.ja, hit, s)
                exact = apply_timing(lines, s)
                store(local.en, vid, title, artist, dur, hit, lines, src,
                      **{k: s[k] for k in ("anime", "en", "rank", "alt", "ja", "theme") if k in s}, seed=f"{title}|{artist}")
                with SAVE:
                    checks = read(checks_path, {})
                    checks[vid] = {"ok": True, "status": s["status"] if exact else "differs",
                                   "timing": s["timing"] if exact else src, "rev": load_catalog()["songs"][vid]["rev"]}
                    write(checks_path, checks)
                done.append(vid)
                print(f"[{len(done) + len(skipped)}/{len(todo)}] {title}", flush=True)
                return
            except LookupError:
                break
            except Exception:
                time.sleep(5)
        skipped.append(vid)
        print(f"[{len(done) + len(skipped)}/{len(todo)}] skipped: {title}", flush=True)

    with ThreadPoolExecutor(5) as pool:
        list(pool.map(one, todo[:12]))  # enough to start singing
        if show:
            webbrowser.open("http://localhost:8585")
        list(pool.map(one, todo[12:]))
    print(f"Done: {len(done)} fetched, {len(skipped)} skipped. Run setup again to retry the skipped ones.")

def other_lyrics(title, artist, dur, key=None):
    """Line-timed lyrics from LRCLIB: the upload whose words match `key`, else the first usable one."""
    found = get("https://lrclib.net/api/search", q=f"{artist} {title}")
    found = [x for x in found if x.get("syncedLyrics") and abs((x.get("duration") or 0) - dur) <= 3
             and same_title(x.get("trackName", ""), title)]
    found.sort(key=lambda x: not JA.search(x["syncedLyrics"]))
    first = None
    for x in found:
        lines, sp = [], []
        with LOCK:
            for k, line in enumerate(lrc_lines(x["syncedLyrics"])):
                text, w = words(line)
                if w and not CREDIT.match(text):
                    lines.append({"jp": text, "w": [[round(v["s"], 3), round(v["e"], 3), v["r"]] for v in w]})
                    sp.append([k] + [n for v in w for n in (v["a"], v["b"])])
        if len(lines) < 8:
            continue
        META.sp, META.lr, META.ne, META.kg = sp, x["id"], None, None
        if key is None or fingerprint(lines) == key:
            return lines
        first = first or lines
    if not first:
        raise LookupError("no other lyrics")
    return first

def checked_lyrics(ja, hit, s):
    """The same lyrics the shared timing was checked on, as far as the lyric services still allow."""
    title, artist, dur = s["title"], s["artist"], s["dur"]
    if s.get("alt"):  # the usual source failed the audio check for this song: never fall back to it
        return other_lyrics(title, artist, dur, s["key"]), "estimated"
    if s.get("ja"):  # picked by hand: search under the same Japanese names again
        return lyrics(s["ja"][0], s["ja"][1], dur, [s["ja"][1]], [s["ja"][0]])
    best = lyrics_for(ja, hit, None, title, artist, s["id"], dur)
    used = {k: getattr(META, k, None) for k in ("ne", "kg", "lr", "sp")}
    if fingerprint(best[0]) != s["key"]:  # some songs were searched under their plain names
        for names in ((), ([title], [artist])):
            try:
                other = lyrics(artist, title if names else title.split(" - ")[0], dur, *names)
            except LookupError:
                continue
            if fingerprint(other[0]) == s["key"]:
                return other
    for k, v in used.items():
        setattr(META, k, v)
    return best

def retry():
    """Songs that failed the audio check get one more try with lyrics from another source (verify.py rechecks them)."""
    cat, checks = load_catalog(), read(DATA / "checks.json", {})
    for vid, s in cat["songs"].items():
        if checks.get(vid, {}).get("status") != "rejected" or s.get("alt"):
            continue
        try:
            lines = other_lyrics(s["title"], s["artist"], s["dur"])
            with SAVE:
                c = load_catalog()
                write(DATA / "lyrics" / f"{vid}.json", lines)
                c["songs"][vid].update(alt=True, timing="estimated", rev=int(time.time()))
                write(CATALOG, c)
            print(f"AGAIN {s['title']}", flush=True)
        except Exception as e:
            print(f"NONE  {s['title']}: {e}", flush=True)

def readme():
    """Song list at the end of README.md: every song under its anime, anime A to Z, each song linked to YouTube."""
    songs = read(SHARED, None)["songs"]
    esc = lambda t: re.sub(r"([\\|\[\]*_<>`])", r"\\\1", t)
    plain = lambda t: unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()
    words = lambda t: re.sub(r"[^a-z0-9]+", " ", plain(t)).strip()
    name = lambda s: (s.get("en") or s.get("anime") or "").strip()
    none = "Songs without an anime"
    # seasons, movies and sequels go under the main title: "Bleach: Sennen Kessen-hen" joins "Bleach"
    base, cur = {}, None
    for n in sorted({name(s) for s in songs if name(s)}, key=lambda n: (words(n) or "~", n)):
        if cur and len(words(cur)) > 3 and words(n).startswith(words(cur) + " "):
            base[n] = cur
        else:
            base[n] = cur = n
    shows = {}
    for s in songs:
        shows.setdefault(base.get(name(s), none), []).append(s)
    def letter(n):
        c = (words(n) or "~")[0]
        return c.upper() if "a" <= c <= "z" else "0-9" if c.isdigit() else "Other"
    def title_key(s):
        title = kk.romaji(s["title"]) if JA.search(s["title"]) else s["title"]
        return words(title) or "~"
    letters = {}
    for n in sorted(shows, key=lambda n: (n == none, words(n) or "~", n)):
        letters.setdefault("Other" if n == none else letter(n), []).append(n)
    order = sorted(letters, key=lambda g: (g == "Other", g != "0-9", g))
    out = ["## Songs by anime", "", f"{len(songs)} songs from {len(shows)} anime, A to Z. Each song links to YouTube.", "",
           " · ".join(f"[{g}](#{g.lower()})" for g in order), ""]
    for g in order:
        out += [f"## {g}", ""]
        for n in letters[g]:
            out += [f"### {esc(n)}", ""]
            out += [f"- [{esc(s['title'])}](https://youtu.be/{s['id']}) · {esc(s['artist'])}"
                    for s in sorted(shows[n], key=lambda s: (title_key(s), s["artist"].lower()))]
            out += [""]
    path = ROOT / "README.md"
    head = path.read_text(encoding="utf-8").split("<!-- songs -->")[0].rstrip()
    path.write_text(head + "\n\n<!-- songs -->\n" + "\n".join(out), encoding="utf-8", newline="\n")
    print(f"README.md lists {len(songs)} songs under {len(shows)} anime, {path.stat().st_size // 1024} KB")

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    assert name_sounds("Oohara yuiko", "Yuiko Ohara") and not name_sounds("Kana Nishino", "Junko Takeuchi")
    assert words([("ｶﾞﾝﾀﾞﾑ", 0, 5, "")])[1]
    ws = "mae ni susume yume wo oikakete ima ga tsunagaru hikari".split()
    shared = {"h": "".join(tag(w) for w in ws), "t": [x for i in range(len(ws)) for x in (500 + i * 100, 590 + i * 100)]}
    copy = [{"w": [[i, i + .5, w] for i, w in enumerate(ws[:4] + ["uh"] + ws[4:])]}]  # one extra word
    assert apply_timing(copy, shared) and copy[0]["w"][0][:2] == [5.0, 5.9] and copy[0]["w"][5][:2] == [9.0, 9.9]
    assert abs(copy[0]["w"][4][0] - 9.0) < 1e-6 and not apply_timing([{"w": [[0, 1, w] for w in "zzz qqq xxx".split()]}], shared)
    assert same_title("Shoujo S (TV ver.)", "Shojo S") and not same_title("Orange", "Orange Days")
    assert same_title("紅蓮華 - Gurenge", "Gurenge") and not same_title("Alka Tale", "Redo")
    assert same_artist("Hiroyuki Sawano", ["Sawano Hiroyuki"]) and "Rie Kugimiya" in credits("Taiga (CV: Rie Kugimiya)")
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "seeds":
        make_seeds()
    elif cmd == "library":
        from_library(int(sys.argv[2]) if len(sys.argv) > 2 else 0)
    elif cmd == "setup":
        setup(int(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2].isdigit() else 0, "--quiet" not in sys.argv)
    elif cmd == "export":
        export()
        readme()
    elif cmd == "retry":
        retry()
    elif cmd == "add" and len(sys.argv) > 2:
        vid = add(YTMusic(), sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "")
        song, checks = load_catalog()["songs"][vid], read(DATA / "checks.json", {})
        # listed straight away; rev 0 makes verify.py check it on its next run
        checks[vid] = {"ok": True, "status": "unchecked", "timing": song["timing"], "rev": 0}
        write(DATA / "checks.json", checks)
        print(f'Added {song["title"]}. Reload the page to see it.')
    else:
        print(__doc__)
