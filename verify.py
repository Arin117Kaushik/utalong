"""Listens to every song and checks the lyrics and their timing against the audio.

Run with the GPU environment:  .venv\\Scripts\\python verify.py <calibrate | run | report>

Each song's audio is downloaded to a temporary folder, force aligned with the lyrics (torchaudio MMS_FA,
with Demucs vocal separation for hard mixes), then deleted. Results go to data/checks.json.
"""
import ctypes, os, json, queue, re, shutil, statistics, subprocess, sys, threading, time, unicodedata
from pathlib import Path
import numpy as np
import torch, torchaudio
import torchaudio.functional as AF

ROOT = Path(__file__).parent
DATA = ROOT / "data"
CHECKS = DATA / "checks.json"
AUDIO = Path.home() / "Downloads" / "utalong-audio-check"
SR = 16000
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
# `within` = share of lines heard where the lyrics say they are. From `calibrate`: right lyrics scored 0.52 to 0.91,
# another song's lyrics on the same audio 0.00 to 0.14. The model's own confidence does not separate the two.
GOOD_WITHIN, MIN_WITHIN = 0.75, 0.5
MIN_WORD = 0.06  # seconds

def read(path, default):
    for attempt in range(40):
        try:
            return json.loads(path.read_text(encoding="utf-8")) if path.exists() else default
        except (PermissionError, json.JSONDecodeError):
            time.sleep(0.25)
    raise RuntimeError(f"cannot read {path}")

def write(path, obj):
    tmp = path.with_suffix(".vtmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    for attempt in range(40):
        try:
            return tmp.replace(path)
        except PermissionError:
            time.sleep(0.25)
    tmp.replace(path)

# ---- audio
def download(vid):
    AUDIO.mkdir(parents=True, exist_ok=True)
    for attempt in range(3):  # a fresh stream address is sometimes refused for a second or two
        r = subprocess.run(["yt-dlp", "-q", "--no-warnings", "--no-playlist", "--force-ipv4", "-f", "ba", "-o", str(AUDIO / f"{vid}.%(ext)s"),
                            f"https://www.youtube.com/watch?v={vid}"], capture_output=True, text=True, errors="replace", timeout=300)
        if not r.returncode:
            break
        time.sleep(3 + attempt * 5)
    found = [p for p in AUDIO.iterdir() if p.stem == vid and p.suffix != ".part"]
    if r.returncode or not found:
        raise RuntimeError(r.stderr.strip()[-300:] or "download failed")
    return found[0]

def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "2", "-ar", "44100", "pipe:1"],
                         capture_output=True, check=True, timeout=300).stdout
    return torch.from_numpy(np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).T.copy())

# ---- models
class Ears:
    def __init__(self):
        bundle = torchaudio.pipelines.MMS_FA
        self.model = bundle.get_model().to(DEVICE).eval()
        self.dict = bundle.get_dict(star="*")
        self.separator = None

    def emission(self, stereo):
        """Log probability of each letter in every 20 ms frame, computed in 30 s pieces."""
        wave = AF.resample(stereo.mean(0).to(DEVICE), 44100, SR)
        size, pad, out = 30 * SR, 2 * SR, []
        for a in range(0, len(wave), size):
            lo, hi = max(0, a - pad), min(len(wave), a + size + pad)
            if hi - lo < SR:
                break
            with torch.inference_mode(), torch.autocast(DEVICE, enabled=DEVICE == "cuda"):
                e = self.model(wave[None, lo:hi])[0][0]
            drop, keep = (a - lo) // 320, (min(len(wave), a + size) - a) // 320
            out.append(e[drop:drop + keep].float().cpu())
        e = torch.cat(out)
        return e, len(wave) / SR / len(e)

    def vocals(self, stereo):
        from demucs.apply import apply_model
        if self.separator is None:
            from demucs.pretrained import get_model
            self.separator = get_model("htdemucs").eval()
        ref = stereo.mean(0)
        mix = (stereo - ref.mean()) / (ref.std() + 1e-8)
        with torch.inference_mode():
            stems = apply_model(self.separator, mix[None], device=DEVICE, split=True, overlap=0.2)[0]
        return stems[self.separator.sources.index("vocals")].cpu() * ref.std() + ref.mean()

    def align(self, emission, sec, lines):
        """Where each lyric word is heard: {(line, word): (start, end, score)}."""
        star = self.dict["*"]
        tokens, owner = [star], [None]
        for i, line in enumerate(lines):
            for k, w in enumerate(line["w"]):
                for c in spell(w[2]):
                    tokens.append(self.dict[c])
                    owner.append((i, k))
            tokens.append(star)  # soaks up ad libs, backing vocals and instrumental breaks
            owner.append(None)
        paths, scores = AF.forced_align(emission[None], torch.tensor([tokens]), blank=0)
        spans = AF.merge_tokens(paths[0], scores[0].exp())
        assert len(spans) == len(tokens), "alignment lost tokens"
        found = {}
        for who, s in zip(owner, spans):
            if who:
                a, b, p = found.get(who, (s.start * sec, 0, []))
                found[who] = (a, s.end * sec, p + [s.score])
        return {k: (a, b, sum(p) / len(p)) for k, (a, b, p) in found.items()}

