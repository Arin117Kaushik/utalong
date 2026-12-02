"""Records, for every shared song, where its lyrics come from and where each word sits in the source line.
A phone app uses this to fetch the lyrics itself. No lyric text is stored: only ids, search names and numbers.
Resumable: python sources.py"""
import json, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
import build
from ytmusicapi import YTMusic

OUT = build.DATA / "sources.json"
LOCAL = threading.local()

def one(s, done, lock):
    if not hasattr(LOCAL, "en"):
        LOCAL.en, LOCAL.ja = YTMusic(), YTMusic(language="ja")
    vid = s["id"]
    for attempt in range(3):
        try:
            hit = next((x for x in LOCAL.en.search(f'{s["artist"]} {s["title"]}', filter="songs", limit=10) if x.get("videoId") == vid), None)
            lines, src = build.checked_lyrics(LOCAL.ja, hit, s)
            rec = {"ne": build.META.ne, "kg": build.META.kg, "lr": build.META.lr, "sp": build.META.sp, "src": src,
                   "same": build.fingerprint(lines) == s["key"]}
            break
        except LookupError as e:
            rec = {"error": str(e)[:60]}
            break
        except Exception as e:
            rec = None
            time.sleep(5 + attempt * 10)
    if rec is None:
        print("RETRY", s["title"], flush=True)
        return
    with lock:
        done[vid] = rec
        if len(done) % 25 == 0:
            build.write(OUT, done)
            print(len(done), "recorded", flush=True)

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    songs = build.read(build.SHARED, None)["songs"]
    done, lock = build.read(OUT, {}), threading.Lock()
    todo = [s for s in songs if s["id"] not in done]
    print(len(todo), "songs to record", flush=True)
    with ThreadPoolExecutor(int(__import__("os").environ.get("UT_THREADS", 5))) as pool:
        list(pool.map(lambda s: one(s, done, lock), todo))
    build.write(OUT, done)
    ok = sum(1 for r in done.values() if r.get("same"))
    print(f"done: {len(done)} recorded, {ok} give the same lyrics as the checked copy")
