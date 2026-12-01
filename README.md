# Utalong

Sing along to Japanese songs in romaji. Lyrics sit in the centre and fill word by word while the official YouTube Music audio plays.

## Use it

Open [localhost:8585](http://localhost:8585). `install.ps1` makes that address work after every restart and adds a desktop icon.

| Key | Action |
|---|---|
| Space | Play or pause |
| Ctrl + Left / Right | Previous or next song |
| Left / Right, Up / Down | Seek 5 seconds, volume |
| `[` `]` | Move lyrics earlier or later |
| `/` | Search by song, artist or anime |
| `V` | Show the video, for example to skip an advert |
| `?` button | All shortcuts |

## Set up from scratch

```powershell
pip install requests pillow ytmusicapi cutlet unidic-lite yt-dlp
copy config.example.json config.json   # your Spotify playlist id
python build.py playlist               # your songs
python build.py library                # anime openings and endings (seed.txt, seeds.tsv)
powershell -ExecutionPolicy Bypass -File install.ps1
```

Checking songs against their audio needs an NVIDIA GPU and ffmpeg:

```powershell
python -m venv .venv
.venv\Scripts\pip install torch==2.8.0 torchaudio==2.8.0 --index-url https://download.pytorch.org/whl/cu126
.venv\Scripts\pip install demucs soundfile numpy
.venv\Scripts\python verify.py run
python build.py readme                 # refresh the list below
```

Add any other song:

```powershell
python build.py add https://youtu.be/VIDEO_ID "Artist - Title"
```

## How songs are checked

1. The upload must match both title and artist in the official YouTube Music catalogue.
2. `verify.py` downloads the audio, aligns every lyric line to it with a speech model (vocals separated for loud mixes), then deletes the audio.
3. A song enters the library when most lines are heard where the lyrics put them. Small timing offsets are corrected, and songs without word timing get it from the audio.

Lyrics are fetched to your machine for personal use and are not part of this repository (`data/` is ignored).

<!-- songs -->
