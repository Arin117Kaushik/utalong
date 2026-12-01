# Utalong

Sing along to Japanese songs in romaji. Lyrics sit in the centre and fill word by word as the official YouTube Music audio plays.

## Setup

```powershell
pip install requests pillow ytmusicapi cutlet unidic-lite
copy config.example.json config.json   # put your Spotify playlist id in it
python build.py playlist               # your songs
python build.py library                # popular anime openings and endings (seed.txt)
.\start.cmd                            # opens http://localhost:8585
```

Add any other song:

```powershell
python build.py add https://youtu.be/VIDEO_ID "Artist - Title"
```

Open the player as `localhost`, not `127.0.0.1`. YouTube blocks official music on the second one.

## Notes

Lyrics are fetched to your machine for personal use and are not part of this repository (`data/` is ignored). Songs marked "timing estimated" only had line-level timing, so word timing inside each line is approximate. Press `[` or `]` if a song runs early or late. Press `?` in the player for all keyboard shortcuts.