def spell(word):
    s = unicodedata.normalize("NFKD", word).encode("ascii", "ignore").decode().lower().replace("’", "'")
    return re.sub(r"[^a-z']", "", s)

# ---- judging
def measure(lines, found):
    """How far each line is from where it is heard, and how sure the aligner is."""
    per = {}
    for i, line in enumerate(lines):
        heard = [(k, found[i, k]) for k in range(len(line["w"])) if (i, k) in found]
        if heard:
            k, first = heard[0]
            per[i] = (first[0] - line["w"][k][0], sum(h[1][2] for h in heard) / len(heard))
    if len(per) < 5:
        return {"med": 0, "within": 0, "conf": 0, "per": per}
    med = statistics.median(d for d, _ in per.values())
    return {"med": med, "per": per,
            "within": sum(abs(d - med) < 0.7 for d, _ in per.values()) / len(per),
            "conf": sum(c for _, c in per.values()) / len(per)}

def spread(words):
    """Share the line's time between its words by their length."""
    start, end = words[0][0], max(w[1] for w in words)
    end = max(end, start + MIN_WORD * 2 * len(words))
    total, at = sum(len(w[2]) for w in words), start
    for w in words:
        w[0], at = at, at + (end - start) * len(w[2]) / total
        w[1] = at

def retime(lines, found, m, timing):
    """Returns corrected lines. Human word timing is kept and shifted; guessed timing is replaced by what is heard."""
    offset = m["med"]
    shift = offset if abs(offset) > 0.2 else 0.0
    out, replaced = [], 0
    for i, line in enumerate(lines):
        d, conf = m["per"].get(i, (None, 0))
        agrees = d is not None and abs(d - m["med"]) < 1.5
        if timing == "estimated":
            use_heard = agrees and conf >= 0.5 * m["conf"]
        else:  # only overrule human timing when the audio clearly places the line elsewhere
            use_heard = d is not None and not agrees and conf >= max(2 * m["conf"], 0.35)
        words = [list(w) for w in line["w"]]
        # some uploads give several words of a line almost no time, so they would light up all at once
        broken = len(words) > 1 and any(w[1] - w[0] < MIN_WORD for w in words)
        use_heard = use_heard or (broken and agrees and conf >= 0.5 * m["conf"])
        if use_heard:
            replaced += 1
            for k, w in enumerate(words):
                if (i, k) in found:
                    a, b, _ = found[i, k]
                    w[0], w[1] = a, b
                else:  # digits and symbols have no sound of their own: sit after the previous word
                    w[0] = words[k - 1][1] if k else found[min(x for x in found if x[0] == i)][0]
                    w[1] = w[0] + 0.2
            for k, w in enumerate(words):  # hold each word until the next one so the fill stays continuous
                nxt = words[k + 1][0] if k + 1 < len(words) else w[1] + 0.35
                if nxt - w[1] < 0.8:
                    w[1] = max(w[0] + 0.05, nxt)
        else:
            for w in words:
                w[0], w[1] = w[0] + shift, w[1] + shift
        if len(words) > 1 and any(w[1] - w[0] < MIN_WORD for w in words):
            spread(words)
        for w in words:
            w[0] = round(max(0, w[0]), 3)
            w[1] = round(max(w[0], w[1]), 3)
        out.append({"jp": line["jp"], "w": words})
    out.sort(key=lambda l: l["w"][0][0])
    return out, shift, replaced

def good(m):
    return m["within"] >= GOOD_WITHIN

def quality(m):
    return m["within"] + m["conf"] / 10

def check(ears, audio, lines, timing):
    stereo = decode(audio)
    emission, sec = ears.emission(stereo)
    found = ears.align(emission, sec, lines)
    m, used_vocals = measure(lines, found), False
    if not good(m):  # loud mixes: listen again to the voice alone
        emission, sec = ears.emission(ears.vocals(stereo))
        f2 = ears.align(emission, sec, lines)
        m2 = measure(lines, f2)
        if quality(m2) > quality(m):
            found, m, used_vocals = f2, m2, True
    result = {"med": round(m["med"], 2), "within": round(m["within"], 2), "conf": round(m["conf"], 2),
              "vocals": used_vocals, "duration": round(stereo.shape[1] / 44100, 1)}
    if m["within"] < MIN_WITHIN:
        return {**result, "ok": False, "status": "rejected", "timing": timing}, None
    new, shift, replaced = retime(lines, found, m, timing)
    return {**result, "ok": True, "status": "verified" if good(m) else "fair", "shift": round(shift, 2), "relined": replaced,
            "timing": "aligned" if timing == "estimated" else timing}, new

# ---- commands
def pending(cat, checks, skip):
    ids = [v for v, s in cat["songs"].items() if checks.get(v, {}).get("rev") != s["rev"] and v not in skip]
    pl = {v: i for i, v in enumerate(cat["playlist"])}
    return sorted(ids, key=lambda v: (v not in pl, pl.get(v, 0), cat["songs"][v].get("rank", 0), -cat["songs"][v]["views"]))

def run():
    if sys.platform == "win32":  # no sleep while this runs; Windows forgets it when the process ends
        ctypes.windll.kernel32.SetThreadExecutionState(0x80000001)
    ears, ready, skip, busy = Ears(), queue.Queue(maxsize=6), set(), set()
    lock, stop = threading.Lock(), threading.Event()
    shutil.rmtree(AUDIO, ignore_errors=True)

    def fetcher():
        while not stop.is_set():
            cat, checks = read(DATA / "catalog.json", None), read(CHECKS, {})
            with lock:
                todo = pending(cat, checks, skip | busy)
                vid = todo[0] if todo else None
                if vid:
                    busy.add(vid)
            if not vid:
                time.sleep(20)
                continue
            for attempt in range(3):
                try:
                    ready.put((vid, download(vid)))
                    break
                except Exception as e:
                    if "confirm you" in str(e) or "429" in str(e):
                        print("YouTube asked us to slow down, waiting 10 minutes", flush=True)
                        time.sleep(600)
                    elif attempt == 2:
                        print(f"NODL {vid} {cat['songs'][vid]['title']}: {e}"[:250], flush=True)
                        with lock:
                            skip.add(vid)
                            busy.discard(vid)
                    time.sleep(5)

    for _ in range(3):
        threading.Thread(target=fetcher, daemon=True).start()
    done = 0
    while True:
        try:
            vid, audio = ready.get(timeout=int(os.environ.get("UTALONG_IDLE", 1800)))
        except queue.Empty:
            break  # nothing new for a while (UTALONG_IDLE seconds): the library is fully checked
        song = read(DATA / "catalog.json", None)["songs"][vid]
        path = DATA / "lyrics" / f"{vid}.json"
        try:
            result, new = check(ears, audio, read(path, None), song["timing"])
            if new:
                write(path, new)
        except torch.cuda.OutOfMemoryError:
            torch.cuda.empty_cache()
            result = None
        except Exception as e:
            result = {"ok": False, "status": "error", "error": repr(e)[:200], "timing": song["timing"]}
        finally:
            audio.unlink(missing_ok=True)
        with lock:
            if result:
                checks = read(CHECKS, {})
                checks[vid] = {**result, "rev": song["rev"]}
                write(CHECKS, checks)
            busy.discard(vid)
        done += 1
        if result:
            print(f"{result['status'].upper():9}{done:5} {time.strftime('%H:%M')} within={result.get('within')} conf={result.get('conf')} off={result.get('med')} "
                  f"{'vocals ' if result.get('vocals') else ''}{song['title']} | {song['artist']}", flush=True)
    stop.set()
    shutil.rmtree(AUDIO, ignore_errors=True)
    report()

def calibrate():
    """Right lyrics against wrong lyrics on the same audio, to prove the checker can tell them apart."""
    ears, cat = Ears(), read(DATA / "catalog.json", None)
    ids = cat["playlist"]
    for n, vid in enumerate(ids):
        song = cat["songs"][vid]
        audio = download(vid)
        stereo = decode(audio)
        for voice in (False, True):
            emission, sec = ears.emission(ears.vocals(stereo) if voice else stereo)
            for label, other in (("right", vid), ("wrong", ids[(n + 1) % len(ids)])):
                lines = read(DATA / "lyrics" / f"{other}.json", None)
                m = measure(lines, ears.align(emission, sec, lines))
                print(f"{'vocals' if voice else 'mix':7}{label} within={m['within']:.2f} conf={m['conf']:.2f} off={m['med']:+.2f} "
                      f"{song['timing']:9} {song['title']}", flush=True)
        audio.unlink()

def report():
    cat, checks = read(DATA / "catalog.json", None), read(CHECKS, {})
    count = {}
    for v in cat["songs"]:
        k = checks.get(v, {}).get("status", "pending")
        count[k] = count.get(k, 0) + 1
    print("songs:", len(cat["songs"]), count)
    for v in cat["playlist"]:
        c = checks.get(v, {})
        print(f"  playlist {c.get('status', 'pending'):9} within={c.get('within')} conf={c.get('conf')} off={c.get('med')} {cat['songs'][v]['title']}")

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    assert spell("Kimi'né 2!") == "kimi'ne"
    demo = [[1.0, 1.4, "ab"], [1.4, 1.4, "cd"]]
    spread(demo)
    assert demo[0][1] == demo[1][0] and demo[1][1] > demo[1][0] >= 1.0
    {"run": run, "calibrate": calibrate, "report": report}[sys.argv[1] if len(sys.argv) > 1 else "report"]()
