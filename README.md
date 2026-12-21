# Utalong

**Sing along to anime and Japanese songs, even if you can't read Japanese.**

The lyrics are written in English letters (romaji) and light up word by word while the song plays.

[See every anime we cover](#songs)

## Minimum requirements

| | Android app | PC |
|---|---|---|
| System | Android 8.0 or newer | Windows 10 or 11 (macOS and Linux with `setup.sh`) |
| Memory | 3 GB RAM | 4 GB RAM |
| Free space | 200 MB | 1 GB |
| Also needs | Android System WebView 108 or newer (update it in the Play Store) | Python 3.10, 3.11 or 3.12, and a current Chrome, Edge or Firefox |
| Internet | Always, the music streams from YouTube | Always, the music streams from YouTube |

On phones that close background apps to save battery, set Utalong's battery use to **Unrestricted** if the music stops with the screen off.

## Install (Windows, one time)

1. Install [Python 3.12](https://www.python.org/downloads/release/python-31210/) (3.13 and newer do not work yet). On the first screen, tick **Add python.exe to PATH**.
2. On this page, click the green **Code** button, then **Download ZIP**. Unzip it somewhere you will keep it.
3. Double-click **`setup.cmd`** inside the folder. If Windows warns you, click **More info**, then **Run anyway**.

Your browser opens after a minute or two and you can start singing. The rest of the songs keep arriving until the black window says **Done**. The full list takes a few hours. You can sing while it runs, and if you close the window, `setup.cmd` carries on where it stopped.

## Android app

<p>
<img src="docs/pc-player.png" alt="Utalong on a computer: song panel, cover and romaji lyrics" width="720">

<img src="docs/phone-home.png" alt="Home screen with a Continue listening card" width="200">
<img src="docs/phone-now-playing.png" alt="Now Playing with cover, controls and lyrics" width="200">
<img src="docs/phone-lyrics.png" alt="Full screen romaji lyrics" width="200">
</p>

**Version 1.2** redesigns the phone and the computer player. Version 1.1 redesigned the phone screens and brings every song on the PC to the phone (about 5250 of the 5400). New: a **Continue listening** card on the home screen, ranked **Top songs**, a blurred cover backdrop, and gestures. Swipe the cover left or right for the next or previous song, double tap it to like, pull Now Playing down to close it, and swipe the mini player sideways to skip. Buttons give a small tap of vibration.

Download `Utalong.apk` from the [latest release](https://github.com/Arin117Kaushik/utalong/releases/latest), open it on your phone and allow installs from your browser when asked. It fetches lyrics on the phone, like the desktop setup does, and keeps playing with the screen off. About 5250 songs work on the phone. **Anime playlists** on the home screen lists every anime. Playing or shuffling from a playlist stays inside it.

To build it yourself: install Node and JDK 21, then `cd app`, `npm install`, `node build-www.mjs`, `npx cap sync android`, and `gradlew assembleDebug` inside `app/android`.

## Every day after that

Double-click the **Utalong** icon on your desktop, or go to [localhost:8585](http://localhost:8585). Nothing else to run.

## What you can do

- **Like songs** with the heart, and play just your **Liked** list.
- **Practise** a hard part: slow the song down and loop one line.
- **Browse by anime** by clicking its name.
- Find what you played under **Recent**.
- **Share your Liked list**: press *Share list* and send the link. Opening it on a friend's Utalong adds those songs to their list.

Likes and recent songs are saved in your own browser.

## Controls

| Key | What it does |
|---|---|
| Space | Play or pause |
| Ctrl + Left / Right | Previous or next song |
| Left / Right | Jump 5 seconds |
| Up / Down | Volume |
| `[` or `]` | Move the lyrics earlier or later |
| `/` | Search by song, artist or anime |
| `J` | Show the Japanese text |
| `V` | Show the video |
| `L` | Hide or show the song list |
| `H` | Like the song. Liked songs get their own list |
| `P` | Repeat the current line until you press it again |
| `X` | Slow the song to 0.75x or 0.5x |
| Click an anime name | Show every song from that anime |
| Scroll on the lyrics | Read ahead or back. They return to the song after 4 seconds |
| `T` | Lyric tools: timing, speed, loop, size, Japanese, video |
| `-` or `=` | Smaller or bigger lyrics |
| `F` | Full screen |

## Common questions

**Do I need Spotify, YouTube Premium or a graphics card?** No. You need Windows, Python and internet.

**Will I get the same songs and timing?** Yes, for the songs in the list below. The lyrics are not stored here. Setup downloads them to your computer from public lyric services, so now and then a song may be skipped or marked "timing not confirmed". Run `setup.cmd` again to retry skipped songs.

**An advert is playing.** The video box appears by itself so you can click Skip.

**The page does not open.** Double-click `start.cmd`.

**A song I want is missing.** Open a terminal in the folder and run:

```powershell
python build.py add https://youtu.be/VIDEO_ID "Artist - Title"
```

**How do I get newly added songs?** Download the ZIP again, copy it over the same folder, run `setup.cmd`.

**How do I remove it?** Press Win + R, type `shell:startup`, delete **Utalong server**. Then delete the desktop icon and the folder.

**Mac or Linux?** Open a terminal in the folder and run `bash setup.sh`. Next time, run `bash start.sh`.

## How accurate is it?

A speech model listened to each song in the list and compared it with the lyrics. Songs where most lines did not match were left out. This is an automatic check, so a few words or timings can still be off.

<details><summary><b>For developers: build your own library</b></summary>

| File | Job |
|---|---|
| `build.py` | Finds the official YouTube Music upload and the timed lyrics, converts them to romaji |
| `verify.py` | Aligns lyrics to the audio, corrects timing, rejects mismatches (needs an NVIDIA GPU and ffmpeg) |
| `index.html` | The player |
| `serve.py` | The local web server |
| `songs.json` | Checked song list and word timings, no lyric text |

```powershell
python build.py seeds                  # theme songs of popular anime
python build.py library                # fetch them (resumes if stopped)
python -m venv .venv
.venv\Scripts\pip install torch==2.8.0 torchaudio==2.8.0 --index-url https://download.pytorch.org/whl/cu126
.venv\Scripts\pip install demucs soundfile numpy yt-dlp
.venv\Scripts\python verify.py run     # downloads each song, checks it, deletes it
python build.py export                 # refresh songs.json and the list below
```

</details>

For personal use. Songs play from YouTube, and the songs and lyrics belong to their owners.

<a name="songs"></a>

<!-- songs -->
## Songs by anime

5401 songs from 1658 anime, A to Z. Each song links to YouTube.

[0-9](#0-9) · [A](#a) · [B](#b) · [C](#c) · [D](#d) · [E](#e) · [F](#f) · [G](#g) · [H](#h) · [I](#i) · [J](#j) · [K](#k) · [L](#l) · [M](#m) · [N](#n) · [O](#o) · [P](#p) · [Q](#q) · [R](#r) · [S](#s) · [T](#t) · [U](#u) · [V](#v) · [W](#w) · [X](#x) · [Y](#y) · [Z](#z) · [Other](#other)

## 0-9

### 100 Meters

- [Rashisa](https://youtu.be/YFzG-JABlnw) · Official HIGE DANdism

### 11eyes

- [Arrival of Tears](https://youtu.be/eoV7GAMCxMg) · Ayane

### 16bit Sensation: Another Layer

- [65535](https://youtu.be/K-dcK48CTEE) · Shoko Nakagawa
- [Link ~past and future~](https://youtu.be/-ubJ_DIm2P8) · Aoi Koga

### 2.43: Seiin High School Boys Volleyball Team

- [Mahi](https://youtu.be/fVmlf3-AOrQ) · yama
- [Undulation](https://youtu.be/txUDEO2Dx2A) · Soushi Sakiyama

### 2.5 Dimensional Seduction

- [Shutter Chance](https://youtu.be/N7XhYYqPkYI) · Meychan
- [Tsugihagi no Tsubasa](https://youtu.be/H5rntYkEUZc) · Soraru

### 365 Days to the Wedding

- [Kirakira](https://youtu.be/DU_RGg_sPR0) · HoneyWorks feat. HaKoniwalily
- [Tsumari wa](https://youtu.be/STQbht6ho-8) · GOHOBI

### 5 Centimeters Per Second

- [Kimi no Ichiban ni...](https://youtu.be/bgHY0ia7ilU) · LINDBERG
- [One more time, One more chance](https://youtu.be/GgDLuuiKVPs) · Masayoshi Yamazaki

### 7SEEDS

- [Ark](https://youtu.be/e1BFPIAnG20) · Amatsuki
- [From The Seeds](https://youtu.be/chWRqyv9NRs) · Mone Kamishiraishi
- [Synchro](https://youtu.be/XpYFmO5RT5k) · CIDERGIRL
- [WISH](https://youtu.be/G_TUU10cSpM) · majiko

### 7th Time Loop: The Villainess Enjoys a Carefree Life Married to Her Worst Enemy!

- [Another Birthday](https://youtu.be/tqdOdSjABZw) · Shunichi Toki
- [Kienai](https://youtu.be/4z0I3t64sas) · THE BINARY

### 86 Eighty-Six

- [3-pun 29-byou](https://youtu.be/MKJw-rweh2o) · Hitorie
- [Alchemilla](https://youtu.be/32aNdz5UAxU) · Regal Lily
- [Avid](https://youtu.be/0s93gfmrD9I) · SawanoHiroyuki\[nZk\] mizuki
- [Hands Up to the Sky](https://youtu.be/LZgEbdhf3ME) · SawanoHiroyuki\[nZk\]:Laco
- [Kyoukaisen](https://youtu.be/Sdy5fSHz6t4) · amazarashi
- [LilaS](https://youtu.be/C1OfbbI849o) · SawanoHiroyuki\[nZk\]:Honoka Takahashi

### 91 Days

- [Rain or Shine](https://youtu.be/yDz-blw653I) · ELISA
- [Signal](https://youtu.be/Jb_ktYrMd2A) · TK from Ling tosite sigure

## A

### A Bridge to the Starry Skies

- [Hoshikaze no Horoscope](https://youtu.be/sirNBWdItyI) · nomico

### A Centaur's Life

- [Edelweiss](https://youtu.be/1GdivZ_DLa4) · Asaka
- [Edelweiss (English Version)](https://youtu.be/gG5_hqkU61M) · Asaka
- [Oshiete Darwin](https://youtu.be/GZixis6F-7E) · Purely Monster

### A Certain Magical Index

- [Chikaigoto~Sukoshi dake Mou Ichido~](https://youtu.be/RSBtGDlYcN4) · IKU
- [FIXED STAR](https://youtu.be/33wLmyUOhoc) · Mami Kawada
- [Gravitation](https://youtu.be/vbayKbtyp1A) · Maon Kurosaki
- [Magic∞world](https://youtu.be/tl9PcFq_zhw) · Maon Kurosaki
- [masterpiece](https://youtu.be/tDWfOp4RwjU) · Mami Kawada
- [No buts!](https://youtu.be/6HoJMAxu6t4) · Mami Kawada
- [Owaranai Uta](https://youtu.be/F89kXoFxWTk) · Yuka Iguchi
- [PSI-missing](https://youtu.be/2E9zyUKR9JI) · Mami Kawada
- [Rimless~Fuchinashi no Sekai~](https://youtu.be/TqoqUI8sdog) · IKU
- [ROAR](https://youtu.be/7LW1ngGD7DE) · Maon Kurosaki
- [See visionS](https://youtu.be/8wKMcSMxc7w) · Mami Kawada

### A Certain Scientific Accelerator

- [Shadow is the Light](https://youtu.be/2-cNQurYZZs) · THE SIXTH LIE

### A Certain Scientific Railgun

- [dual existence](https://youtu.be/ArbCx03b-c0) · fripSide
- [eternal reality](https://youtu.be/MVIR22baorw) · fripSide
- [final phase](https://youtu.be/JaF6iB20bhk) · fripSide
- [LEVEL5 -judgelight-](https://youtu.be/GFXHBKwhDHY) · fripSide
- [only my railgun](https://youtu.be/RPqLIZw3M98) · fripSide
- [Real Force](https://youtu.be/kVUDqLjq55c) · ELISA
- [sister's noise](https://youtu.be/KXTVKGsPXz8) · fripSide

### A Condition Called Love

- [Every Second (Japanese Version)](https://youtu.be/YWK0Hs4nE2o) · Mina Okabe

### A Couple of Cuckoos

- [Anata de Nakucha](https://youtu.be/E7ZNcZuJ4-o) · 22/7
- [Dekoboko](https://youtu.be/L_Bkf00dmCA) · Kiyoe Yoshioka
- [Glitter](https://youtu.be/04hiGHax01g) · sumika
- [HELLO HELLO HELLO](https://youtu.be/ahdxxYEIhgg) · Eir Aoi
- [Kimi ga Kureta Mono](https://youtu.be/Yrh6k73PeNc) · asmi
- [Shikaku Unmei](https://youtu.be/NWjfkLelnwY) · Sangatsu no Phantasia

### A Dark Rabbit Has Seven Lives

- [Once](https://youtu.be/C32on7Po9zA) · Hitomi Harada
- [Utsusemi](https://youtu.be/RhccYGHiSRw) · Akiko Shikata

### A Destructive God Sits Next to Me

- [FREEDOM de Muda ni Muteki!!](https://youtu.be/U23z6Hp2p0k) · AOP

### A Galaxy Next Door

- [Tonari Awase](https://youtu.be/o6eqqaVzjhU) · Chinatsu Matsumoto

### A Gatherer's Adventure in Isekai

- [Mugen Trip](https://youtu.be/hDGKXToz3zo) · Nakigoto
- [Prologue](https://youtu.be/ElMaMAjconY) · Nornis

### A Girl & Her Guard Dog

- [Magie×Magie](https://youtu.be/feIeYGcV4xQ) · Akari Kito
- [Suki ni Naccha Dame na Hito](https://youtu.be/CpEU6J1VoPs) · Masayoshi Oishi

### A Good Librarian Like a Good Shepherd

- [Aozora to Green Belt](https://youtu.be/s9U4mHDAbeI) · Hagumi Nishizawa
- [On my Sheep](https://youtu.be/KaxSBkJxM7c) · Mitsuki Nakae

### A.I.C.O.: Incarnation

- [A.I.C.O.](https://youtu.be/Ys1vFxdf65I) · TRUE
- [Michi no Kanata](https://youtu.be/24DDBte5O2U) · Haruka Shiraishi

### A Journey Through Another World: Raising Kids While Adventuring

- [MAKUAKE](https://youtu.be/s5YI8Wt5hs4) · GOHOBI
- [Yururing Travel days](https://youtu.be/qS_aONIIBbw) · Tebasaki Sensation

### A Letter to Momo

- [Uwasa no Onna](https://youtu.be/hsnyg8o1lLk) · Kiyoshi Maekawa

### A Livid Lady's Guide to Getting Even: How I Crushed My Homeland with My Mighty Grimoires

- [Goodbye Lullaby](https://youtu.be/igpVI81vhUU) · Aguri Onishi
- [Q.E.D.](https://youtu.be/OxcXnxHIVJw) · Yui Ogura

### A Lull in the Sea

- [Aqua Terrarium](https://youtu.be/TKHU6EQoWO0) · yanaginagi
- [ebb and flow](https://youtu.be/F1Ee5VxoApI) · Ray
- [lull ~Earth color of a calm~](https://youtu.be/0_WEoEyRvaY) · Ray
- [lull ~Soshite Bokura wa~](https://youtu.be/GQgXPByTaIA) · Ray
- [Mitsuba no Musubime](https://youtu.be/7bmu9TSIXNU) · yanaginagi

### A Ninja and an Assassin Under One Roof

- [NinKoro Dance](https://youtu.be/GCe0Dmy6Xf8) · HoneyWorks feat. HaKoniwalily
- [Yaren no? Endless](https://youtu.be/BOzG02a-aL0) · Kana Hanazawa

### A Nobody's Way Up to an Exploration Hero

- [MOVE ON BABY](https://youtu.be/JWg_SEvomAE) · SMILE PRINCESS
- [Strobe Fantasy](https://youtu.be/lu3bQ0bZQ24) · May'n
- [Up Start](https://youtu.be/P4_0fXA6VCk) · Amatsuki

### A Place Further Than the Universe

- [Mata ne](https://youtu.be/GB5NIucpg4U) · saya
- [The Girls Are Alright!](https://youtu.be/2VtepSkxrmE) · saya

### A Playthrough of a Certain Dude's VRMMO Life

- [Kibou no Recipe](https://youtu.be/jDm_98pKAT0) · Miho Okasaki
- [Magic Writer](https://youtu.be/0X-nc0xF14U) · saji

### A Returner's Magic Should Be Special

- [6 o Naderu](https://youtu.be/TamCCKrCLxE) · Momosumomosu
- [Everlasting](https://youtu.be/tumyHqPKidk) · krage
- [GET BACK](https://youtu.be/sWU2TJ1IJ9A) · FLOW
- [Sorrow](https://youtu.be/_M6NCJvuA2c) · FLOW

### A Salad Bowl of Eccentrics

- [Gif ni Ted](https://youtu.be/6ci9PqWHdiI) · WANUKA

### A Sign of Affection

- [snowspring](https://youtu.be/JKGwmoCl4Tc) · ChoQMay
- [Yuki no Ne](https://youtu.be/2M5Vq57sUdU) · Novelbright

### A Silent Voice

- [Koi wo Shita no wa](https://youtu.be/kh7rV6y1lZE) · aiko
- [MY GENERATION](https://youtu.be/MgJ9K7cPRKk) · THE WHO

### A Sister's All You Need.

- [Ashita no Kimi sae Ireba Ii.](https://youtu.be/fMzaRsR6OwM) · ChouCho
- [Donna Hoshizora yori mo, Donna Omoide yori mo (Piano Version)](https://youtu.be/lgjXvzk3wCU) · Aira Yuuki

### A Star Brighter Than the Sun

- [Stellar Days](https://youtu.be/kO1Czg-KORY) · Motohiro Hata

### A Tale of the Secret Saint

- [Flare of Soul](https://youtu.be/xluQ-LC7Vyc) · KAYA
- [STELLAR](https://youtu.be/vWWqtH9GnD8) · UTAHIME DREAM All Stars

### A Whisker Away

- [Hana ni Bourei](https://youtu.be/qaOPHnbaBdM) · Yorushika
- [Usotsuki](https://youtu.be/utpMm8qi4hg) · Yorushika
- [Yako](https://youtu.be/0mIumii4S-4) · Yorushika

### A Wild Last Boss Appeared!

- [Level o Agete Butsuri de Naguru](https://youtu.be/x3lFIkOg-WQ) · KISIDA KYODAN & THE AKEBOSI ROCKETS
- [Melodic Impact](https://youtu.be/0vWOL1VzF_M) · Suspended 4th
- [Migi Hidari](https://youtu.be/7yVVwexVOtE) · Yuka Nagase
- [Yurete Skirt](https://youtu.be/lORCFOCksK8) · Chakura

### Absolute Duo

- [Absolute Soul](https://youtu.be/Mdl-iQA0fLc) · Konomi Suzuki

### ACCA: 13-Territory Inspection Dept.

- [Our Place](https://youtu.be/FJDhhrDR1X0) · ONE III NOTES
- [Pale Moon ga Yureteru](https://youtu.be/DZAG4alkf28) · Aira Yuuki
- [Shadow and Truth](https://youtu.be/B_BRs_DTvqo) · ONE III NOTES

### Accel World

- [Burst the Gravity](https://youtu.be/Qn8dJA3WM3M) · ALTIMA
- [Chase the world](https://youtu.be/OVE23IrbcFY) · May'n
- [→unfinished→](https://youtu.be/HR8TZn-xKk4) · KOTOKO

### Ace Attorney

- [Gyakuten Winner](https://youtu.be/FG5AQv41Nss) · Johnny's WEST
- [Jinsei wa Subarashii](https://youtu.be/Zn8ot7SSsjs) · Johnny's WEST
- [Junai Chaos](https://youtu.be/fGdd4yXVZ9Y) · Tokyo Performance Doll
- [Message](https://youtu.be/alIXSAt8_rA) · Rei Yasuda

### Ace of the Diamond

- [BLOOM OF YOUTH](https://youtu.be/oYiQV2ua1CQ) · OxT
- [BLUE WINDING ROAD](https://youtu.be/O_lJ6d2qedw) · Seidou Koukou Yakyuu-bu
- [BRAND NEW BLUE](https://youtu.be/gVBbjJxv23w) · Ryota Osaka with Masayoshi Oishi
- [Chance!](https://youtu.be/MNzIIZzqAVU) · Suzuko Mimori
- [CLOUD NINE](https://youtu.be/1NOxz99IQqM) · Seidou Koukou Yakyuu-bu
- [Everlasting Dream](https://youtu.be/jVj3gjPscv0) · OxT
- [FINAL VICTORY](https://youtu.be/ah1Ui9XBvXc) · Seidou Koukou Yakyuu-bu
- [Go EXCEED!!](https://youtu.be/Pf1rqYWhUB4) · Tom-H@ck featuring Masayoshi Oishi
- [Golden After School](https://youtu.be/4qhROA2isBY) · OxT
- [Hashire! Mirai](https://youtu.be/BghTnzcat08) · GLAY
- [HEROES](https://youtu.be/sAamqNdIsA4) · GLAY
- [KIMERO!!](https://youtu.be/XeY92DYug1c) · OxT
- [Kodou Escalation](https://youtu.be/9jHjczjEM9A) · Maaya Uchida
- [Perfect HERO](https://youtu.be/eZdnlkdidVw) · Tom-H@ck featuring Masayoshi Oishi
- [Ryuusei no Howl](https://youtu.be/DMu8CJFnEhQ) · GLAY
- [Seek Diamonds](https://youtu.be/rSj5O5biEXw) · Yoko Hikasa
- [Sora ga Aozora de Aru Tame ni](https://youtu.be/6L4qNbFffXE) · GLAY

### Actually, I Am...

- [Himitsu o Choudai](https://youtu.be/HjXNi1oaSbM) · ARSMAGNA
- [Ienai Ienai](https://youtu.be/0yEgEAIf59M) · Hilcrhyme

### Adachi and Shimamura

- [Kimi no Tonari de](https://youtu.be/DXMKdtpYGwQ) · Akari Kito

### Aesthetica of a Rogue Hero

- [Ai no Sei de Nemurenai](https://youtu.be/GulAx414wDU) · Aki Misato

### Afro Samurai: Resurrection

- [BLOODY SAMURAI](https://youtu.be/ppLytsnvUGw) · BLACK KNIGHTS, DEXTER WIGGLES & THEA VAN SEIJEN
- [BROTHER'S KEEPER](https://youtu.be/9hmXpph37eQ) · REVEREND WILLIAM BURKS, THE RZA & INFINITE
- [FIGHT FOR YOU](https://youtu.be/0cm0WvEoFKg) · THEA VAN SEIJEN
- [GIRL SAMURAI LULLABY](https://youtu.be/tteMVBE6ZEo) · RAH DIGGA & STONE MECCA
- [NAPPY AFRO](https://youtu.be/XMvElP-ans4) · BOY JONES

### After-School Hanako-kun

- [Koi! Koi Koi](https://youtu.be/7uON6LYwp7Q) · Akari Kito & Chitose Morinaga・Mai Kanazawa・Yuuri Yoshida

### After the Rain

- [Nostalgic Rainfall](https://youtu.be/9hECSMmjfzA) · CHiCO with HoneyWorks
- [Ref:rain](https://youtu.be/XF1Cblkt3Ic) · Aimer

### Afterlost

- [Kotae](https://youtu.be/vrKx8D-ZIiI) · Mao Abe

### Agents of the Four Seasons: Dance of Spring

- [Hanaikada](https://youtu.be/D2NCBYZ6Diw) · Orangestar feat. Kase
- [Petals](https://youtu.be/P3HiFyh_Ikk) · Orangestar feat. Kase

### Ah! My Goddess

- [Negai](https://youtu.be/gvcpb7UgabA) · Yoko Ishida
- [WING](https://youtu.be/2EIo0CoS1Ks) · Yoko Takahashi

### Aharen-san is Indecipherable

- [AHAREN HEART](https://youtu.be/fj9YdJdaacM) · Inori Minase
- [Binetsuma](https://youtu.be/lvbmLwNJpt0) · Zutto Mayonaka de Ii no ni.
- [Hanarenai Kyori](https://youtu.be/heSr4QKtquk) · TrySail
- [Kyori-kan](https://youtu.be/UzHLKeQHYm8) · HaKoniwalily
- [Twilight](https://youtu.be/oRUsaDMG_Es) · shallm

### Ahiru no Sora

- [Happy Go Ducky!](https://youtu.be/xUboS2Fw1-o) · the pillows
- [Hikari Sasu Hou e](https://youtu.be/whAifrke5HQ) · Mamoru Miyano
- [Humming Bird](https://youtu.be/wEIu4ptOL9M) · BLUE ENCOUNT
- [Never Mind](https://youtu.be/NgK1hk3Rcac) · flumpool
- [Over](https://youtu.be/yM8_dBnAWz4) · Yuma Uchida
- [Rebirth](https://youtu.be/i7iJz0b3pKs) · ACIDMAN
- [Tsubasa](https://youtu.be/wz2P8xlLgVk) · saji

### Aho-Girl

- [Odore! Kyuukyoku Tetsugaku](https://youtu.be/myWZc16YDfU) · Sumire Uesaka
- [Zenryoku☆Summer!](https://youtu.be/IvpJ2A54rso) · angela

### AIR

- [Tori no Uta](https://youtu.be/7mZlRSAUSsU) · Lia

### Air

- [Farewell song](https://youtu.be/KAOZzqH9hEA) · Lia

### Air Gear

- [Chain](https://youtu.be/_SIkmrODH4U) · BACK-ON

### Ajin: Demi-Human

- [Boku wa Boku de Atte](https://youtu.be/SVwmDgAsNjk) · angela×fripSide
- [HOW CLOSE YOU ARE](https://youtu.be/zZ4V2E1PF8Y) · Mamoru Miyano
- [Koutei no Sumi ni Futari, Kaze ga Fuite Ima Nara Ieru Kana](https://youtu.be/3UUpK0BIHVU) · CreepHyp
- [The end of escape](https://youtu.be/QSU9cZNBSXQ) · fripSide×angela
- [Yoru wa Nemureru kai?](https://youtu.be/Ca6u6YMnyWw) · flumpool

### Akagi

- [Akagi](https://youtu.be/8wSI-6Lj7mE) · Maximum the Hormone
- [Nantoka Nare](https://youtu.be/6jVamg9GHKk) · Furuido

### Akame ga Kill

- [Liar Mask](https://youtu.be/hEvLtFnbF7c) · Rika Mayama
- [Skyreach](https://youtu.be/zLo27DtiP04) · Sora Amamiya

### Akame ga Kill!

- [Konna Sekai, Shiritakunakatta.](https://youtu.be/q6j5Z9FmkSs) · Miku Sawai
- [Tsukiakari](https://youtu.be/1PmGCW6AJBk) · Sora Amamiya

### Akane-banashi

- [AKANE On My Mind ~ Manjuu Kowai](https://youtu.be/sUKOxmDa68o) · Keisuke Kuwata
- [Hitotarashi](https://youtu.be/oRgBsY7cMs4) · Keisuke Kuwata

### Akane-iro ni Somaru Saka

- [Hatsukoi Parachute](https://youtu.be/6UXPOs2n_8M) · Miyuki Hashimoto

### Akashic Records of Bastard Magical Instructor

- [Blow out](https://youtu.be/4x7tKIiXrvk) · Konomi Suzuki

### Akebi's Sailor Uniform

- [Baton](https://youtu.be/dB-cLiYsRwY) · Manatsu Murakami
- [Hajimari no Setsuna](https://youtu.be/T9_Tzxe4VSs) · Roubai Gakuen Chuutoubu 1-nen 3-kumi

### Akiba's Trip: The Animation

- [Ikken Rakuchaku Goyoujin](https://youtu.be/yGXURnhgAJo) · Earphones

### Akira

- [Tokyo Shoe Shine Boy](https://youtu.be/O2Ecc-LMhQY) · Teruko Akatsuki

### Akudama Drive

- [Ready](https://youtu.be/sV_5rLEcp_I) · UraShimaSakataSen
- [STEAL!!](https://youtu.be/10hjFXnkgLo) · SPARK!!SOUND!!SHOW!!

### Aldnoah Zero

- [heavenly blue](https://youtu.be/yPda5TYLE3o) · Kalafina

### Aldnoah.Zero

- [A/Z](https://youtu.be/-fxAQDRdmzc) · SawanoHiroyuki\[nZk\]:mizuki
- [aLIEz](https://youtu.be/dNGiRuLABgI) · SawanoHiroyuki\[nZk\]:mizuki
- [GENESIS](https://youtu.be/mA0prO6OCE0) · Eir Aoi
- [&Z](https://youtu.be/pHlxEMCu4E8) · SawanoHiroyuki\[nZk\]:mizuki

### All Out!!

- [Flower](https://youtu.be/igav36VQTD4) · Lenny code fiction
- [Seija no Koushin](https://youtu.be/ec1UB9Xktgg) · CIVILIAN

### Always a Catch!

- [Chikai wa Kyunto.](https://youtu.be/jg-yXfUlPNI) · HoneyWorks feat. Airi Suzuki

### Alya Sometimes Hides Her Feelings in Russian

- [CHE.R.RY](https://youtu.be/us9oatTmBVI) · Sumire Uesaka
- [Chiisana Koi no Uta](https://youtu.be/W8LIW8ciGjM) · Sumire Uesaka
- [Gakuen Tengoku](https://youtu.be/1UNJx4KBWqU) · Sumire Uesaka
- [Hare Hare Yukai](https://youtu.be/YbKqZF3wc5g) · Sumire Uesaka
- [Kawaikute Gomen](https://youtu.be/8u6hcGpsJTE) · Sumire Uesaka
- [Kimagure Romantic](https://youtu.be/ZX9KkHhAlXY) · Sumire Uesaka
- [Omoide ga Ippai](https://youtu.be/TFOJzZNMFyQ) · Sumire Uesaka

### Am I Actually the Strongest?

- [HimiCHU★Puri Love Magic](https://youtu.be/ivysihtbEqY) · Star★Shiμ'ne!!!

### Amagami SS

- [Anata shika Mienai](https://youtu.be/ti1XCHMeVPM) · Hiromi Konno
- [Check my soul](https://youtu.be/fXT6tiZmqm8) · azusa
- [i Love](https://youtu.be/nmoeHYxTExQ) · azusa
- [Kimi no Mama de](https://youtu.be/VeV-9HaTlIA) · azusa
- [Koi wa Aserazu](https://youtu.be/AtSAlQEZ3Kw) · Ryoko Shintani
- [Koi wa Mizu-iro](https://youtu.be/_47eO5_ljCc) · Yukana
- [Kokuhaku](https://youtu.be/l6VMVj4HVpw) · azusa
- [Nageki no Tenshi](https://youtu.be/2ipO3y_SK90) · Kaori Nazuka

### Amagi Brilliant Park

- [Elementario de Aimashou!](https://youtu.be/UuwrxuwuHBY) · BRILLIANT4
- [Extra Magic Hour](https://youtu.be/H8LZko3oZpo) · AKINO with bless4

### Amanchu!

- [Futari Shoujo](https://youtu.be/pmkiXYviwXQ) · Tekopikari
- [Million Clouds](https://youtu.be/w2ZnqrpHUKU) · Maaya Sakamoto

### Ameku M.D.: Doctor Detective

- [SCOPE](https://youtu.be/hNbgo3VFJNo) · Aimer
- [will be fine](https://youtu.be/LvfFi6CS494) · Gospellers feat. Anly

### Amnesia

- [Hoshiboshi no Wataridori](https://youtu.be/zRvKbU-fUtM) · yanaginagi
- [Recall](https://youtu.be/E6bQr-GIFkU) · Ray
- [Zoetrope](https://youtu.be/jqEbPJJidME) · yanaginagi

### An Adventurer's Daily Grind at Age 29

- [Kimi no Tonari wa Kuuki ga Oishii](https://youtu.be/yKS8cnFfu-g) · HoneyWorks feat.Kotoha

### An Observation Log of My Fiancée Who Calls Herself a Villainess

- [Magic](https://youtu.be/-Q81D432VEM) · RLOEVO

### And Yet the Town Moves

- [DOWN TOWN](https://youtu.be/eeXaWD_UjZw) · Maaya Sakamoto
- [Maids Sanjou!](https://youtu.be/Xu3ew8Z5660) · Maids

### And You Thought There Is Never a Girl Online?

- [1st Love Story](https://youtu.be/L2tDJ6bWRUA) · Luce Twinkle Wink☆
- [Zero Ichi Kiseki](https://youtu.be/XVg2w5wfpPs) · Yoshino Nanjo

### Angel Beats

- [Brave Song](https://youtu.be/aMreXisyr3U) · Aoi Tada
- [My Soul, Your Beats!](https://youtu.be/al6Z7Z_fN-k) · Lia

### Angel Beats!

- [Ichiban no Takaramono](https://youtu.be/HUp7l2Xji0c) · karuta
- [Ichiban no Takaramono](https://youtu.be/XQWWS8f6X9I) · LiSA
- [My Soul,Your Beats!](https://youtu.be/UDDC3FxQRy4) · LiSA

### Angels of Death

- [Vital](https://youtu.be/1UKVmfUWwL8) · Masaaki Endoh

### Anime-Gataris

- [Aikotoba](https://youtu.be/LybKjS4Ouc8) · GARNiDELiA
- [Good Luck Lilac](https://youtu.be/95RaCDmuXlg) · GATALIS

### Anne-Happy

- [Ashita de Ii kara](https://youtu.be/VJHKDliJqlQ) · Happy Clover
- [PUNCH☆MIND☆HAPPINESS](https://youtu.be/EHub6MLw_8Q) · Happy Clover

### Anne Shirley

- [heart](https://youtu.be/xr_AFnoI7L0) · Laura day romance
- [Yokan](https://youtu.be/iLP2rV7-riA) · Tota

### Anohana

- [Aoi Shiori](https://youtu.be/rhQBXoaTLx0) · Galileo Galilei
- [Circle Game](https://youtu.be/RoSSbIdGFKk) · Galileo Galilei
- [Dear Love](https://youtu.be/Lps4BaoJrcY) · REMEDIOS
- [secret base](https://youtu.be/B0GpxW8K0vY) · Ai Kayano

### Anonymous Noise

- [High School \[ANIME SIDE\] -Alternative-](https://youtu.be/zxeRJ_RLenc) · in NO hurry to shout;

### Another

- [anamnesis](https://youtu.be/LsiDcpPScI4) · Annabel

### Anti-Magic Academy: The 35th Test Platoon

- [Calling my Twilight](https://youtu.be/yVXwCfwIFsw) · Kanako Ito
- [Embrace Blade](https://youtu.be/4OvraNSURdE) · Afilia Saga

### Ao-chan Can't Study!

- [WONDERFUL WONDER](https://youtu.be/4TT5Soav8O0) · EDOGA-SULLIVAN

### Aoashi

- [Blue Diary](https://youtu.be/qvsag27DC_0) · Rinne
- [Fortress Defense](https://youtu.be/AeR75isPtxk) · 10-FEET
- [Mu Shinpakusuu](https://youtu.be/2QVVO0LKWjo) · \[Alexandros\]
- [Presence](https://youtu.be/GZMq2HPHoj4) · Superfly
- [Triangle](https://youtu.be/pJi5eQaowZI) · Ai Higuchi

### Aoi Bungaku Series

- [We say hello](https://youtu.be/mWdt18TyPKU) · Manami

### AOKANA: Four Rhythm Across the Blue

- [a-gain](https://youtu.be/IZwdRtQo4SI) · Ray
- [Contrail~Kiseki~](https://youtu.be/I8nWEHvXNHk) · Mami Kawada
- [Kimi to Ita Sora](https://youtu.be/ENYTPVKLyWc) · Ray

### Apocalypse Bringer Mynoghra: World Conquest Starts with the Civilization of Ruin

- [Majestic Catastrophe](https://youtu.be/kAra-R6AhtU) · Rico Sasaki
- [more than W](https://youtu.be/_ZYrW2DLQjc) · Takuma Terashima

### Apocalypse Hotel

- [Apocalypse](https://youtu.be/9KAxBC9I9lo) · Romi Park
- [Capsule](https://youtu.be/5jfrqdSJBkg) · aiko
- [skirt](https://youtu.be/KUpk76wQOF4) · aiko

### Apothecary Diaries

- [Be a flower](https://youtu.be/voAu0YRWUNE) · Ryokuoushoku Shakai
- [Hyakkaryoran](https://youtu.be/0KdiViqaK5E) · Lilas Ikuta

### Appare-Ranman!

- [I got it!](https://youtu.be/f56Rv8D0mrc) · Mia REGINA

### Apparently, Disillusioned Adventurers Will Save the World

- [Glorious World](https://youtu.be/OOSkTNHB6N8) · Shunichi Toki
- [Never Fear](https://youtu.be/MsKNLPqNO-4) · Mao Abe

### Arakawa Under the Bridge

- [Akai Coat](https://youtu.be/gXfC57riFb4) · Suneohair
- [COSMOS vs ALIEN](https://youtu.be/0c0S81ubcxw) · Etsuko Yakushimaru
- [Sakasama Bridge](https://youtu.be/yplIq30AAwY) · Suneohair
- [Venus to Jesus](https://youtu.be/jirLJ76W5mc) · Etsuko Yakushimaru

### Are You Lost?

- [Ikiru](https://youtu.be/hl5lTnJObiw) · Kiyono Yasuno

### Aria the Animation

- [Rainbow](https://youtu.be/QWkzJ-snoVQ) · ROUND TABLE feat. Nino
- [Undine](https://youtu.be/dhweqnnDUnI) · Yui Makino

### Aria the Natural

- [Euphoria ~Hikigatari ver~](https://youtu.be/O4r4qIEeZ0w) · Yui Makino
- [Natsumachi](https://youtu.be/ZpNgneyRxuw) · ROUND TABLE feat. Nino
- [Smile Again](https://youtu.be/yGfqJryqbk8) · Erino Hazuki

### Aria the Origination

- [Kin no Nami Sen no Nami](https://youtu.be/iiOtw6d-_ZQ) · Akino Arai
- [Spirale](https://youtu.be/LlxB-fSaj2I) · Yui Makino

### Aria the Scarlet Ammo

- [Bull's Eye](https://youtu.be/JtL9MPQ7R7M) · nano
- [Camellia no Hitomi](https://youtu.be/l5GHA-9Fkqs) · Aiko Nakano
- [Pulse](https://youtu.be/kWUASo51K2s) · Team AA
- [Scarlet Ballet](https://youtu.be/nzqGDtOO_10) · May'n

### Arifureta: From Commonplace to World's Strongest

- [Compass](https://youtu.be/KS-30J2mp7g) · Void\_Chords feat. MindaRyn
- [Daylight](https://youtu.be/qJlW_q_beLY) · MindaRyn
- [FLARE](https://youtu.be/lmZI7dfJKjE) · Void\_Chords feat. LIO
- [Gedou Sanka](https://youtu.be/XOW5U4SYA4M) · FantasticYouth
- [Hajime no Uta](https://youtu.be/YyNzM7j2k8s) · DracoVirgo
- [Metamorphosis](https://youtu.be/lzd8oYciib8) · iScream
- [The other story](https://youtu.be/ZtWtbl_ErKI) · DOBERMAN INFINITY
- [Unending Wish](https://youtu.be/16izXZuwaxA) · Void\_Chords feat. MindaRyn

### Arknights: Perish in Frost

- [ACHE in PULSE](https://youtu.be/yTBfOb7__hs) · MYTH & ROID
- [R.I.P.](https://youtu.be/C3-MuqOecOs) · ReoNa

### Arknights: Prelude to Dawn

- [Alive](https://youtu.be/B4NmHuY3ZDk) · ReoNa
- [BE ME](https://youtu.be/XA-D0jY0Z9w) · Doul

### Armed Girl's Machiavellism

- [Shocking Blue](https://youtu.be/2e9KPOREsqE) · Miku Ito

### Arpeggio of Blue Steel

- [Blue Field](https://youtu.be/asTe4oINtCw) · Trident
- [Innocent Blue](https://youtu.be/FVtAjJyrZ9U) · Trident
- [Purest Blue](https://youtu.be/b-AkdBDsJio) · Trident
- [SAVIOR OF SONG](https://youtu.be/Zj6OidMy-70) · nano feat. MY FIRST STORY

### Arte

- [Clover](https://youtu.be/61DlDJW4zYk) · Maaya Sakamoto
- [Hare Moyou](https://youtu.be/BuK9sJXB_Mk) · Kiyono Yasuno

### As a Reincarnated Aristocrat, I'll Use My Appraisal Skill to Rise in the World

- [Blue Days](https://youtu.be/yfAKTBEIqAQ) · TRUE
- [Familiar](https://youtu.be/8WL1ROK3aeo) · Yuki Tanaka
- [Finally](https://youtu.be/RfGHSp4oViI) · Kana Hanazawa
- [SKILLAWAKE](https://youtu.be/qUjzCM4Oz0g) · PassCode
- [Still Water](https://youtu.be/OVgQiLAoeEk) · Rico Sasaki

### As Miss Beelzebub Likes.

- [Pink Lemonade](https://youtu.be/tgcmRQcQDdA) · Sangatsu no Phantasia

### Ascendance of a Bookworm

- [Ano Hi no Kotoba](https://youtu.be/PJGu5cIOtSk) · Nao Toyama
- [Ephemera o Atsumete](https://youtu.be/bltgm6ZSgzo) · Minori Suzuki
- [Ima mo, Arigatou](https://youtu.be/4DjfvGfpiA8) · Erika Ikuta
- [Kami-kazari no Tenshi](https://youtu.be/Niaz-7aFN1g) · Megumi Nakajima
- [Kotoba ni Dekinai](https://youtu.be/qRYRSQFqY-g) · Maaya Sakamoto
- [Masshiro](https://youtu.be/f8aL4Nq7CIE) · Sumire Morohoshi
- [Pages](https://youtu.be/Ce6DFAovORA) · Little Glee Monster
- [Power of Love](https://youtu.be/y5FF8W3nldU) · Kana Nishino
- [Tsumujikaze](https://youtu.be/yvpZ9tgoMiU) · Sumire Morohoshi

### Asobi Asobase

- [Inkya Impulse](https://youtu.be/PT7CW_9qdHA) · Asobi Asobase cast

### Assassination Classroom

- [Bye Bye YESTERDAY](https://youtu.be/woFU8DGg1UI) · 3-nen E-gumi Utatan
- [ENDER](https://youtu.be/mRWhv2NHEGA) · GENIC
- [Hello, shooting-star](https://youtu.be/g2P_UX-R3PQ) · moumoon
- [Infinity karat](https://youtu.be/rWlhF5LL-xY) · Nanami Urara
- [Jiriki Hongan Revolution](https://youtu.be/SA-OZkzkWhQ) · 3-nen E-gumi Utatan
- [Kaketa Tsuki](https://youtu.be/OJnF2SgXKVo) · Shion Miyawaki
- [Ki-iro Shingou](https://youtu.be/LiWJjZd4LIo) · Sora Tomonari
- [Last Look](https://youtu.be/2DDflkI6GbQ) · Keina Suda
- [Mata Kimi ni Aeru Hi](https://youtu.be/Zv_mbG2IedY) · Shion Miyawaki
- [QUESTION](https://youtu.be/QM63PzQB7dM) · 3-nen E-gumi Utatan
- [Seishun Satsubatsuron](https://youtu.be/39hgfYWuauw) · 3-nen E-gumi Utatan
- [Shigyou no Bell](https://youtu.be/GsJPdzdl5P4) · Shion Miyawaki
- [Spica](https://youtu.be/z5FzJTFMYzY) · Kaerinokai
- [Tabidachi no Uta](https://youtu.be/nHdTbdaUboQ) · 3-nen E-gumi
- [Tsuki no Fune](https://youtu.be/fTACwX3HyDo) · Atarayo

### Assassins Pride

- [Share the light](https://youtu.be/oLCmyU-o3zw) · Run Girls, Run!

### Assault Lily Bouquet

- [Edel Lilie](https://youtu.be/J4qlwNz4y5s) · Hitotsuyanagi-tai
- [Heart+Heart](https://youtu.be/txCPOlAQjGE) · Hikaru Akao & Yuuko Natsuyoshi
- [Mabataki](https://youtu.be/GU1tQrU1B5s) · Miku Ito
- [Sacred world](https://youtu.be/4b3deIpxkSk) · RAISE A SUILEN

### Astarotte's Toy!

- [Manatsu no Photograph](https://youtu.be/ZJSaX_YAOQ4) · azusa
- [Tenshi no CLOVER](https://youtu.be/IBfchZPDQZ8) · Aimi

### Asteroid in Love

- [Aruite Ikou!](https://youtu.be/RaHVqxvximc) · Nao Toyama
- [Yozora](https://youtu.be/jJX9PsnLwJk) · Minori Suzuki

### Astra Lost in Space

- [Glow at the Velocity of Light](https://youtu.be/avY0bQBKgAE) · Riko Azuna
- [star\*frost](https://youtu.be/5nh8-ZJL46Y) · nonoc

### Atelier Ryza: Ever Darkness & the Secret Hideout

- [Arrow](https://youtu.be/Seq-mrsmKaE) · Awkmiu
- [Golden Ray](https://youtu.be/u6Fs5ry2bEc) · Sangatsu no Phantasia

### Atri: My Dear Moments

- [Ano Hikari](https://youtu.be/ofgINVruAT4) · Nogizaka46
- [Dear Moments](https://youtu.be/l3PAVZ1vSkk) · Hikaru Akao
- [Hikari Hanate!](https://youtu.be/ihaE_4246ig) · Mami Yanagi
- [YES to NO no Aida ni](https://youtu.be/U7FoXFIEfN8) · 22/7

### Attack on Titan

- [Akatsuki no Requiem](https://youtu.be/KFETh_4GbcM) · Linked Horizon
- [Akuma no Ko](https://youtu.be/tdzsOODJiX8) · Ai Higuchi
- [Barricades](https://youtu.be/N88lgPQXL1w) · yosh, Gemie, mpi
- [Boku no Sensou](https://youtu.be/7ASDxYz3KyE) · Shinsei Kamattechan
- [Call your name](https://youtu.be/oLyXJHsYCq8) · mpi & CASG
- [Call your name \<Gv\>](https://youtu.be/glCgRS8eGhs) · Gemie
- [great escape](https://youtu.be/mWIaFbHG44s) · cinema staff
- [Guren no Yumiya](https://youtu.be/2B6nj38AdD0) · Linked Horizon
- [Guren no Zahyou](https://youtu.be/ZrR48x851AU) · Linked Horizon
- [Itterasshai](https://youtu.be/sgQWCZWuTAs) · Ai Higuchi
- [Jiyuu no Daishou](https://youtu.be/IWkCObSEPFc) · Linked Horizon
- [Jiyuu no Tsubasa](https://youtu.be/W8UNLOOogU4) · Linked Horizon
- [Name of Love](https://youtu.be/XV0R-5GxyyU) · cinema staff
- [Nisen-nen... Moshiku wa... Niman-nen Go no Kimi e...](https://youtu.be/Dl2mFdZN6M0) · Linked Horizon
- [Red Swan](https://youtu.be/oYQmw6axrdQ) · YOSHIKI feat. HYDE
- [Saigo no Kyojin](https://youtu.be/HR7GlUqQrK4) · Linked Horizon
- [Seishun wa Hanabi no You ni](https://youtu.be/Ga90sLZfjMw) · Linked Horizon
- [Shinzou wo Sasageyo](https://youtu.be/8QPyFlJNmus) · Linked Horizon
- [Shougeki](https://youtu.be/Ccidm4djKaM) · Yuko Ando
- [Shoukei to Shikabane no Michi](https://youtu.be/czJHHta2vz8) · Linked Horizon
- [The Reluctant Heroes](https://youtu.be/nMNU9lhVdy4) · mpi
- [The Rumbling](https://youtu.be/qpHvj5pvvhg) · SiM
- [UNDER THE TREE](https://youtu.be/XODtqpgaox0) · SiM
- [Utsukushiki Zankoku na Sekai](https://youtu.be/BbTR1i2UrqM) · Yoko Hikasa
- [Vogel im Käfig](https://youtu.be/H76_uW1Fnso) · Cyua
- [Yuugure no Tori](https://youtu.be/akKQ3N6Lk2I) · Shinsei Kamattechan

### Ave Mujica: The Die is Cast

- [Crucifix X](https://youtu.be/mYsB2uplvB0) · Ave Mujica
- [Georgette Me, Georgette You](https://youtu.be/vKDa7yfpd2M) · Ave Mujica
- [KiLLKiSS](https://youtu.be/RexyoaXaQ1o) · Ave Mujica

### Ayakashi Triangle

- [Itowanai](https://youtu.be/H2GZ-aQiGv8) · MIMiNARI feat. Miyu Tomita, Kana Ichinose
- [Neppuu wa Ruten Suru](https://youtu.be/rAoJC-CKEmE) · Philosophy no Dance

### Azur Lane

- [graphite/diamond](https://youtu.be/Do0rHlprEfU) · May'n

## B

### B: The Beginning

- [Be Down](https://youtu.be/7o4l6rj-pR0) · ACCAMER
- [The Perfect World](https://youtu.be/MnG6KUfnhWk) · Marty Friedman feat. Jean-Ken Johnny, KenKen

### Baby Steps

- [Believe in yourself](https://youtu.be/NzDJIPNT_T0) · Mao Abe

### Back Street Girls: Gokudols

- [Gokudol Music](https://youtu.be/BGVn6GfDnuw) · Gokudols Niji-gumi
- [Gokudol Music](https://youtu.be/-l530Iywp4A) · Gokudols Otoko-gumi
- [Hoshi no Katachi](https://youtu.be/CyeDzdC9RI8) · Gokudols Niji-gumi
- [Hoshi no Katachi](https://youtu.be/YWL1zw3t1rc) · Gokudols Otoko-gumi

### Backflip!!

- [Anata ga Iru](https://youtu.be/IdrEH9aHFfA) · wacci
- [Seishun no Enbu](https://youtu.be/bgCaQZPigJQ) · Centimillimental

### Backstabbed in a Backwater Dungeon

- [Hira yori Rai ya, Sarari ya Takaki](https://youtu.be/SmozH2HbNI8) · Tei
- [Shirogarasu](https://youtu.be/6DgXTP6Y59I) · Nowlu

### Bad Girl

- [BAD SURPRISE](https://youtu.be/T_q7ulTOxFw) · Tenrou-gun
- [Heart Kaki Mawashite Ageru♡](https://youtu.be/sAXoDCvRyhA) · Miharu Hanai
- [Super Big Love!](https://youtu.be/n9cTW8IKD0w) · Tenrou-gun

### Baka & Test: Summon the Beasts

- [Getsuyou wa Kirai](https://youtu.be/muGtAK1fqPI) · milktub
- [Perfect-area complete!](https://youtu.be/pdCm6dqLchg) · Natsuko Aso
- [Renai Koujou committee](https://youtu.be/ZLJsBUcd4TQ) · Natsuko Aso

### Bakemonogatari

- [Kimi no Shiranai Monogatari](https://youtu.be/0VpGoDp3FCE) · supercell
- [staple stable](https://youtu.be/CXDUXjsU5ao) · Kana Hanazawa

### Baki

- [BEASTFUL](https://youtu.be/Y2ybjPeibNQ) · GRANRODEO
- [BEAUTIFUL BEAST](https://youtu.be/7b-gqG0_EuM) · DEVIL NO ID
- [DEAD STROKE](https://youtu.be/HBvGI_UXgfo) · Ena Fujita
- [RESOLVE](https://youtu.be/4636d06cZd0) · Azusa Tadokoro
- [The Gong of Knockout](https://youtu.be/uX5L3BwyY0w) · Fear, and Loathing in Las Vegas

### Bakuman.

- [Blue Bird](https://youtu.be/gUvTkN58a7A) · Kobukuro
- [Genjitsu to Iu Na no Kaibutsu to Tatakau Mono-tachi](https://youtu.be/30FIIDh1Gog) · Yuu Takahashi
- [monochrome rainbow](https://youtu.be/6qj1eg1htL4) · Tommy heavenly⁶
- [Moshimo no Hanashi](https://youtu.be/kMJ7OcyqOao) · nano.RIPE
- [Pride on Everyday](https://youtu.be/bZY0XkLkog4) · Sphere
- [Yume Sketch](https://youtu.be/RG00U3mOZkM) · JAM Project

### Banana Fish

- [found & lost](https://youtu.be/QTr_FEtGWl8) · Survive Said The Prophet
- [FREEDOM](https://youtu.be/nqbsRqWdj94) · BLUE ENCOUNT
- [RED](https://youtu.be/4-wbmzQUsZc) · Survive Said The Prophet

### BanG Dream!

- [BRAVE JEWEL](https://youtu.be/MHXRfiufs2o) · Roselia
- [Don't be afraid](https://youtu.be/hPnvMOyGgzc) · Glitter\*Green
- [Hitoshizuku](https://youtu.be/bqDL0mTUiLs) · MyGO!!!!!
- [Jumpin'](https://youtu.be/SIF5yp2lNqA) · Poppin'Party
- [Kizuna Music♪](https://youtu.be/rvKC_BDWo0o) · Poppin'Party
- [Safe and Sound](https://youtu.be/l4JL3HYzEqs) · Roselia
- [Shiori](https://youtu.be/SgJFZEI6GSw) · MyGO!!!!!
- [Teardrops](https://youtu.be/lOE3DB6Ur4A) · Poppin'Party
- [Tokimeki Experience!](https://youtu.be/OqN-TbVubpA) · Poppin'Party

### Banished from the Hero's Party, I Decided to Live a Quiet Life in the Countryside

- [Iki o Suu Koko de Suu Ikiteku](https://youtu.be/d_pRzQkCf70) · Yui Nishio
- [Michibiki, Sasagete](https://youtu.be/JixPUGMonhM) · JYOCHO
- [Minna Onaji](https://youtu.be/CDTEc5jfYss) · JYOCHO
- [routine life](https://youtu.be/V9AF58rn50s) · Yui Nishio

### Barakamon

- [Innocence](https://youtu.be/B2oNWLaj9Ss) · NoisyCell

### Bartender

- [Bartender](https://youtu.be/l-Q8SwDfI-A) · Natural High feat. Junpei Shiina
- [Hajimari no Hito](https://youtu.be/4GxY7blqrS8) · Natural High
- [Spica](https://youtu.be/zZj9gB3R-YQ) · Mone Kamishiraishi
- [Stardust Memory](https://youtu.be/SHCp4wL-eSU) · Takaya Kawasaki

### Basilisk

- [Hime Murasaki](https://youtu.be/gPbbVGCW_-8) · Nana Mizuki
- [Kouga Ninpouchou](https://youtu.be/3wOp4gv-aIY) · Onmyo-Za
- [WILD EYES](https://youtu.be/oeE32NjC1Xo) · Nana Mizuki

### Bastard!! Heavy Metal Dark Fantasy

- [Blessless](https://youtu.be/jvG35JSbdP8) · Tielle
- [BLOODY POWER FAME](https://youtu.be/eI6y3_BRqeg) · coldrain

### Battle Game in 5 Seconds

- [No Continue](https://youtu.be/p6oCpRbpozg) · Akari Kito

### Beast Tamer

- [Change The World](https://youtu.be/nDTkBxW5TAU) · MADKID
- [LOVE&MOON](https://youtu.be/ogoNafgZ93k) · Marika Kohno

### Beastars

- [Feel Like This](https://youtu.be/9kdolIQKqGA) · YU-KA
- [Kaibutsu](https://youtu.be/k0g04t7ZeSw) · YOASOBI
- [Le zoo](https://youtu.be/vYALB4Awz0M) · YURiKA
- [Many Stories-epilogue-](https://youtu.be/q3RqX-LIWgI) · Chica
- [Marble](https://youtu.be/cZJPv6y4oUI) · YURiKA
- [Nemureru Honnou](https://youtu.be/xhSgrAEqd8k) · YURiKA
- [Tiny Light](https://youtu.be/H81NsniDjTk) · SEVENTEEN
- [Tsuki ni Ukabu Monogatari](https://youtu.be/SiP3e1bD4F4) · YURiKA
- [Wild Side](https://youtu.be/u5heWZ9occg) · ALI
- [Yasashii Suisei](https://youtu.be/tVjvDBD80fo) · YOASOBI

### Beatless

- [Error](https://youtu.be/UAuQyG4kWVk) · GARNiDELiA
- [PRIMALove](https://youtu.be/k6dkXZ0Gpng) · ClariS
- [Shapeless](https://youtu.be/NMzY6LrSw1U) · Tokyo Performance Doll
- [Truth.](https://youtu.be/u499Y7eg5CI) · TrySail

### Beautiful Bones: Sakurako's Investigation

- [Dear answer](https://youtu.be/_3XPleC6FXI) · TRUE

### BECK: Mongolian Chop Squad

- [MOON ON THE WATER](https://youtu.be/bnvWk0PUfYI) · Sowelu
- [My World Down](https://youtu.be/QjLAuZDmtX0) · meister feat. Mark Gardener

### Beelzebub

- [Answer](https://youtu.be/25dqzZuPrys) · No Sleeves
- [Baby U!](https://youtu.be/6AoigC9aIJ0) · MBLAQ
- [Dadada](https://youtu.be/cfo7ZYzyhms) · Group Tamashii
- [Hey!!!](https://youtu.be/3BWqkmWjXrc) · FLOW
- [Nanairo☆Namida](https://youtu.be/k4pTvIhgP2o) · Tomato n' Pine
- [Only you ~Kimi to no Kizuna~](https://youtu.be/Uh1W-lKMwks) · Lc5
- [Papepipu♪ Papipepu♪ Papepipupo♪](https://youtu.be/B4bhJPyHgjk) · Nozomi Sasaki
- [Shoujo Traveler](https://youtu.be/anjq3VfKbuQ) · 9nine
- [Tsuyogari](https://youtu.be/NlyAcRVVKNs) · Shoko Nakagawa

### Beheneko: The Elf-Girl's Cat is Secretly an S-Ranked Monster!

- [Saijoukyuu no Kokoro](https://youtu.be/avPQ3HxhBnc) · Nonoka Obuchi

### Belle

- [Hanarebanare no Kimi e (reprise)](https://youtu.be/U0MFVc2UzsA) · Kaho Nakamura
- [Kokoro no Soba ni](https://youtu.be/nSbhUCM5Z6s) · Kaho Nakamura
- [U](https://youtu.be/wyzpqC42bCk) · millennium parade × Kaho Nakamura
- [Uta yo](https://youtu.be/atPenPe6IhA) · Kaho Nakamura

### Bem

- [Iru Imi](https://youtu.be/hPoyQghHyJM) · JUNNA
- [Uchuu no Kioku](https://youtu.be/bkpg6wTTDwA) · SOIL&"PIMP"SESSIONS feat. Maaya Sakamoto

### Ben-To

- [LIVE for LIFE ~Ookami-tachi no Yoru~](https://youtu.be/KHsMv0TIHf0) · Aimi

### Berserk

- [Ao no Genseki](https://youtu.be/2lmWxML7Nig) · EverdreaM
- [breakthrough](https://youtu.be/btJtGYMJqcg) · Kaname Kawabata
- [Issai wa Monogatari](https://youtu.be/JZCTUZGwpKE) · Yoshino Nanjo feat. yanaginagi
- [Jekyll & Hyde](https://youtu.be/KaZkcxebysI) · EverdreaM
- [Meimoku no Kanata](https://youtu.be/Omj0DUoWSEg) · yanaginagi
- [Sacrifice](https://youtu.be/gfW-aF5JUfM) · 9mm Parabellum Bullet
- [TELL ME WHY](https://youtu.be/UAszkm7I_Rg) · PENPALS
- [Waiting So Long](https://youtu.be/z9ZrOxkiCi4) · Silver Fins

### Betrothed to My Sister's Ex

- [Marie](https://youtu.be/tSQa1EK0HTQ) · Myuk

### Beyblade

- [Boys~Hikari Kagayaku Asu e~](https://youtu.be/Q753bPAWp3Y) · MASH
- [CHEER SONG](https://youtu.be/sk5_CADD73w) · system-B

### Beyond the Boundary

- [Aitakatta Sora](https://youtu.be/oFOd3tfaPfE) · Minori Chihara
- [Daisy](https://youtu.be/P56L11l_7H0) · STEREO DIVE FOUNDATION
- [Kyoukai no Kanata](https://youtu.be/Ztt4JKdbygw) · Minori Chihara

### Bibliophile Princess

- [Kawabyoushi](https://youtu.be/0UK58-Es4KQ) · Kashitaro Ito
- [Prologue](https://youtu.be/2-Qp4mdCJV0) · Yuka Iguchi

### Big Order

- [DISORDER](https://youtu.be/0X606sgbeiw) · Yousei Teikoku

### Big Windup!

- [Arigatou](https://youtu.be/7R53l2An7C0) · SunSet Swish
- [Dramatic](https://youtu.be/Z5KCrOn_qT0) · Base Ball Bear
- [Medaka no Mita Niji](https://youtu.be/xTg9rDwlHwE) · Kozue Takada
- [Seishun Line](https://youtu.be/DUoQdiLwgW0) · Ikimonogakari

### Birdie Wing: Golf Girls' Story

- [Venus Line](https://youtu.be/oA7dgQl1nso) · Kohmi Hirose
- [Yodaka](https://youtu.be/-DtgcR-qi9E) · Tsukuyomi

### Birdy the Mighty: Decode

- [Let's go together](https://youtu.be/r3a3JoFkLQo) · Afromania
- [Sora](https://youtu.be/hLhgFUPJVGA) · Hearts Grow

### Black Bullet

- [black bullet](https://youtu.be/5q8PJ-ldGoo) · fripSide
- [Tokohana](https://youtu.be/Ae-PcPGvQNQ) · yanaginagi
- [Wasurenai Tame ni](https://youtu.be/FF6znakfXLI) · yanaginagi

### Black Butler

- [Aoki Tsuki Michite](https://youtu.be/miG6XXbR1A4) · AKIRA
- [Bird](https://youtu.be/r-VTaD1SvtA) · Yuya Matsushita
- [ENAMEL](https://youtu.be/jD_J9W9c-50) · SID
- [Glass no Hitomi](https://youtu.be/YApt6YCQjJc) · SID
- [Kagayaku Sora no Shijima ni wa](https://youtu.be/Ui9YLBHq490) · Kalafina
- [Kyoushinsha no Parade - The Parade of Battlers](https://youtu.be/B0KNmZrcLMY) · otoha
- [Lacrimosa](https://youtu.be/1E9OJfKyVZc) · Kalafina
- [SHIVER](https://youtu.be/jxOshe9ogm4) · the GazettE
- [Shokuzai](https://youtu.be/Mn-fiOp3VcM) · SID
- [WALTZ](https://youtu.be/fKMsa5LS7Ag) · RYUGUJO

### Black Cat

- [Kutsuzure](https://youtu.be/gNOTJdlSvkQ) · Ryozy Mazda

### Black Clover

- [A Walk](https://youtu.be/5wXESYD7Ih0) · Gakuto Kajiwara
- [against all gods](https://youtu.be/oLvE3VBSv-g) · m-flo
- [Amazing Dreams](https://youtu.be/U_1ogvMYcwA) · SWANKY DANK
- [Answer](https://youtu.be/r72Newn63Tk) · KAF
- [Aoi Honoo](https://youtu.be/0L7KVMr2aQg) · Itowokashi
- [BEAUTIFUL](https://youtu.be/fdqO5QakMHE) · TREASURE
- [Black Catcher](https://youtu.be/Mu8zGKcY_Ck) · VK Blanka
- [Black Rover](https://youtu.be/yIlBb1Jvjbk) · VK Blanka
- [Black to the dreamlight](https://youtu.be/_1iCxILA2G0) · EMPiRE
- [Break Together](https://youtu.be/ZYFQH4kmb8U) · Kankaku Piero
- [Eien ni Hikare (Everlasting Shine)](https://youtu.be/EE63e2RJlpc) · TOMORROW X TOGETHER
- [four](https://youtu.be/_FqYK2Tu0H0) · FAKY
- [Gamushara](https://youtu.be/WXOTbm3MtO0) · Miyuna
- [Grandeur](https://youtu.be/pVEuPALKpCQ) · Snow Man
- [Guess Who Is Back](https://youtu.be/OZrh6U4CyCw) · Kumi Koda
- [Hana ga Saku Michi](https://youtu.be/0BvsWrGBlC4) · THE CHARM PARK
- [Haruka Mirai](https://youtu.be/_d-8H-8LjcU) · Kankaku Piero
- [Here I Stand](https://youtu.be/Ej-yuZTWtSU) · TREASURE
- [Jinsei wa Senjou da](https://youtu.be/DS671o0L5Jg) · Kalen Anzai
- [JUSTadICE](https://youtu.be/P9h4cuF2DSE) · Seiko Oomori
- [Kienai Riyuu](https://youtu.be/AzLSV2SD3cU) · WANIMA
- [My Song My Days](https://youtu.be/UUe6LK_Q-wM) · SOLIDEMO with Sakura men
- [New Page](https://youtu.be/uy32xz1cr8Y) · INTERSECTION
- [PAiNT it BLACK](https://youtu.be/GDktypsVf9Y) · BiSH
- [Rakugaki Page](https://youtu.be/KGZHMLtcQ1U) · Kankaku Piero
- [RiGHT NOW](https://youtu.be/vNgXWSPQwl4) · EMPiRE
- [sky & blue](https://youtu.be/nI8jRPQFrtQ) · GIRLFRIEND
- [Stories](https://youtu.be/zoaM3TwgVE4) · Snow Man
- [Tenjou Tenge](https://youtu.be/t24uffDO96M) · Miyuna
- [Yellow Brick Road](https://youtu.be/ABL3daZyTgY) · ONE OR EIGHT

### Black Fox

- [BLACKFOX](https://youtu.be/hekAwcwLXc4) · fripSide

### Black God The Animation

- [sympathizer](https://youtu.be/Az_HUTdIvdc) · Minami Kuribayashi

### Black Lagoon

- [Red fraction](https://youtu.be/McVHrQVIhbA) · MELL

### Black Summoner

- [Wherever](https://youtu.be/H3AdtI3BN20) · Minori Suzuki
- [Wherever remix](https://youtu.be/fyRNGj4qLrU) · Minori Suzuki

### Black Torch

- [FREEZE ME UP](https://youtu.be/xbzntTpMzPM) · SiM
- [Groooovy](https://youtu.be/dmYz-6FqKPo) · I Don't Like Mondays.

### Blade of the Immortal

- [Mugen no Juunin Butou-hen](https://youtu.be/GF6BXTluSIU) · Ningen Isu
- [SURVIVE OF VISION](https://youtu.be/t0W2FUhY0qs) · Kiyoharu

### Blame!

- [Calling you](https://youtu.be/oRKaE6VrPyw) · angela

### Blast of Tempest

- [Boku-tachi no Uta](https://youtu.be/MOwmAdfUWW8) · Tomohisa Sako
- [Daisuki nano ni](https://youtu.be/xztiGUd755w) · Kylee
- [happy endings](https://youtu.be/PPlHNzUah7E) · Kana Hanazawa
- [Spirit Inspiration](https://youtu.be/iODWC4Qy2dc) · Nothing's Carved In Stone

### Bleach

- [After Dark](https://youtu.be/RWwrk9PMB28) · ASIAN KUNG-FU GENERATION
- [ALONES](https://youtu.be/LCF4xwg4Yoo) · Aqua Timez
- [Anima Rossa](https://youtu.be/vubziCLEMWo) · Porno Graffitti
- [Aoi Tori](https://youtu.be/YOS1Et-SLMg) · fumika
- [Asterisk](https://youtu.be/46DtSMqE3e8) · ORANGE RANGE
- [Baby It's You](https://youtu.be/aaXy-LRpsS4) · JUNE
- [BLUE](https://youtu.be/fxxiWFpwIi0) · ViViD
- [chAngE](https://youtu.be/nusYeKN4ByE) · miwa
- [CHU-BURA](https://youtu.be/awk-ITJ6QpQ) · KELUN
- [D-tecnoLife](https://youtu.be/0Ob_NVJ09Mw) · UVERworld
- [Daidai](https://youtu.be/yz1motH-_bU) · Chatmonchy
- [echoes](https://youtu.be/tAWVwZBl8Pk) · universe
- [Endroll](https://youtu.be/wlmc9CWL-Lw) · Yoh Kamiyama
- [Gallop](https://youtu.be/xmAiig7feZs) · pe'zmoku
- [HANABI](https://youtu.be/BK4uMpc8Ljw) · Ikimonogakari
- [happypeople](https://youtu.be/ZeSxszzR8Bs) · Skoop On Somebody
- [Haruka Kanata](https://youtu.be/HRx1exukjB0) · UNLIMITS
- [HARUKAZE](https://youtu.be/XZ-3gnQXSEs) · SCANDAL
- [Hikari no Rock](https://youtu.be/e33FxO3qzTg) · Sambomaster
- [Hitohira no Hanabira](https://youtu.be/GXHJDBl3vrQ) · Stereopony
- [Houki Boshi](https://youtu.be/rb0cTo_aVKA) · Younha
- [I-BULL](https://youtu.be/pvXTPiRjw5w) · jo0ji
- [Ichirin no Hana](https://youtu.be/_oqGqdJueXM) · HIGH and MIGHTY COLOR
- [Kansha.](https://youtu.be/5hxMWTR-_gM) · RSP
- [Kimi o Mamotte, Kimi o Aishite](https://youtu.be/PMSO0RUnkIw) · Sambomaster
- [Kotoba ni Sezutomo](https://youtu.be/3--cEm3Ueio) · SIX LOUNGE
- [Koyoi, Tsuki ga Miezu tomo](https://youtu.be/ZcQqPH1gBBQ) · Porno Graffitti
- [Last Moment](https://youtu.be/pyiOWNMfIMw) · SPYAIR
- [LIFE](https://youtu.be/YtwjioLbw9M) · YUI
- [Life is Like a Boat](https://youtu.be/6B67YpRsmtw) · Rie Fu
- [Mad Surfer](https://youtu.be/JJuVtIQ2CKs) · Kenichi Asai
- [MASK](https://youtu.be/9akaGyO9dwY) · Aqua Timez
- [MONOCHROME](https://youtu.be/Ueawj0ST2jw) · suisoh
- [MOVIN!!](https://youtu.be/ekv9JmJaeH8) · Takacha
- [My Pace](https://youtu.be/k_27-d1Tm1M) · SunSet Swish
- [Number One - Bankai](https://youtu.be/7JEjQG4-tpU) · Shiro SAGISU featuring Hazel Fernandes
- [Number One (Versione Filmologia)](https://youtu.be/UFR201eu1PM) · Hazel Fernandes
- [Orange](https://youtu.be/1fqRTXU6x_8) · Lil'B
- [Ranbu no Melody](https://youtu.be/MSG4p7rMyn4) · SID
- [Rapport](https://youtu.be/mp4USEgu1sY) · Tatsuya Kitani
- [Rasen](https://youtu.be/XMWIJCaYx1M) · 9Lana
- [Rasen -Acoustic Ver.-](https://youtu.be/CTdGQIeWQM0) · 9Lana
- [Re:pray](https://youtu.be/JGJSdgX1DtU) · Aimer
- [Rolling star](https://youtu.be/L1RG1YqWwuo) · YUI
- [Saihate](https://youtu.be/kyiXc2UQ79A) · SennaRin
- [Sakura Biyori](https://youtu.be/OooxmU5CA4g) · Mai Hoshimura
- [Sakurabito](https://youtu.be/09BMZwW4o8M) · SunSet Swish
- [Save The One, Save The All](https://youtu.be/-4Z9k2woza4) · T.M.Revolution
- [Scar](https://youtu.be/pfcxDFn2uhM) · Tatsuya Kitani
- [Sen no Yoru o Koete](https://youtu.be/elXly8FcPIY) · Aqua Timez
- [Shoujo S](https://youtu.be/7TRD1UZkXN0) · SCANDAL
- [Sky chord ~Otona ni Naru Kimi e~](https://youtu.be/ZzE2GM63DWY) · Shion Tsuji
- [Song for...](https://youtu.be/AkBI4Y8jLbw) · ROOKiEZ is PUNK'D
- [STARS](https://youtu.be/R5VIEuqJDI4) · w.o.d.
- [STAY BEAUTIFUL](https://youtu.be/7bjdQAGSRUI) · Diggy-MO'
- [Tabidatsu Kimi e](https://youtu.be/qqJPInlxyv0) · RSP
- [Tane o Maku Hibi](https://youtu.be/p_u5icg4vts) · Kousuke Atari
- [Thank You!!](https://youtu.be/43AwELcIZ-w) · HOME MADE KAZOKU
- [TONIGHT TONIGHT TONIGHT](https://youtu.be/UWHfqrAy410) · BEAT CRUSADERS
- [Tsumasaki](https://youtu.be/yfUh7irODkM) · OreSkaBand
- [Velonica](https://youtu.be/TJmRY3IFJgA) · Aqua Timez

### Blend-S

- [Bon Appétit♡S](https://youtu.be/6nVXFuKkHoU) · Blend・A
- [Detarame na Minus to Plus ni Okeru Blend-kou](https://youtu.be/fq-PH0vPZxo) · Blend・A

### Blood+

- [Aozora no Namida](https://youtu.be/mNAwUyjzYsM) · Hitomi Takahashi
- [BLOODY HOLIC](https://youtu.be/LFYpvsi3Mjg) · Yuuka Nanri
- [Colors of the Heart](https://youtu.be/YommuhgToGA) · UVERworld
- [CRY NO MORE](https://youtu.be/xgq4OIFWB3A) · Mika Nakashima
- [fake town baby](https://youtu.be/o8fVF-k7ipo) · UNISON SQUARE GARDEN
- [Hello,world!](https://youtu.be/XPerYFKqk60) · BUMP OF CHICKEN
- [Junketsu Paradox](https://youtu.be/2gIOG8sZQNg) · Nana Mizuki
- [Kataritsugu Koto](https://youtu.be/B9QkwZHVhW0) · Chitose Hajime
- [METRO BAROQUE](https://youtu.be/oEsYwWbcNmc) · Nana Mizuki
- [Raion](https://youtu.be/4Fy6neJmX9s) · Jinn
- [SEASON'S CALL](https://youtu.be/9CPxQvJONgc) · HYDE
- [spiral](https://youtu.be/TLbwU1aNaNg) · DUSTZ
- [Step Up LOVE](https://youtu.be/u0Mb_EBA5m4) · DAOKO×Yasuyuki Okamura
- [Sugar Song to Bitter Step](https://youtu.be/mFNFmnYio90) · UNISON SQUARE GARDEN
- [This Love](https://youtu.be/ssLMMdXJh90) · Angela Aki
- [ViViD](https://youtu.be/AiiM5wpWmzk) · May'n

### Bloodivores

- [quiet squall](https://youtu.be/iTjZTSII8bU) · siraph

### Bloom Into You

- [Kimi ni Furete](https://youtu.be/TxWJPjaXbLk) · Riko Azuna

### Bludgeoning Angel Dokuro-chan

- [Bokusatsu Tenshi Dokuro-chan](https://youtu.be/3F9p3-kqlq8) · Saeko Chiba
- [SURVIVE](https://youtu.be/PQLRGP000Xg) · Saeko Chiba

### Blue Box

- [Anata no Hana no Iro](https://youtu.be/_qRkVmoirl8) · aiko
- [blue in](https://youtu.be/d5UYHoZvHUY) · Elsewhere Kikou
- [Contrast](https://youtu.be/v9Y79jXKMkk) · TOMOO
- [Same Blue](https://youtu.be/hID1Wt1ByEQ) · Official HIGE DANdism
- [Saraba](https://youtu.be/AsVxRkqNbsw) · Macaroni Empitsu
- [Teenage Blue](https://youtu.be/PjuFk62s1N4) · Eve

### Blue Exorcist

- [CORE PRIDE](https://youtu.be/Avs-yTQ53cI) · UVERworld
- [Gakkyuu Nisshi](https://youtu.be/nNYg93vQ23c) · Ima Mulasaki
- [In My World](https://youtu.be/j-5F1QjPAkI) · ROOKiEZ is PUNK'D
- [Itteki no Eikyou](https://youtu.be/UCVCyMOxdzM) · UVERworld
- [Kono Te de](https://youtu.be/l_Qzpw1ovWs) · Rin Akatsuki
- [Overlap](https://youtu.be/T4RopstzmsY) · Shiyui
- [RE RESCUE](https://youtu.be/jHNqfxWvxA4) · Reol
- [REVERSI](https://youtu.be/-BGi0tn6kzk) · UVERworld
- [Take off](https://youtu.be/tgFS8YcK5XY) · 2PM
- [Tsurara](https://youtu.be/Q0V2Lmz7jqk) · Yobahi
- [Tsuukaku](https://youtu.be/bRcmPYIUs7c) · amazarashi
- [Wired Life](https://youtu.be/mLOjfP1BdVQ) · Meisa Kuroki

### Blue Lock

- [Beast Mode](https://youtu.be/RqBf7fHl9jE) · ASH DA HERO
- [Boujaku no Charisma](https://youtu.be/4KYaD6UdSgQ) · UNISON SQUARE GARDEN
- [Chaos ga Kiwamaru](https://youtu.be/ajyrFcteWMY) · UNISON SQUARE GARDEN
- [Judgement](https://youtu.be/97_7EoaIg0M) · ASH DA HERO
- [Numbness like a ginger](https://youtu.be/MPARAPubd9g) · UNISON SQUARE GARDEN
- [Octave](https://youtu.be/DQ7c7bpxqKM) · ASH DA HERO
- [One](https://youtu.be/XSDpRWg1xp4) · Snow Man
- [Stormy](https://youtu.be/vWPp07-G1f8) · Nissy × SKY-HI
- [WINNER](https://youtu.be/PZ_N9AKnebk) · Shugo Nakamura

### Blue Orchestra

- [Cantabile](https://youtu.be/CGE_SG4Ya_Y) · Novelbright
- [Yuusari no Canon](https://youtu.be/OKMxyz8cWNo) · Soshina feat. Yuika

### Blue Period

- [EVERBLUE](https://youtu.be/VGWAkXfG0Mk) · Omoinotake
- [Replica](https://youtu.be/cYtGrOJQoMg) · mol-74

### Blue Spring Ride

- [Blue](https://youtu.be/T6-rCHHgRDg) · Fujifabric
- [Sekai wa Koi ni Ochiteiru](https://youtu.be/PwzmIDwbpc8) · CHiCO with HoneyWorks

### Boarding School Juliet

- [Itsuka Sekai ga Kawaru made](https://youtu.be/EXh08B47Ejo) · Riho Iida
- [Love with You](https://youtu.be/rbHjHaEWR_k) · fripSide

### Bobobo-bo Bo-bobo

- [Baka Survivor](https://youtu.be/PjJB4-GgOM4) · Ulfuls
- [Kirai Tune](https://youtu.be/gRyE0EGE0NI) · FREENOTE

### Bocchi the Rock

- [Distortion!!](https://youtu.be/5RSHNMkKGLs) · kessoku band
- [Guitar, Loneliness and Blue Planet](https://youtu.be/SDk1RA4g8CA) · kessoku band
- [Seishun Complex](https://youtu.be/7FDRQifEMUQ) · kessoku band

### Bocchi the Rock!

- [Ano Band](https://youtu.be/q-bCp4MxuYU) · Kessoku Band
- [Aoi Haru to Nishi no Sora](https://youtu.be/BN1ofrqIl9I) · Kessoku Band
- [Chiisana Umi](https://youtu.be/NF8c5pXx-Xc) · Kessoku Band
- [Doppelganger](https://youtu.be/UEwjYcGe0WU) · Kessoku Band
- [Himitsu Kichi](https://youtu.be/ztF1ru7LEzs) · Kessoku Band
- [Hitoribocchi Tokyo](https://youtu.be/MSnLgdQFk1c) · Kessoku Band
- [Ima, Boku, Underground kara](https://youtu.be/mt4on5DnMw4) · Kessoku Band
- [Karakara](https://youtu.be/IwHwv-lcxi4) · Kessoku Band
- [Korogaru Iwa, Kimi ni Asa ga Furu](https://youtu.be/E5O0mCrUdAM) · Kessoku Band
- [Nani ga Warui](https://youtu.be/BVvcQ4ge8Ow) · Kessoku Band
- [Re:Re:](https://youtu.be/PiIAVnFX2eo) · Kessoku Band
- [Seiza ni Naretara](https://youtu.be/-LwBbLa_Vhc) · Kessoku Band
- [Wasurete Yaranai](https://youtu.be/8Selo-P1Ovc) · Kessoku Band
- [Watashi dake Yuurei](https://youtu.be/ujjQ4TEb83k) · SICK HACK

### BOFURI: I Don't Want to Get Hurt, so I'll Max Out My Defense.

- [Kono Tate ni, Kakuremasu.](https://youtu.be/VseSvbvxHh0) · Junjou no Afilia
- [Kyuukyoku Unbalance!](https://youtu.be/6izatLNDE8s) · Junjou no Afilia
- [Play the world](https://youtu.be/x6v7Di4QkfU) · Rico Sasaki
- [Step for Joy](https://youtu.be/zt4Z-zOnRj8) · FRAM

### Bogus Skill \<\<Fruitmaster\>\>: About that Time I Became Able to Eat Unlimited Numbers of Skill Fruits (That Kill You)

- [Bravely Dance](https://youtu.be/S3JVxuyrWSw) · Aglio Olio e Peperoncino × Yukihana Lamy
- [Sonna Bokura no Boukentan!](https://youtu.be/ghM-1CZLfWI) · TrySail

### Bokura ga Ita

- [Suki dakara](https://youtu.be/NzWO2avvLvs) · Izumi Kato
- [Utsukushi Sugite](https://youtu.be/0GkNdKYKhnw) · Izumi Kato

### Bokurano

- [Little Bird](https://youtu.be/bbSdE2lzGgs) · Chiaki Ishikawa
- [Uninstall](https://youtu.be/vxUospjI1uA) · Chiaki Ishikawa
- [Vermillion](https://youtu.be/RA1JSWTOMC0) · Chiaki Ishikawa

### Boogiepop and Others

- [Sayonara](https://youtu.be/gASJxJgU5AY) · Riko Azuna
- [shadowgraph](https://youtu.be/CsgFaOyilNU) · MYTH & ROID

### Boogiepop Phantom

- [Mirai Seiki Maruhi Club](https://youtu.be/RjRE36PUp3k) · Kyoko

### Boruto

- [Answers](https://youtu.be/p8aZ4hUdUmE) · mol-74
- [BAKU](https://youtu.be/AmiE43L0ssA) · Ikimonogakari
- [Baton Road](https://youtu.be/YXvwh0kHjLA) · KANA-BOON
- [Bibouroku](https://youtu.be/JYQO9PP-zOI) · Lenny code fiction
- [Boku wa Hashiri Tsuzukeru](https://youtu.be/Nvk6qS6vPC4) · MELOFLOAT
- [Central](https://youtu.be/ETyS1df4XZw) · Ami Sakaguchi
- [Denshin Tamashii](https://youtu.be/RgI7WMcproA) · Game Jikkyousha Wakuwaku Band
- [Diver](https://youtu.be/ujwDY1nzYE0) · KANA-BOON
- [Dreamy Journey](https://youtu.be/v_RIQoQe3vw) · the peggies
- [Fireworks](https://youtu.be/m7VCa9jA-64) · FlowBack
- [Gamushara](https://youtu.be/0WbMeslXYvY) · CHiCO with HoneyWorks
- [GOLD](https://youtu.be/VJ3467eecno) · FLOW
- [Golden Time](https://youtu.be/vDsuWQIGw2M) · Fujifabric
- [Hajimatteiku Takamatteiku](https://youtu.be/EMRq5fnP0mk) · Sambomaster
- [It's all in the game](https://youtu.be/y8vcoUFUp5g) · Qyoto
- [Kachou Fuugetsu](https://youtu.be/a5d-ZFh_ptc) · Coalamode.
- [Kimi ga Ita Shirushi](https://youtu.be/5QCpDlaOwRo) · halca
- [Kirarirari](https://youtu.be/A6O0ot9D0Qo) · KANA-BOON
- [Ladder](https://youtu.be/yJmKeQDCb7s) · Anonymouz
- [Laika](https://youtu.be/XKbVn9YQ7eY) · Bird Bear Hare and Fish
- [Lonely Go!](https://youtu.be/p1NuDU62xUU) · Brian the Sun
- [Mata ne](https://youtu.be/76w4ksiGgCA) · HUMBREADERS
- [Maybe I](https://youtu.be/d8lWn7Z4xLc) · Seven Billion Dots
- [Mikansei na Hikari-tachi](https://youtu.be/7gdYkR_Z7-s) · Haruka Fukuhara
- [OVER](https://youtu.be/L32etY24ros) · Little Glee Monster
- [Polaris](https://youtu.be/b8j8uCFdzHg) · HITORIE
- [Prologue](https://youtu.be/bT974CX2cOs) · JO1
- [Ride or Die](https://youtu.be/SDsEwhFrIjI) · Sky Peace
- [Sayonara Moon Town](https://youtu.be/U7L281scnfg) · Scenarioart
- [Teenage Dream](https://youtu.be/Pzk3e3EWBbA) · miwa
- [Tsuyogari LOSER](https://youtu.be/n-LuTSD3Gkk) · ЯeaL
- [Twilight Fuzz](https://youtu.be/bgKRNWqqeoA) · THIS IS JAPAN
- [VOLTAGE](https://youtu.be/P51M2a1biGE) · Anly
- [Who are you?](https://youtu.be/n-mmiS5UuNw) · PELICAN FANCLUB
- [Wish on](https://youtu.be/H4cChTyU75U) · LONGMAN

### Botan Kamiina Fully Blossoms When Drunk

- [Akane-iro no Yuuhi](https://youtu.be/2b38k4gi1t4) · Fujifabric
- [Kanjou Glass](https://youtu.be/ABCAoVm85mE) · Miyu Tomita
- [Kanjou Glass](https://youtu.be/BX3_Q9vFR8Y) · Sayumi Suzushiro

### Bottom-Tier Character Tomozaki

- [Ayafuwa Asterisk](https://youtu.be/bgljf35jvUA) · DIALOGUE+
- [Ayafuwa Asterisk (for Aoi Hinami)](https://youtu.be/FbUH9f0YlMI) · Hisako Kanemoto
- [Ayafuwa Asterisk (for Minami Nanami)](https://youtu.be/dg9Fvn267v0) · Ikumi Hasegawa
- [Easy? Hard? Shikashite Susume!](https://youtu.be/sS63SPxP-0s) · DIALOGUE+
- [Friend Fanfare](https://youtu.be/w7U6Oly5_-s) · DIALOGUE+
- [Jinsei Easy?](https://youtu.be/0_ytFe0hVqI) · DIALOGUE+

### Brand New Animal

- [NIGHT RUNNING](https://youtu.be/3T3ofoKfEoY) · AAAMYYY

### Brothers Conflict

- [14 to 1](https://youtu.be/L10ySGkkxg0) · ASAHINA Bros.+JULI
- [BELOVED×SURVIVAL](https://youtu.be/tL-kU30_BX4) · Gero

### Brynhildr in the Darkness

- [Virtue and Vice](https://youtu.be/PFpYAt_d6YM) · Fear, and Loathing in Las Vegas

### Btooom!

- [Aozora](https://youtu.be/ADsBRGtQz-Q) · May'n
- [Exist](https://youtu.be/8A-vW5VJuLc) · nano
- [No pain, No game](https://youtu.be/H--aFiuOV4g) · nano

### Bubble

- [Bubble feat. Uta](https://youtu.be/tkvm2up21vI) · Eve feat. riria.
- [Jaa ne, Mata ne.](https://youtu.be/nemEFeoSnd8) · riria.

### Bubblegum Crisis

- [CHASE THE DREAM](https://youtu.be/2xM8ND9nJZo) · Kinuko Oomori
- [Kizu-darake no Wild](https://youtu.be/WrphOKqgdRw) · Kinuko Oomori
- [Konya wa Hurricane](https://youtu.be/GvIcm9SXNAE) · Kinuko Oomori
- [MAD MACHINE](https://youtu.be/fbjTzAO9Y0o) · Kinuko Oomori
- [Mr.Dandy](https://youtu.be/cMyNFWGNy1k) · Bluew
- [Rock me](https://youtu.be/pYm6XkkWSQ8) · Yuiko Tsubokura
- [Say Yes!](https://youtu.be/nRBrPepetGM) · Maiko Hashimoto
- [Twilight](https://youtu.be/YYzQy6jdpdI) · Yuiko Tsubokura

### Bucchigiri?!

- [Love Je t'aime](https://youtu.be/BpMqaseIFuw) · Mahiru Coda
- [Sesame](https://youtu.be/_n68hWIDYHE) · Kroi

### Buddy Complex

- [UNISONIA](https://youtu.be/NB3cywtgdO0) · TRUE

### Buddy Daddies

- [My Plan](https://youtu.be/WI952haDNJQ) · DURDN
- [SHOCK!](https://youtu.be/bpyXBAo-hM8) · Ayase

### Bungo Stray Dogs

- [Bokura](https://youtu.be/c_KqpgEqioc) · Luck Life
- [Deadly Drive](https://youtu.be/cztmrHtRWkY) · GRANRODEO
- [Kaze ga Fuku Machi](https://youtu.be/gfPR-gUNeag) · Luck Life
- [Kiseki](https://youtu.be/O404U7F7Ofk) · Luck Life
- [Lily](https://youtu.be/d6MZlLplP7M) · Luck Life
- [Namae o Yobu yo](https://youtu.be/1gKrVT6z4Zk) · Luck Life
- [Reason Living](https://youtu.be/fi5FbYp_9wM) · SCREEN mode
- [Setsuna no Ai](https://youtu.be/I7XP63-rZOY) · GRANRODEO
- [Shirushi](https://youtu.be/wWo7TuLSArU) · Luck Life
- [Tetsu no Ori](https://youtu.be/kMrYDrwM2K8) · GRANRODEO
- [TRASH CANDY](https://youtu.be/bjAj08pK_M8) · GRANRODEO
- [TRUE STORY](https://youtu.be/HlIyd8UzSjs) · SCREEN mode

### Bunny Drop

- [High High High](https://youtu.be/lKUqq2BBH_w) · Kasarinchu
- [SWEET DROPS](https://youtu.be/lbrIMNtp4Ko) · PUFFY

### Burn the Witch

- [Blowing](https://youtu.be/ymktz6J19yQ) · NiL

### Burning-Eyed Shana

- [Aka no Seijaku](https://youtu.be/YYzGU8YfDeU) · Yoko Ishida
- [being](https://youtu.be/uViwDAEtoWI) · KOTOKO
- [Yoake Umare Kuru Shoujo](https://youtu.be/OpZ1m82hCn8) · Yoko Takahashi

### Burning Kabaddi

- [Comin' Back](https://youtu.be/GSRib1ixTos) · Yuma Uchida

### Buso Renkin

- [Hoshi Akari](https://youtu.be/uSwqs49ea1c) · Jyukai
- [Makka na Chikai](https://youtu.be/hlfEJcAqD6s) · Yoshiki Fukuyama

### By the Grace of the Gods

- [BLUE ROSE knows](https://youtu.be/Oog5FXXjHvc) · MindaRyn
- [Drum-shiki Tansaki](https://youtu.be/enBHh19hPXE) · Azusa Tadokoro
- [Way to go](https://youtu.be/LDjvmb2fpoM) · MindaRyn
- [Yasashii Sekai](https://youtu.be/NQCuqq5SJ5k) · Azusa Tadokoro

### Bye Bye, Earth

- [FACELESS](https://youtu.be/yRR2r4aW3lI) · ASCA
- [I LUV U 2](https://youtu.be/4jIJS7VKf_c) · LMYK

## C

### C: Control

- [Matryoshka](https://youtu.be/snbDIq9wDQc) · NICO Touches the Walls
- [RPG](https://youtu.be/bwyFYXeF-AM) · School Food Punishment

### C3 Anime

- [Endless Story](https://youtu.be/peJg9IxA87o) · Yukari Tamura
- [Shirushi](https://youtu.be/kMQBpi8tVr4) · Eri Kitamura
- [Sympathy of Love](https://youtu.be/ETe_stmkwR0) · Yukari Tamura

### Call of the Night

- [Daten](https://youtu.be/SpgK_2j-h0I) · Creepy Nuts
- [Mirage](https://youtu.be/jH5bSmaXwzE) · Creepy Nuts
- [Nemure](https://youtu.be/5A6CClKu7QQ) · Creepy Nuts
- [Yofukashi no Uta](https://youtu.be/zArhnXbh3Yc) · Creepy Nuts

### Campfire Cooking in Another World with My Absurd Skill

- [Happy-go-Journey](https://youtu.be/WA7B37B3m7U) · Yuma Uchida
- [SALT AND PEPPER](https://youtu.be/Mg4CmA1K8jU) · chelmico
- [yummy goodday](https://youtu.be/ZuAK_iuyDjs) · CENT (CENTCHiHiRO CHiTTiii)
- [Zeitaku na Saji](https://youtu.be/KeJ4sIFqetU) · Van de Shop

### Campione!

- [Raise](https://youtu.be/bYk6jmMkRaE) · Yui Ogura

### Can a Boy-Girl Friendship Survive?

- [Dear my Soleil](https://youtu.be/9BK-eCenmHg) · Hina Tachibana
- [Shitsumon, Koi tte Nan Deshou ka?](https://youtu.be/aAWxfpOQrUM) · HoneyWorks feat. HaKoniwalily

### Canaan

- [mind as Judgment](https://youtu.be/ucN_5ahgkEQ) · Faylan
- [My heaven](https://youtu.be/hSV4Laa0r_A) · Annabel

### Cardcaptor Sakura

- [Catch You Catch Me](https://youtu.be/6gpcPYDkPdg) · GUMI
- [CLEAR](https://youtu.be/sw_tU3v91c4) · Maaya Sakamoto
- [FRUITS CANDY](https://youtu.be/WnfJZuxZH7w) · Megumi Kojima
- [Groovy!](https://youtu.be/mOgGGSMVvTA) · Kohmi Hirose
- [Honey](https://youtu.be/8mfopTeGSJU) · chihiro
- [Koko ni Kite](https://youtu.be/vXHhJccDUSE) · Junko Iwao
- [Platinum](https://youtu.be/AzPWGoHvJsM) · Maaya Sakamoto
- [Rewind](https://youtu.be/EhN_lF6dJXo) · Minori Suzuki
- [Rocket Beat](https://youtu.be/mGg7cZ-xdB0) · Kiyono Yasuno
- [Tobira o Akete](https://youtu.be/F816uhjqgvU) · ANZA
- [Tooi Kono Machi de](https://youtu.be/pFD5Ab0qM88) · Naomi Kaitani

### Carnival Phantasm

- [Fellows](https://youtu.be/M0C8D7m6m7o) · Masaaki Endoh

### Carole & Tuesday

- [Endless](https://youtu.be/3U1tgcfb47U) · Alisa
- [Hold Me Now](https://youtu.be/sUs8KcN4ow0) · Nai Br.XX&Celeina Ann
- [Kiss Me](https://youtu.be/3FX-0Z9pdgw) · Nai Br.XX&Celeina Ann
- [Not Afraid](https://youtu.be/RH3qySD0pjM) · Alisa
- [Polly Jean](https://youtu.be/JN4aleFWctQ) · Nai Br.XX&Celeina Ann
- [The Tower](https://youtu.be/ND8_6NSkXCY) · Alisa

### Case file n°221: Kabukicho

- [CAPTURE](https://youtu.be/WsP0miQiO9E) · EGO-WRAPPIN'
- [Hyakuoku Kounen](https://youtu.be/dv4gbYxtdgg) · Lozareena
- [Parade](https://youtu.be/QWg4-VfZruY) · Huwie Ishizaki

### Casshern Sins

- [Aoi Hana](https://youtu.be/_yj1lkCJwec) · Color Bottle

### Castle in the Sky

- [Kimi o Nosete](https://youtu.be/Z6DZP3fwVmg) · Azumi Inoue

### Castle Town Dandelion

- [Honey♥Come!!](https://youtu.be/Wb9MzSrzr5Q) · Yui Ogura

### Cat Planet Cuties

- [Now loading...SKY!!](https://youtu.be/9gi7Ss0yRgc) · Sphere

### Cautious Hero: The Hero Is Overpowered But Overly Cautious

- [be perfect, plz!](https://youtu.be/z6sUMxhMmw0) · Riko Azuna
- [Saisho kara Zutto](https://youtu.be/s7Z8jFBKXqg) · Riko Azuna
- [TIT FOR TAT](https://youtu.be/_F-AIS-f5xQ) · MYTH & ROID

### Celestial Method

- [Hoshi no Kakera](https://youtu.be/ef__ONqSlUU) · fhána

### Cells at Work!

- [CheerS](https://youtu.be/rsC4optmKAo) · ClariS
- [Mission! Ken・Kou・Dai・Ichi](https://youtu.be/GqCmiERw3Lw) · Kana Hanazawa, Tomoaki Maeno, Daisuke Ono, Kikuko Inoue

### Cells at Work!!

- [Fight!!](https://youtu.be/Di16Zre17FM) · ClariS
- [Ue o Muite Hakobou](https://youtu.be/-MVg4qotfl0) · POLYSICS with Junya Enoki & Yoko Hikasa

### Cencoroll

- [LOVE & ROLL](https://youtu.be/kuz0jewAA1c) · supercell

### Cerberus

- [Resonant Heart](https://youtu.be/nxrExB5Plbk) · Maaya Uchida
- [Xenotopia](https://youtu.be/2XxVAt73eJY) · Suzuko Mimori

### Chaika: The Coffin Princess

- [DARAKENA](https://youtu.be/j8X8apevy68) · Iori Nomizu
- [Shikkoku o Nuritsubuse](https://youtu.be/OHztUTo8gMY) · Iori Nomizu
- [Watashi wa Omae no Naka ni Iru](https://youtu.be/7jZ8L54XLos) · coffin princess

### Chain Chronicle: The Light of Haecceitas

- [Chain the world](https://youtu.be/P3fwhkpKs4I) · Nao Toyama
- [MY LIBERATION](https://youtu.be/EGpRFXkME30) · nano
- [PARAISO](https://youtu.be/zF4Y3YXgGVY) · nano
- [True Destiny](https://youtu.be/hWuzRVWSyZ0) · Nao Toyama

### Chained Soldier

- [CHA∞IN](https://youtu.be/mNoPUOGbJR0) · Maaya Uchida
- [Cipher Cipher](https://youtu.be/6b23DDxenCs) · Kana Hanazawa
- [Hikari yo, Boku ni.](https://youtu.be/zSyjidB7y0o) · Akari Kito
- [Yume no Ito](https://youtu.be/2Yh3NwfKyho) · Akari Kito

### Chainsaw Man

- [CHAINSAW BLOOD](https://youtu.be/wiJO_OgsyPE) · Vaundy
- [Chu, Tayousei.](https://youtu.be/EXTXw2u5tMM) · ano
- [Deep down](https://youtu.be/qNdCfYKHHDc) · Aimer
- [DOGLAND](https://youtu.be/IsjSfB3Wmwg) · PEOPLE 1
- [Fight Song](https://youtu.be/Pm_q0ACjP_k) · Eve
- [first death](https://youtu.be/KrN3r5Jnih0) · TK from Ling tosite sigure
- [In The Back Room](https://youtu.be/vD2fD_J4yho) · syudou
- [IRIS OUT](https://youtu.be/Cb0JZhdmjtg) · Kenshi Yonezu
- [JANE DOE](https://youtu.be/zuO2fClon98) · Kenshi Yonezu
- [Jouzai](https://youtu.be/B-8JVILnqf8) · TOOBOE
- [KICK BACK](https://youtu.be/NMA_isZYsYQ) · Kenshi Yonezu
- [TIME LEFT](https://youtu.be/B_4g3-BxH0M) · ZUTOMAYO

### Chainsmoker Cat

- [Kemuri to Blue](https://youtu.be/f9uN88mgqxo) · Necry Talkie

### Chäos;Child

- [Uncontrollable](https://youtu.be/jSogQ5tz4mY) · Kanako Ito

### Chäos;HEAd

- [D.P.](https://youtu.be/jhZ6OOi8qnI) · Kanako Ito
- [F.D.D.](https://youtu.be/-b65AwW3snU) · Kanako Ito

### Charlotte

- [Bravely You](https://youtu.be/oDdysk3bDdw) · Lia
- [Kimi no Moji](https://youtu.be/aDBqNTpHYsM) · Anri Kumaki
- [Yake Ochinai Tsubasa](https://youtu.be/2kBD6ZueXNo) · Aoi Tada

### Cherry Magic! Thirty Years of Virginity Can Make You a Wizard?!

- [Hajimete wa Zenbu Kimi ga Ii](https://youtu.be/Laas_bIa7jU) · Koe Ni Naranaiyo
- [Magical Love (Adachi Solo Guitar Ver)](https://youtu.be/kc3moWv6z0Y) · Chiaki Kobayashi

### Chihayafuru

- [COLORFUL](https://youtu.be/JmMr6hVF-58) · 99RadioService
- [Hitomebore](https://youtu.be/LMErdUuwg3s) · band harassment
- [Soshite Ima](https://youtu.be/JufjJ4fH6yE) · Asami Seto
- [STAR](https://youtu.be/ul-Lj-ZMUS8) · 99RadioService
- [YOUTHFUL](https://youtu.be/_uA6gdKjxw4) · 99RadioService
- [YOUTHFUL ~from Studio Yamato~](https://youtu.be/0ObVQcGUXP0) · 99RadioService

### Children of the Sea

- [Umi no Yuurei](https://youtu.be/H04556CgbEk) · Kenshi Yonezu

### Children of the Whales

- [Hashitairo](https://youtu.be/-_kDNzfN9Xg) · rionos

### Chillin' in Another World with Level 2 Super Cheat Powers

- [Utopia Gaku Gairon](https://youtu.be/zYuz9umHgxA) · DIALOGUE+

### Chillin' in My 30s After Getting Fired from the Demon King's Army

- [CHANGEMAKER](https://youtu.be/D2-vj_ZVhbk) · Hinano
- [Dear Doze Days](https://youtu.be/q9jyaGsj2GE) · Akari Kito

### Chitose Is in the Ramune Bottle

- [Kagerou](https://youtu.be/kIy5LeXqD8E) · CIDERGIRL
- [Liar](https://youtu.be/0QjHjhDUE7c) · Kucci

### Chivalry of a Failed Knight

- [Haramitsu Renge](https://youtu.be/wID62hsw74w) · ALI PROJECT
- [Identity](https://youtu.be/srhni4w2TbI) · Mikio Sakai

### Chobits

- [Katakoto no Koi](https://youtu.be/uVHo0MfA4Os) · Tomokazu Sugita & Rie Tanaka
- [Let Me Be With You](https://youtu.be/dWmFeYA9Nj4) · ROUND TABLE featuring Nino
- [Ningyo Hime](https://youtu.be/qgsq850GzbI) · Rie Tanaka
- [Raison d'être](https://youtu.be/T2H2nhPneJA) · Rie Tanaka

### CHOYOYU!: High School Prodigies Have It Easy Even in Another World!

- [dear my distance](https://youtu.be/XkHdcYLf2hg) · Akari Kito
- [Hajimete no Kakumei!](https://youtu.be/bEsSAAcKQBA) · DIALOGUE+

### Chrome Shelled Regios

- [Ai no Zuellni w/z Leerin Marfes](https://youtu.be/xmyO7a47CcU) · Chrome Shelled feat. Mikako Takahashi
- [Ai no Zuellni w/z Mayshen Torinden](https://youtu.be/UWPPbKN1vcc) · Chrome Shelled feat. Asuka Oogame
- [Brave your truth](https://youtu.be/8CJg-NiXfHk) · Daisy×Daisy
- [Yasashii Uso](https://youtu.be/w6YseMHQZoY) · Chrome Shelled
- [Yasashii Uso w/z Leerin Marfes](https://youtu.be/dCRnv3Dsz8c) · Chrome Shelled feat. Mikako Takahashi
- [Yasashii Uso w/z Nina Antalk](https://youtu.be/Rw3abx9Vpzk) · Chrome Shelled feat. Ayahi Takagaki

### Chrono Crusade

- [Tsubasa wa Pleasure Line](https://youtu.be/xVwMMfr5mn8) · Minami Kuribayashi

### Citrus

- [Azalea](https://youtu.be/RrHQViFGwd0) · nano.RIPE
- [Dear Teardrop](https://youtu.be/W5JeaUkUbO4) · Mia REGINA

### City Hunter

- [CITY HUNTER ~Ai yo Kienaide~](https://youtu.be/_1x0cGFy07U) · Kahoru Kohiruimaki
- [Get Wild](https://youtu.be/mwK4kMUqlqI) · TM NETWORK

### City the Animation

- [Hello](https://youtu.be/Eu7l7aSLxG0) · Furui Riho
- [LUCKY](https://youtu.be/YHWJ70ZO9NI) · TOMOO

### Clannad

- [Ana](https://youtu.be/mf1ECJeQrDo) · Lia
- [Dango Daikazoku](https://youtu.be/NweUS90PRLQ) · Chata
- [Toki o Kizamu Uta](https://youtu.be/-AYDR7S0SCE) · Lia
- [TORCH](https://youtu.be/ZlRn71T9bDI) · Lia

### Classroom For Heroes

- [Another Self](https://youtu.be/vkVxjTVk67k) · Akane Kumada
- [Bravery? Naturally?](https://youtu.be/zWVq_qq7IlI) · Kaede Higuchi

### Classroom of the Elite

- [Beautiful Soldier](https://youtu.be/nIWslzMR7MU) · Minami
- [Caste Room](https://youtu.be/GPPhDkSDk-M) · ZAQ
- [Dance In The Game](https://youtu.be/21nTcgoCI-k) · ZAQ
- [Fixer](https://youtu.be/bzOezJFqC0E) · Yui Ninomiya
- [Hito Shibai](https://youtu.be/Tk52aQGd2yQ) · Mai Fuchigami
- [Konse Daikakumei](https://youtu.be/KJIWZEZJxC8) · Yui Ninomiya
- [Liar Veil](https://youtu.be/NkGlcA58DAY) · ZAQ
- [Minor Piece](https://youtu.be/0AvP-lNzV8o) · ZAQ
- [MONSTER](https://youtu.be/ZLGJSArQDyI) · Eir Aoi

### Classroom☆Crisis

- [Anemone](https://youtu.be/L6FkSUEt5nw) · ClariS
- [Cobalt](https://youtu.be/PP4z1vxogMY) · TrySail

### Claymore

- [Raison d'etre](https://youtu.be/hDdAycoH3yU) · NIGHTMARE

### Clean Freak! Aoyama-kun

- [White](https://youtu.be/qWkJ02sW6O0) · Bentham

### Clevatess

- [Destiny](https://youtu.be/j8OlDiUTvsg) · Ellie Goulding
- [Ruler](https://youtu.be/uQEGKnAuWTA) · Mayu Maeshima

### Clockwork Planet

- [Anticlockwise](https://youtu.be/vqaGd4XjUHQ) · After the Rain
- [clockwork planet](https://youtu.be/qnVmWNn4bVc) · fripSide

### Code:Breaker

- [DARK SHAME](https://youtu.be/m9Cy-wp_VkE) · GRANRODEO
- [Shiroi Karasu](https://youtu.be/8fLtIKLuJg8) · Kenichi Suzumura

### Code Geass

- [Arco](https://youtu.be/sLYy55WwIpQ) · Maaya Sakamoto
- [Boku wa, Tori ni Naru.](https://youtu.be/uPWqEy-d8mY) · Hitomi
- [COLORS](https://youtu.be/GrIEGraOuSQ) · FLOW
- [Continued Story](https://youtu.be/s9wsRRlTL3s) · Hitomi
- [Daydream Believer](https://youtu.be/zGlAyzdR-Is) · FLOW×ORANGE RANGE
- [DICE](https://youtu.be/VlyL370LYT8) · FLOW
- [Face2](https://youtu.be/PDiGcWh5lOE) · Lozareena
- [Hitomi no Tsubasa](https://youtu.be/Ci7BQB72Clc) · access
- [Ima wa Koko ni](https://youtu.be/rZ4AQbik574) · Yuuka Aisaka
- [Innocent Days](https://youtu.be/h3xsqTgxpB0) · Hitomi
- [Kaidoku Funou](https://youtu.be/koX7Bua4WZs) · Jinn
- [Kono Sekai de](https://youtu.be/WQUg2u_Hxpg) · Leo Ieiri
- [Lullaby of M](https://youtu.be/kVLLB6gJVcc) · Hitomi
- [Masquerade](https://youtu.be/bCRZt9qNzYc) · Hitomi
- [More Than Words](https://youtu.be/cJ7mUxm5bT4) · Maaya Sakamoto
- [Mosaic Kakera](https://youtu.be/_tITiKEaclQ) · SunSet Swish
- [Mushoku Toumei](https://youtu.be/UdBMJVDnyX0) · Yutaro Yamashita
- [NE:ONE](https://youtu.be/wvmF3mpbiU4) · Survive Said The Prophet
- [O2](https://youtu.be/ZFCjEazt7S8) · ORANGE RANGE
- [PHOENIX PRAYER](https://youtu.be/tX4_yB-uD-Y) · Eir Aoi
- [Revive](https://youtu.be/MIpcIB9ZEJc) · UNIONE
- [Rozé (Prod.TeddyLoid)](https://youtu.be/hx8gvYlLQXM) · Hikari Mitsushima
- [SAKURA BURST](https://youtu.be/rdryKml2YXI) · Cö shu Nie
- [Sensibility](https://youtu.be/GHT-kD2Nx70) · Hitomi
- [Shiawase Neiro](https://youtu.be/-tlE9BbWxsE) · ORANGE RANGE
- [Stories](https://youtu.be/6G0NFv3738s) · Hitomi
- [The Moon](https://youtu.be/3xLAWVkEoNI) · Sakura Fujiwara
- [Waga Routashi Aku no Hana](https://youtu.be/52MyfphGa5M) · ALI PROJECT
- [will-ill](https://youtu.be/WkIpCKfOO8A) · TK from Ling tosite sigure
- [WORLD END](https://youtu.be/g9MbO7FIJ6o) · FLOW
- [Yuukyou Seishunka](https://youtu.be/FtGL1UJ2PM8) · ALI PROJECT
- [Z.E.R.O.](https://youtu.be/oFcq32Q0EP8) · BLUE ENCOUNT

### Colorful Stage! The Movie: A Miku Who Can't Sing

- [Fire Dance](https://youtu.be/DAx7DSiXEfQ) · Vivid BAD SQUAD
- [FUN!!](https://youtu.be/ftxAonaizi4) · MORE MORE JUMP!
- [Gunjou Sanka (Gekijouban Project Sekai) ver.](https://youtu.be/G10Lgma6k9M) · Leo/need, MORE MORE JUMP!, Vivid BAD SQUAD, Wonderlands×Showtime, 25-ji, Nightcord de.
- [Hello Sekai](https://youtu.be/hTCpIyTxOsk) · Hatsune Miku
- [Kimikoi Quest](https://youtu.be/BCwWtlOBp4A) · Hatsune Miku
- [Smile\*Symphony](https://youtu.be/pJHfmIL37Mg) · Wonderlands×Showtime
- [Soko ni Aru, Hikari.](https://youtu.be/Nviu-HiYF-0) · 25-ji, Nightcord de.
- [SToRY](https://youtu.be/kTp_CStXDSE) · Leo/need
- [Worlders](https://youtu.be/xmZntZmQZGk) · Leo/need, MORE MORE JUMP!, Vivid BAD SQUAD, Wonderlands×Showtime, 25-ji, Nightcord de., Virtual Singer

### Combatants Will Be Dispatched!

- [Home Sweet Home](https://youtu.be/DneQXbE1zZs) · Miyu Tomita, Sayaka Kikuchi, Natsumi Murakami, Minami Takahashi
- [No.6](https://youtu.be/u0xYNBJDuA0) · Miku Ito

### Comet Lucifer

- [Comet Lucifer ~The Seed and the Sower~](https://youtu.be/s-nJ5dDkFP8) · fhána
- [Hitotsu ni Naritai](https://youtu.be/ck7S62b6uTI) · Ayaka Ohashi
- [Tsuioku no Kanata](https://youtu.be/j9qpqgvOYzA) · fhána

### Comic Girls

- [Memories](https://youtu.be/lv6fuzIJgiU) · Comic Girls
- [Namida wa Misenai](https://youtu.be/X2OFLF3QQ34) · Comic Girls

### Conception

- [Desires](https://youtu.be/MOpOYlyB7s4) · Manami Numakura
- [Star light, Star bright](https://youtu.be/K4pUNHEu9-s) · nano

### Concrete Revolutio

- [Katararezu tomo](https://youtu.be/2gexw7oKvAw) · ZAQ

### Cop Craft

- [Rakuen Toshi](https://youtu.be/qqpiSqAw67g) · Masayoshi Oishi

### Coppelion

- [ANGEL](https://youtu.be/qmuJGuXZSbQ) · angela
- [Bye Bye All Right](https://youtu.be/rpoJ5pnHJBg) · angela
- [Tooku made](https://youtu.be/_U-iUl_7lag) · angela

### Corpse Party: Tortured Souls - Bougyakusareta Tamashii no Jukyou

- [Hoshikuzu no Ring](https://youtu.be/rlER1udgji4) · Asami Imai
- [Hotarubi](https://youtu.be/kCyy4WTR1p8) · Yumi Hara

### Corpse Princess: Aka

- [Beautiful fighter](https://youtu.be/EJNqgBIm16M) · angela
- [Beginning](https://youtu.be/InWBhGwu-ts) · angela
- [My story](https://youtu.be/91ap81bnpo4) · angela

### Cosmic Princess Kaguya!

- [Remember](https://youtu.be/9x19_Pjgcvc) · Saori Hayami

### Cowboy Bebop

- [Ask DNA](https://youtu.be/h7rReolU_UI) · Seatbelts featuring Raj Ramayya
- [BLUE](https://youtu.be/Xjzb_-26m2o) · Mai Yamane
- [COSMIC DARE (PRETTY WITH A PISTOL)](https://youtu.be/N7k2QuPmpQ8) · Seatbelts featuring Reynada Hill
- [Diggin'](https://youtu.be/T_HtkiWystI) · Seatbelts featuring Steve Conte
- [Hamduche](https://youtu.be/W-RE5fHkNs0) · Seatbelts featuring Hassan Bohmide
- [Is it real?](https://youtu.be/01R04DyqfzM) · Seatbelts featuring Scott Matthew
- [THE REAL FOLK BLUES](https://youtu.be/CjUVTEExfBg) · Mai Yamane

### Cross Ange: Rondo of Angel and Dragon

- [Kindan no Resistance](https://youtu.be/5BrS8M3E-rw) · Nana Mizuki
- [Rinrei](https://youtu.be/10LFlQberBM) · Eri Kitamura
- [Shinjitsu no Mokushiroku](https://youtu.be/zaySXFmoJYU) · Yoko Takahashi
- [Shuumatsu no Love Song](https://youtu.be/r1awikvhx3A) · Nana Mizuki

### Cross Game

- [Summer rain](https://youtu.be/FjeFGxOBq-U) · Kobukuro

### Curious Play

- [Itooshii Hito no Tame ni](https://youtu.be/PaiTvB9S5Q0) · Akemi Satou
- [Tokimeki no Doukasen](https://youtu.be/l-upPZK2rLI) · Yukari Konno

### Cyberpunk Edgerunners

- [I Really Want to Stay at Your House](https://youtu.be/Rbgw_rduQpM) · Rosa Walton
- [This Fffire](https://youtu.be/Shr_pHoGr2M) · Franz Ferdinand

### Cyberpunk: Edgerunners

- [10:15 SATURDAY NIGHT (REMASTERED 2020)](https://youtu.be/9saQnQQApVM) · THE CURE
- [LET YOU DOWN](https://youtu.be/yBuHEV44s3Y) · DAWID PODSIADŁO
- [WATSON](https://youtu.be/2LDfCbKXJLE) · PETITE MELLER FEAT. OSLO GREEN

## D

### D.Gray-man

- [Anata ga Koko ni Iru Riyuu](https://youtu.be/4DZ_NmRXfqY) · Rie fu
- [Antoinette Blue](https://youtu.be/ySpmK3XWZPw) · Nana Kitade
- [Brightdown](https://youtu.be/avf3O7pywNA) · Nami Tamaki
- [Gekidou](https://youtu.be/T0IXwc-ibs0) · UVERworld
- [Innocent Sorrow](https://youtu.be/DlnPFmbu7W4) · abingdon boys school
- [Lotus Pain](https://youtu.be/-9n_ZEqXYRE) · Mashiro Ayano
- [Pride of Tomorrow](https://youtu.be/cFXFT4bs7KI) · JUNE
- [regret](https://youtu.be/Fks_AF-rPkU) · Mai Hoshimura
- [SNOW KISS](https://youtu.be/OTnYN_xvCeo) · NIRGILIS
- [Wish](https://youtu.be/1U_Fsq-4GuM) · Sowelu
- [Yume no Tsuzuki e](https://youtu.be/pTRtuYtUd_w) · surface

### D.N.Angel

- [Byakuya ~True Light~](https://youtu.be/XIMaw2yByq0) · Shunichi Miyamoto
- [Hajimari no Hi](https://youtu.be/_fsikpGZM9U) · Minawo
- [Yasashii Gogo](https://youtu.be/4R6A5vSEKy0) · Minawo

### Dad is a Hero, Mom is a Spirit, I'm a Reincarnator

- [Family](https://youtu.be/zX9_3UWsMFc) · Yui Nishio

### Daemons of the Shadow Realm

- [back shot](https://youtu.be/6e7VipWSoQc) · Masanori Otoda
- [Kujaku](https://youtu.be/9TeqoL2TuoA) · Kei Sugawara
- [Tobou yo](https://youtu.be/qoasWl0lpsQ) · yama
- [Tobu Toki](https://youtu.be/LVCwdZoUFQ8) · Vaundy

### Dagashi Kashi

- [Checkmate!?](https://youtu.be/o0iHkFlSWvM) · MICHI
- [Hey! Calorie Queen](https://youtu.be/KI-abilSpMg) · Ayana Taketatsu
- [OH MY Sugar Feeling!!](https://youtu.be/okWKA4N_Yoo) · Ayana Taketatsu
- [Okashi na Watashi to Hachimitsu no Kimi](https://youtu.be/TtieQ7x_sgE) · Hachimitsu Rocket

### Dahlia in Bloom: Crafting a Fresh Start with Magical Tools

- [Chiisana Tsubomi](https://youtu.be/bmPuGoCdaos) · Nako Misaki
- [Glitter](https://youtu.be/ONOu775jdiE) · Marina Horiuchi

### Dakaichi: I'm Being Harassed By the Sexiest Man of the Year

- [Fukanzen Monoclogue](https://youtu.be/g4DMG6zaFDE) · Tomohisa Sako

### Dance Dance Danseur

- [Kaze, Hana](https://youtu.be/o12vRrEM9EU) · HITORIE
- [Narihibiku Kagiri](https://youtu.be/lxrBsWk6WZE) · YUKI

### Dance in the Vampire Bund

- [Friends](https://youtu.be/44em22vW6bc) · Aiko Nakano
- [Tsumeato](https://youtu.be/gnjzzL5g878) · hibiku

### Dance with Devils

- [Kakusei no Air](https://youtu.be/qTfQo8f4QQk) · Wataru Hatano

### Dandadan

- [Doukashiteru](https://youtu.be/tjDxFC3h7YM) · WurtS
- [Kakumei Dochu](https://youtu.be/ntRVm85--b4) · AiNA THE END
- [オトノケ - Otonoke](https://youtu.be/W0dsUNS4RT8) · Creepy Nuts
- [TAIDADA](https://youtu.be/WVBDFqBom7Q) · ZUTOMAYO

### Danganronpa 3: The End of Hope's Peak High School - Despair Arc

- [Kami-iro Awase](https://youtu.be/3uFTKd-G7Uc) · binaria

### Danganronpa 3: The End of Hope's Peak High School - Future Arc

- [DEAD OR LIE](https://youtu.be/7g_P09dgv34) · Maon Kurosaki feat. TRUSTRICK
- [Recall THE END](https://youtu.be/2bAPoOT0kNI) · TRUSTRICK

### Danganronpa 3: The End of Hope's Peak High School - Hope Arc

- [ever free](https://youtu.be/1jbdhxMzy2s) · hide with Spread Beaver

### Danganronpa The Animation

- [Zetsubousei: Hero Chiryouyaku](https://youtu.be/YHf18qwkZmI) · Suzumu feat. Soraru

### Dark Gathering

- [Hai-iro](https://youtu.be/St1t4VYxGpM) · Kana Hanazawa
- [Intaglio](https://youtu.be/iALRv9llObs) · Kana Hanazawa

### Darker than Black

- [Dreams](https://youtu.be/b6CVXxpSl84) · HIGH and MIGHTY COLOR
- [From Dusk Till Dawn](https://youtu.be/YMXZjFtHD-0) · abingdon boys school
- [HOWLING](https://youtu.be/jJaW8NUdUUc) · abingdon boys school
- [Kakusei Heroism ~THE HERO WITHOUT A "NAME"~](https://youtu.be/KvQ8Z3oG3vg) · An Cafe
- [Tsukiakari](https://youtu.be/xdY-nijUawg) · Rie fu
- [Tsukiakari no Michishirube](https://youtu.be/HSgpWI4s89U) · Stereopony

### Darling in the FranXX

- [KISS OF DEATH (Produced by HYDE)](https://youtu.be/N0ixzrZe--0) · Mika Nakashima

### Darwin's Game

- [Alive](https://youtu.be/qx0jpELS3g8) · Mashiro Ayano
- [CHAIN](https://youtu.be/OYzhgqVAdeY) · ASCA

### Date A Bullet

- [Only wish](https://youtu.be/oiWoeoge0WY) · Luiza
- [Precious](https://youtu.be/hUgPfujf35Q) · RinamooN

### Date A Live

- [Date A Live](https://youtu.be/Vz_BqxcdHMM) · sweet ARMS
- [Day to Story](https://youtu.be/AG5GlsyNkaw) · Kaori Sadohara
- [Go☆Summer Girl](https://youtu.be/mB3_cRZa-I4) · Minori Chihara
- [Hatsukoi Winding Road](https://youtu.be/7ViBqnDwXrA) · Kayoko Tsumita, Risako Murai, Midori Tsukimiya
- [Hitohira](https://youtu.be/9Y-bvymASDA) · sweet ARMS
- [I swear](https://youtu.be/g9biTrDIHNs) · sweet ARMS
- [Invisible Date](https://youtu.be/0K3IPbQzCys) · sweet ARMS
- [Last Promise](https://youtu.be/v7IVypdqrKo) · Erii Yamazaki
- [My Treasure](https://youtu.be/QfRrvC7vLaU) · Minori Chihara
- [OveR](https://youtu.be/K7MEVWku24A) · Miyu Tomita
- [Paradoxes](https://youtu.be/leQsc__zGuQ) · Miyu Tomita
- [S.O.S.](https://youtu.be/FWK0U9eTY5c) · sweet ARMS
- [SAVE MY HEART](https://youtu.be/d6Fl-e15sOQ) · Iori Nomizu
- [SAVE THE WORLD](https://youtu.be/CMfm4ahB4gw) · Iori Nomizu
- [Strawberry Rain](https://youtu.be/z3axRcdd6vw) · Iori Nomizu
- [Trust in you](https://youtu.be/-J53vFGqffA) · sweet ARMS

### Days

- [DAYS](https://youtu.be/GEd1j-ZRG-M) · Shout it Out
- [Higher Climber](https://youtu.be/uDQuBmtlV-I) · HOWL BE QUIET
- [Suisou no Buranko](https://youtu.be/A0gjrjJNC4A) · Kitri
- [Tenshi-tachi no Uta](https://youtu.be/33BHjJvXAa8) · fhána
- [Wake We Up](https://youtu.be/8_5kZa1i-j8) · HOWL BE QUIET

### Dead Account

- [Dead End](https://youtu.be/R4O-gdTzkqM) · Haru Igarashi
- [Raise wa Douse](https://youtu.be/1-CNu_CPG64) · Miyu Kaneko

### Dead Dead Demon's Dededede Destruction

- [Seishun Ouka](https://youtu.be/l31QcvL-Drs) · Lilas Ikuta feat. ano
- [SHINSEKAI yori](https://youtu.be/3C6cyerptNc) · ano × Lilas Ikuta
- [ZeZeZeZettai Seiiki](https://youtu.be/ucn9A8WOtZ8) · ano feat. Lilas Ikuta

### Dead Mount Death Play

- [Hope](https://youtu.be/YUwu7zZRi2U) · Yuma Uchida
- [Iolite](https://youtu.be/MIjnwp82la4) · Inori Minase
- [Nero](https://youtu.be/wjlIt2r8T6Y) · Sou
- [Scrap Art](https://youtu.be/LxVPOTgbdtQ) · Inori Minase

### Deadman Wonderland

- [One Reason](https://youtu.be/n9XNZ6eS4-A) · DWB feat. fade
- [SHINY SHINY](https://youtu.be/44F_pl-JUtg) · DWB feat. NIRGILIS

### Deaimon: Recipe for Happiness

- [Koko ni Aru Yakusoku](https://youtu.be/ZBQpc0yHRS0) · Deaimon
- [Sumire](https://youtu.be/2uWCc1Z9xlQ) · Maaya Sakamoto

### Dealing with Mikadono Sisters Is a Breeze

- [Kimi ni Fusawashii Kiseki](https://youtu.be/tFNZh7g2_V8) · Nichiyoubi no MAISONdes
- [One Road](https://youtu.be/nvgAm_g6lQM) · Aoi Koga

### Death March to the Parallel World Rhapsody

- [Slide Ride](https://youtu.be/SjeJ05MatOE) · Run Girls, Run!
- [Suki no Skill](https://youtu.be/b7T2dAEuzIQ) · Wake Up, Girls!

### Death Note

- [Alumina](https://youtu.be/iwh_CyQrWNo) · Nightmare
- [the WORLD](https://youtu.be/b4vc629T4b8) · Nightmare
- [Zetsubou Billy](https://youtu.be/60XZkQJxsp8) · Maximum the Hormone

### Death Parade

- [Flyers](https://youtu.be/N4OW0x6oWE4) · BRADIO
- [Last Theater](https://youtu.be/IXTTvRSvB_0) · NoisyCell

### Deca-Dence

- [Kioku no Hakobune](https://youtu.be/lEdyg0wUGOc) · Kashitaro Ito
- [Theater of Life](https://youtu.be/eb2u_6xC4FQ) · Konomi Suzuki

### Delicious in Dungeon

- [Kirakira no Hai](https://youtu.be/AIYCjZH4NpY) · Regal Lily
- [Party!!](https://youtu.be/lB_dmG4DsgM) · Ryokuoushoku Shakai
- [Sleep Walking Orchestra](https://youtu.be/xkBDHE1bpAU) · BUMP OF CHICKEN
- [Unmei](https://youtu.be/sr64HLNkjCg) · sumika

### Delico's Nursery

- [Prayer](https://youtu.be/T82UOmzHrDM) · Anonymouz
- [UNFAIR](https://youtu.be/31yHMIZBpP0) · Mika Nakashima

### Demon King Daimao

- [Everyday sunshine line!](https://youtu.be/KqN0DnGGhBA) · Natsuko Aso
- [REALOVE:REALIFE](https://youtu.be/jex2LJOMwOQ) · Sphere

### Demon Lord 2099

- [Hollow](https://youtu.be/uyQyC8cfago) · Shiyui
- [Spira](https://youtu.be/aAOzWrrRSBU) · sekai

### Demon Lord, Retry!

- [Ashita Sekai ga Owaru toshitemo](https://youtu.be/D9ssXX3pH2w) · ASCA
- [NEW](https://youtu.be/z9MJyGS-g_4) · Haruka Tojo
- [TEMPEST](https://youtu.be/DyTPc6mBY9Y) · Kaori Ishihara

### Demon Slayer

- [Akeboshi](https://youtu.be/_DaMJN8IqcA) · LiSA
- [Asa ga Kuru](https://youtu.be/GeoCsDOLxp8) · Aimer
- [from the edge](https://youtu.be/-cRcMiLDDOs) · FictionJunction feat. LiSA
- [Gurenge](https://youtu.be/TqyfmFaZlqw) · LiSA
- [Homura](https://youtu.be/NinLIDs9qmU) · LiSA
- [Kamado Tanjirou no Uta](https://youtu.be/EVoWz321A7M) · Go Shiina featuring Nami Nakagawa
- [Kizuna no Kiseki](https://youtu.be/0N3j1erm3-Y) · MAN WITH A MISSION x milet
- [Koi Kogare](https://youtu.be/QRVCYznn3J4) · milet x MAN WITH A MISSION
- [Mugen](https://youtu.be/U4pM3yB9KtU) · MY FIRST STORY x HYDE
- [Shirogane](https://youtu.be/_zSab_RnNDA) · LiSA
- [Taiyou ga Noboranai Sekai](https://youtu.be/rspzC40lGVk) · Aimer
- [Tokoshie](https://youtu.be/qRUFDxuwj90) · HYDE×MY FIRST STORY
- [Zankoku na Yoru ni Kagayake](https://youtu.be/XMCxgVHD0Iw) · LiSA
- [Zankyosanka](https://youtu.be/d6NPs3OQIAU) · Aimer

### Den-noh Coil

- [Prism](https://youtu.be/UGzp08HBOX8) · Ayako Ikeda
- [Sora no Kakera](https://youtu.be/2Yh6W3Xh-YQ) · Ayako Ikeda

### Denki-Gai

- [Kajirikake no Ringo](https://youtu.be/kc9M5EM5gfc) · Ayana Taketatsu
- [two-Dimension's Love](https://youtu.be/tu5T-HksFV8) · denk!girls

### Descending Stories: Showa Genroku Rakugo Shinju

- [Imawa no Shinigami](https://youtu.be/ddi4W3brJCc) · Megumi Hayashibara

### Detective Conan

- [7 DAYS](https://youtu.be/YRN0JXKYRqw) · Rainy.
- [Ai no FIRE](https://youtu.be/zI-6Tr5R6p4) · Leon Niihama
- [Ai wa Kurayami no Naka de](https://youtu.be/LMTmDujFhYo) · ZARD
- [...and Rescue Me](https://youtu.be/W1HjxMl8iMk) · Rainy.
- [But No Love](https://youtu.be/6R5cG39yTU4) · Rainy.
- [Fun! Fun! Fun!](https://youtu.be/PH-Wd6BsRsY) · Leon Niihama
- [Hoshi no Kagayaki yo](https://youtu.be/---ksifxfDs) · ZARD
- [Kimi ga Inai Natsu](https://youtu.be/i65uoTtwJWw) · DEEN
- [Kuufuku](https://youtu.be/Q5DP27uyamc) · Konya, anomachikara starring VALSHE
- [Lie, Lie, Lie,](https://youtu.be/T9drpTSHVzk) · Maki Ohguro
- [Poker Face](https://youtu.be/g71N5ViefSQ) · amyuri
- [RAISE INSIGHT](https://youtu.be/55RQazGvID4) · WANDS
- [Reboot](https://youtu.be/2udAUagkcDs) · Airi Miyakawa
- [Sissy Sky](https://youtu.be/VStv6VyW1CI) · Airi Miyakawa
- [Sukoshi Zutsu Sukoshi Zutsu](https://youtu.be/W3ONA67Faec) · SARD UNDERGROUND
- [TRUTH](https://youtu.be/Fdjzl8hJg_s) · TWO-MIX

### Detectives These Days Are Crazy!

- [Suffer](https://youtu.be/aypl1PvSGmU) · Taiiku Okazaki

### Detroit Metal City

- [Amai Koibito](https://youtu.be/trtKY98rv9I) · Hideki Kaji

### Devil Survivor 2 The Animation

- [Each and All](https://youtu.be/InXHHQkGKYg) · livetune adding Rin Oikawa (from Q;indivi)
- [Take Your Way](https://youtu.be/thp2GiJ2S-w) · livetune adding Fukase(from SEKAI NO OWARI)

### Devils' Line

- [Eclipse](https://youtu.be/I5PssALeFr8) · Shouta Aoi
- [Sotto Tokete Yuku You ni](https://youtu.be/m2Czbacx9Uk) · Mamoru Miyano

### Diebuster (Gunbuster 2)

- [Groovin' Magic](https://youtu.be/kvaIRapUC-U) · ROUND TABLE feat. Nino
- [Hoshikuzu Namida](https://youtu.be/pK5B46telCg) · ACKO

### Digimon Adventure

- [Limitless Dreams](https://youtu.be/eyCEThDcE_I) · Ayumi Miyazaki・Takayoshi Tanimoto
- [SHAKARIKI!!](https://youtu.be/G8aZvodNQ6s) · Ayumi Miyazaki・Takayoshi Tanimoto

### Digimon Adventure:

- [Dreamers](https://youtu.be/6Gg49EhYx84) · ATEEZ
- [Kuyashi-sa wa Tane](https://youtu.be/TVH24C8Yhwk) · Chiai Fujikawa
- [Mikakunin Hikousen](https://youtu.be/59gNYs04roA) · Takayoshi Tanimoto
- [Mind game](https://youtu.be/Yhk-Z1aDCRw) · Maica\_n
- [Overseas Highway](https://youtu.be/J6SZja8DPSw) · Wolpis Carter
- [Q?](https://youtu.be/UDIpXGdM0eY) · Reol

### Dimension W

- [Contrast](https://youtu.be/jDGeBUQg-Gs) · Fo'xTails
- [Genesis](https://youtu.be/g8w_an6mnvA) · STEREO DIVE FOUNDATION

### Disney Twisted-Wonderland: The Animation - Episode of Heartslabyul

- [Obedience](https://youtu.be/-pjkL7UG0Fs) · Natsuki Hanae, Seiichirou Yamashita, Chiaki Kobayashi, Tatsuyuki Kobayashi, Ryouta Suzuki

### Divine Gate

- [One Me Two Hearts](https://youtu.be/_NJ3LGt5gNQ) · HITORIE

### Do You Love Your Mom and Her Two-Hit Multi-Target Attacks?

- [Iya yo Iya yo mo Suki no Uchi!](https://youtu.be/7oqJ1VL4kS4) · Spira Spica

### Doctor Elise: The Royal Lady with the Lamp

- [Listen](https://youtu.be/yH0oiFBfXRM) · Maju Arai

### Dog Days

- [PRESENTER](https://youtu.be/o7rQvfs2duA) · Yui Horie
- [SCARLET KNIGHT](https://youtu.be/_QueSny5x2o) · Nana Mizuki

### Dog Days'

- [FEARLESS HERO](https://youtu.be/0uokJNpgh-0) · Nana Mizuki
- [Natsu no Yakusoku](https://youtu.be/giVO3wQCcOk) · Yui Horie

### Domestic Girlfriend

- [Always](https://youtu.be/GBMuovsHDi8) · Alisa Takigawa
- [Kawaki o Ameku](https://youtu.be/gxp3R7l1iSk) · Minami
- [Wagamama](https://youtu.be/Oa-K8QYAFrg) · Alisa Takigawa

### Don't Hurt Me, My Healer!

- [HERO in HEALER](https://youtu.be/sM_9Df2y5NU) · Aguri Onishi with Takuya Satou, Asuna Tomari
- [Jellyfish na Kimi e](https://youtu.be/ECo0D0hcUt4) · Aguri Onishi

### Don't Toy With Me, Miss Nagatoro

- [Colorful Canvas](https://youtu.be/r8B2iPWtdUE) · Sumire Uesaka, Mikako Komatsu, Aina Suzuki, Shiori Izawa
- [EASY LOVE](https://youtu.be/6I_CAJsIJD8) · Sumire Uesaka
- [LOVE CRAZY](https://youtu.be/yT2KQB_3xiA) · Sumire Uesaka

### Dorohedoro

- [D.D.D.D.](https://youtu.be/g3-hGo3s-X4) · (K)NoW\_NAME:NIKIIE
- [Night SURFING](https://youtu.be/cTZ_cWgSRjY) · (K)NoW\_NAME:Ayaka Tachibana
- [SECONDs FLY](https://youtu.be/n3JlZsFsutY) · (K)NoW\_NAME:NIKIIE
- [Strange Meat Pie](https://youtu.be/8nQVDro12Do) · (K)NoW\_NAME:Ayaka Tachibana
- [Who am I?](https://youtu.be/7ND6uJBCCcc) · (K)NoW\_NAME:Ayaka Tachibana & NIKIIE

### Dororo

- [Dororo](https://youtu.be/Rb5k1cptjoA) · ASIAN KUNG-FU GENERATION
- [Kaen](https://youtu.be/kvXqmW-YmOU) · Queen Bee
- [Sayonara Gokko](https://youtu.be/5obVmZO4VwQ) · amazarashi
- [Yamiyo](https://youtu.be/B33EUS0sEW4) · Eve

### Doukyusei: Classmates

- [Doukyuusei](https://youtu.be/cw6G7Y-3sKQ) · Kotaro Oshio with Yuuki Ozaki (from Galileo Galilei)

### Dr. Ramune: Mysterious Disease Specialist

- [SHAKE!SHAKE!SHAKE!](https://youtu.be/K2BiMnF_0_s) · Yuma Uchida

### Dr. Stone

- [CASANOVA POSSE](https://youtu.be/AU-mW7oPA3c) · ALI
- [Good Morning \[New\] World!](https://youtu.be/_wX54QAvqH8) · BURNOUT SYNDROMES
- [Good Morning World!](https://youtu.be/Z1pnDW8Wraw) · BURNOUT SYNDROMES
- [Haruka](https://youtu.be/pw8F6enQ5p8) · Ryujin Kiyoshi
- [Koe?](https://youtu.be/BDS4T-iqQfs) · Hatena
- [LIFE](https://youtu.be/1Uz2H1NSYFg) · Rude-α
- [no man's world](https://youtu.be/85lz1dqGKOA) · otoha
- [Paradise](https://youtu.be/8rsBvo0R_yQ) · Fujifabric
- [ROCKET](https://youtu.be/ilvQfDypzIU) · BURNOUT SYNDROMES
- [Rolling Stone](https://youtu.be/7jV8RQh6Olc) · BREIMEN
- [Skins](https://youtu.be/d4RffG0G-Sk) · ASIAN KUNG-FU GENERATION
- [SUPERNOVA](https://youtu.be/MqyzugjjNaY) · KANA-BOON
- [Wasuregataki](https://youtu.be/NQ2DJeTRCoY) · Huwie Ishizaki
- [Where Do We Go?](https://youtu.be/FYEADME-S9k) · OKAMOTO'S

### Dragon Ball

- [70cm Shihou no Madobe](https://youtu.be/pNH1FOtsVzg) · ROTTENGRAFFTY
- [Aku no Tenshi to Seigi no Akuma](https://youtu.be/EM9NzRYZOMQ) · THE COLLECTORS
- [Blizzard](https://youtu.be/gHWb9MBkMQo) · Daichi Miura
- [Blue Velvet](https://youtu.be/_J--9X34IxA) · Shizuka Kudo
- [Boogie Back](https://youtu.be/JznJhNm7uf8) · Miyu Inoue
- [CHA-LA HEAD-CHA-LA](https://youtu.be/XCFkrg9SxrY) · FLOW
- [CHA-LA HEAD-CHA-LA](https://youtu.be/pYnLO7MVKno) · Hironobu Kageyama
- [Chao-han MUSIC](https://youtu.be/x5vKxWEQY2U) · Arukara
- [Chouzetsu☆Dynamic!](https://youtu.be/YS1PnXDUvYo) · Kazuya Yoshii
- [Don't Let Me Down](https://youtu.be/_bedNAZMVXY) · Gacharic Spin
- [Dragon Soul](https://youtu.be/bdU0J4_TCLQ) · Takayoshi Tanimoto (Dragon Soul)
- [F](https://youtu.be/_SnyXfvCCGo) · Maximum the Hormone
- [Forever Dreaming](https://youtu.be/e7a6o2L6rMw) · Czecho No Republic
- [GALAXY](https://youtu.be/P0mAZEWhuv8) · Kyuuso Nekokami
- [Haikei, Zarathustra](https://youtu.be/EI_JPlmbzAM) · Good Morning America
- [Haruka](https://youtu.be/abn4S9AMCOc) · LACCO TOWER
- [HERO ~Kibou no Uta~](https://youtu.be/3y-BWmaLMsU) · FLOW
- [Hitori ja Nai](https://youtu.be/-8G8nIcMuKg) · DEEN
- [Jaka☆Jaan](https://youtu.be/iQQidptno_c) · Zedd, C&K
- [Junjou](https://youtu.be/4dnXCMQcrws) · Leo Ieiri
- [Kanpeki no Peki](https://youtu.be/R5GohlGg8AM) · VK Blanka
- [Kuu-Zen-Zetsu-Go](https://youtu.be/UAi8ki_ZuuI) · Takayoshi Tanimoto (Dragon Soul)
- [LAGRIMA](https://youtu.be/VUecmKC_rcM) · ONEPIXCEL
- [NAKAMA](https://youtu.be/zSYIiLGE4-8) · Zedd, AI
- [Oh Yeah!!!!!!!](https://youtu.be/U0b9aCq6V2U) · Czecho No Republic
- [Onogami](https://youtu.be/w8M_NuklmTY) · MEGATERA ZERO
- [Romantic Ageru yo](https://youtu.be/7p-jT0WjByQ) · Ushio Hashimoto
- [Starring Star](https://youtu.be/7Zq5zZRykHg) · KEYTALK
- [Usubeni](https://youtu.be/lgi2Nfr0UlM) · LACCO TOWER
- [We Gotta Power](https://youtu.be/sUtmqZ634qY) · Hironobu Kageyama
- [Yeah! Break! Care! Break!](https://youtu.be/-ibZ3SaSIJ0) · Takayoshi Tanimoto (Dragon Soul)
- ['Z' no Chikai](https://youtu.be/HgjEflN9w88) · Momoiro Clover Z

### Dragon Crisis!

- [Immoralist](https://youtu.be/ZULIm2phz_E) · Yui Horie
- [Mirai Bowl](https://youtu.be/OvA5NnPL_Co) · Momoiro Clover

### Dragon Goes House-Hunting

- [Role-Playing](https://youtu.be/7en0xfXRisA) · Masayoshi Oishi
- [Shizukana Kaze](https://youtu.be/ptLEPtlK154) · Non Stop Rabbit

### Dragon Quest: The Adventure of Dai

- [Akashi](https://youtu.be/Bdq4HHgaRe0) · XIIX
- [Bravest](https://youtu.be/6q8SWuAflMY) · Taichi Mukai
- [Ikiru o Suru](https://youtu.be/51X0m9tdC2Q) · Macaroni Empitsu
- [mother](https://youtu.be/1Njf5j4giMw) · Macaroni Empitsu
- [Namae](https://youtu.be/q6BK6EVyraE) · HUMBREADERS
- [Tobutori wa](https://youtu.be/4A5TSujyaJ4) · Mitei no Hanashi

### DRAMAtical Murder

- [SLIP ON THE PUMPS](https://youtu.be/nUFwSwNud8Q) · GOATBED

### Dream Eater Merry

- [Daydream Syndrome](https://youtu.be/Bu1dncOlwJg) · Marina Fujiwara
- [Yume to Kibou to Ashita no Atashi](https://youtu.be/amPw49mjSMs) · Ayane Sakura

### Drifters

- [Gospel Of The Throttle Kyouhon REMIX ver.](https://youtu.be/vdeMuSLbE7s) · Minutes Til Midnight
- [VERMILLION](https://youtu.be/yphVXeoGy8I) · Maon Kurosaki

### Drifting Home

- [Kieteshimaisou desu](https://youtu.be/bPIF93edtpI) · Zutto Mayonaka de Ii no ni.
- [Natsugare](https://youtu.be/lqHMR1a7Zro) · Zutto Mayonaka de Ii no ni.

### Dropkick on My Devil!

- [Ano Ko ni Dropkick](https://youtu.be/TWzI9AVNVtE) · Jashin★Girls
- [Home Sweet Home!](https://youtu.be/RtFOzR4RNlc) · Yutaro Miura

### Drug Store in Another World: The Slow Life of a Cheat Pharmacist

- [Cocoro Hayaru](https://youtu.be/VyRUTyMhA7s) · Akane Kumada

### Dungeon People

- [Micro Revolution](https://youtu.be/W-ny4SGzqU8) · TrySail

### Durarara

- [Uragiri no Yuuyake](https://youtu.be/OTXYhpXezQ8) · THEATRE BROOK

### Durarara!!

- [Butterfly](https://youtu.be/QQ2ZfpqTAHw) · ON/OFF
- [Complication](https://youtu.be/HkQ_mzbC_WY) · ROOKiEZ is PUNK'D
- [EXIT](https://youtu.be/ZSAlvcIa-dA) · REVALCY
- [HEADHUNT](https://youtu.be/JxYmYwecKtQ) · OKAMOTO'S
- [Joker ni Yoroshiku](https://youtu.be/Sc5qXjtugAc) · PENGUIN RESEARCH
- [NEVER SAY NEVER](https://youtu.be/Ay_XJu2-dus) · THREE LIGHTS DOWN KINGS
- [Steppin' out](https://youtu.be/QRPfKXGQ2N8) · FLOW
- [Trust Me](https://youtu.be/IogwAqWz7uA) · Yuya Matsushita

### Dusk Beyond The End of The World

- [Ai](https://youtu.be/OQ9yOAdIKLA) · Uru
- [Hoshi Tsumugi](https://youtu.be/_MjR2rTOdic) · Hana Hope
- [Platform](https://youtu.be/vFF1nYatLBo) · Uru
- [Two Of Us](https://youtu.be/Nc5yA_GWtv4) · Hana Hope

### Dusk Maiden of Amnesia

- [CHOIR JAIL](https://youtu.be/lyDAsYdNtt0) · Konomi Suzuki

## E

### Easygoing Territory Defense by the Optimistic Lord

- [Magic Clock](https://youtu.be/U27nIg57UpQ) · Nonoka Obuchi
- [Make it](https://youtu.be/T-LX3QCIV_k) · Nonoka Obuchi
- [Okirakuzation](https://youtu.be/0u4JseiDkz4) · Rei Nakashima

### Eden of the East

- [after laughter](https://youtu.be/P5r4rWXIEQ4) · school food punishment
- [FALLING DOWN](https://youtu.be/yipLbVPL8Wg) · OASIS
- [future nova](https://youtu.be/aHxqgKhPfIk) · school food punishment
- [futuristic imagination](https://youtu.be/OYmkMP75P_A) · school food punishment
- [light prayer](https://youtu.be/5sq3I2c6jG8) · school food punishment

### Edens Zero

- [Bouken no VLOG](https://youtu.be/yfe5vbwhMlM) · CHiCO with HoneyWorks
- [Eden through the rough](https://youtu.be/VgNxgchzV0A) · Takanori Nishikawa
- [FOREVER](https://youtu.be/t8NillF4LLg) · L'Arc~en~Ciel
- [Kaibutsu](https://youtu.be/FrC7_4YjS1g) · Tani Yuuki
- [my star](https://youtu.be/uZ8MFoT8ROs) · Lozareena
- [Never say Never](https://youtu.be/zQr3MPA5XUw) · Takanori Nishikawa
- [Rinne](https://youtu.be/-qIOr67TadY) · ASCA
- [Sekai no Himitsu](https://youtu.be/Hp4p98IeG8M) · Sayuri

### ef: a tale of melodies.

- [ebullient future (English)](https://youtu.be/T64poYtWcGw) · TENMON feat. ELISA

### ef: a tale of memories.

- [euphoric field (Japanese)](https://youtu.be/ESY4VKS9v1U) · TENMON feat. ELISA

### Eiga High☆Speed!: Free! Starting Days

- [Aching Horns](https://youtu.be/0WIZrLoyYlM) · OLDCODEX

### Elfen Lied

- [be your girl](https://youtu.be/0b1Oqbyq2_Q) · Chieko Kawabe

### Endo and Kobayashi Live! The Latest on Tsundere Villainess Lieselotte

- [Hana no You ni](https://youtu.be/Ek0VJ2OBwHI) · Anna
- [Ibitsu na Kotoba](https://youtu.be/syYyu87DR3w) · DAZBEE

### Endro~!

- [Wonder Caravan!](https://youtu.be/Aw8B6_f24uY) · Inori Minase

### Engage Kiss

- [Darekare Scramble](https://youtu.be/ptVkA4Arg-M) · halca

### ERASED

- [Re:Re:](https://youtu.be/BUX_JNixxZQ) · ASIAN KUNG-FU GENERATION
- [Sore wa Chiisana Hikari no You na](https://youtu.be/h_LYDRNm70I) · Sayuri

### Erased

- [Re Re](https://youtu.be/_v_Voe5KD1M) · ASIAN KUNG-FU GENERATION
- [Sore wa Chiisana Hikari no Youna](https://youtu.be/5_pdEtZS08A) · Sayuri

### Ergo Proxy

- [Paranoid Android](https://youtu.be/DExBeFCx3mQ) · RADIOHEAD

### Eromanga Sensei

- [adrenaline!!!](https://youtu.be/0W9HntqsMBI) · TrySail
- [Hitorigoto](https://youtu.be/pert73f8PEc) · ClariS

### Eureka Seven

- [Canvas](https://youtu.be/1vWfBh18FcY) · COOLON
- [DAYS](https://youtu.be/hQp_69UgtXQ) · FLOW
- [Fly Away](https://youtu.be/aMEnBJ4iolk) · Asami Izawa
- [Himitsu Kichi](https://youtu.be/ZD1N7Nl9MHE) · Kozue Takada
- [sakura](https://youtu.be/7pbBLUW3zXw) · NIRGILIS
- [Shounen Heart](https://youtu.be/jOdSIMnX57s) · HOME MADE Kazoku
- [Taiyou no Mannaka e](https://youtu.be/eKrUw96FqDk) · Bivattchee
- [Tip Taps Tip](https://youtu.be/Oj56vmi_GVo) · HALCALI

### Evangelion

- [Beautiful World](https://youtu.be/N2tSDKngeoY) · Hikaru Utada
- [Beautiful World (Da Capo Version)](https://youtu.be/fVsDtG1y_Qs) · Hikaru Utada
- [hand of fate](https://youtu.be/gwdPckEX4uI) · Hazel Fernandes
- [Kyou no Hi wa Sayounara](https://youtu.be/COw1pRQrTOo) · Megumi Hayashibara with Special Kids
- [One Last Kiss](https://youtu.be/GYeOVn0PhSk) · Hikaru Utada
- [Tsubasa o Kudasai](https://youtu.be/PLAHsB7EJpA) · Megumi Hayashibara with Special Kids
- [yearning for your love](https://youtu.be/yJMZCN-yOB8) · Mike Wyzgowski
- [You are the only one](https://youtu.be/8QyioMu3jvg) · Kotono Mitsuishi

### Even Given the Worthless "Appraiser" Class, I'm Actually the Strongest

- [Crescendo](https://youtu.be/onPmI_ZetIY) · ASTERISM
- [Rock wa Shinanai](https://youtu.be/rfFKwPF4RLM) · 22/7

### Even the Student Council Has Its Holes!

- [Kaze no Naka wa Hashirukkyanai!](https://youtu.be/vSEbJGR3TME) · Sangatsu no Phantasia
- [Pi](https://youtu.be/ZHGNk_c18UI) · Akari Nanao

### Ex-Arm

- [Diamonds Shine](https://youtu.be/nghHYe0Rg2Q) · Dizzy Sunfist

### Eyeshield 21

- [a day dreaming...](https://youtu.be/i5BL9xZ715I) · BACK-ON
- [BE FREE](https://youtu.be/FM7QZ4_N6f0) · Ricken's
- [BLAZE LINE](https://youtu.be/1wHVbUbeyW8) · BACK-ON
- [BREAKTHROUGH](https://youtu.be/d3b24Rl0tDE) · Coming Century
- [Dang Dang](https://youtu.be/4OAI7CLdn80) · ZZ
- [FLOWER](https://youtu.be/1aAMZsx2xBY) · BACK-ON
- [INNOCENCE](https://youtu.be/v0zSBCG2yfk) · 20th Century

## F

### Failure Frame: I Became the Strongest and Annihilated Everything With Low-Level Spells

- [Hazure](https://youtu.be/XI7AqZ7VMt8) · Chogakusei

### Fairy Gone

- [Ash-like Snow](https://youtu.be/QSxAA5XX6SU) · (K)NoW\_NAME:NIKIIE
- [KNOCK on the CORE](https://youtu.be/Hkx1w1e5IRs) · (K)NoW\_NAME:Ayaka Tachibana & AIJ

### Fairy Tail

- [200 miles](https://youtu.be/ty_tmN_RBXc) · Jang Keun-suk
- [Ashita o Narase](https://youtu.be/COhKiPzij78) · SHISHIDO KAVKA
- [Believe in Myself](https://youtu.be/x2i_fsR0Lb8) · EDGE of LIFE
- [Boys Be Ambitious!!](https://youtu.be/pIvpO4i0kbQ) · Hi-Fi CAMP
- [BREAK OUT](https://youtu.be/gRBMrT2Ob2k) · V6
- [Break through](https://youtu.be/417W6s7Hl3M) · GOING UNDER GROUND
- [Don't let me down](https://youtu.be/ckquRX5AbYw) · Mariya Nishiuchi
- [Don't think. Feel !!!](https://youtu.be/Jj40LOZyFRo) · Idoling!!!
- [DOWN BY LAW](https://youtu.be/QHHCb_EEqgw) · THE RAMPAGE from EXILE TRIBE
- [Egao no Mahou](https://youtu.be/MAlYO3kydRQ) · MAGIC PARTY
- [Endless Happy-Ending](https://youtu.be/7W77ad8ukVk) · THE RAMPAGE from EXILE TRIBE
- [Endless Harmony](https://youtu.be/d6phBfKgyes) · Beverly
- [Eternal Fellows](https://youtu.be/JVvB0oKcJlQ) · Tetsuya Kakihara
- [Evidence](https://youtu.be/J7jdaPPlBRs) · Daisy×Daisy
- [Exceed](https://youtu.be/KpUYrduOFfY) · Miyuu
- [Fiesta](https://youtu.be/hqE2fOyHYl8) · +Plus
- [ft.](https://youtu.be/HxtMh-MpRog) · FUNKIST
- [Glitter (Starving Trancer Remix)](https://youtu.be/RQM8DUObK3o) · Another Infinity feat. Mayumi Morinaga
- [Gomen ne, Watashi.](https://youtu.be/GoNE6dqBJf8) · Shiho Nanba
- [Hajimari no Sora](https://youtu.be/nk_4c5SQ2KA) · +Plus
- [HOLY SHINE](https://youtu.be/OOzxSQv2MDc) · Daisy×Daisy
- [I Wish](https://youtu.be/Lc_8WnHEtYM) · Milky Bunny
- [Kanpeki Gu~no ne](https://youtu.be/ao-TGl_sQ5k) · Watarirouka Hashiritai
- [Kimi ga Iru kara](https://youtu.be/npE8RBnBsAk) · Mikuni Shimokawa
- [Kimi ga Kureta Mono](https://youtu.be/PXE9kXWxYAg) · Shizuka Kudo
- [Kimi no Mirai](https://youtu.be/dCt0KiPeuAc) · ROOT FIVE
- [Kimi to Kare to Boku to Kanojo to](https://youtu.be/NsajLFU8NBw) · BREATHE
- [Kokoro no Kagi](https://youtu.be/qN4JCrLeAgs) · May J.
- [Kono Te Nobashite](https://youtu.be/XDLi5u4zs1Q) · Hi-Fi CAMP
- [Landscape](https://youtu.be/PJVGN7hGMts) · SOLIDEMO
- [MASAYUME CHASING](https://youtu.be/K2ucNVlMeUk) · BoA
- [MORE THAN LiKE](https://youtu.be/cOWgk37U_1A) · BiSH
- [Mysterious Magic](https://youtu.be/muoh0HS1kd4) · Do As Infinity
- [NEVER-END TALE](https://youtu.be/dhOw6itGVk4) · Tatsuyuki Kobayashi & Konomi Suzuki
- [Never ever](https://youtu.be/_S5oxzbpq0g) · TOKYO GIRLS' STYLE
- [NO-LIMIT](https://youtu.be/Fs98ox_yQD4) · Osaka☆Syunkasyuto
- [Pierce](https://youtu.be/enrhtQ0GHgw) · EMPiRE
- [power of the dream](https://youtu.be/WeNfI9Giqk0) · lol
- [R.P.G. ~Rockin' Playing Game](https://youtu.be/RH-DLYzG2lo) · SuG
- [Snow Fairy](https://youtu.be/L57WhDlai9s) · FUNKIST
- [Story](https://youtu.be/wKX3FKU5Wy0) · Da-iCE
- [STRIKE BACK](https://youtu.be/843CY72yGBw) · BACK-ON
- [Tenohira](https://youtu.be/IwxKUcUoMKI) · HERO
- [The Rock City Boy](https://youtu.be/xxE0blTkhxI) · JAMIL
- [ties](https://youtu.be/_3xlWrtvLUw) · Emi Noda
- [Tomo yo Koko de Sayonara da](https://youtu.be/hUyNMo-ir9I) · Boku ga Mitakatta Aozora
- [Tsuioku Merry-Go-Round](https://youtu.be/w4X8cYeakPM) · onelifecrew
- [WHAT YOU ARE](https://youtu.be/Rm-yYvsTH4Y) · POLKA DOTS
- [YELL~Kagayaku Tame no Mono~](https://youtu.be/PNbqEGwaehE) · Sata Andagi
- [Zutto Kitto](https://youtu.be/D9R7cZyuxCY) · Aya Hirano

### Farming Life in Another World

- [Feel the winds](https://youtu.be/upRt9_dvixQ) · Hizuki Yui
- [Flower Ring](https://youtu.be/0Fk7ca1eSvc) · Shino Shimoji & Aya Suzaki
- [It's a beautiful story](https://youtu.be/b2QBybDEW9I) · Shino Shimoji & Aya Suzaki
- [Sunny Steps](https://youtu.be/kkdu3tyUFK0) · Hizuki Yui

### Fate/Apocrypha

- [ASH](https://youtu.be/GhSf0HQ-XvA) · LiSA
- [Désir](https://youtu.be/G3p5vN-Hsj4) · GARNiDELiA
- [Eiyuu Unmei no Uta](https://youtu.be/XZa9bPs9UYs) · EGOIST
- [KOE](https://youtu.be/qUD-gBP5RX8) · ASCA

### Fate/Extra Last Encore

- [Bright Burning Shout](https://youtu.be/Teb_7bSNwI0) · Takanori Nishikawa
- [Tsuki to Hanataba](https://youtu.be/cSWno_ECHCg) · Sayuri

### Fate/Grand Order Absolute Demonic Front: Babylonia

- [Hoshi ga Furu Yume](https://youtu.be/iIpkOs1ZA6I) · Eir Aoi
- [Phantom Joke](https://youtu.be/TM2RHzXONCI) · UNISON SQUARE GARDEN
- [Prover](https://youtu.be/_5UcnQueFaE) · milet
- [Tell me](https://youtu.be/Ge_YTVsefO8) · milet

### Fate/Grand Order: First Order

- [Shikisai](https://youtu.be/YqgculuTh2I) · Maaya Sakamoto

### Fate/Grand Order The Movie: Divine Realm of the Round Table - Camelot

- [Dokuhaku](https://youtu.be/vDZkVDeTlX0) · Maaya Sakamoto
- [Toumei](https://youtu.be/gpgPV0gVxRE) · Mamoru Miyano

### Fate/kaleid liner Prisma☆Illya

- [Asterism](https://youtu.be/fjRiKqP8vHc) · ChouCho
- [cuddle](https://youtu.be/lhkdmQDkxuI) · ChouCho
- [kaleidoscope](https://youtu.be/-EbdeXPhi6o) · ChouCho
- [moving soul](https://youtu.be/rwj7GVmMkh0) · Minami Kuribayashi
- [Prism Sympathy](https://youtu.be/UinfsTMOGW0) · StylipS
- [starlog](https://youtu.be/CGz2I_5ikI4) · ChouCho
- [Tsunagu Kizuna Tsutsumu Kodoku](https://youtu.be/L2wEPkBOj1Y) · StylipS
- [TWO BY TWO](https://youtu.be/0otZ6ETm4dw) · Yumeha Kouda
- [Usubeni no Tsuki](https://youtu.be/iCM59nQOzfM) · ChouCho
- [Wishing diary](https://youtu.be/88dN4MuAqMI) · Yumeha Kouda
- [Wonder Stella](https://youtu.be/yvmegySOZIM) · fhána

### Fate/stay night

- [Anata ga Ita Mori](https://youtu.be/GAse-KEf-Bg) · Jyukai
- [believe](https://youtu.be/BeC2gos88CI) · Kalafina
- [Brave Shine](https://youtu.be/hvVN2i6o4A4) · Aimer
- [disillusion](https://youtu.be/FoAtSdLv5bU) · Sachi Tainaka
- [Hana no Uta](https://youtu.be/JR8F-Eov418) · Aimer
- [Haru wa Yuku](https://youtu.be/aYhHGEcbRYU) · Aimer
- [Hikari](https://youtu.be/Y1jNl8UYg8o) · Jyukai
- [I beg you](https://youtu.be/_aJgYCANh_o) · Aimer
- [ideal white](https://youtu.be/woKb_TbTrEo) · Mashiro Ayano
- [Kimi to no Ashita](https://youtu.be/RctVv7_4hpM) · Sachi Tainaka
- [Kirameku Namida wa Hoshi ni](https://youtu.be/V6G0Uek1Za0) · Sachi Tainaka
- [ring your bell](https://youtu.be/KGYFyQengfA) · Kalafina
- [THIS ILLUSION](https://youtu.be/UqjqRMPwN-k) · LiSA
- [Voice ~Tadoritsuku Basho~](https://youtu.be/TmXaO8_PLMU) · Sachi Tainaka

### Fate/strange Fake

- [BELONG](https://youtu.be/B0umNw5HclA) · SawanoHiroyuki\[nZk\]:Yosh
- [FAKEit](https://youtu.be/Urcnqat6P0s) · SawanoHiroyuki\[nZk\]:Laco
- [PROVANT](https://youtu.be/gGEO2mQXmto) · SawanoHiroyuki\[nZk\]:Jean-Ken Johnny & TAKUMA

### Fate Zero

- [oath sign](https://youtu.be/mUDhgvxYXGc) · LiSA
- [to the beginning](https://youtu.be/2psgnTAVz0E) · Kalafina

### Fate/Zero

- [Manten](https://youtu.be/VYNvIQrtSsU) · Kalafina
- [MEMORIA](https://youtu.be/DnADRbDAZBI) · Eir Aoi
- [Sora wa Takaku Kaze wa Utau](https://youtu.be/jbpU7O-Xv98) · Luna Haruna

### Fena: Pirate Princess

- [Saihate](https://youtu.be/RuNjp0jREOU) · Minori Suzuki
- [Umi to Shinju](https://youtu.be/M1zeI98AYSk) · JUNNA

### Fighting Spirit

- [Inner Light](https://youtu.be/OBvnS39pC0A) · Shocking Lemon

### Final Fantasy VII: Advent Children

- [CALLING](https://youtu.be/5n8Jm_DDBU4) · Kyosuke Himuro

### Fire Force

- [Desire](https://youtu.be/4k918MibuSs) · PELICAN FANCLUB
- [ID](https://youtu.be/CGOJ_atAmjs) · CIDERGIRL
- [Ignis](https://youtu.be/90FjEhSwHUg) · Takanori Nishikawa
- [インフェルノ](https://youtu.be/wNjvuRZtQeI) · Mrs. GREEN APPLE
- [MAYDAY](https://youtu.be/-MRaEwgpmEo) · coldrain
- [Nounai](https://youtu.be/Ab7pXQBm7w4) · Lenny code fiction
- [SPARK-AGAIN](https://youtu.be/lTQDa_t6x4s) · Aimer
- [Speak of the Devil](https://youtu.be/gnKcGTVW-NA) · Survive Said The Prophet feat. Masato from coldrain
- [Torch of Liberty](https://youtu.be/ZL2gAuU4Fmo) · KANA-BOON
- [Tsuyobi](https://youtu.be/xjR0YBx8te4) · Ziyoou-vachi
- [veil](https://youtu.be/xj-4fxPo2JQ) · Keina Suda

### Fireworks

- [Forever Friends](https://youtu.be/kph4V--WCBY) · DAOKO
- [Uchiage Hanabi](https://youtu.be/KKP-mgYhjjY) · DAOKO x Kenshi Yonezu
- [Uchiage Hanabi](https://youtu.be/yuTesDwv6uA) · DAOKO×Kenshi Yonezu

### First Love Monster

- [Innocent](https://youtu.be/327RmX669_0) · Shouta Aoi

### Fishing Ball

- [Sora mo Toberu Hazu](https://youtu.be/6M812oYkVOA) · Sayonara Ponytail
- [Tsurezure Monochrome](https://youtu.be/3kXJ-yE_qGM) · Fujifabric

### Fist of the North Star

- [Ai o Torimodose!!](https://youtu.be/xSpSPs7Eqx8) · Crystal King
- [DRY YOUR TEARS](https://youtu.be/PUrkxADxMag) · KODOMO BAND
- [SILENT SURVIVOR](https://youtu.be/EwTZwtGnc-c) · KODOMO BAND

### Flavors of Youth

- [WALK](https://youtu.be/xZMFEcHg-08) · VK Blanka

### FLCL

- [Fool on the planet (Fool on cool version)](https://youtu.be/mdVXUWZum50) · the pillows
- [Freebee Honey (Fool on cool version)](https://youtu.be/19LK1ITCjjw) · the pillows
- [I think I can (Fool on cool version)](https://youtu.be/mC6xr8R_ltU) · the pillows
- [LAST DINOSAUR (Fool on cool version)](https://youtu.be/g3N1uCHyKPA) · the pillows
- [LITTLE BUSTERS (Fool on cool version)](https://youtu.be/gwd_WJ7PBa4) · the pillows
- [My Foot (Fool on cool version)](https://youtu.be/rvJ3J1ZUeuo) · the pillows
- [Nobaranai Taiyou (Fool on cool version)](https://youtu.be/ljbsn7qpUY8) · the pillows
- [Ride on shooting star](https://youtu.be/9cC8Q8RAEso) · the pillows
- [Shiroi Natsu to Midori no Jitensha Akai Kami to Kuroi Guitar (Fool on cool version)](https://youtu.be/BRQczKo9Ks4) · the pillows
- [Spiky Seeds](https://youtu.be/i27r9nIkr5s) · the pillows
- [Star overhead](https://youtu.be/CMxCmmHkyCE) · the pillows
- [Tenshi Mitai ni Kimi wa Tatteta (Fool on cool version)](https://youtu.be/tV3_OemGfKU) · the pillows
- [Thank you, my twilight (Fool on cool version)](https://youtu.be/sEVTw66txkE) · the pillows
- [THE THIRD EYE (Fool on cool version)](https://youtu.be/nCosaOgmF2o) · the pillows

### Flip Flappers

- [find the wind](https://youtu.be/C3cvqZNWB9w) · ZAQ
- [Serendipity](https://youtu.be/Q-nVG75XPN0) · ZAQ

### Flower and Asura

- [Jibun Kakumei](https://youtu.be/_ZQhYq5nxzo) · SHISHAMO
- [Rourou](https://youtu.be/Z0tIKwKOWC0) · Satou.

### Flowers of Evil

- [Hana](https://youtu.be/hFE8YLQYtRw) · ASA-CHANG & Junray

### Fluffy Paradise

- [Cotton Days](https://youtu.be/k7HbkMpm0ZQ) · Sizuk feat. Kotoha
- [Fuwafuwa party Tsurarete happy](https://youtu.be/VvaqjbhOtDM) · harmoe

### Flying Witch

- [Shanranran](https://youtu.be/m7mpydGGxJ8) · miwa feat.96neko

### Food for the Soul

- [Misoshiru to Butter](https://youtu.be/Yla-kQ8_IEg) · Reira Ushio

### Food Wars

- [Atria](https://youtu.be/fw6blHWyAUo) · Fo'xTails
- [BRAVER](https://youtu.be/WHBFpKQVSOg) · ZAQ
- [Chronos](https://youtu.be/eyRf1mR9kws) · STEREO DIVE FOUNDATION
- [Crossing Road](https://youtu.be/tdsl57qreHg) · Mai Fuchigami
- [Emblem](https://youtu.be/0VVIfT7saY8) · nano.RIPE
- [Kibou no Uta](https://youtu.be/3NOMJ5CEeLo) · Ultra Tower
- [Kyokyo Jitsujitsu](https://youtu.be/hV5RhRMHqQI) · nano.RIPE
- [Last Chapter](https://youtu.be/-KgXyZGQ1Ho) · nano.RIPE
- [Rising Rainbow](https://youtu.be/8XAXdlrKTRE) · Misokkasu
- [ROUGH DIAMONDS](https://youtu.be/FRDZdHupDvM) · SCREEN mode
- [Snow Drop](https://youtu.be/crslA5StNHs) · nano.RIPE
- [Spice](https://youtu.be/kCv3LcmD8e0) · Tokyo Karan Koron
- [Symbol](https://youtu.be/y3xJbilbhR8) · Luck Life

### Forest of Piano

- [Kaeru Basho ga Aru to Iu Koto](https://youtu.be/OjXjPF0ze84) · Aoi Yuki

### Fragtime

- [fragile](https://youtu.be/WsX1ChfHqgg) · Miku Ito & Yume Miyamoto

### Free! Dive to the Future

- [GOLD EVOLUTION](https://youtu.be/3oqK7nY9m0k) · STYLE FIVE
- [Heading to Over](https://youtu.be/AkBo0XluhXE) · OLDCODEX

### Free! Eternal Summer

- [Dried Up Youthful Fame](https://youtu.be/hFBQfMFaTvQ) · OLDCODEX
- [FUTURE FISH](https://youtu.be/tjSxz8U8_R8) · STYLE FIVE

### Free!: Iwatobi Swim Club

- [EVER BLUE](https://youtu.be/nhf3yFffHso) · STYLE FIVE
- [Rage on](https://youtu.be/phnPPJe00nk) · OLDCODEX
- [SPLASH FREE](https://youtu.be/JcBqTp0icE0) · STYLE FIVE

### Free!: Take Your Marks

- [FREE-STYLE SPIRIT](https://youtu.be/MTpUh1Sprg4) · STYLE FIVE
- [RISING FREE](https://youtu.be/cgs5cdLuSrU) · STYLE FIVE

### Free! The Final Stroke

- [This Fading Blue](https://youtu.be/zprpU3NjS24) · OLDCODEX

### Freezing Vibration

- [AVENGE WORLD](https://youtu.be/E9ge0NYW3gU) · Konomi Suzuki
- [Sekai wa Kizu o Dakishimeru](https://youtu.be/IkB_XgJ1NAY) · Konomi Suzuki

### Frieren

- [Anytime Anywhere](https://youtu.be/OqQAFmkrzew) · milet
- [bliss](https://youtu.be/xqAJprQyTRU) · milet
- [晴る](https://youtu.be/PXkHAlskFAM) · Yorushika
- [lulu.](https://youtu.be/_fqWx6sy9K4) · Mrs. GREEN APPLE
- [The Story of Us](https://youtu.be/eDpiKwdf-wQ) · milet
- [Trace](https://youtu.be/zndGiDC2aTQ) · milet
- [Yuusha](https://youtu.be/M4-XU0a2hf0) · YOASOBI

### From Bureaucrat to Villainess: Dad's Been Reincarnated!

- [Choose!!!](https://youtu.be/1lqe8eU48HI) · CIDERGIRL

### From Old Country Bumpkin to Master Swordsman

- [Alright!!!](https://youtu.be/234SJr_w76Y) · FLOW
- [HEROES](https://youtu.be/2VMu-PYdjtE) · Takanori Nishikawa
- [Kurenai no Ha](https://youtu.be/HNUqdDpTS5U) · UNICORN

### From Overshadowed to Overpowered: Second Reincarnation of a Talentless Sage

- [+ENCOUNT](https://youtu.be/pmy0Ir-E9wU) · FLOW
- [Shoukei](https://youtu.be/dSqEkCMJVkc) · TrySail

### From the New World

- [Yuki ni Saku Hana](https://youtu.be/SDv-emUuTgQ) · Kana Hanazawa

### From Up On Poppy Hill

- [Ue o Muite Arukou](https://youtu.be/YNfZS86PPBs) · Kyu Sakamoto

### Fruits Basket

- [ad meliora](https://youtu.be/dqGdFZwGetQ) · THE CHARM PARK
- [Again](https://youtu.be/-T1m089pABo) · Beverly
- [Chiisana Inori](https://youtu.be/cDM0Y5dNRtA) · Ritsuko Okazaki
- [Chime](https://youtu.be/oQ01PgAWhCI) · Ai Otsuka
- [Eden](https://youtu.be/-KXua6d6PFE) · MONKEY MAJIK
- [For Fruits Basket](https://youtu.be/1A4atRcKSO0) · Ritsuko Okazaki
- [Haru Urara](https://youtu.be/3FKqAbb2X9c) · GENIC
- [HOME](https://youtu.be/xJtQmCoko_s) · Asako Toki
- [Lucky Ending](https://youtu.be/lCU2VffZVms) · VK Blanka
- [Niji to Kite](https://youtu.be/GLPGXYskVeE) · ohashiTrio
- [One Step Closer](https://youtu.be/IYpwAaI8IVk) · INTERSECTION
- [Pleasure](https://youtu.be/FnTrR-V47CQ) · WARPs UP
- [Prism](https://youtu.be/FvdL0XQrlzk) · AmPm feat. Miyuna

### Full Clearing Another World under a Goddess with Zero Believers

- [Fall in Dream](https://youtu.be/OxsEdXVxtT8) · Suupeas
- [Mirai no Ashiato](https://youtu.be/-t6283txrNk) · 310

### Full Dive: This Ultimate Next-Gen Full Dive RPG Is Even Shittier than Real Life!

- [ANSWER](https://youtu.be/eHdWwEGaEw0) · Mayu Maeshima

### Full Metal Panic!

- [Even...if](https://youtu.be/0GUfUn6_ZPg) · Tamaru Yamada
- [Even...if (English Ver.)](https://youtu.be/popvnGaIPo8) · Tamaru Yamada
- [Karenai Hana](https://youtu.be/HKOy3b5ZSVQ) · Mikuni Shimokawa
- [Kimi ni Fuku Kaze](https://youtu.be/iPkuvrQaJQg) · Mikuni Shimokawa
- [Minamikaze](https://youtu.be/f8Nv-5wIlbg) · Mikuni Shimokawa
- [Mou Ichido Kimi ni Aitai](https://youtu.be/EYNppIfxDv4) · Mikuni Shimokawa
- [Remained dream](https://youtu.be/cMvXrGHwxQo) · Minori Chihara
- [Sore ga, Ai Deshou](https://youtu.be/TMoOdbjcjGU) · Mikuni Shimokawa
- [tomorrow](https://youtu.be/3O34JnA_C_4) · Mikuni Shimokawa
- [yes (English Ver.)](https://youtu.be/TIrDyCydWRs) · Tamaru Yamada

### Full Moon o Sagashite

- [ETERNAL SNOW](https://youtu.be/Zq7FI7IttfA) · Changin' My Life
- [Love Chronicle](https://youtu.be/XdHPFLTaXxg) · Changin' My Life
- [Myself](https://youtu.be/7YTbu8aLKcY) · Changin' My Life
- [New Future](https://youtu.be/fwxN4m_n6g8) · Changin' My Life

### Fullmetal Alchemist

- [Again](https://youtu.be/0NJCpJZ19n8) · YUI
- [Chasing hearts](https://youtu.be/xoKCts8FBcs) · miwa
- [GOOD LUCK MY WAY](https://youtu.be/LKhLuoLZFXE) · L'Arc~en~Ciel
- [Hologram](https://youtu.be/o71vyLnNtBo) · NICO Touches the Walls
- [I Will](https://youtu.be/vxokhP6NmqI) · Sowelu
- [Kesenai Tsumi](https://youtu.be/8y6IglGWAjY) · Nana Kitade
- [LET IT OUT](https://youtu.be/D1Cx8Zr3tfg) · Miho Fukuhara
- [Link](https://youtu.be/SnyvNXUP1f4) · L'Arc~en~Ciel
- [LOST HEAVEN](https://youtu.be/i4ncHQtJDrc) · L'Arc~en~Ciel
- [Melissa](https://youtu.be/aPWqr60gycI) · Porno Graffitti
- [Motherland](https://youtu.be/-juFhvsJTHM) · Crystal Kay
- [Period](https://youtu.be/5pygtYG9CL0) · CHEMISTRY
- [Rain](https://youtu.be/ODk1GyYsDv4) · SID
- [RAY OF LIGHT](https://youtu.be/WAPxG8CFuO4) · Shoko Nakagawa
- [Ready Steady Go](https://youtu.be/8gE7LxbxvZY) · L'Arc-en-Ciel
- [Rewrite](https://youtu.be/G3_8jgVceBs) · ASIAN KUNG-FU GENERATION
- [Shunkan Sentimental](https://youtu.be/2kXLZ9_GwIc) · SCANDAL
- [Tobira no Mukou e](https://youtu.be/nkKl_PBFEqY) · YeLLOW Generation
- [Tsunaida Te](https://youtu.be/zagLwBWXH4s) · Lil'B
- [Uso](https://youtu.be/8OZpBLAULNI) · SID

### Fuuka

- [Climber's High!](https://youtu.be/OjeX5FbVX0k) · Manami Numakura
- [Fair wind](https://youtu.be/QiqVPtRXRWY) · Lynn
- [Watashi no Sekai](https://youtu.be/2sdaB1OYLIg) · Megumi Nakajima
- [Yuki Hanabi](https://youtu.be/KRajpEWjYuQ) · Saori Hayami

### Fuuto PI

- [Tsumi to Batsu to Angura](https://youtu.be/VZXXz8BzI58) · Mitsuru Matsuoka

## G

### Ga-Rei-Zero

- [Paradise Lost](https://youtu.be/EHzfXqakRqg) · Minori Chihara

### Gachiakuta

- [Ban](https://youtu.be/hqSsFYO4WGA) · karanoah
- [HUGs](https://youtu.be/qgDaO_gz4MI) · Paledusk
- [LET'S JUST CRASH](https://youtu.be/lrO1TomWQTw) · Mori Calliope
- [Tomoshibi](https://youtu.be/kUD0v9wWpcw) · DUSTCELL

### Gals Can't Be Kind to Otaku!?

- [HIDE AND SEEK](https://youtu.be/5TG_4h29VIg) · i-dle
- [Isshou Nakako](https://youtu.be/r9CjsIxwY24) · sunsoogirl

### Gamers!

- [Fight on!](https://youtu.be/-_PO5ADQwxw) · Luce Twinkle Wink☆
- [Koi no prologue\*](https://youtu.be/FRAW41j8M9c) · Luce Twinkle Wink☆

### Gangsta.

- [Renegade](https://youtu.be/mc5epckyC5k) · STEREO DIVE FOUNDATION
- [Yoru no Kuni](https://youtu.be/5HMA_VnZ1dk) · Annabel

### Gankutsuou: The Count of Monte Cristo

- [You Won't see me coming](https://youtu.be/zjnNX1wOclU) · Jean-Jacques Burnel

### Gantz

- [Last Kiss](https://youtu.be/O37oBYgweds) · BONNIE PINK
- [Ningen Video](https://youtu.be/XrZJDjMumbA) · Dresscodes
- [Super Shooter](https://youtu.be/acGqQn9rk0U) · RIP SLYME

### Gargantia on the Verdurous Planet

- [Kono Sekai wa Bokura o Matteita](https://youtu.be/YIPVQPa_rs4) · Minori Chihara
- [Sora to Kimi no Message](https://youtu.be/sefCtCaXS0A) · ChouCho

### Garo the Animation

- [B.B.](https://youtu.be/H0YCzP6awsk) · JAM Project
- [FOCUS](https://youtu.be/iVk3U0NEedA) · Showtaro Morikubo

### Gatchaman Crowds

- [Crowds](https://youtu.be/otnUeyLs_3c) · WHITE ASH

### Gate

- [GATE II~Sekai o Koete~](https://youtu.be/zvx76J2x3DM) · KISIDA KYODAN & THE AKEBOSI ROCKETS
- [GATE~Sore wa Akatsuki no You ni~](https://youtu.be/JX5vgvcQLQk) · KISIDA KYODAN & THE AKEBOSI ROCKETS

### Gekijouban Jujutsu Kaisen 0

- [Greatest Strength](https://youtu.be/fyRaPGJJLwc) · Toft Willingham, Chez, Jessica Gelinas
- [The Real You](https://youtu.be/EBTqkqPCtbs) · Toft Willingham

### Gekijouban Non Non Biyori Vacation

- [Ao no Rakugaki](https://youtu.be/Ez33YZOIrXs) · nano.RIPE

### Gekijouban Psycho-Pass: Providence

- [Alexithymia Spare](https://youtu.be/FWFhQpUYstw) · Ling tosite sigure

### Gekijouban Spy × Family: Code: White

- [Hikari no Ato](https://youtu.be/0izDjaaBa-A) · Gen Hoshino
- [SOULSOUP](https://youtu.be/7PIgSFJWM6s) · Official HIGE DANdism

### GetBackers

- [Bara-iro no Sekai](https://youtu.be/iXI3dV0B9Pw) · PIERROT
- [CHANGIN'](https://youtu.be/Y0MfXV2bgVE) · NONA REEVES feat. YOU THE ROCK★
- [Ichibyou no Refrain](https://youtu.be/fP-HBknjFqw) · Otoha
- [Mr.déjà vu](https://youtu.be/PN4GVErMCwU) · naja

### Ghost Hound

- [Call My Name ~Kazenari no Oka~](https://youtu.be/N5VEp8MA8og) · Yucca

### Ghost in the Shell 2: Innocence

- [Follow Me](https://youtu.be/hIumlIZrUaE) · Kimiko Itou
- [Kugutsuuta\_Ura Mite Chiru](https://youtu.be/up3fzJjIsU0) · Nishida Kazue Shachuu

### Ghost in the Shell: Stand Alone Complex

- [Christmas in the Silent Forest](https://youtu.be/wn9de4nO1RE) · Ilaria Graziano
- [GET9](https://youtu.be/V4XN_C3bXd8) · jillmax
- [I do](https://youtu.be/YskAjKsA7GA) · Ilaria Graziano
- [lithium flower](https://youtu.be/Wolcpa9s6NU) · Scott Matthew
- [living inside the shell](https://youtu.be/zuo0YOiPPlk) · Steve Conte
- [player](https://youtu.be/dkIYkpsTkGY) · Origa with Heartsdales
- [replica](https://youtu.be/vrofHQT7Cdw) · Ilaria Graziano
- [rise](https://youtu.be/uBNwX-z6B5o) · Origa

### Ghost Stories

- [sexy sexy,](https://youtu.be/9LfXBsKvCb8) · CASCADE

### Gintama

- [Anata MAGIC](https://youtu.be/YLK0DQWOYsA) · monobright
- [Asa ANSWER](https://youtu.be/AlGK3DiQ24w) · PENGIN
- [Bakuchi Dancer](https://youtu.be/Mzhmjq9VwJU) · DOES
- [Boku-tachi no Kisetsu](https://youtu.be/RTG3JPhPVg8) · DOES
- [Candy Line](https://youtu.be/upmlpt3nXCs) · Hitomi Takahashi
- [Donten](https://youtu.be/_aSqhkzHtpE) · DOES
- [Fuusen Gum](https://youtu.be/bIWYc8clheM) · Captain Straydum
- [Genjou Destruction](https://youtu.be/I8mKdGUI_eo) · SPYAIR
- [Gin-iro no Sora](https://youtu.be/3FIL4aRi6FE) · redballoon
- [I, Ai, Ai](https://youtu.be/zKsiLU0JHxU) · ghostnote
- [IN MY LIFE](https://youtu.be/ii_ZbZV5T9o) · AZU
- [Kagayaita](https://youtu.be/Hdc4bAGnCZ8) · Shigi
- [Kanousei Girl](https://youtu.be/mM1AOHQRAqY) · Chiaki Kuriyama
- [Kasanaru Kage](https://youtu.be/qJVutKJbE8o) · Hearts Grow
- [Katoniago](https://youtu.be/x7QuAAxWObw) · FLiP
- [Kaze no Gotoku](https://youtu.be/84Dne1Cr5KA) · Joe Inoue
- [Kiseki](https://youtu.be/vdWNziN20rQ) · Snowkel
- [Kyou mo Sakura Mau Akatsuki ni](https://youtu.be/m-KB7WUVAKc) · CHiCO with HoneyWorks
- [Light Infection](https://youtu.be/2qbE3cFRxTw) · Prague
- [Mr. Raindrop](https://youtu.be/7E17eEfl77I) · amplified
- [Pray](https://youtu.be/q6rj0VSGHwg) · Tommy heavenly6
- [Sakura Mitsutsuki](https://youtu.be/ozPtL1R6mZ8) · SPYAIR
- [Sakurane](https://youtu.be/XIBzlAQf2Y0) · Piko
- [Samurai Heart](https://youtu.be/w2pqTCaieFk) · SPYAIR
- [sanagi](https://youtu.be/GCNw9tR1CK4) · POSSIBILITY
- [Sayonara no Sora](https://youtu.be/fAqpkRQHZ3A) · Qwai
- [Shura](https://youtu.be/I1VTvbGgPPQ) · DOES
- [SIGNAL](https://youtu.be/T-41IFG9Bus) · KELUN
- [Speed of flow](https://youtu.be/QOJQzzqlBNw) · THE RODEO CARBURETTOR
- [Stairway Generation](https://youtu.be/u0JzW_Or9v0) · Base Ball Bear
- [This world is yours](https://youtu.be/aP1JK8H9fn4) · Plingmin
- [Tooi Nioi](https://youtu.be/WsNCNandECs) · YO-KING
- [WAVE](https://youtu.be/WiI0r0LctBE) · Vijandeux
- [We Gotta Fight](https://youtu.be/p3AQKWlhXaM) · XY
- [Wonderful Days](https://youtu.be/zJfox_oTQUM) · ONE☆DRAFT
- [Yuki no Tsubasa](https://youtu.be/lDUP5dSc5PU) · redballoon

### Gintama'

- [Anagura](https://youtu.be/M5IAh7xdZ_U) · Kuroneko Chelsea
- [Balance Doll](https://youtu.be/Q2xsHg4FXPA) · Prague
- [Dilemma](https://youtu.be/LPH8Ts3MpYc) · ecosystem
- [Expect](https://youtu.be/2nsz9IsmpbE) · PAGE
- [Kandagawa](https://youtu.be/Ou_tjhVHksI) · Kosetsu Minami to Kaguya-hime
- [LET'S GO OUT](https://youtu.be/mLVh8T-aqxI) · AMOYAMO
- [Moonwalk](https://youtu.be/chwkeZl5j04) · MONOBRIGHT
- [Nakama](https://youtu.be/pEgdgm0HhUs) · Good Coming
- [Samurai Heart (Some Like It Hot!!)](https://youtu.be/FXppROCqu94) · SPYAIR
- [Tougenkyou Alien](https://youtu.be/OXJF1SvYeck) · serial TV drama
- [Wonderland](https://youtu.be/cq_YvgOXohg) · FLiP

### Gintama.

- [Hankou Seimei](https://youtu.be/RCsxu8-l0Hs) · Ayumikurikamaki
- [Kagerou](https://youtu.be/Zm-O4gxlZ8k) · ЯeaL
- [SILVER](https://youtu.be/gd90Ipw6HGw) · RIZE
- [VS](https://youtu.be/AP18JxCP-b0) · BLUE ENCOUNT

### Gintama°

- [Acchi Muite](https://youtu.be/NjdfjjvY_yM) · Swimy
- [Beautiful Days](https://youtu.be/TiBq9onTh2I) · OKAMOTO'S
- [Breakdown](https://youtu.be/1XvvNtGRyzc) · DOES
- [DAY×DAY](https://youtu.be/RzgLJ1jgL1k) · BLUE ENCOUNT
- [DESTINY](https://youtu.be/XGqT9OgWOTo) · NEGOTO
- [Douraku Shinjou](https://youtu.be/0jQTBwjtrdQ) · DOES
- [Glorious Days](https://youtu.be/WEoZSH_gp20) · THREE LIGHTS DOWN KINGS
- [Hikari Shoumeiron](https://youtu.be/FYyX62RMEWQ) · CHiCO with HoneyWorks
- [I Wanna Be...](https://youtu.be/AGne7i4gwZI) · SPYAIR
- [Katte ni MY SOUL](https://youtu.be/Ky0QKZJ6Dso) · DISH//
- [KNOW KNOW KNOW](https://youtu.be/k1Ey101ysL0) · DOES
- [Pride Kakumei](https://youtu.be/NLVVF2Op9Zc) · CHiCO with HoneyWorks
- [Saigo made II](https://youtu.be/0SOpTpBf4TY) · Aqua Timez
- [Wadachi](https://youtu.be/9polD1hXPh4) · SPYAIR

### Girlfriend, Girlfriend

- [Dramatic ni Koi Shitai](https://youtu.be/uNpkz5oR4ug) · Hikari Codama
- [Fuzaketenai ze](https://youtu.be/b0LaC4hRT8I) · Necry Talkie
- [Pinky Hook](https://youtu.be/E_vA4suRt90) · Momo Asakura

### Girlish Number

- [Asu e no Tochuu de](https://youtu.be/UV1WEcHlcJQ) · Gi(a)rlish Number
- [Bloom](https://youtu.be/I26gNH2p334) · Gi(a)rlish Number
- [Ima wa Mijikashi Yume Miyo Otome](https://youtu.be/EA6SSchvWFo) · Gi(a)rlish Number

### Girls Band Cry

- [Dare ni mo Narenai Watashi dakara](https://youtu.be/dJottC7FmYc) · TOGENASHI TOGEARI
- [Zattou, Bokura no Machi](https://youtu.be/MSmfAa_oSqE) · TOGENASHI TOGEARI

### Girls Beyond the Wasteland

- [WASTELANDERS](https://youtu.be/J6KClQeTEqs) · Sayaka Sasaki

### Girls Bravo: First Season

- [Koko ni Iru kara...](https://youtu.be/BvScf1W7C-0) · Miyuki Hashimoto

### Girls und Panzer

- [DreamRiser](https://youtu.be/qnMXrDLxdUw) · ChouCho
- [Enter Enter MISSION!](https://youtu.be/y3XtKIuOSf8) · Ankou Team
- [Enter Enter MISSION! Saishuushou ver.](https://youtu.be/yA6R3J991n0) · Ankou Team
- [Grand symphony](https://youtu.be/YcJz2SRlE5k) · Sayaka Sasaki
- [Never Say Goodbye](https://youtu.be/ttC4EyrQgAk) · ChouCho
- [Oira Boko Daze!](https://youtu.be/QtVJ1ZU-HeY) · Ayumi Fujimura
- [piece of youth](https://youtu.be/1Mtg2KhpSrM) · ChouCho

### Girly Air Force

- [Break the Blue!!](https://youtu.be/CelRVDXyAC0) · Run Girls, Run!
- [Colorful☆Wing](https://youtu.be/ZvQ8Gas-waM) · Yuuka Morishima, Hitomi Owada, Shiori Izawa

### Given

- [Bokura dake no Shudaika](https://youtu.be/s08iRoC_x_U) · Centimillimental
- [Fuyu no Hanashi](https://youtu.be/AYT7OtS4p74) · Centimillimental
- [Kizuato](https://youtu.be/lJkz39pDi0g) · Centimillimental
- [Marutsuke](https://youtu.be/ZzOuunm6Vow) · Given
- [Parade](https://youtu.be/WJBYVFb5E7I) · syh
- [Straight](https://youtu.be/5ONpxja5ag4) · syh
- [Super Ultra I LOVE YOU](https://youtu.be/L7ESRGhANyM) · Centimillimental
- [Umi e](https://youtu.be/4KpB_OrK2no) · syh
- [Uragawa no Sonzai](https://youtu.be/IQx36UHWi10) · Given
- [Yoru ga Akeru](https://youtu.be/_UE3NNYOAxs) · Given
- [Yuigon](https://youtu.be/dJ9JkVTCu2o) · Centimillimental

### GJ Club

- [Mousou★Koukan Nikki](https://youtu.be/iQR88OPL9IU) · Otome Shinto
- [Purely Sky ~Watashi dake no Sora~](https://youtu.be/7v7T0fK4mc4) · Chika Arakawa

### Glasslip

- [Natsu no Hi to Kimi no Koe](https://youtu.be/L8XcquD9pxU) · ChouCho
- [Toumei na Sekai](https://youtu.be/xB5vFurzUlg) · nano.RIPE

### Gleipnir

- [Altern-ate-](https://youtu.be/bRP2cd9zgX0) · H-el-ical//
- [Ame to Taieki to Nioi](https://youtu.be/HrkFQAQyFGc) · Mili

### Gnosia

- [Bake no Kawa](https://youtu.be/bO1Wat7o9oY) · MAISONdes feat. Kobo Kanaeru, Kasane Teto, Giga & TeddyLoid
- [blue sky, blue star (Anime Ver.)](https://youtu.be/zADUR0gT1CY) · Ikumi Hasegawa
- [FLOOR KILLER](https://youtu.be/m2RxinPd0gQ) · Umeda Cypher
- [Loo% Who%](https://youtu.be/_hnF2jNpQis) · Ling tosite sigure

### Go for It, Nakamura-kun!!

- [Daisuki](https://youtu.be/U_faXSqsaFk) · Yasuyuki Okamura
- [Fly-day Chinatown](https://youtu.be/hci81q8Q49Q) · Yasuha
- [Friends](https://youtu.be/nqPnxYSXIA8) · REBECCA
- [GLORY DAYS](https://youtu.be/mUlP9J5YspQ) · Senri Oe
- [Hatsukoi](https://youtu.be/xh0ogpbYxoA) · Kozo Murashita
- [Konya wa Boogie Back smooth rap](https://youtu.be/ZG7258n-NIo) · Scha Dara Parr featuring Kenji Ozawa
- [Makeru Mon ka](https://youtu.be/VKM3INS4Fc0) · BARBEE BOYS
- [Roman Hikou](https://youtu.be/4nz2zojDqSc) · KOME KOME CLUB
- [Runner](https://youtu.be/WZH3Yg5f7Vw) · BAKUFU-SLUMP
- [Sekai de Ichiban Atsui Natsu (Heisei Recording)](https://youtu.be/0BmY7FTDm9c) · PRINCESS PRINCESS
- [Shunpatsu-teki ni Koi Shiyou](https://youtu.be/lqa3rgEAQr0) · Yasuyuki Okamura・Kento Nakajima
- [WON'T BE LONG](https://youtu.be/O_m7gyKZJEs) · BUBBLEGUM BROTHERS

### Go! Go! Loser Ranger!

- [Maji de Sekai Kaechau 5-byou Mae](https://youtu.be/VMLPO3yH9M0) · ORANGE RANGE
- [Seikai wa Iranai](https://youtu.be/q4OOOfD--kM) · Akari Nanao

### Goblin Slayer

- [Gin no Kisei](https://youtu.be/EKiNTg-M9XE) · Soraru
- [Kasumi no Mukou e](https://youtu.be/64E8PogFwuc) · Yuki Nakashima
- [Rightfully](https://youtu.be/p9kRn52_nrc) · Mili
- [Static](https://youtu.be/ha4-_8xrWhU) · Mili
- [Within](https://youtu.be/urJ8Cntv8PQ) · Mili

### God Eater

- [Feed A](https://youtu.be/l9csuIWfZYE) · OLDCODEX

### Gods' Games We Play

- [I'm GAME!](https://youtu.be/eNEQCCKTV_E) · Hina Tachibana
- [NewGame](https://youtu.be/l-IQewwmI-Q) · AliA

### Godzilla Singular Point

- [Aoi](https://youtu.be/EVqyVJLsKp0) · Polkadot Stingray
- [in case...](https://youtu.be/ROTKsnyt3vU) · BiSH

### Golden Boy

- [STUDY A GO!! GO!!](https://youtu.be/mKD5Ib_5XIA) · Golden Girls

### Golden Kamuy

- [Grey](https://youtu.be/Zk_byFD2Nko) · FOMARE
- [NEVER SAY GOODBYE](https://youtu.be/OIHBpKYvnok) · ALI feat. Mummy-D
- [Reimei](https://youtu.be/fJqjPyHKsZI) · Sayuri×MY FIRST STORY
- [Subete ga Soko ni Arimasu You ni.](https://youtu.be/OQ131FX2n1A) · THE SPELLBOUND
- [The Ballad](https://youtu.be/kZEjZC-fFHM) · Ken Yokoyama
- [Tokeidai no Kane](https://youtu.be/lzRumY3MtnQ) · eastern youth
- [Winding Road](https://youtu.be/VbAal3Rp27Q) · MAN WITH A MISSION
- [Yuusetsu](https://youtu.be/8lVjAZe39u0) · THE SIXTH LIE

### Golden Time

- [Golden Time](https://youtu.be/sJuwHqm0xoc) · Yui Horie
- [Haneikyuu-teki ni Aishite yo♡](https://youtu.be/tHkhzEcb_sU) · Yui Horie
- [Sweet&Sweet CHERRY](https://youtu.be/_94nwPhPN9w) · Yui Horie
- [The♡World's♡End](https://youtu.be/gYIWQN1rIeA) · Yui Horie

### Good Bye, Dragon Life

- [Kimi to Mita Keshiki](https://youtu.be/GVdvViX9w70) · EverdreaM
- [Together Forever](https://youtu.be/301zLVvhoFs) · LUN8

### Good Luck Girl!

- [Koi Boudou](https://youtu.be/tia_5_-4HUI) · HAPPY BIRTHDAY
- [Make My Day!](https://youtu.be/gGvMZOoI6O0) · Piko

### Good Night World

- [Black Crack](https://youtu.be/hIzF21VmhR8) · Kuzuha
- [salvia](https://youtu.be/w9gbLGYOwJA) · Nornis

### Goodbye, Lara

- [Hearts Glow](https://youtu.be/zvVOMBYbrVI) · Hana Hope

### Gosick

- [Resuscitated Hope](https://youtu.be/afe7bEF9tdg) · Lisa Komine

### Gourmet Girl Graffiti

- [Shiawase ni Tsuite Watashi ga Shitteiru Itsutsu no Houhou](https://youtu.be/zWc_AJqIic8) · Maaya Sakamoto

### Granbelm

- [Negai](https://youtu.be/bRelS0g0GlE) · Uru
- [Scenery](https://youtu.be/WZ4qmaxHDuc) · Uru
- [Tsuki o Ou Mayonaka](https://youtu.be/SjKsNA0CmMA) · Eir Aoi

### Granblue Fantasy the Animation

- [GO](https://youtu.be/i2_4nVmhIVU) · BUMP OF CHICKEN
- [Sora no Parade](https://youtu.be/lge2zgTsbe0) · HARUHI

### Grand Blue Dreaming

- [Grand Blue](https://youtu.be/yGqhuP4SMaE) · Shonan no Kaze
- [Hadaka de Dotsukiai](https://youtu.be/znI3ld4OJco) · SEAMO feat. May'n
- [Hadaka no Mermaid](https://youtu.be/5XJyQNYDH3w) · MAMESHiBA NO TAiGUN
- [Natsuko](https://youtu.be/k-RYp9kKzf4) · FUNKY MONKEY BΛBY'S

### Grandpa and Grandma Turn Young Again

- [Kimi ga Ojii-chan Atashi ga Obaa-chan](https://youtu.be/g5ohZR0hMiQ) · Koresawa
- [Soitoge YO-YO!!](https://youtu.be/R5eZTd192es) · Shinichiro Miki & Mamiko Noto

### Great Pretender

- [The Great Pretender](https://youtu.be/SnIW-oOwFJs) · Freddie Mercury

### Great Teacher Onizuka

- [Driver's High](https://youtu.be/sTi-9tFG-6g) · L'Arc-en-Ciel

### Grimgar, Ashes and Illusions

- [Cultivate](https://youtu.be/L1DQFIBVDYk) · (K)NoW\_NAME:NIKIIE
- [Harvest](https://youtu.be/rUXu8rgqHKQ) · (K)NoW\_NAME:NIKIIE
- [Knew day](https://youtu.be/sO4DEqVzlD4) · (K)NoW\_NAME:Ayaka Tachibana

### Grimoire of Zero

- [Hajimari no Shirushi](https://youtu.be/oBFBKfbkYs4) · Chima

### Grisaia: Phantom Trigger the Animation

- [Gensou no Rondo](https://youtu.be/2WA-ejcguuU) · Maon Kurosaki
- [Sayonara no Wakusei](https://youtu.be/7m3acJy3q_M) · Yoshino Nanjo

### Ground Control to Psychoelectric Girl

- [Os-Uchuujin](https://youtu.be/RbVHTZ6nBWk) · Erio o Kamattechan

### GTO: The Animation

- [Hitori no Yoru](https://youtu.be/QejLRv5dGZ4) · Porno Graffitti
- [Last Piece](https://youtu.be/kzIhh1MeLGw) · Kirari
- [Shizuku](https://youtu.be/dlodmmh4XIE) · Miwako Okuda

### Guilty Crown

- [Departures](https://youtu.be/29Nk3dnMUCA) · EGOIST
- [Euterpe](https://youtu.be/dvXRX5RJiIo) · EGOIST
- [Kokuhaku](https://youtu.be/1qng5pef8PA) · supercell
- [My Dearest](https://youtu.be/WmZQFfypvhg) · supercell
- [Planetes](https://youtu.be/TsuHacswhHk) · EGOIST
- [The Everlasting Guilty Crown](https://youtu.be/-p0IjnBhG10) · EGOIST

### Gunbuster

- [Active Heart](https://youtu.be/XnMMv5izByQ) · Noriko Sakai
- [Try Again...!](https://youtu.be/0heXyjeg2nc) · Noriko Sakai

### Gundam Unicorn

- [StarRingChild](https://youtu.be/pzwkfKqBhhM) · Aimer

### Gundam Witch from Mercury

- [slash](https://youtu.be/L6kuyouYMHA) · yama
- [The Blessing](https://youtu.be/7QrZUhiTK8s) · YOASOBI

### Gungrave

- [Akane-iro ga Moeru Toki](https://youtu.be/ZyB1V3flyCA) · Scoobie Do

### Gunslinger Girl

- [The Light Before We Land](https://youtu.be/Hg0k18F2Fkg) · The Delgados

### Gurren Lagann

- [happily ever after](https://youtu.be/Kq_plVrBPx4) · Shoko Nakagawa
- [Minna no Peace](https://youtu.be/lN7-Z0PQO28) · Afromania
- [Namida no Tane, Egao no Hana](https://youtu.be/-DGVVHlQm7I) · Shoko Nakagawa
- [Sorairo Days](https://youtu.be/svO1L1uIxjM) · Shoko Nakagawa
- [Tsuzuku Sekai](https://youtu.be/PM35Dkbo3Kw) · Shoko Nakagawa
- [UNDERGROUND](https://youtu.be/MlNpe2FxJXw) · HIGH VOLTAGE

### Gushing Over Magical Girls

- [My dream girls](https://youtu.be/sqfH-pkoPA0) · NACHERRY

## H

### .hack//Sign

- [Yasashii Yoake](https://youtu.be/Vs4VfomlHM8) · See-Saw

### Haibara's Teenage New Game+

- [Fly Again!!](https://youtu.be/J4yHBFnyHpE) · Ami Maeshima

### Haikyu

- [Ah Yeah!!](https://youtu.be/LE8hCXstJf8) · Sukima Switch
- [Fly High!!](https://youtu.be/weGtT2hxFvg) · BURNOUT SYNDROMES
- [Hikari Are](https://youtu.be/7kswqhf385o) · BURNOUT SYNDROMES
- [I'm a Believer](https://youtu.be/qE2QLW_Z5uM) · SPYAIR
- [Imagination](https://youtu.be/fg8xDzOWllQ) · SPYAIR
- [Orange](https://youtu.be/fXTrlx2oByk) · SPYAIR
- [PHOENIX](https://youtu.be/uLI89gp8bk0) · BURNOUT SYNDROMES
- [Tenchi Gaeshi](https://youtu.be/hTXVU_lq6zc) · NICO Touches the Walls

### Haikyu!!

- [Climber](https://youtu.be/j3xN-tJj-W8) · Galileo Galilei
- [Hatsunetsu](https://youtu.be/_z9tXWBsCbc) · tacica
- [Hoshi o Tsukamaete](https://youtu.be/XcPDSwRTPpY) · Huwie Ishizaki
- [Kessen Spirit](https://youtu.be/AyXwQ3bZZ7c) · CHiCO with HoneyWorks
- [LEO](https://youtu.be/mJwsbGpYYcA) · tacica
- [Mashi Mashi](https://youtu.be/MxYdEpvMdmk) · NICO Touches the Walls
- [One Day](https://youtu.be/NoV8XEOjmTM) · SPYAIR
- [Toppakou](https://youtu.be/ylaAXMpXh5g) · SUPER BEAVER

### Hajime no Ippo

- [8AM](https://youtu.be/scXw_HEh1bs) · coldrain
- [Buchikome!!](https://youtu.be/Z_s1xbAJTeM) · Shikuramen
- [HEKIREKI](https://youtu.be/zm5jd79lC3k) · LAST ALLIANCE
- [Under Star](https://youtu.be/gKKki0QYP70) · SHOCKING LEMON
- [Yakan Hikou](https://youtu.be/t5670sHc4xs) · Wasureranneyo

### Hakkenden: Eight Dogs of the East

- [God FATE](https://youtu.be/hofZeHI8Wrg) · Faylan
- [String of pain](https://youtu.be/8Jqy-bd3zxY) · Tetsuya Kakihara

### Hakumei and Mikochi: Tiny Little Life in the Woods

- [urar](https://youtu.be/K5G-pgj9y6g) · Chima

### Hakuoki: Demon of the Fleeting Blossom

- [Izayoi Namida](https://youtu.be/39KisOZY_3E) · Aika Yoshioka
- [Kimi no Kioku](https://youtu.be/9MAFZJYptO8) · mao

### Hal

- [Owaranai Uta](https://youtu.be/4zQdCA1G_Kk) · Yoko Hikasa

### Hamatora

- [FLAT](https://youtu.be/5-8cxYGY5jE) · livetune adding Yuuki Ozaki (from Galileo Galilei)
- [Hikari](https://youtu.be/R1vFgq-CfYY) · Wataru Hatano

### Hanamaru Kindergarten

- [Boku no Wasuremono](https://youtu.be/zLSifW5Hd_U) · Satoshi Hino
- [Egao Narebete](https://youtu.be/yljtmwPnNVo) · Kei Shindou, Ayahi Takagaki, MAKO
- [Heart no Housoku](https://youtu.be/sUnbUuft-lE) · Shion Hirota
- [Kigurumi Wakusei](https://youtu.be/_U7WPvlhxoY) · Ayahi Takagaki
- [Kusa no Yubiwa Hana no Kanmuri](https://youtu.be/t3KiYFkK9-s) · Erino Hazuki
- [Sekai de Ichiban](https://youtu.be/vrpQ7RqRLrM) · Kei Shindou & Youko Honna

### Hanamonogatari

- [shirushi](https://youtu.be/Gj7NYQb9njs) · Marina Kawano

### Hanaori-san Still Wants to Fight in the Next Life

- [High-Maintenance Girl](https://youtu.be/m37M4Kd3czg) · Masayoshi Oishi
- [Very Good Encount](https://youtu.be/9hfUsSbBbKI) · Maaya Uchida

### Hanasaku Iroha: Blossoms for Tomorrow

- [Hana no Iro](https://youtu.be/aG1t-MvjUD4) · nano.RIPE
- [Hanasaku Iroha](https://youtu.be/TZS-pLgW37Q) · clammbon
- [Hazy](https://youtu.be/XdczBzp9rDc) · Sphere
- [High Leap](https://youtu.be/JlobBntwK68) · nano.RIPE
- [Omokage Warp](https://youtu.be/byfzJFossuo) · nano.RIPE
- [Tsukikage to Buranko](https://youtu.be/uVgT1yzaoOM) · nano.RIPE

### Hanasaku Iroha: Home Sweet Home

- [Kagefumi](https://youtu.be/HZHSCZwsVHA) · nano.RIPE

### Hanayamata

- [Hana wa Odore ya Irohaniho](https://youtu.be/b7MtfDGU2Vw) · Team "Hanayamata"
- [Hanayuki](https://youtu.be/TnJEhZudBcA) · smileY inc.

### Hand Shakers

- [One Hand Message](https://youtu.be/ta0HKrwjFAI) · OxT
- [Yumemiru Ame](https://youtu.be/Lzsz677igkk) · Akino Arai

### Handa-kun

- [The LiBERTY](https://youtu.be/Wa7XhKLHv9w) · Fo'xTails

### Hands Off: Sawaranaide Kotesashi-kun!

- [Joujou↑High Tension](https://youtu.be/fhWpK3Z48U4) · Palette Parade
- [U.K.U](https://youtu.be/SVIrUZDvFXI) · UtaGe!

### Handyman Saitou in Another World

- [Hidamari no Saido](https://youtu.be/av63OvhtmJ4) · konoco
- [kaleidoscope](https://youtu.be/Fi58ZjcEN78) · Teary Planet

### Hanebado!

- [Futari no Hane](https://youtu.be/VJXQq2gr_n0) · YURiKA
- [High Stepper (Acoustic Ver.)](https://youtu.be/Ax8C1Iq_CyY) · Yuiko Ohara

### Hanma Baki: Son of Ogre

- [Salvia](https://youtu.be/UFqJZ2VvLQw) · BE:FIRST
- [Sarracenia](https://youtu.be/R0jjXOTy-nk) · SKY-HI
- [The Beast](https://youtu.be/RnxamULDQn8) · Wagakki Band
- [Treasure Pleasure](https://youtu.be/JxVg8sETrI4) · GRANRODEO
- [Unchained World](https://youtu.be/OGZAj72VBVw) · GENERATIONS from EXILE TRIBE
- [WILDER](https://youtu.be/fQCkU56FrUk) · UPSTART
- [WILDER](https://youtu.be/p4LAl8ebIts) · UPSTART feat. Hiro (MY FIRST STORY)

### Happy Sugar Life

- [Canaria](https://youtu.be/1WOQ6ggJuAg) · ReoNa
- [One Room Sugar Life](https://youtu.be/6UGho1UN8J4) · Akari Nanao
- [SWEET HURT](https://youtu.be/tkBpACQBIdI) · ReoNa

### Haruchika: Haruta & Chika

- [Niji o Ametara](https://youtu.be/GImPGNkt1Hw) · fhána

### Haven't You Heard? I'm Sakamoto

- [Nakushita Hibi ni Sayonara](https://youtu.be/fzhXjsrhuKs) · Suneohair

### Hayate the Combat Butler!

- [Chasse](https://youtu.be/Pwu8YSgK-YU) · Kaori Utatsuki
- [Get my way!](https://youtu.be/Dm9Gx5wea2k) · Mami Kawada
- [Hayate no Gotoku!](https://youtu.be/A1uX-Uyr9dg) · KOTOKO
- [Konome Kaze](https://youtu.be/x_iIdjDg4eg) · IKU
- [Proof](https://youtu.be/-aoug3Wef_g) · MELL
- [Shichiten Hakki☆Shijou Shugi!](https://youtu.be/kqOH_2Ugy9I) · KOTOKO

### Hayate the Combat Butler!!

- [daily-daily Dream](https://youtu.be/msQBXCiWso8) · KOTOKO
- [Wonder Wind](https://youtu.be/8f0z_NA0tgs) · ELISA

### Headhunted to Another World: From Salaryman to Big Four!

- [Isekai Kyousoukyoku](https://youtu.be/PWNnJeaTgsw) · Kentaro Seino
- [TsuyoGirlfriend](https://youtu.be/WPNzvot4sKU) · otonari

### Heaven's Design Team

- [DESIGNED BY HEAVEN!](https://youtu.be/-38IcvANx5U) · Paraiso☆Shain Stars
- [Give It Up?](https://youtu.be/tW7I4Nhl8os) · 96neko

### Heaven's Lost Property

- [ff (Fortissimo)](https://youtu.be/washA8Kd5aw) · Mina
- [Yuke! Yuke! Kawaguchi Hiroshi](https://youtu.be/DDg35UIDlto) · Tatsuo Kamon

### Heaven's Memo Pad

- [Asunaro](https://youtu.be/wTgwo4sjNU8) · Kenichi Suzumura
- [Colorado Bulldog](https://youtu.be/UN5-y2cKxp4) · MR. BIG
- [Kawaru Mirai](https://youtu.be/d2UtKpZKWMM) · ChouCho

### Heavenly Delusion

- [Dare mo Kare mo Doko mo Nani mo Shiranai](https://youtu.be/Joceu42ZycA) · ASOBI Doumei
- [Dare mo Kare mo Doko mo Nani mo Shiranai (#08 Special Arrange)](https://youtu.be/KawW9QIEHaE) · ASOBI Doumei
- [innocent arrogance](https://youtu.be/Z83mEbMJ_zk) · BiSH

### Heavy Object

- [Never Gave Up](https://youtu.be/yYvKk_ciV0U) · ALL OFF
- [One More Chance!!](https://youtu.be/c_M-60wLYpQ) · ALL OFF

### Helck

- [HELP](https://youtu.be/YqfGwN9O8oc) · Aimi
- [Hikari](https://youtu.be/eRLwDYBCUQo) · KanoeRana
- [It's My Soul](https://youtu.be/2oPtFN4ygnw) · Hiroki Nanami
- [Statice](https://youtu.be/HHrWehCK9Lk) · saji

### Hell Girl

- [NightmaRe](https://youtu.be/BKxaQCeaRmw) · SNoW
- [Sakasama no Chou](https://youtu.be/OcSlkpVUGX0) · SNoW

### Hell Mode: The Hardcore Gamer Dominates in Another World with Garbage Balancing

- [Firetail](https://youtu.be/I77YeUR6lK4) · ChoQMay
- [Haku](https://youtu.be/4HZHNunyl8U) · Atarayo
- [Sanctuary](https://youtu.be/Salr_t2oNV8) · KAYA

### Hell's Paradise

- [Kamihitoe](https://youtu.be/iaW48kKjQx0) · Uru
- [Kasukana Hana](https://youtu.be/Mx4oZob-etg) · Tatsuya Kitani feat. BABYMETAL
- [PERSONAL](https://youtu.be/qfQdQGUsTBA) · Ziyoou-vachi
- [W●RK](https://youtu.be/I0Oa-4s9aZ8) · millennium parade × Ringo Sheena

### Hello, I am a Witch and my Crush Wants me to Make a Love Potion!

- [Kanawanai,](https://youtu.be/dKReM_HS3rw) · Centimillimental
- [Mada Uso ni Naranai](https://youtu.be/dgrXOD8NQt4) · Reini

### Hello!! KINMOZA!

- [Kirameki-iro Summer Rainbow](https://youtu.be/4rUJBIjNfaA) · Rhodanthe\*
- [My Best Friends](https://youtu.be/4jWVtxSAif8) · Rhodanthe\*
- [Yume-iro Parade](https://youtu.be/_DyCegVyk_Q) · Rhodanthe\*

### Hello World

- [Lost Game (Movie ver.)](https://youtu.be/aM2NapLTKbI) · Nulbarich
- [Shinsekai](https://youtu.be/xTPCeUe6SzU) · OKAMOTO'S
- [Yesterday (Movie ver.)](https://youtu.be/xtFAmapbTbY) · Official HIGE DANdism

### Hellsing

- [SCARS](https://youtu.be/t3vbj8fJ92A) · Maon Kurosaki
- [shine](https://youtu.be/v0JpJ7o47Y4) · MR. BIG

### HENNEKO: The Hentai Prince and the Stony Cat

- [Baby Sweet Berry Love](https://youtu.be/mnjxW-k5vxE) · Yui Ogura
- [Fantastic future](https://youtu.be/PkGFDvRIiyU) · Yukari Tamura

### Hensuki: Are You Willing to Fall in Love With a Pervert, as Long as She's a Cutie?

- [Daisuki.](https://youtu.be/MblzsKM3IG4) · Ayaka Ohashi
- [Mubyuu no Hana](https://youtu.be/cfHQEmRPeNk) · Mia REGINA

### Her Blue Sky

- [Akai Sweet Pea](https://youtu.be/8z4tzQZrWrA) · Seiko Matsuda
- [Aoi](https://youtu.be/B6EKkD2QugM) · Aimyon
- [Gandhara](https://youtu.be/g2cncdj_KfE) · Godiego
- [Sora no Aosa o Shiru Hito yo](https://youtu.be/OxiyIW2y1bg) · Aimyon

### Hero Without a Class: Who Even Needs Skills?

- [Kiseki Nanka Iranai](https://youtu.be/sFaYjRkDeGA) · UTAHIME DREAM All Stars
- [Reincarnation](https://youtu.be/967Mirrq6Lw) · KAYA

### Heroic Age

- [gravitation](https://youtu.be/baTQ05cdh70) · angela

### Heroine? Saint? No, I'm an All-Works Maid (And Proud of It)!

- [Hand Maid](https://youtu.be/QKkS7Jch2-M) · Shugo Nakamura
- [Madual↔Heart](https://youtu.be/c94KE78tFz8) · Yume Miyamoto & Rumi Okubo

### Heroines Run the Show

- [Julietta](https://youtu.be/ebsWLj7dHWo) · LIP×LIP

### Hi Score Girl

- [Houkago Distraction](https://youtu.be/ed-JHdQrqWQ) · Etsuko Yakushimaru
- [New Stranger](https://youtu.be/iUu6aFQmpnQ) · sora tob sakana
- [Unknown World Map](https://youtu.be/SvY9lSVvm9g) · Etsuko Yakushimaru

### Higehiro: After Being Rejected, I Shaved and Took in a High School Runaway

- [Omoide Shiritori](https://youtu.be/iUHA-G_1rC8) · DIALOGUE+
- [Plastic Smile](https://youtu.be/8VWqzFpnAGQ) · Kaori Ishihara

### High Card

- [Squad!](https://youtu.be/V7RGtCHgKuQ) · Meychan
- [Trickster](https://youtu.be/7VhQhenNqUw) · FIVE NEW OLD

### High-Rise Invasion

- [HON-NO](https://youtu.be/vJVEbU5zwoM) · EMPiRE
- [Watashi no Na wa Blue](https://youtu.be/jSWt2fk_7CE) · Have a Nice Day!

### High School DxD

- [BLESS YoUr NAME](https://youtu.be/7fRx1pqJYQk) · ChouCho
- [Gekijouron](https://youtu.be/8mihBGuIH3k) · ZAQ
- [Give Me Secret](https://youtu.be/HQEKCrsscgs) · StylipS
- [STUDY×STUDY](https://youtu.be/8HmyWJXohv0) · StylipS
- [SWITCH](https://youtu.be/QVSTtLkR7dE) · Minami

### High School Fleet

- [High Free Spirits](https://youtu.be/e63O8V287Oo) · TrySail
- [Ripple Effect](https://youtu.be/QcJZwXfrDAE) · Luna Haruna

### High School of the Dead

- [Best friends](https://youtu.be/qQDKgDJuNis) · Maon Kurosaki
- [cold bullet blues](https://youtu.be/-MuiHCuM2x8) · Maon Kurosaki
- [color me dark](https://youtu.be/OCMlcuWk31Y) · Maon Kurosaki
- [fuss fuzz](https://youtu.be/vswNH4dvjxY) · Maon Kurosaki
- [HIGHSCHOOL OF THE DEAD](https://youtu.be/8_Lim5nmkXQ) · KISIDA KYODAN & THE AKEBOSI ROCKETS
- [Hollow Men](https://youtu.be/6SOFFJD_7RY) · Maon Kurosaki
- [Houseki no Spy](https://youtu.be/8qfs8nmQ9jg) · Maon Kurosaki
- [Kimi to Taiyou ga Shinda Hi](https://youtu.be/YEFV6uDa_oI) · Maon Kurosaki
- [Memories of days gone by](https://youtu.be/idU0_bmL3F4) · Maon Kurosaki
- [Return to Destiny](https://youtu.be/QvBGmhVQ5vQ) · Maon Kurosaki
- [The Eternal Song](https://youtu.be/flEBW_9ahc0) · Maon Kurosaki
- [THE last pain](https://youtu.be/yVbUXCVl-GI) · Maon Kurosaki
- [The place of hope](https://youtu.be/aOXEwkENxZU) · Maon Kurosaki
- [Under The Honey Shine](https://youtu.be/Dis6u1qFzC8) · Maon Kurosaki

### Higurashi When They Cry

- [Analogy](https://youtu.be/DPUngxYPb1g) · Ayane
- [Fukisokusei Entropy](https://youtu.be/MlHEEcIUofY) · Ayane
- [Higurashi no Naku Koro ni](https://youtu.be/0p5nCAXhEcI) · Eiko Shimamiya
- [I believe what you said](https://youtu.be/dNxDdQw91iE) · Asaka
- [Kamisama no Syndrome](https://youtu.be/Baly3XgFxJk) · Ayane
- [Missing Promise](https://youtu.be/pZY7GdV1qV8) · Konomi Suzuki
- [why, or why not](https://youtu.be/IOKLUUGdoMQ) · Hiroyuki Oshima feat. Rekka Katagiri

### Hikaru's Go

- [Days](https://youtu.be/jo7WQK9koko) · shela
- [FANTASY](https://youtu.be/QyXSMdvyVYM) · Nana Katase
- [Get Over (Special Mix)](https://youtu.be/v5JjlzWbkNQ) · dream
- [Hitomi no Chikara](https://youtu.be/l5acsTI9-Ag) · Alisa Mizuki
- [I'll be the one](https://youtu.be/giSeMYnIDHc) · HΛL
- [MUSIC IS MY THING](https://youtu.be/FLzihZ5HP6k) · dream
- [SINCERELY~ever dream~](https://youtu.be/7N8nzTL_OrE) · dream

### Hinako Note

- [A・E・I・U・E・O・Ao!!](https://youtu.be/g-J3p7Wp__0) · Gekidan Hitotose

### Hinomaru Sumo

- [Be the NAKED](https://youtu.be/_CtP8py_Rmg) · Lead
- [FIRE GROUND](https://youtu.be/3kn1IRisdZM) · Official HIGE DANdism
- [Hiizuru Basho](https://youtu.be/c42WwuYhT00) · Omedetai Atama de Naniyori
- [Sakura Sake](https://youtu.be/wXMqQZW3G0s) · Yoshida Yamada

### Hitorijime My Hero

- [Heart Signal](https://youtu.be/7KuNJ0tt4dI) · Wataru Hatano

### Hokkaido Gals Are Super Adorable!

- [Namaramenkoi Gal](https://youtu.be/LpS6SA74inQ) · Masayoshi Oishi
- [Wayawayawaa!](https://youtu.be/jpU73Oyn3Ws) · Asaka

### Honey and Clover

- [Dramatic](https://youtu.be/vVbvjA2rHBY) · YUKI
- [Mistake](https://youtu.be/HVSu6VKmBHM) · THE BAND HAS NO NAME
- [Waltz](https://youtu.be/YqxozjjIm9k) · Suneohair

### Honey Lemon Soda

- [Magic Hour](https://youtu.be/-EHyQ99tkTw) · &TEAM
- [Wonderful World](https://youtu.be/fNHnJPR1hBE) · &TEAM

### Honobono Log

- [morning](https://youtu.be/_OiUz-PfqyA) · Ame no Parade

### Horimiya

- [Iro Kousui](https://youtu.be/pIZ_tApNslQ) · Yoh Kamiyama
- [Shiawase](https://youtu.be/1R9tY4Hmq1Q) · Omoinotake
- [URL](https://youtu.be/24Qd89cT2U4) · Ami Sakaguchi
- [Yakusoku](https://youtu.be/QZZocDOcHMo) · Friends

### Horizon in the Middle of Nowhere

- [TERMINATED](https://youtu.be/UwlDhO2vdec) · Minori Chihara

### Hortensia Saga

- [LEADER](https://youtu.be/LiKoSKsWbDU) · MY FIRST STORY

### House of Five Leaves

- [all I need is...](https://youtu.be/tfDVRVfGeRw) · Rake

### How a Realist Hero Rebuilt the Kingdom

- [HELLO HORIZON](https://youtu.be/2TkELqVhqcM) · Inori Minase
- [Kazanear](https://youtu.be/4W8ohqjVI9g) · Aimi
- [LIGHTS](https://youtu.be/RHedg3bQRG4) · Aimi
- [REAL-EYES](https://youtu.be/Qbbx3iOvNVw) · Inori Minase

### How I Attended an All-Guy's Mixer

- [Ousama Daare da](https://youtu.be/MZ2qfNiM1tg) · ASOBI Doumei

### How Not to Summon a Demon Lord

- [DeCIDE](https://youtu.be/Hu2zZcBONF0) · SUMMONERS 2+
- [Saiaku na Hi demo Anata ga Suki.](https://youtu.be/o4mCG1PljD8) · Yu Serizawa

### How Not to Summon a Demon Lord Ω

- [EVERYBODY! EVERYBODY!](https://youtu.be/O7q7YIQBVnE) · Yu Serizawa with DJ KOO & MOTSU

### How to Keep a Mummy

- [Rosetta Stone](https://youtu.be/xGtt63Mldro) · Iketeru Hearts

### Hozuki's Coolheadedness

- [Caramel Momo Jam 120%](https://youtu.be/cwvQLUas3Co) · Sumire Uesaka
- [Jigoku no Sata mo Kimi Shidai](https://youtu.be/HZkhxCtByYs) · Jigoku no Sata All Stars

### Hunter x Hunter

- [Carry On](https://youtu.be/pt083ptTa68) · Kenichi Kurosawa
- [departure!](https://youtu.be/3SqhXiimlrg) · Masatoshi Ono
- [Hunting for Your Dream](https://youtu.be/CyIoNt2m1Gw) · Galneryus
- [Hyouri Ittai](https://youtu.be/tV8zhwgiL2A) · Yuzu
- [Just Awake](https://youtu.be/5nv9mWy0prg) · Fear, and Loathing in Las Vegas
- [Nagareboshi Kirari (Yuzu Version)](https://youtu.be/YFyKUQVEmfg) · Yuzu
- [POPCORN](https://youtu.be/jOFJRZKyxw0) · Mikuni Shimokawa
- [Pray](https://youtu.be/Nw5UqEgyHds) · Wish\*
- [REASON](https://youtu.be/1eJ64vfCWdY) · Yuzu
- [Taiyou wa Yoru mo Kagayaku](https://youtu.be/ucmohl1Cvk8) · WINO

### Hybrid x Heart Magias Academy Ataraxia

- [Chi](https://youtu.be/28Db6BM9mF0) · Iori Nomizu
- [miele paradiso](https://youtu.be/7SyN5_YAnl0) · Iori Nomizu

### Hyouka

- [Yasashisa no Riyuu](https://youtu.be/_fK8sE0Ifvo) · ChouCho

### Hyperdimension Neptunia

- [Dimension tripper!!!!](https://youtu.be/eXLW5EPks20) · nao
- [Go→Love&Peace](https://youtu.be/izh1gRmRUN0) · Ayane
- [Ito](https://youtu.be/9mGM-FOTg6c) · Afilia Saga
- [Neptune☆Sagashite](https://youtu.be/WgKLjEI6b_k) · Afilia Saga

### Hypnosis Mic: Division Rap Battle - Rhyme Anima

- [Rhyme Anima's Mixtape](https://youtu.be/8wR7owtE2yE) · Division All Stars

## I

### I Became a Legend after My 10 Year-Long Last Stand

- [Soredemo Donten o Koete Yuku](https://youtu.be/ExubW5-pvzc) · sajou no hana

### I Couldn't Become a Hero, so I Reluctantly Decided to Get a Job.

- [Extra Revolution](https://youtu.be/o0BwUBTMPBY) · ZAQ
- [Sticking Places](https://youtu.be/j015DuwlABc) · Sphere

### I Got a Cheat Skill in Another World and Became Unrivaled in the Real World, Too

- [Gyakuten Geki](https://youtu.be/hNOl2Hqylns) · Tsukuyomi
- [Hachimitsu](https://youtu.be/li_YNf4Y48Y) · Shikao Suga

### I Have a Crush at Work

- [Ano ne,](https://youtu.be/EhczR91c5Ps) · Polkadot Stingray
- [Futarijime](https://youtu.be/_tE6lUt9LGo) · pachae

### I Left My A-Rank Party to Help My Former Students Reach the Dungeon Depths!

- [Enter](https://youtu.be/1FI07LIolGQ) · L.E.I.
- [MIRROR](https://youtu.be/COSNtRLqWAY) · Yuki Tanaka
- [Tapestry](https://youtu.be/uum6esXT8js) · Yuki Tanaka
- [Treasure Chest](https://youtu.be/n0WKNknFoew) · Yuki Tanaka

### I'll Become a Villainess Who Goes Down in History

- [Bad Du Du Du](https://youtu.be/okjESzAcSsU) · Liyuu
- [What's Your Name?](https://youtu.be/1NiQKqoZ1yM) · Rin Kurusu

### I'm a Noble on the Brink of Ruin, So I Might as Well Try Mastering Magic

- [JOY!!](https://youtu.be/rWK9P_NrfZM) · Miho Okasaki
- [Wonderlust!!](https://youtu.be/vdNUoVxT-Nc) · saji

### I'm Dating a Dark Summoner

- [AKUMA♰No?☆Hime♡goto](https://youtu.be/7MH8IDrIWLI) · Mao Komiya
- [Zettai Kansei♡Kisei Jijitsu](https://youtu.be/V1uAIYIpoV4) · Ringo Coisio

### I'm Getting Married to a Girl I Hate in My Class

- [Suki Kirai mo Oikoshite](https://youtu.be/RWHYNjAohqo) · Kaori Maeda
- [Suki Kirai mo Oikoshite](https://youtu.be/XMGMK-tLxVc) · Nene Hieda

### I'm Giving the Disgraced Noble Lady I Rescued a Crash Course in Naughtiness

- [Graceful World](https://youtu.be/QLBkR41h24o) · Saori Hayami
- [Ikenai Étranger](https://youtu.be/aqODDCaomOQ) · Hizuki Yui

### I'm Living with an Otaku NEET Kunoichi!?

- [Neet In Jam🍓](https://youtu.be/uIxMG5hKqDs) · REAL AKIBA BOYZ loves Shoko Nakagawa
- [NEETopia.](https://youtu.be/ZedfnPbtJ1Q) · Hinaki Yano

### I'm Quitting Heroing

- [BROKEN IDENTITY](https://youtu.be/z1efpUGxCXg) · Minori Suzuki
- [de messiah](https://youtu.be/XmcuzOA0lic) · Nao Toyama
- [Growing](https://youtu.be/lFQAI3hYiu0) · Nao Toyama

### I'm Standing on a Million Lives

- [Anti world](https://youtu.be/ZYgNbQj6OzI) · Kanako Takatsuki
- [Baddest](https://youtu.be/g8YU4VEjSyA) · Kaede Higuchi
- [Carpe Diem](https://youtu.be/Ea2qXAGa_p0) · Liyuu
- [Subversive](https://youtu.be/rwIqVMXLA6U) · Kanako Takatsuki

### I'm the Evil Lord of an Intergalactic Empire!

- [Nantonaku](https://youtu.be/qjlRjKroCzQ) · Nagi Fujisaki
- [Uchuu-teki MYSTERY](https://youtu.be/uHTcmA5tt4s) · Saishu Mirai Shoujo

### I'm the Villainess, So I'm Taming the Final Boss

- [Kyoukan Sarenakute mo Ii ja Nai](https://youtu.be/fpMY3qVNgMM) · Rie Takahashi
- [Nomic](https://youtu.be/xV6ANNcW8a0) · ACCAMER

### I Made Friends with the Second Prettiest Girl in My Class

- [Submarine Youth](https://youtu.be/0qtsQ1UeEEc) · reGretGirl
- [Zutto 1-ban ni Shite ne](https://youtu.be/0GE7-r6iq4c) · Koresawa

### I Parry Everything

- [AMBITION](https://youtu.be/jxAhY6SKcMw) · Anna Suzuki

### I Shall Survive Using Potions!

- [Love is a potion](https://youtu.be/gQpbixBVSiE) · harmoe
- [tailwind](https://youtu.be/UvKyz3TklIA) · katagiri

### I've Always Liked You

- [Byoumei Koi Wazurai](https://youtu.be/U-5zVOzDwag) · HoneyWorks feat. sana
- [Destiny~Zutto Mae kara Kimi ga Suki Deshita~](https://youtu.be/LmYTKq78d9A) · HoneyWorks meets YURiCa/Hanatan
- [Ippun Ichibyou Kimi to Boku no](https://youtu.be/Acjr179P5U8) · HoneyWorks meets Sphere
- [Koi-iro ni Sake](https://youtu.be/GLrqyzcW_dA) · CHiCO with HoneyWorks
- [Kokuhaku Yokou Renshuu](https://youtu.be/UtfhijR_3oM) · HoneyWorks feat. Haruka Tomatsu
- [Nichiyoubi no Himitsu](https://youtu.be/SWrmMYTeDGo) · HoneyWorks meets CHiCO & sana

### I've Been Killing Slimes For 300 Years And Maxed Out My Level

- [Eeny Meeny Miny Moe](https://youtu.be/-o-2iT-hDUk) · Aguri Onishi
- [Gudafuwa Everyday](https://youtu.be/rOmdJf5wJpc) · Aoi Yuki
- [So☆Lucky](https://youtu.be/ic3OGZyRA8k) · Yui Ogura
- [Viewtiful Days!](https://youtu.be/DxpAhTR6_oo) · Azumi Waki

### I've Somehow Gotten Stronger When I Improved My Farm-Related Skills

- [Growing up](https://youtu.be/Gj8hdCoMOu0) · 7ORDER
- [Rolling Soul Happy Days](https://youtu.be/9R6JjPnxUp0) · Pop Shinanaide

### I Want To Eat Your Pancreas

- [Fanfare](https://youtu.be/wH4LMevqy3s) · sumika
- [Himitsu](https://youtu.be/Vawlw-k7Xy8) · sumika
- [Shunkashuutou](https://youtu.be/KFvVslApCPc) · sumika

### I Want to End This Love Game

- [Kimi no Sei de Aishiteru](https://youtu.be/WOqPb2ZhhBI) · CHiCO with HoneyWorks
- [Little World](https://youtu.be/O90CPgt7nMA) · PompadollS

### I Want to Love You Till Your Dying Day

- [Amore](https://youtu.be/7OFnADlJvlQ) · ReoNa

### I Was Reincarnated as the 7th Prince So I Can Take My Time Perfecting My Magical Ability

- [CALLING†](https://youtu.be/XxVEDkKkwJI) · Kaede Higuchi
- [Kyunrious](https://youtu.be/mlODY0uwO50) · Kaede Higuchi
- [Meteor](https://youtu.be/cPeFTzYx1Do) · Nako Misaki

### Id: Invaded

- [Mr. Fixer](https://youtu.be/citH7jl6qmY) · Sou
- [Other Side](https://youtu.be/15FKY0uXro0) · MIYAVI

### IDOLiSH7

- [Ame](https://youtu.be/qceKhrRocyY) · MEZZO"
- [Heavenly Visitor](https://youtu.be/gQ5kNYytiJE) · TRIGGER
- [MONSTER GENERATiON](https://youtu.be/g3QGh8zSg3k) · IDOLiSH7
- [WiSH VOYAGE](https://youtu.be/A_Nxy057Lss) · IDOLiSH7

### Idoly Pride

- [Daytime Moon](https://youtu.be/D-atJq2x54g) · Tsuki no Tempest
- [IDOLY PRIDE](https://youtu.be/lm79me_S4-E) · Hoshimi Production
- [Pray for you](https://youtu.be/iC7HqecSQGU) · Hoshimi Production
- [réaliser](https://youtu.be/JbUuRaJW2oA) · TRINITYAiLE
- [Shining Days](https://youtu.be/2X9CARxOaWw) · Sunny Peace
- [song for you (Sunny Peace ver.)](https://youtu.be/orJOeM57PCw) · Sunny Peace
- [The Last Chance (Rio & Aoi ver.)](https://youtu.be/nR1bc_OUyQE) · LizNoir
- [The Sun, Moon and Stars](https://youtu.be/IRHnl_C_5dA) · Hoshimi Production

### If Her Flag Breaks

- [Cupid Review](https://youtu.be/RBWquPMNRLA) · Aoi Yuki
- [Kanojo ga Flag o Tateru Wake](https://youtu.be/2ZKhGtxqGzs) · YELL

### If It's for My Daughter, I'd Even Defeat a Demon Lord

- [Hana no Eda](https://youtu.be/480VLM1mQRE) · Kanon Takao
- [I'm with you](https://youtu.be/DlUjdm92jdI) · Kanon Takao
- [This is Yuusha, but Zannen!?](https://youtu.be/q4dpGr4HYY4) · Nobuhiko Okamoto

### Ikebukuro West Gate Park

- [after song](https://youtu.be/KWfaucgCF2c) · INNOSENT in FORMAL
- [Boukyaku no Sora (25th Anniversary Ver.)](https://youtu.be/-HqW1j4J4Xg) · Kiyoharu
- [Needle Knot](https://youtu.be/Eu1JXxMQXwg) · THE PINBALLS
- [Omou Mama](https://youtu.be/k4Vm2EnfIHA) · INNOSENT in FORMAL

### Ikki Tousen

- [Drivin' Through The Night](https://youtu.be/9KQGMkOycs0) · move
- [Let me be with you](https://youtu.be/VLe3qoA2xUw) · Shela

### Immoral Guild

- [Never the Fever!!](https://youtu.be/rXzMA8fVCSk) · Sayaka Sasaki
- [Sugar Sugar Spice](https://youtu.be/VgXQadDMCjE) · Minami Kuribayashi

### In Another World With My Smartphone

- [Another World](https://youtu.be/reazSSj6Hu4) · AOP
- [Isekai Jewelry](https://youtu.be/seRw0GGx7js) · Marika Kohno, Maaya Uchida, Yui Fukuo, Chinatsu Akasaki, Nanami Yamashita, Sumire Uesaka
- [Real Diamond](https://youtu.be/7-83GpuMBOE) · Gemstone7

### In Search of the Lost Future

- [Le jour](https://youtu.be/dm3YvttunDw) · Satomi Sato

### In/Spectre

- [Invincible Love](https://youtu.be/McgF9EXNO1c) · Mamoru Miyano
- [LAST DANCE](https://youtu.be/KFP8pn1ElTU) · Mamoru Miyano
- [Mononoke in the Fiction](https://youtu.be/I3xLuSXNJT8) · Uso to Chameleon
- [Yotogibanashi](https://youtu.be/hDCgkn-i0UQ) · KanoeRana

### In the Clear Moonlit Dusk

- [Azalea no Kaze](https://youtu.be/-VJZhZ2cMrc) · UNISON SQUARE GARDEN
- [Uruwashi](https://youtu.be/7Z4woFcxA6U) · UNISON SQUARE GARDEN

### In the Heart of Kunoichi Tsubaki

- [Highlight Highlight](https://youtu.be/jf5tMLaNd0A) · the peggies

### In the Land of Leadale

- [Hakoniwa no Koufuku](https://youtu.be/Lf-cT8BJTPk) · Azusa Tadokoro
- [Happy encount](https://youtu.be/DQpnuzHBw3s) · TRUE

### In This Corner of the World

- [Kanashikute Yarikirenai](https://youtu.be/asMGLdEe1lQ) · kotringo
- [Migite no Uta](https://youtu.be/Dk7HuhyPv0U) · kotringo

### Inari Kon Kon

- [Kyou ni Koi-iro](https://youtu.be/8GQLJwy7EHU) · May'n
- [SAVED.](https://youtu.be/XUgXQ6HHuFg) · Maaya Sakamoto

### Inazuma Eleven

- [Bokura no Goal!](https://youtu.be/gnGNW_glwes) · T-Pistonz+KMC
- [GOOD Kita!](https://youtu.be/RHW5wLrKKng) · T-Pistonz+KMC
- [HAJIKE-YO!!](https://youtu.be/47WtkmaFbA0) · Sayaka Kitahara
- [Katte Nakou ze!](https://youtu.be/Qv8Qu8T0lEY) · T-Pistonz+KMC
- [Maji de Kansha!](https://youtu.be/Bpiafemp7PA) · T-Pistonz+KMC
- [Naseba Naru no sa Nana-iro Tamago](https://youtu.be/9Hq61sz1xPM) · T-Pistonz+KMC
- [Otakebi Boy WAO!](https://youtu.be/nhipcs4DJqk) · Berryz Kobo
- [Ryuusei Boy](https://youtu.be/xaMsKq18oK4) · Berryz Kobo
- [Seishun Bus Guide](https://youtu.be/mkGBD290aEU) · Berryz Kobo
- [Tachiagariyo](https://youtu.be/VyYC49rXiSw) · T-Pistonz
- [Ten made Todoke!](https://youtu.be/u-KnJvxoMnk) · T-Pistonz+KMC
- [Tsunagariyo](https://youtu.be/_B2L2RQ-N8E) · T-Pistonz+KMC

### Inexpressive Kashiwada and Expressive Oota

- [Hyakumensou](https://youtu.be/S9cdycGW3NE) · Hashimero

### Infinite Dendrogram

- [Reverb](https://youtu.be/wP5BougJeUg) · Aya Uchida
- [Unbreakable](https://youtu.be/5fl1CyVXWiE) · Aoi Yuki

### Infinite Stratos

- [STRAIGHT JET](https://youtu.be/2oK45vJ3Jq4) · Minami Kuribayashi
- [True Blue Traveler](https://youtu.be/M9asnx95Zvc) · Minami Kuribayashi

### Initial D

- [around the world](https://youtu.be/zLq2J9T3Xqo) · move
- [Blast My Desire](https://youtu.be/fCpdanSIFtI) · move
- [Blazin' Beat](https://youtu.be/9WzibqmMY_g) · move
- [BREAK IN 2 THE NITE](https://youtu.be/wKnsyqWOZ1I) · move
- [CRAZY FOR LOVE](https://youtu.be/WK5FHDTm6LI) · DUSTY
- [Deja Vu](https://youtu.be/qrhb3mlzhfI) · Dave Rodgers
- [DOGFIGHT](https://youtu.be/VcYJFx29Ss8) · move
- [FLY TO ME & THE MOON & BLACK](https://youtu.be/rq0nUfdngm8) · THE SPIDERS FROM MARS
- [Flyleaf](https://youtu.be/lCjymkLIlic) · CLUTCHO
- [Gamble Rumble](https://youtu.be/DgoQHkduoRE) · m.o.v.e
- [IF YOU WANNA STAY](https://youtu.be/aO-Vy2YtOAE) · NORMA SHEFFIELD
- [JIRENMA](https://youtu.be/MmvHagO_ruM) · Every Little Thing
- [Kimi ga Iru](https://youtu.be/w1JKOahSLIE) · Galla
- [Kiseki no Hana](https://youtu.be/UD79b3T5vsU) · Galla
- [KISS ME GOODBYE](https://youtu.be/6PVCf5V1yEg) · MICHAEL BEAT
- [MAX POWER](https://youtu.be/HzLtn07EBCA) · DR.LPVE & D.ESSEX
- [Nobody reason~Noah no Hakobune](https://youtu.be/LLWlB5IjryY) · move
- [Noizy Tribe](https://youtu.be/IuyWQL-dsxw) · move
- [Outsoar the Rainbow](https://youtu.be/t012DteeQCI) · m.o.v.e
- [Rage your dream](https://youtu.be/ECwKc39xj5k) · m.o.v.e
- [Raise Up](https://youtu.be/qN9f-TJWNi0) · m.o.v.e
- [SPEED LOVER](https://youtu.be/6DqF86_1T6k) · SPEEDMAN
- [STREET OF FIRE](https://youtu.be/wOYn5Rf0TCE) · DAVE Mc LOUD
- [strike on](https://youtu.be/7IVyVtGRn9A) · m.o.v.e

### Insomniacs After School

- [Herz](https://youtu.be/Fs3dfM--5DE) · Homecomings
- [Lapse](https://youtu.be/ZmWgEnQ_Lnc) · Homecomings

### Interviews with Monster Girls

- [Fairy Tale](https://youtu.be/zrb5Gr3QxKw) · Sangatsu no Phantasia
- [Original.](https://youtu.be/9SHa6SIMGfo) · TrySail

### Inu-Oh

- [Inu-Ou](https://youtu.be/ZzBs7uiXJ9s) · Mirai Moriyama
- [Udezuka](https://youtu.be/_u9fLJFW7wM) · Avu-chan

### Inu X Boku Secret Service

- [Nirvana](https://youtu.be/x2i6DxmnR-c) · MUCC

### InuYasha

- [ANGELUS](https://youtu.be/h6-XLhX9S0c) · Hitomi Shimatani
- [Brand-New World](https://youtu.be/0EBbnSjCvoA) · V6
- [Come](https://youtu.be/QlkBGDUsANo) · Namie Amuro
- [Dearest](https://youtu.be/i4eAW3-tpWg) · Ayumi Hamasaki
- [Every Heart -Minna no Kimochi-](https://youtu.be/K5hMzC-ST6A) · BoA
- [Grip!](https://youtu.be/dlTTMAQsSh4) · Every Little Thing
- [I am](https://youtu.be/ZW5KZV0ALIM) · hitomi
- [Itazura na Kiss](https://youtu.be/EYfCHe8iTmc) · day after tomorrow
- [My will](https://youtu.be/NBfpKsOwk1c) · dream
- [Owarinai Yume](https://youtu.be/eWK4PcaN62A) · Nanase Aikawa
- [Shinjitsu no Uta](https://youtu.be/QH8D8HvEG30) · Do As Infinity

### Inuyasha

- [Change the World](https://youtu.be/GtrJMZfFN50) · V6
- [Diamond](https://youtu.be/KZXYbujGWsM) · alan
- [Fukai Mori](https://youtu.be/7seg5bDSG9M) · Do As Infinity
- [Kimi ga Inai Mirai](https://youtu.be/QjZDuIxFiGg) · Do As Infinity
- [Tooi Michi no Saki de](https://youtu.be/vzIIQ3zr4ws) · Ai Takekawa
- [With you](https://youtu.be/oFjwIY69JuE) · AAA

### Inuyashiki Last Hero

- [Ai o Oshiete Kureta Kimi e](https://youtu.be/_quw1aVFKgc) · Qaijff
- [My Hero](https://youtu.be/6bbMXyXms0c) · MAN WITH A MISSION

### Irina: The Vampire Cosmonaut

- [Arifureta Itsuka](https://youtu.be/ISRTbXRgLqc) · Chima
- [Hi no Tsuki](https://youtu.be/_a9qL3IDsuk) · ALI PROJECT
- [My Beloved](https://youtu.be/K5Ed3bwDWrA) · Sarah Àlainn

### IRODUKU: The World in Colors

- [17-sai](https://youtu.be/M3Y9GxRxjFM) · Haruka to Miyuki
- [Mimei no Kimi to Hakumei no Mahou](https://youtu.be/B0b3VF8jt3A) · yanaginagi

### Is It Wrong to Try to Pick Up Girls in a Dungeon? III

- [Evergreen](https://youtu.be/Uto8MU8l2kA) · sajou no hana

### Is It Wrong to Try to Pick Up Girls in a Dungeon? IV

- [Guide](https://youtu.be/GIbfdW6brVA) · Saori Hayami
- [Kirikizu](https://youtu.be/XF4KCbWcoNY) · sajou no hana
- [Shikou](https://youtu.be/7vPX8VfFzLI) · Saori Hayami
- [Tentou](https://youtu.be/qT4SALs5KBU) · sajou no hana

### Is It Wrong to Try to Pick Up Girls in a Dungeon? V

- [Hydrate](https://youtu.be/QCPFWAzUY3o) · sajou no hana
- [Shounen](https://youtu.be/oZUU-aJNpeA) · GRe4N BOYZ

### Is the Order a Rabbit?

- [Daydream café](https://youtu.be/aJl65W8fGfc) · Petit Rabbit's
- [Nakayoshi! ￮! Nakayoshi!](https://youtu.be/o094t88H7sA) · Chimame-tai
- [Nantonaku Mirai](https://youtu.be/UhgO_JfDGI0) · Petit Rabbit's
- [No Poi!](https://youtu.be/nsSMrv7ad1M) · Petit Rabbit's
- [Poppin Jump♪](https://youtu.be/iFb_bgCEUI4) · Chimame-tai
- [Tenkuu Cafeteria](https://youtu.be/8Je2dc0ev-U) · Petit Rabbit's
- [Tokimeki Poporon♪](https://youtu.be/y46NUMd4JNg) · Chimame-tai
- [Yume \< Utsutsu → Happy Time](https://youtu.be/2O3bjo_pvtc) · Petit Rabbit's

### Is This a Zombie?

- [Kizuite Zombie-sama, Watashi wa Classmate desu](https://youtu.be/ac9CDsySNzI) · Rie Yamaguchi with manzo
- [Koi no Beginner Nan desu (T\_T)](https://youtu.be/mUrXrmW8nhQ) · Rie Yamaguchi
- [Ma・Ka・Se・Te Tonight](https://youtu.be/mXiKMUXtf3U) · Iori Nomizu
- [\*\*\* Passionate](https://youtu.be/o0opf_fMs_s) · Iori Nomizu

### Isekai Cheat Magician

- [PANTA RHEI](https://youtu.be/Zt1OGsPMtp8) · MYTH & ROID

### Isekai Office Worker: The Other World's Books Depend on the Bean Counter

- [Back to Back](https://youtu.be/bXdibNTWS_M) · MORISAKI WIN

### Isekai Quartet

- [Hollow Veil](https://youtu.be/54DSOYmbZ_o) · nonoc

### Ishura

- [Shura ni Otoshite](https://youtu.be/Tn8GWINEEvI) · sajou no hana

### Island

- [Closing tears](https://youtu.be/4VugzbQzvX0) · Yukari Tamura
- [Eien no Hitotsu](https://youtu.be/DuG6L5dXhts) · Yukari Tamura
- [Eternal Star](https://youtu.be/X-l6DRXDe5M) · Asaka
- [Marine SNOW](https://youtu.be/C_MxeI3MeFo) · Asaka

### Isuca

- [Never say Never](https://youtu.be/SsdcvXkykGU) · Afilia Saga

### ItaKiss

- [Jikan yo Tomare](https://youtu.be/r02UZuD0Em0) · AZU feat. SEAMO
- [Kataomoi Fighter](https://youtu.be/96la0dgjqvo) · GO!GO!7188
- [Kimi, Meguru, Boku](https://youtu.be/ysk5Hoxqv-I) · Motohiro Hata

### Iwa Kakeru!: Sport Climbing Girls

- [Motto Takaku](https://youtu.be/0WJld4NJBJ8) · Aina Suzuki

### Izetta: The Last Witch

- [cross the line](https://youtu.be/QrO1stPF2rg) · AKINO with bless4

## J

### Jaadugar: A Witch in Mongolia

- [Hoshi](https://youtu.be/WDR7ojDhvxk) · Ziyoou-vachi
- [Stella](https://youtu.be/ZrrrEdCFFYI) · SEKAI NO OWARI

### Jack-of-All-Trades, Party of None

- [Shirube](https://youtu.be/8LyXln4P2aM) · Tokoyami Towa
- [sukuu](https://youtu.be/-Gl_0CqyUjU) · Nowlu

### Japan Sinks: 2020

- [a life](https://youtu.be/NSIcABoTkvk) · Ryuichi Sakamoto & Taeko Ohnuki
- [Keshiki](https://youtu.be/oOkpYah4Zdg) · KAF

### Jellyfish Can't Swim in the Night

- [Irodori](https://youtu.be/kdjAkDHnnFk) · KanoeRana
- [Saikyou Girl](https://youtu.be/PlgOmYryQiM) · JELEE
- [Shibuya Aquarium](https://youtu.be/AvmRPcNLACI) · JELEE
- [Tsuki no Ondo](https://youtu.be/Yv0Ybyq_C-Q) · JELEE

### JoJo's Bizarre Adventure

- [BLOODY STREAM](https://youtu.be/uz9NT98_ulk) · Coda
- [chase](https://youtu.be/eiHqkDoFFFU) · batta
- [Crazy Noisy Bizarre Town](https://youtu.be/qlaRFRA4qFU) · THE DU
- [Crazy Noisy Bizarre Town ~EDM arrange Ver.~](https://youtu.be/IzkMFVg0ymY) · THE DU
- [Distant Dreamer](https://youtu.be/iMTbmmbn05w) · Duffy
- [Fighting Gold](https://youtu.be/ub3EI4xw48c) · Coda
- [Great Days](https://youtu.be/UztXN2rKQNc) · Karen Aoki・Daisuke Hasegawa
- [Heaven's falling down](https://youtu.be/EKYxjtNRekM) · sana (sajou no hana)
- [I Want You](https://youtu.be/iClxcje3uJw) · Savage Garden
- [JoJo Sono Chi no Kioku ~end of THE WORLD~](https://youtu.be/tSLRBe_F9qU) · JO☆STARS~TOMMY,Coda,JIN~
- [JoJo ~Sono Chi no Sadame~](https://youtu.be/_N_Uqd7JBcM) · Hiroaki TOMMY Tominaga
- [Modern Crusaders](https://youtu.be/F48mtaFOccg) · Enigma
- [STAND PROUD](https://youtu.be/83VIsPiAw3Y) · Jin Hashimoto
- [STONE OCEAN](https://youtu.be/z6nbRXdDfN8) · ichigo from KISIDA KYODAN & THE AKEBOSI ROCKETS
- [Uragirimono no Requiem](https://youtu.be/x06wB8UDxMI) · Daisuke Hasegawa
- [Walk Like An Egyptian](https://youtu.be/2dRN1MH2rlU) · Bangles

### Joker Game

- [REASON TRIANGLE](https://youtu.be/MMm-nj0sJm8) · QUADRANGLE

### Jormungand

- [Ambivalentidea](https://youtu.be/DIydb7TB0Ps) · yanaginagi
- [Borderland](https://youtu.be/xv-98ZNZbD0) · Mami Kawada
- [Shinjitsu no Hane](https://youtu.be/75A0T14Usqg) · yanaginagi
- [Shiroku Yawaraka na Hana](https://youtu.be/sKI5Dho8ntk) · yanaginagi
- [UNDER/SHAFT](https://youtu.be/Cfjdxsw0iaI) · Maon Kurosaki

### Josee, the Tiger and the Fish

- [Ao no Waltz](https://youtu.be/_0esc9Pab5k) · Eve
- [Shinkai](https://youtu.be/VR7XSvW_9gA) · Eve

### Joshikausei

- [silent days](https://youtu.be/29XraBcn-tc) · amatsuuni

### Joshiraku

- [Nippon Egao Hyakkei](https://youtu.be/2ch_p04MTHg) · Momokurotei Ichimon

### Jouran: The Princess of Snow and Blood

- [Embrace of light](https://youtu.be/7LN3sI8JE5E) · RAISE A SUILEN
- [EXIST](https://youtu.be/Vo3lvsrP9mY) · RAISE A SUILEN

### Journal with Witch

- [Kotozute](https://youtu.be/Gf9ed5zF6vA) · Bialystocks
- [Sonare](https://youtu.be/uYsWMFGHszg) · TOMOO

### Jujutsu Kaisen

- [AIZO](https://youtu.be/wQiz17AKhjM) · King Gnu
- [Akari](https://youtu.be/RUSBABcGf2c) · Soushi Sakiyama
- [青のすみか](https://youtu.be/65xX7zyr-fA) · Tatsuya Kitani
- [Ao no Sumika (Acoustic ver.)](https://youtu.be/A2jr18ZbkFc) · Tatsuya Kitani
- [give it back](https://youtu.be/VqO8n82hOck) · Cö shu Nie
- [Ichizu](https://youtu.be/iwiP3P0Upnk) · King Gnu
- [Kaikai Kitan](https://youtu.be/isY3rtuSsK8) · Eve
- [Lost in Paradise](https://youtu.be/4qqeafI9kXM) · ALI feat. AKLO
- [more than words](https://youtu.be/-sZ3vZ0RiMk) · Hitsujibungaku
- [Sakayume](https://youtu.be/2ywwkGZnqoY) · King Gnu
- [SPECIALZ](https://youtu.be/5RaU8K8sLTM) · King Gnu
- [VIVID VICE](https://youtu.be/DEZd8I6QMIM) · Who-ya Extended
- [Yoake no Uta](https://youtu.be/WmSgZLY8ZaI) · jo0ji

### Juni Taisen: Zodiac War

- [Keshin no Juu](https://youtu.be/lCs_Qrjymdg) · Do As Infinity
- [Rapture](https://youtu.be/M52Qi97h4kA) · Panorama Panama Town

### Junji Ito Collection

- [Shichiten Battou no Blues](https://youtu.be/Z2Sc1X_v5wY) · THE PINBALLS

### Junji Ito Maniac: Japanese Tales of the Macabre

- [Iutoori](https://youtu.be/QzxtARkam9k) · JYOCHO
- [Paranoid](https://youtu.be/TBoYq9DQTs0) · MADKID

### Just Because!

- [behind](https://youtu.be/V7KjRf78zQQ) · Karin Isobe, Yuna Yoshino, Lynn
- [over and over](https://youtu.be/tmJibXSG4_U) · yanaginagi

## K

### K

- [Circle of Friends](https://youtu.be/w_9SRYEORPk) · Yuki Kaji
- [KINGS](https://youtu.be/zP_UXwyZQpM) · angela
- [To be with U!](https://youtu.be/WgWRMCfNxro) · angela
- [Tsumetai Heya, Hitori](https://youtu.be/LC2o-QbiwUM) · Mikako Komatsu

### K: Missing Kings

- [Different colors](https://youtu.be/7iAEdRLZOfU) · angela

### K-On!

- [Cagayake! GIRLS](https://youtu.be/ua02dloykJ4) · Sakurakou K-On-bu
- [Cagayake! GIRLS (5-nin Ver.)](https://youtu.be/7u4NP8vNlQU) · Ho-Kago Tea Time
- [Don't say "lazy"](https://youtu.be/5CSNv9MNEC4) · Sakurakou K-On-bu
- [Fuwa Fuwa Time](https://youtu.be/I0xRbWqIohQ) · Ho-Kago Tea Time
- [GO! GO! MANIAC](https://youtu.be/IwYZTBzbsYs) · Houkago Tea Time
- [Gohan wa Okazu](https://youtu.be/yhYaa7YAFDs) · Ho-Kago Tea Time
- [Ichiban Ippai](https://youtu.be/7JopAAVcuVw) · Ho-Kago Tea Time
- [Listen!!](https://youtu.be/zK3YHKYM6PQ) · Ho-Kago Tea Time
- [NO, Thank You!](https://youtu.be/mpb2pQtGb5A) · Ho-Kago Tea Time
- [Singing!](https://youtu.be/UbbOCalEfRY) · Ho-Kago Tea Time
- [Tenshi ni Fureta yo!](https://youtu.be/ba0juE9ROCg) · Ho-Kago Tea Time
- [U&I](https://youtu.be/nIQko_MvspU) · Ho-Kago Tea Time
- [Unmei♪wa♪Endless!](https://youtu.be/VZ13Ui8TjUk) · Ho-Kago Tea Time
- [Utauyo!!MIRACLE](https://youtu.be/cRQcZ68t-_o) · Ho-Kago Tea Time

### K: Return of Kings

- [Asymmetry](https://youtu.be/mansyiYWPR4) · Yui Horie
- [KIZUNA](https://youtu.be/6KZ16Vf5_kU) · angela

### Kabaneri of the Iron Fortress

- [KABANERI OF THE IRON FORTRESS](https://youtu.be/Bkcouyoj9Sg) · EGOIST
- [ninelie](https://youtu.be/tGfnuK8EWsE) · Aimer with chelly (EGOIST)
- [ninelie \<cry-v\>](https://youtu.be/-u6C-LLdfsc) · SawanoHiroyuki\[nZk\]:Aimer
- [Sakase ya Sakase](https://youtu.be/m6plIdZr5Uk) · EGOIST
- [Through My Blood \<AM\>](https://youtu.be/ujTOCZUd-i0) · Aimer

### Kageki Shoujo!!

- [Hoshi no Orchestra](https://youtu.be/rcQeS1mVUOQ) · saji

### Kaguya-sama: Love is War

- [Aka to Ao](https://youtu.be/rU8mYVSyzXM) · Aoi Koga
- [Chikatto Chika Chika♡](https://youtu.be/I7hhdMO1ta0) · Konomi Kohara
- [heart notes](https://youtu.be/vWJ186EbWG8) · Airi Suzuki
- [Heart wa Oteage](https://youtu.be/xOoBNMEO0Kg) · Airi Suzuki
- [Kaze ni Fukarete](https://youtu.be/KEwN-bdzsyA) · Haruka Fukuhara
- [Love is Show](https://youtu.be/fs2wya5w4Zo) · Masayuki Suzuki feat. Reni Takagi
- [My Nonfiction](https://youtu.be/kuEl3LL3CD0) · Makoto Furukawa & Konomi Kohara
- [Romantic Manifest](https://youtu.be/fUirg2OEjHY) · halca
- [Sentimental Crisis](https://youtu.be/l3e_ZSM68eQ) · halca

### Kaiba

- [Carry Me Away](https://youtu.be/Q8D5jimGTp0) · 𝄞Seira

### Kaiji: Against All Rules

- [C kara Hajimaru ABC](https://youtu.be/Wp-X3CvUV8E) · Wasureranneyo
- [Chase the Light!](https://youtu.be/IhjwoINu7KE) · Fear, and Loathing in Las Vegas

### Kaiji: Ultimate Survivor

- [Makeinu-tachi no Requiem](https://youtu.be/VXRT9ZdBB9A) · Hakuryuu
- [Mirai wa Bokura no Te no Naka](https://youtu.be/ru-r6ZZJzbg) · Kaiji with Red Bonchiris

### Kaiju Girl Caramelise

- [Otome Kaijuu](https://youtu.be/_wL4-eA8JmU) · METANICK
- [Otome no Honki](https://youtu.be/rsFC1stQp84) · HoneyWorks feat. HaKoniwalily

### Kaiju No. 8

- [Abyss](https://youtu.be/Ge4YBT2H8Vk) · YUNGBLUD
- [Beautiful Colors](https://youtu.be/DbxnRL9-UpI) · ONEREPUBLIC
- [Invincible](https://youtu.be/BRtCs7VyTbo) · ONEREPUBLIC
- [Never Break Down](https://youtu.be/e53jg44OZMY) · Yuta Bandoh feat. LEO Imai
- [Nobody](https://youtu.be/OvGYSfMJf40) · OneRepublic
- [You Can't Run From Yourself](https://youtu.be/hcQ_p1lgxiA) · Aurora

### Kakegurui

- [Deal with the devil](https://youtu.be/pJ-MywdW98o) · Tia
- [LAYon-theLINE](https://youtu.be/SNaF5yKqx9w) · D-selections

### Kakegurui××

- [AlegriA](https://youtu.be/yl1Lg5RrCx0) · D-selections
- [Kono Yubi Tomare](https://youtu.be/_gI_zC7_mlE) · JUNNA
- [Queens Bluff](https://youtu.be/Xwuew-zTg5o) · i☆Ris

### Kakuriyo: Bed & Breakfast for Spirits

- [color](https://youtu.be/mCNqSVwN9r8) · Manami Numakura
- [Kaze](https://youtu.be/ZqU2nATDJ40) · Shunichi Toki
- [Komoriuta](https://youtu.be/lcUltnZNur4) · Tetsuya Kakihara
- [My sweet sweet love](https://youtu.be/cc14hX3b0Cc) · Atsushi Tamaru
- [Negai Hana](https://youtu.be/v_KowKtpKCw) · Katsuyuki Konishi
- [Setsuna no Kirameki](https://youtu.be/g0cLhSYdt5U) · Satoshi Hino
- [Shiranai Kimochi](https://youtu.be/AqMuKsuJdXI) · Megumi Nakajima
- [Tomoshibi no Manimani](https://youtu.be/1ms0tHiAVQw) · Nao Toyama
- [Utsushiyo no Yume](https://youtu.be/s8L2xR14kuY) · nano

### Kakushigoto

- [Chiisana Hibi](https://youtu.be/1DFjsOryJFw) · flumpool
- [Kimi wa Tennenshoku](https://youtu.be/xv3q-np-AGg) · Eiichi Ohtaki

### Kakushite! Makina-san!!

- [Android ni Kubittake](https://youtu.be/DRD_UQVk1ss) · Brave Mental Orchestra
- [Ie de Yeah! tte Agetiger](https://youtu.be/WrsYGjwjqtI) · Serena Kozuki

### KamiKatsu: Working for God in a Godless World

- [I wish](https://youtu.be/J-UEe9KsFxg) · Rin Kurusu
- [Steppin' Up Life!](https://youtu.be/rMTtJl77N2A) · Akari Kito

### Kamisama Kiss

- [Kamisama Hajimemashita](https://youtu.be/CpDpUewAgpE) · Hanae
- [Kamisama no Kamisama](https://youtu.be/Vzr-X68fG1M) · Hanae
- [Ototoi Oide](https://youtu.be/cVu2MX6eDJE) · Hanae
- [Sakura Mikotoba](https://youtu.be/ge8onerImbM) · Hanae

### Kamui: He's Behind You

- [SAY-BYE!!](https://youtu.be/8hE7lm8dMbQ) · KOTOKO

### KanColle

- [Fubuki](https://youtu.be/JoLyKYBbYW4) · Shiena Nishizawa
- [Mi-iro](https://youtu.be/W6zK9jCf5sM) · AKINO from bless4

### Kannagi

- [motto☆Hade ni ne!](https://youtu.be/6dma1wP-pzg) · Haruka Tomatsu
- [Musuhi no Toki](https://youtu.be/wgzo_8XzWA0) · Haruka Tomatsu

### Kanokon: The Girl Who Cried Fox

- [Koi no Honoo](https://youtu.be/ByUjdklUHko) · Yui Sakakibara

### Kanon

- [Kaze no Tadoritsuku Basho](https://youtu.be/_XSxT4xrk0A) · Ayana
- [Last regrets](https://youtu.be/L4zqKlTizO0) · Ayana

### Karakuri Circus

- [Gekkou](https://youtu.be/f1EtNsq9yfM) · BUMP OF CHICKEN
- [Haguruma](https://youtu.be/MHw0fPTr1Mo) · KANA-BOON
- [Marionette](https://youtu.be/FPct5qq2Gus) · Lozareena
- [Over me](https://youtu.be/Nw4OjEK0soY) · Lozareena
- [Yuudachi](https://youtu.be/0XHJXh0a7Bg) · Memai SIREN

### Karneval

- [Henai no Rondo](https://youtu.be/HxD1mRVRtxw) · GRANRODEO
- [REASON](https://youtu.be/gHlv7FrPdC8) · KAmiYU

### Kase-san and Morning Glories

- [Asu e no Tobira](https://youtu.be/zk-PQvEJuf8) · Minami Takahashi & Ayane Sakura

### Katanagatari

- [Akashi](https://youtu.be/GJym_9eHa2M) · Annabel
- [Bourei-tachi yo Yabou no Hate ni Nemure](https://youtu.be/1UPccgfsM_0) · Faylan
- [Hakushu Kassai Utaawase](https://youtu.be/JqU5b8u4ctg) · supercell
- [Katana to Saya](https://youtu.be/7FcHytbXxAk) · ALI PROJECT
- [Kotonoha](https://youtu.be/Dh6aOFyWta4) · Piko
- [Senbon Sennyo no Hamari Uta](https://youtu.be/MGBp-PJYDdw) · Aki Hata
- [Toki Sude ni Hajimari o Kizamu](https://youtu.be/CDLi4TJhC7g) · Minami Kuribayashi

### Katsugeki Touken Ranbu

- [Hikari Tatsu Ame](https://youtu.be/aPNqHY3lnUQ) · Soma Saito
- [Hyakka Ryouran](https://youtu.be/QYsvxIHUgWs) · Kalafina

### Kaya-chan Isn't Scary

- [Maboroshi no Yukue](https://youtu.be/zz3dkgX_Tt4) · Isekaijoucho
- [Playmour](https://youtu.be/6fRtU9iI2dI) · SAK & TAO feat. Azusa Tachibana

### Keep Your Hands Off Eizouken!

- [Easy Breezy](https://youtu.be/PriNj4gtwBs) · chelmico
- [Namae no Nai Ao](https://youtu.be/pQpXtEptlwQ) · Kamisama, Boku wa Kizuite Shimatta

### Kemono Friends

- [Boku no Friend](https://youtu.be/83xwNaTUB54) · Mewhan
- [Youkoso Japari Park e](https://youtu.be/3ElhOqSalqY) · Doubutsu Biscuits×PPP

### Kemono Jihen

- [Kemono Michi](https://youtu.be/5xhexxtlWaw) · Daisuke Ono

### Kemono Michi: Rise Up

- [Anecdote](https://youtu.be/asnYhnC33jw) · Momosumomosu

### Kengan Ashura

- [Aishiden Issen](https://youtu.be/15I8SK83ztc) · Omedetai Atama de Naniyori
- [ASHURA](https://youtu.be/NJDI1QYLziU) · TAEYO
- [Born This Way](https://youtu.be/MFWtLMi03_g) · BAD HOP
- [KING & ASHLEY](https://youtu.be/OxNeZiOr_zs) · MY FIRST STORY

### KenIchi: The Mightiest Disciple

- [Be strong](https://youtu.be/xKkkOqKxxXA) · Kana Yazumi

### Kids on the Slope

- [Sakamichi no Melody](https://youtu.be/rgxVV4Tk1l4) · YUKI

### Kiki's Delivery Service

- [Yasashisa ni Tsutsumareta Nara](https://youtu.be/2gAGzN4rjHY) · Yumi Arai

### Kill Blue

- [ATTITUDE](https://youtu.be/nMwSsHkjmfk) · aespa
- [KILL SHOT](https://youtu.be/sfVO4X_xOu8) · RIIZE

### Kill la Kill

- [ambiguous](https://youtu.be/2oqeIu2G2fw) · GARNiDELiA
- [Gomen ne, Ii Ko ja Irarenai.](https://youtu.be/7VAoZXwDSpw) · Miku Sawai
- [Shinsekai Koukyougaku](https://youtu.be/yScym5Nbj7c) · Sayonara Ponytail
- [Sirius](https://youtu.be/sfPoZKmyBEw) · Eir Aoi

### Killing Bites

- [Kedamono Damono](https://youtu.be/FlHmOW1BQ1I) · Kitsunetsuki
- [killing bites](https://youtu.be/oEjBn9sBZKg) · fripSide

### Kimi ni Todoke: From Me to You

- [Et cetera](https://youtu.be/FcMPOAz4w44) · imase
- [Kataomoi](https://youtu.be/jJk3TVCoasY) · Chara
- [Kimi ni Todoke...](https://youtu.be/eHDs4OjZpyo) · MAY'S

### King's Game The Animation

- [FEED THE FIRE](https://youtu.be/JJdClQz7m1Y) · coldrain
- [Lost Paradise](https://youtu.be/J8etU6o_Gho) · Pile

### King's Raid: Successors of the Will

- [Eclipse](https://youtu.be/wmmgVqoe-YI) · DREAMCATCHER
- [legendary future](https://youtu.be/lbEkei76pk0) · fripSide
- [One Wish](https://youtu.be/IJuNDSr3T7U) · Riho Iida
- [SticK Out](https://youtu.be/btSP9FC-kGQ) · KOTOKO

### Kingdom

- [Deep inside](https://youtu.be/OiPv5jSOkfM) · waterweed
- [Destiny Sky](https://youtu.be/_xgt_GkbsLg) · Yuki Wakai
- [kIng](https://youtu.be/jTrwa3LKnek) · Emiko Suzuki
- [Pride](https://youtu.be/gbNZ0GSSMcs) · Nothing's Carved In Stone
- [STACKiNG](https://youtu.be/Wc-cYJvleqo) · BiSH
- [TOMORROW](https://youtu.be/iG2XKpWyOis) · BiSH
- [Voice of Soul](https://youtu.be/EUD3JFX2ElY) · Takumi Ishida

### KINMOZA!

- [Jumping!!](https://youtu.be/v6VzUp8h8pU) · Rhodanthe\*
- [Your Voice](https://youtu.be/ujX__DnQ7Zc) · Rhodanthe\*

### Kino's Journey

- [all the way](https://youtu.be/ZjvQ6Vj_wuw) · Mikuni Shimokawa
- [here and there](https://youtu.be/AJgC7bKZC_Q) · yanaginagi
- [Satoudama no Tsuki](https://youtu.be/Uyi1XvsAafI) · yanaginagi
- [the Beautiful World](https://youtu.be/LXqzQpWxgWU) · Ai Maeda

### Kiss Him, Not Me

- [Dokidoki no Kaze](https://youtu.be/A134wt7SXm8) · Rie Murakawa

### Kiznaiver

- [Hajimari no Sokudo](https://youtu.be/aylMQKwqZeo) · Sangatsu no Phantasia
- [LAY YOUR HANDS ON ME](https://youtu.be/RjbF7vEeNOM) · BOOM BOOM SATELLITES

### Knight's & Magic

- [Hello!My World!!](https://youtu.be/ZOCsiSY2Ue4) · fhána

### Knights of Sidonia

- [Kishi Koushinkyoku](https://youtu.be/HQLSDu2yxvo) · angela
- [show](https://youtu.be/QtoC7c2Wk9I) · Eri Kitamura
- [Sidonia](https://youtu.be/FHVngwtt9XM) · angela

### Kobato.

- [Jellyfish no Kokuhaku](https://youtu.be/tnWCVyX0Y2w) · Megumi Nakajima
- [Magic Number](https://youtu.be/B4GX6pKD6ik) · Maaya Sakamoto
- [Watashi ni Dekiru Koto](https://youtu.be/V6lLTNXhLjE) · Megumi Nakajima

### Kodomo no Omocha

- [Panic!](https://youtu.be/nBaNcpBAwLg) · Still Small Voice
- [PINCH ~Love Me Deeper~](https://youtu.be/Fka_UOGUWBU) · Rina Chinen
- [Ultra Relax](https://youtu.be/ZwNEyEyAjcY) · Tomoe Shinohara

### Koikimo

- [Linaria](https://youtu.be/c1X30bFSV9A) · MaRuRi to Ryuga
- [Monoqlo City](https://youtu.be/1n5kLqM8gz0) · ACE COLLECTION

### Kokkoku

- [Asayake to Nettaigyo](https://youtu.be/RgupfGqJWbk) · Boku no Lyric no Boyomi
- [Flashback](https://youtu.be/1n19mhKWoLk) · MIYAVI vs KenKen

### Kokoro Connect

- [Cry out](https://youtu.be/br4noHvgOek) · Team.Nekokan \[Neko\] featuring. atsuko
- [I Scream Chocolatl](https://youtu.be/GyP5UzKCjYg) · Team.Nekokan \[Neko\] featuring. Lia
- [Kimi Rhythm](https://youtu.be/Q2qR1V33gM0) · Masaki Imai
- [Kimochi Signal](https://youtu.be/laAkC_n-7l4) · Sayuri Horishita
- [Kokoro no Kara](https://youtu.be/K6NOa9zHjUc) · Team.Nekokan \[Neko\] featuring. Junca Amaoto
- [Paradigm](https://youtu.be/pYBTzbnYFcc) · eufonius
- [Salvage](https://youtu.be/UzTTvSRi51Q) · Team.Nekokan \[Neko\] featuring. Rekka Katakiri

### Komi Can't Communicate

- [Ao 100-shoku](https://youtu.be/CXYpPaCHzbM) · Miku Ito
- [Cinderella](https://youtu.be/zFc3ClyNFhQ) · Cidergirl
- [Hikare Inochi](https://youtu.be/AgCfuE_IfrI) · Kitri
- [Koshaberi Biyori](https://youtu.be/P7zFSRySTss) · FantasticYouth
- [Sympathy](https://youtu.be/3zf5O4QeYus) · Kitri

### Kono Oto Tomare!: Sounds of Life

- [Harmony](https://youtu.be/R82o6ouUJUU) · Shouta Aoi
- [Rainbow](https://youtu.be/YUZKNJ7zEwY) · Yuma Uchida
- [Speechless](https://youtu.be/7hSdYcHF4UU) · Yuma Uchida
- [Tone](https://youtu.be/PDH5U8guOAU) · Shouta Aoi

### Konohana Kitan

- [Akanezora, Kimi Mau Kouyou no Sanpomichi](https://youtu.be/RXETE3NcV2s) · Ai Kakuma & Manami Numakura
- [Kokoro ni Tsubomi](https://youtu.be/aZpcMFnAwt8) · eufonius
- [Natsusaki Koihanabi](https://youtu.be/mK28Yhc1OYU) · Ayaka Suwa & Risa Kubota
- [Yukihana Kirameku Ieji nite](https://youtu.be/x9nK3qneOCk) · Sawako Hata & Yuko Ono

### Konosuba

- [1 Milli Symphony](https://youtu.be/98MMkUTOPk0) · Machico
- [Ano Hi no Mama no Bokura](https://youtu.be/rrENJjCwIGU) · Sora Amamiya, Rie Takahashi, Ai Kayano
- [Chiisana Boukensha](https://youtu.be/jGZHSvhKuvo) · Sora Amamiya, Rie Takahashi, Ai Kayano
- [fantastic dreamer](https://youtu.be/hsfVmpGdxoE) · Machico
- [Growing Up](https://youtu.be/iqFSRy8Dhms) · Machico
- [My Home Town](https://youtu.be/Bid4Eg0mo7U) · Sora Amamiya, Rie Takahashi, Ai Kayano
- [Ouchi ni Kaeritai](https://youtu.be/wQEmu8S1sDE) · Sora Amamiya, Rie Takahashi, Ai Kayano
- [STAY FREE](https://youtu.be/BpYuHZSs_Hs) · Machico
- [TOMORROW](https://youtu.be/Cqp-dB7GVI8) · Machico

### Kowloon Generic Romance

- [Koi no Retronym](https://youtu.be/zHUB9XF9x_4) · mekakushe
- [Summertime Ghost](https://youtu.be/b09jzhg-lxE) · Wednesday Campanella

### Koyomimonogatari

- [whiz](https://youtu.be/xbT072qVq8A) · TrySail

### Kubikiri Cycle: Ao-iro Savant to Zaregoto Tsukai

- [Cobalt World](https://youtu.be/6sBAXKU3dvE) · Sangatsu no Phantasia

### Kubo Won't Let Me Be Invisible

- [Dramatic ja Nakute mo](https://youtu.be/lGiezUKlxrI) · Kana Hanazawa
- [Kasuka de Tashika](https://youtu.be/24A8-pqJw_0) · DIALOGUE+

### Kuma Kuma Kuma Bear

- [Itsuka no Kioku](https://youtu.be/u9eckcOgofc) · Azumi Waki
- [Kimi to no Mirai](https://youtu.be/x55106_cBOc) · Azumi Waki

### Kunon the Sorcerer Can See

- [Lachenalia no Yume](https://youtu.be/hw6EiAQAV70) · Isekaijoucho
- [Story](https://youtu.be/0YuUrUzzKDU) · KOHTA YAMAMOTO feat. katagiri

### Kuroko's Basketball

- [Can Do](https://youtu.be/IlH5TJBGYi4) · GRANRODEO
- [Catal Rhythm](https://youtu.be/_sDNhYV7dfQ) · OLDCODEX
- [GLITTER DAYS](https://youtu.be/drz1AOAgucM) · Fo'xTails
- [Glorious days](https://youtu.be/x3TxQYjhzFg) · GRANRODEO
- [Hengenjizai no Magical Star](https://youtu.be/JDpzxQVDMLg) · GRANRODEO
- [Lantana](https://youtu.be/7xQ7sy5WfTI) · OLDCODEX
- [Memories](https://youtu.be/gvSeQBCf0cY) · GRANRODEO
- [Punky Funky Love](https://youtu.be/dGQQlnUs3xM) · GRANRODEO
- [Rimfire](https://youtu.be/__s6eYUAVxU) · GRANRODEO
- [Start it right away](https://youtu.be/4udc1AYqLLA) · Hyadain
- [The Other self](https://youtu.be/KmlnV_FcYTo) · GRANRODEO
- [WALK](https://youtu.be/tFUDwtZ_Mvg) · OLDCODEX

### Kuromukuro

- [Chou Onsoku Destiny](https://youtu.be/K8-6gQrfzrw) · GLAY
- [Eien Loop](https://youtu.be/8hPYJlnmGXY) · Ami Wajima
- [Reali・Stic](https://youtu.be/BizqVUdyY3Y) · MICHI

### Kyousougiga

- [Koko](https://youtu.be/RN0RNelYYxQ) · Tamurapan
- [Shissou Ginga](https://youtu.be/4rWWpjLKxHE) · TEPPAN

## L

### Laid-Back Camp

- [Fuyu Biyori](https://youtu.be/lXOLSJqEc5Y) · Eri Sasaki
- [Haru no Tonari](https://youtu.be/Nwyxx30JFe8) · Eri Sasaki
- [Laid-Back Journey](https://youtu.be/xLGsThQYjmg) · Kiminone
- [Mimosa](https://youtu.be/roPRUcCMlkY) · Eri Sasaki
- [Seize The Day](https://youtu.be/hJqGuLfglNw) · Asaka
- [SHINY DAYS](https://youtu.be/rFMo9PULMtk) · Asaka
- [So Precious](https://youtu.be/vYuvUKc1XPM) · Asaka
- [Sun Is Coming Up](https://youtu.be/7IT-dGcHptA) · Asaka

### Land of the Lustrous

- [Kirameku Hamabe](https://youtu.be/JRj8J9unIzc) · Yuiko Ohara
- [Kyoumen no Nami](https://youtu.be/swi8YKz0fsE) · YURiKA

### Last Exile

- [Cloud Age Symphony](https://youtu.be/p7IduKn03UU) · OKINO,SHUNTARO
- [Over The Sky](https://youtu.be/NUmv1LqTdRw) · Hitomi
- [Over The Sky \[Angel Feather ver.\]](https://youtu.be/Nikn_BL4FW0) · Hitomi

### Laughing Under the Clouds

- [ATTITUDE TO LIFE](https://youtu.be/i2aoC6usitE) · Galneryus
- [Biran no Kaze](https://youtu.be/rIciGIs8yHk) · Ryuuji Aoki
- [Ruten no Hi](https://youtu.be/yTL6QFiKoK0) · Ryuuji Aoki

### Lazarus

- [Dark Will Fall](https://youtu.be/0cC8eG7bNHs) · Bonobo feat. Jacob Lusk
- [Lazarus](https://youtu.be/7tiAktyaYoI) · The Boo Radleys

### Legend of the Galactic Heroes

- [Binary Star](https://youtu.be/ajJib1TdxX8) · SawanoHiroyuki\[nZk\]:Uru
- [CRY](https://youtu.be/sa4Bq0qtayM) · SawanoHiroyuki\[nZk\]:mizuki
- [Uchuu no Kakehashi](https://youtu.be/8XprhliS7y0) · Kei Ogura
- [WISH](https://youtu.be/Ffl71eagdSY) · ELISA

### Let This Grieving Soul Retire

- [Algorithm](https://youtu.be/gVca75bbQ1g) · Kiyono Yasuno
- [Kattou Tomorrow](https://youtu.be/OTBt7xG1opI) · Lezel
- [Scream!](https://youtu.be/G3apSJbD7Ek) · P-Maru-sama.
- [Yume e no Hitokakera](https://youtu.be/X9t-770Ecs0) · i☆Ris

### Level 1 Demon Lord and One Room Hero

- [Mirai=Teleport](https://youtu.be/cv3BDU4vTFE) · Nenne
- [One Room Adventure](https://youtu.be/mN6OCHc2Fhw) · MADKID

### Level E

- [Cold Finger Girl](https://youtu.be/wHBGvvqPeLk) · Chiaki Kuriyama
- [Yume ~Mugen no Kanata~](https://youtu.be/JRe81KVxUlI) · ViViD

### Liar Game

- [Abuku](https://youtu.be/n9GWKPu9Fh8) · Yorushika
- [All in](https://youtu.be/dXLzlns7Fds) · Kroi
- [Tarinai](https://youtu.be/BpPTn1mzTVw) · muque

### Liar Liar

- [fakey merry game](https://youtu.be/3oBuC0jSOQM) · SMILE PRINCESS
- [LIES GOES ON](https://youtu.be/7MzHx-ZP-9Y) · May'n

### Life Lessons with Uramichi Oniisan

- [Dream on](https://youtu.be/7EeVFOklIBk) · Mamoru Miyano

### Life with an Ordinary Guy Who Reincarnated into a Total Fantasy Knockout

- [Akatsuki no Salaryman](https://youtu.be/GHlAYOpEDcM) · Yoshiki Fukuyama
- ["FA"NTASY to!](https://youtu.be/AZdtm9bfLw0) · Luce Twinkle Wink☆

### Listen to Me, Girls, I Am Your Father!

- [Coloring](https://youtu.be/HJbZc4xrYaY) · Yui Horie
- [Happy Girl](https://youtu.be/By9fkVWzxog) · Eri Kitamura

### Listeners

- [Into the blue's](https://youtu.be/hyZiRd0UwkU) · ACCAMER

### Little Busters!

- [Alicemagic](https://youtu.be/oxqOPWFuCuA) · Rita
- [Ame Nochi Hare](https://youtu.be/zNVXW7TWeCc) · Rita
- [Boys be Smile](https://youtu.be/mmca089WTFo) · Suzuyu
- [Hanabi](https://youtu.be/gxUFQmWQylQ) · Lia
- [Kimi to no Nakushi Mono](https://youtu.be/azPMfpJdocc) · Ayaka Kitazawa
- [Little Busters! ~TV animation ver.~](https://youtu.be/c5ukjjxeG_w) · Rita
- [Song for friends](https://youtu.be/x8-Lv8FVhVE) · Rita

### Little Witch Academia

- [MIND CONDUCTOR](https://youtu.be/Ak-Q1MBEeKg) · YURiKA
- [Shiny Ray](https://youtu.be/3SI8vKGZGsI) · YURiKA

### Liz and the Blue Bird

- [girls,dance,staircase](https://youtu.be/x5u-SjGMqrE) · Yutaka Ono
- [Songbirds](https://youtu.be/1WmTJ4367N4) · Homecomings

### Log Horizon

- [Different](https://youtu.be/yJIQKRywEY8) · BAND-MAID
- [Wonderful Wonder World\*](https://youtu.be/L8poB0D_ExU) · Yun\*chi
- [Your song\*](https://youtu.be/f7FOGh1r87Y) · Yun\*chi

### Loner Life in Another World

- [Hello to Goodbye](https://youtu.be/YGe9R2cbCxw) · KUJIRAGI
- [ODD NUMBER](https://youtu.be/w7GgAvVy6-M) · Yoshino

### Lord El-Melloi II's Case Files {Rail Zeppelin} Grace Note

- [Hibari](https://youtu.be/jX7MttTVDlo) · ASCA

### Lord Marksman and Vanadis

- [Ginsen no Kaze](https://youtu.be/TTyoX8Eqt28) · Konomi Suzuki
- [Ryuusei Chinkonka](https://youtu.be/9qv3Y4bbQno) · Konomi Suzuki

### Love After World Domination

- [Koi wa Sekai Teiri to Tomo ni](https://youtu.be/-G3OU2lQU-A) · DIALOGUE+

### Love and Lies

- [Can't you say](https://youtu.be/e17tfc1Zxh4) · Roys
- [Kanashii Ureshii](https://youtu.be/rZC05DWG0xY) · FREDERIC

### Love, Chunibyo & Other Delusions!

- [JOURNEY](https://youtu.be/aRR75BEvFGI) · ZAQ
- [Kimi e](https://youtu.be/fPA566RQNP4) · ZAQ
- [Kokoro no Namae](https://youtu.be/X2_nMo-3cfA) · ZAQ
- [Please, Take on me♡](https://youtu.be/8Z-P8o4D5yo) · ZAQ
- [Shikkoku ni Odoru Haou Bushi](https://youtu.be/TpG5TIIWK6Y) · ZAQ
- [Shinen ni Mau Senritsu Shanikusai](https://youtu.be/1MrzGWDRYYo) · ZAQ
- [Sparkling Daydream](https://youtu.be/vJ8txrytqA8) · ZAQ
- [VOICE](https://youtu.be/cnYEO7irGOg) · ZAQ

### Love Flops

- [Love? Reason why!!](https://youtu.be/FzVFranh3R0) · Konomi Suzuki

### Love Hina

- [Hajimari wa Koko kara](https://youtu.be/CXIzHQTuoUo) · Megumi Hayashibara
- [Kimi sae Ireba](https://youtu.be/KzuQC8HvgrM) · Megumi Hayashibara
- [Sakura Saku](https://youtu.be/MVTJKUwI76I) · Megumi Hayashibara

### Love Is Indivisible by Twins

- [Honey Citron](https://youtu.be/5PCpTuMjIN8) · Moeha Nochimoto & Maaya Uchida
- [Parallel na Heart](https://youtu.be/486FubMG5-g) · Maaya Uchida

### Love is War

- [DADDY! DADDY! DO!](https://youtu.be/1zwaZkOXXqw) · Masayuki Suzuki
- [GIRI GIRI](https://youtu.be/40xWiV58kXs) · Masayuki Suzuki
- [Love Dramatic](https://youtu.be/BC4zaaiXNMI) · Masayuki Suzuki

### Love Live! Nijigasaki High School Idol Club

- [NEO SKY, NEO MAP!](https://youtu.be/PMV0e6y8JSE) · Nijigasaki Gakuen School Idol Doukoukai
- [Niji-iro Passions!](https://youtu.be/yjPXZELz1-8) · Nijigasaki Gakuen School Idol Doukoukai

### Love Live! School Idol Project

- [Bokura wa Ima no Naka de](https://youtu.be/vQuP_HWH4Vg) · μ's
- [Donna Toki mo Zutto](https://youtu.be/7vpKl4bnwYs) · Emi Nitta
- [Donna Toki mo Zutto](https://youtu.be/vZFdQXEdYu8) · Riho Iida
- [Donna Toki mo Zutto](https://youtu.be/D6lyncNV5jM) · Yoshino Nanjo, Aina Kusuda, Sora Tokui
- [Donna Toki mo Zutto](https://youtu.be/rNA1tbBkqto) · μ's
- [Kitto Seishun ga Kikoeru](https://youtu.be/Es4MxhHp6Oc) · Emi Nitta
- [Kitto Seishun ga Kikoeru](https://youtu.be/FdybGFw6jCU) · Emi Nitta, Aya Uchida, Suzuko Mimori
- [Kitto Seishun ga Kikoeru](https://youtu.be/ulKV-g-w9Xs) · Sora Tokui
- [Kitto Seishun ga Kikoeru](https://youtu.be/qK36YQGHWUs) · μ's
- [Oh,Love&Peace!](https://youtu.be/JC9utUW3S-s) · μ's
- [Sore wa Boku-tachi no Kiseki](https://youtu.be/V-FYLmExKXw) · μ's
- [Susume→Tomorrow](https://youtu.be/L1iGuhoSUjg) · Emi Nitta, Aya Uchida, Suzuko Mimori

### Love Live! Sunshine!!

- [Aozora Jumping Heart](https://youtu.be/j8JEa22CcPQ) · Aqours
- [Mirai no Bokura wa Shitteru yo](https://youtu.be/8vU7g7lN3oY) · Aqours
- [Yume Kataru yori Yume Utaou](https://youtu.be/Kh5RxQOShpI) · Anju Inami, Rikako Aida, Shuka Saitou
- [Yume Kataru yori Yume Utaou](https://youtu.be/_g0ByRBOoKQ) · Aqours
- [Yuuki wa Doko ni? Kimi no Mune ni!](https://youtu.be/NSaZOHjq9TQ) · Aqours to Uranohoshi no Nakama-tachi

### Love Live! Superstar!!

- [Mirai wa Kaze no You ni](https://youtu.be/LK__TyWT0zE) · Liella!
- [Mirai Yohou Hallelujah!](https://youtu.be/NFFGfeltbGA) · Liella!
- [START!! True dreams](https://youtu.be/ehgb61jgMKI) · Liella!

### Love Live! The School Idol Movie

- [Angelic Angel](https://youtu.be/3KbFjEGq9GM) · μ's
- [As Time Goes By](https://youtu.be/XP-B0OiVEfo) · Minami Takayama
- [Boku-tachi wa Hitotsu no Hikari](https://youtu.be/tqhKOTEo2GE) · μ's
- [Future style](https://youtu.be/FwTu6Wzfjtc) · Emi Nitta, Aya Uchida, Suzuko Mimori
- [?←HEARTBEAT](https://youtu.be/3EyoYxbzCbc) · Yoshino Nanjo, Aina Kusuda, Sora Tokui
- [Hello, Hoshi o Kazoete](https://youtu.be/YErKL8h7eUQ) · Riho Iida, Pile, Yurika Kubo
- [SUNNY DAY SONG](https://youtu.be/7FlirmAm01E) · μ's

### Love of Kill

- [Makoto Period](https://youtu.be/y_bD48Pcc-0) · Aika Kobayashi
- [Midnight Dancer](https://youtu.be/lLnvW3aP7r4) · Toshiki Masuda

### Love Stage!!

- [LΦVEST](https://youtu.be/HdRJ6xXKCSc) · SCREEN mode

### Love Through a Prism

- [star flower](https://youtu.be/woDtYI4jEqA) · Chilli Beans.

### Love To-Lie-Angle

- [Motto, nee Motto](https://youtu.be/EG5ehanHR3c) · Erabareshi

### Love Tyrant

- [Koi? de Ai? de Boukun desu!](https://youtu.be/I8tCjDu6Qp8) · Wake Up, Girls!

### Love Unseen Beneath the Clear Night Sky

- [Hikari](https://youtu.be/_eUtav7vS38) · Yui Sakurai
- [Hitohira](https://youtu.be/qwrrXXVLx5c) · Motohiro Hata

### Lovely★Complex

- [Hey! Say!](https://youtu.be/vYYhBqxsxv0) · Hey! Say! 7
- [Kiss ~Kaerimichi no Love Song~](https://youtu.be/SZ1PDEZoocc) · Tegomass

### Lu Over the Wall

- [fight](https://youtu.be/2E_0C99bfco) · YUI
- [Utautai no Ballad](https://youtu.be/BGRJRD3Tah8) · Kazuyoshi Saito

### Lucifer and the Biscuit Hammer

- [BE the HERO](https://youtu.be/nTITF2IralA) · Raon
- [Gyoukou](https://youtu.be/aTpGqUrPN4I) · Half time Old
- [Reflexion](https://youtu.be/7SLX_Z1dn5c) · SpendyMily
- [ZERO](https://youtu.be/yfQJTEcb7-c) · Sano ibuki

### Luck & Logic

- [Meiyaku no Kanata](https://youtu.be/tJEtygoOPT8) · Emi Nitta

### Lucky☆Star

- [CHA-LA HEAD-CHA-LA](https://youtu.be/Mv7RNQtC2Ak) · Aya Hirano
- [Chijou no Hoshi](https://youtu.be/swx4mPWWo3A) · Aya Endo
- [Doraemon no Uta](https://youtu.be/yMdsvk5QURE) · Aya Hirano, Emiri Katou, Kaori Fukuhara, Aya Endo
- [Kogarashi ni Dakarete](https://youtu.be/IHucXnIgPoY) · Aya Hirano
- [Koi no Minoru Densetsu](https://youtu.be/RbYUymfLmp0) · Minoru Shiraishi
- [Misoji Misaki](https://youtu.be/4FZ3ff3jQ4Q) · Hiromi Konno
- [Motteke! Sailor Fuku](https://youtu.be/Gh_AMSkS6us) · Aya Hirano, Emiri Katou, Kaori Fukuhara, Aya Endo
- [Ore no Wasuremono](https://youtu.be/7bd-dJ1fxTk) · Minoru Shiraishi
- [Sore ga, Ai Deshou](https://youtu.be/_z3XnGWBkVA) · Aya Hirano
- [Uchuu Tetsujin Kyoudain](https://youtu.be/W3hNlqg5804) · Aya Hirano

### Lunar Legend Tsukihime

- [Rinne no Hate ni...](https://youtu.be/ZdWRKoDDdZ8) · Fumiko Orikasa

### Lupin III: The Castle of Cagliostro

- [Honoo no Takaramono](https://youtu.be/5dzhgOxlr-U) · BOBBY

### Lupin the Third: The Woman Called Fujiko Mine

- [Duty Friend](https://youtu.be/OOLJjHn1jjk) · NIKIIE

### Lycoris Recoil

- [ALIVE](https://youtu.be/2h-rVO85XBg) · ClariS
- [Hana no Tou](https://youtu.be/Rwzy6Qt8gq8) · Sayuri

## M

### Maboroshi

- [Kamisama ga Orite Kuru Yoru](https://youtu.be/S6Zn4mYtoNE) · Kaori Kawamura
- [Shinon](https://youtu.be/t6qO5lnNgHo) · Miyuki Nakajima

### Macross Delta

- [AXIA~Daisuki de Daikirai~](https://youtu.be/-oHv07ASkRg) · Walküre
- [GIRAFFE BLUES](https://youtu.be/A5eabPSU5Xo) · Walküre
- [God Bless You](https://youtu.be/0ouu7IIlsHU) · Walküre
- [Hametsu no Junjou](https://youtu.be/hW55E695VLo) · Walküre
- [Ichido dake no Koi Nara](https://youtu.be/qHSihFKF5UE) · Walküre
- [Ikenai Borderline](https://youtu.be/6HYHdkEYdQE) · Walküre
- [Kaze wa Yokoku Naku Fuku](https://youtu.be/8z7t-_F7YUs) · Walküre
- [LOVE! THUNDER GROW](https://youtu.be/HfoatV6x-m0) · Walküre
- [Rune ga Pikatto Hikattara](https://youtu.be/JDyCLlVi_64) · Walküre
- [Zettai Reido θ Novatic](https://youtu.be/Hq4ghNWHnTw) · Walküre

### Macross Frontier

- [Ai Oboete Imasu ka](https://youtu.be/_9csO10rmkI) · Megumi Nakajima
- [Ai Oboete Imasu ka ~bless the little queen](https://youtu.be/M-N5M3LpIUE) · Megumi Nakajima
- [Aimo](https://youtu.be/kfN-vkzBGK8) · Megumi Nakajima
- [Aimo~Tori no Hito](https://youtu.be/wO3lCCoWuSc) · Megumi Nakajima
- [Ao no Ether](https://youtu.be/LpHPt0y02CU) · Megumi Nakajima
- [Diamond Crevasse](https://youtu.be/YYxRvpLPyLQ) · May'n
- [Lion](https://youtu.be/fGGTf044UPI) · May'n/Megumi Nakajima
- [Neko Nikki](https://youtu.be/m9BkLYxI8ws) · Megumi Nakajima
- [Northern Cross](https://youtu.be/fazGZtQ5GJg) · May'n
- [Seikan Hikou](https://youtu.be/weWIUylAq0s) · Megumi Nakajima
- [Triangler](https://youtu.be/a3ssJCJ8VMs) · Maaya Sakamoto

### Made in Abyss

- [Endless Embrace](https://youtu.be/01L4CFQdrWA) · MYTH & ROID
- [FOREVER LOST](https://youtu.be/HE5ld2PCWvw) · MYTH & ROID
- [Hanezeve Caradhina](https://youtu.be/mnRoh0lGxwM) · Kevin Penkin ft. Takeshi Saito
- [Katachi](https://youtu.be/ZELk9hJP2Ek) · Riko Azuna
- [Underground River (opening version)](https://youtu.be/cMy0xkzbxfs) · Kevin Penkin ft.Raj Ramayya

### Madoka Magica

- [Connect](https://youtu.be/A8CbP6Pjqko) · ClariS
- [Magia](https://youtu.be/_Gixyv8n-58) · Kalafina

### Magi

- [ANNIVERSARY](https://youtu.be/IuBQFPl0PtM) · SID
- [Eden](https://youtu.be/1Iu8Ifi-Wxk) · Aqua Timez
- [HIKARI](https://youtu.be/aUKppCxhQYc) · ViViD
- [Matataku Hoshi no Shita de](https://youtu.be/F09UPz-I5og) · Porno Graffitti
- [Polaris](https://youtu.be/ZzTULlTB0gs) · Fujifabric
- [Spotlight](https://youtu.be/pQugHUhkDkU) · PENGUIN RESEARCH
- [The Bravery](https://youtu.be/wUcF-k65ers) · supercell
- [V.I.P](https://youtu.be/ZKAxYKc_GeI) · SID
- [With You / With Me](https://youtu.be/Xe84vFQPvjA) · 9nine
- [Yubi Bouenkyou](https://youtu.be/REUPyFuZuJQ) · Nogizaka46

### Magia Record: Puella Magi Madoka Magica Side Story

- [Alethea](https://youtu.be/n8b7gyiRdsk) · ClariS
- [Careless](https://youtu.be/8qPvFIqjsf4) · ClariS
- [Gomakashi](https://youtu.be/DbD6NINlFso) · TrySail
- [Lapis](https://youtu.be/s48uz9-AjCE) · TrySail
- [Nigredo](https://youtu.be/IhMZ-jcya94) · Shito (from ReReGRAPHICS)

### Magic Kaito 1412

- [Ai no Scenario](https://youtu.be/hqmRhLoHt6w) · CHiCO with HoneyWorks
- [Kimi no Matsu Sekai](https://youtu.be/fup6ZYOzIS0) · LAGOON
- [Koi no Jumyou](https://youtu.be/HP0eiuG2hs8) · Galileo Galilei
- [WHITE of CRIME](https://youtu.be/G_usfkbebUE) · REVALCY

### Magic Knight Rayearth

- [Asu e no Yuuki](https://youtu.be/FyyIOY8nrP4) · Keiko Yoshinari
- [Yuzurenai Negai](https://youtu.be/GZnVbAx5BE8) · Naomi Tamura

### Magic Maker: How to Make Magic in Another World

- [Kirameki](https://youtu.be/6WYc1xUphMw) · XIIX
- [Yoake no Uta](https://youtu.be/4sB7ZjQc2VM) · HUMBREADERS

### Magic Repo Man: Dumped by My Party, I'll Cash In With a Cute Support Fairy to Become the Strongest!

- [Iremono](https://youtu.be/Ck5k2DDJGWs) · Kotani
- [Risk Rate](https://youtu.be/SgMwXJSZnbw) · BUDDiiS

### Magical Destroyers

- [Gospelion in a classic love](https://youtu.be/X89u48f7RQo) · The 13th tailor
- [MAGICAL DESTROYER](https://youtu.be/xbYHq2S17R8) · Aimi

### Magical Girl Lyrical Nanoha

- [innocent starter](https://youtu.be/PIZ6lorrBEU) · Nana Mizuki
- [Little Wish ~lyrical step~](https://youtu.be/MK5fxHaLQcs) · Yukari Tamura

### Magical Girl Ore

- [NOISY LOVE POWER☆](https://youtu.be/K5XH8hzBRTs) · Ayaka Ohashi

### Magical Girl Raising Project

- [DREAMCATCHER](https://youtu.be/JbqX4bVdThI) · nano
- [Sakebe](https://youtu.be/dMSNcnrYaGc) · Manami Numakura

### Magical Girl Site

- [Changing point](https://youtu.be/vZqvvANuYoU) · i☆Ris
- [Zenzen Tomodachi](https://youtu.be/Ioa3WSNf_sM) · Haruka Yamazaki

### Magical Girl Spec-Ops Asuka

- [KODO](https://youtu.be/B-Ul35It8AA) · nonoc
- [REBEL FLAG](https://youtu.be/t1Wcq1xGePo) · GARNiDELiA

### Magical Sempai

- [Dame wa Dame](https://youtu.be/zXM8RipLjMg) · Minori Suzuki
- [FANTASTIC ILLUSION](https://youtu.be/iKo5bZjlz1c) · i☆Ris

### Magical Warfare

- [Born to be](https://youtu.be/69bWlh4Lu8M) · nano
- [Senkou no PRISONER](https://youtu.be/dy-XiII4Ywo) · Yuuka Nanri

### Magical★Explorer

- [Double Wings](https://youtu.be/Zu4DILORex0) · ASCA
- [Remedy](https://youtu.be/fjdHwimBhdU) · ASCA

### Magical☆Shopping Arcade Abenobashi

- [Anata no Kokoro ni](https://youtu.be/lyMJ18qdtp4) · Megumi Hayashibara
- [Treat or Gobline](https://youtu.be/e0KGlZzTABM) · Megumi Hayashibara

### Maid Sama!

- [∞ Loop](https://youtu.be/f3bGT1Cfn0g) · heidi.
- [My Secret](https://youtu.be/tOExDsDQm24) · Saaya Mizuno
- [Yokan](https://youtu.be/FyY0mzNdcgE) · heidi.

### Maison Ikkoku

- [Alone Again](https://youtu.be/vXL7y6km0a8) · Gilbert O'Sullivan
- [Begin the Night](https://youtu.be/Yx1KSHj0nmI) · Picasso
- [Get Down](https://youtu.be/WmK_TQ4wSrM) · Gilbert O'Sullivan
- [Hidamari](https://youtu.be/bmeE523u52c) · Kozo Murashita
- [Suki sa](https://youtu.be/cjlH9o_nMgQ) · Anzen Chitai

### Major

- [Faraway](https://youtu.be/sUN6n-xOQHI) · PARADISE GO!! GO!!

### Makeine: Too Many Losing Heroines!

- [CRAZY FOR YOU](https://youtu.be/fWVhcojPqQI) · Shion Wakayama
- [feel my soul](https://youtu.be/7vEp8UPHdnE) · Momoka Terasawa
- [LOVE2000](https://youtu.be/oXZcuHIR5ko) · Hikaru Toono
- [Tsuyogaru Girl](https://youtu.be/HZgpZCk_tbc) · BotchiBoromaru feat. Mossa (from Necry Talkie)

### Malevolent Spirits: Mononogatari

- [Koigoromo](https://youtu.be/vwZEJ6_N32I) · ARCANA PROJECT
- [rebind](https://youtu.be/FCEv7a4TFNU) · TRUE

### Management of Novice Alchemist

- [Fine Days](https://youtu.be/SY5M3xjnX3A) · Nanaka Suwa
- [Hajimaru Welcome](https://youtu.be/a4AgyIEwKhw) · Aguri Onishi

### Mao

- [Bokura ga Uwagaki Suru Sekai](https://youtu.be/aKr-naTCm5E) · 20th Century
- [HEARTLOUD](https://youtu.be/uYbVy7alurA) · Kis-My-Ft2
- [Juai](https://youtu.be/-lkpnQFgjbs) · TRUE
- [Tayutau](https://youtu.be/UGMqI_p8R8I) · Reina Ueda

### Maoyu

- [Mukaikaze](https://youtu.be/sElC_Hu35_g) · YOHKO
- [Unknown Vision](https://youtu.be/xANQxzTx4Os) · Akino Arai

### Maquia: When the Promised Flower Blooms

- [Viator](https://youtu.be/IqxySvn913Q) · rionos

### March comes in like a lion

- [Answer](https://youtu.be/l8G6Hirforo) · BUMP OF CHICKEN
- [Cafune](https://youtu.be/rXAh4YrfJa4) · Brian the Sun
- [Fighter](https://youtu.be/4C0Zt5T8zoc) · BUMP OF CHICKEN
- [Flag o Tatero](https://youtu.be/3-ORq9okvKk) · YUKI
- [Haru ga Kite Bokura](https://youtu.be/ZD4S8d8dUUU) · UNISON SQUARE GARDEN
- [I AM STANDING](https://youtu.be/VDPX5qB_WGs) · RUANN
- [orion](https://youtu.be/evsLwBbWrvk) · Kenshi Yonezu
- [Sayonara Bystander](https://youtu.be/q10KWJaiNjs) · YUKI

### Maria the Virgin Witch

- [ailes](https://youtu.be/1VzIMZNkMAM) · TRUE
- [Philosophy of Dear World](https://youtu.be/ze3FQMt5Qw8) · ZAQ

### Marriagetoxin

- [Kill or Kiss](https://youtu.be/EKfE92OUDJw) · Yurina Hirate
- [Shake na Baby](https://youtu.be/UPdJ1fkXrRM) · AKASAKI

### Mars Red

- [ON MY OWN](https://youtu.be/dQK9e88YKOg) · HYDE
- [Seimei no Aria](https://youtu.be/eOepjxOx8w8) · Wagakki Band

### Mary and The Witch's Flower

- [RAIN](https://youtu.be/qKymy-TvdVE) · SEKAI NO OWARI

### Masamune-kun's Revenge

- [Elemental World](https://youtu.be/qNB894jidmM) · ChouCho
- [Please, please!](https://youtu.be/zGY0ldsYVqc) · Ayaka Ohashi
- [twilight little star](https://youtu.be/Va_9I-jXQ6Y) · ChouCho
- [Wagamama MIRROR HEART](https://youtu.be/c0vSh5uV3Ao) · Ayaka Ohashi

### Mashiro-iro Symphony: The Color of Lovers

- [Authentic symphony](https://youtu.be/qZMkswmDGx4) · ChouCho
- [Suisai Candy](https://youtu.be/yPoM1JXKYoo) · marble

### Mashle

- [Bling-Bang-Bang-Born](https://youtu.be/6gMBmZ28Xg4) · Creepy Nuts
- [Chou Cream Funk](https://youtu.be/-BVqGATtafg) · Philosophy no Dance
- [Knock Out](https://youtu.be/3RQeYmeD-mM) · Taiiku Okazaki
- [Tokyo's Way!](https://youtu.be/41hazqYlo-0) · Shiritsu Ebisu Chuugaku

### May I Ask for One Final Thing?

- [Inferior](https://youtu.be/60edyxugjCA) · Shiyui
- [Senjou no Hana](https://youtu.be/qYpK36ZIEeU) · CHiCO with HoneyWorks

### Mayo Chiki!

- [Be Starters!](https://youtu.be/955FLiGKdj0) · Eri Kitamura

### Mecha-Ude: Mechanical Arms

- [karma](https://youtu.be/5WchBqPR8yE) · Setsuko (Kuhaku Gokko)
- [VORTEX](https://youtu.be/_dJVvXj1nec) · Setsuko (Kuhaku Gokko)

### Mechanical Marie

- [Cross heart~Itsuwari no Nai Kimochi (duet ver.)](https://youtu.be/5HzEW9C8nxg) · Nao Toyama & Ami Koshimizu
- [Honto to Uso](https://youtu.be/RoULoR1exNk) · Harutya

### Medaka Box

- [BELIEVE](https://youtu.be/BV7PfwR4WW4) · Minami Kuribayashi
- [HAPPY CRAZY BOX](https://youtu.be/z2C6kJdf1Lo) · Minami Kuribayashi
- [Want to be winner!](https://youtu.be/cm7sQH-fBRY) · Megumi Ogata

### Medaka Kuroiwa is Impervious to My Charms

- [Ame Tokimeki Koimoyou](https://youtu.be/VK58vWsP-2Y) · Iroha ni Hohetto AyaFubuMi
- [Is this love?](https://youtu.be/AO0cY5C1-oc) · Rikako Aida
- [Kyun Api](https://youtu.be/KwNpNGuDN1A) · Kaori Maeda

### Medalist

- [Atashi no Dress](https://youtu.be/QRspWexAiyw) · neguse.
- [BOW AND ARROW](https://youtu.be/tpnu2s-Agjg) · Kenshi Yonezu

### Megalobox

- [Bite](https://youtu.be/kE9a0GWCcv0) · LEO Imai
- [El Canto del Colibrí](https://youtu.be/PBk9I6ic4EA) · mabanua
- [Kakatte Koi yo](https://youtu.be/hZ3qw308zew) · NakamuraEmi

### Mekakucity Actors

- [Ayano no Koufuku Riron](https://youtu.be/QGuw1-9umgY) · Jin ft. Aki Okui
- [days](https://youtu.be/rju7DACS6Sc) · Jin ft. Lia
- [daze](https://youtu.be/3iWMuek4zf4) · Jin ft. MARiA from GARNiDELiA
- [Headphone Actor](https://youtu.be/nnyACg_WQLw) · Jin ft. LiSA
- [Summertime Record](https://youtu.be/TAgyp_cyo9s) · Jin
- [Yuukei Yesterday](https://youtu.be/FYDhRZZf0dk) · Jin ft. LiSA

### Metallic Rouge

- [Rouge](https://youtu.be/SJnDxi5P2Ng) · YU-KA
- [Scarlet](https://youtu.be/76fQG1yfZlY) · DAZBEE

### Metropolis

- [I CAN'T STOP LOVING YOU](https://youtu.be/tJ2e3uiceKE) · Ray Charles
- [ST. JAMES INFIRMARY](https://youtu.be/YpgS6Un4u1c) · Atsuki Kimura

### MF Ghost

- [JUNGLE FIRE](https://youtu.be/4gcCDa5usGM) · Yu Serizawa feat. MOTSU
- [Stereo Sunset (Prod. AmPm)](https://youtu.be/z4gLWxgi3jE) · Himika Akaneya

### Michiko & Hatchin

- [Best Friend](https://youtu.be/GT6HXisVaB4) · KARUTETTO

### Midnight Occult Civil Servants

- [dis-communicate](https://youtu.be/vLXpe5g0ou8) · Jun Fukuyama
- [Yakusoku no Overture](https://youtu.be/5HCuxZajBI0) · Shunichi Toki

### Migi&Dali

- [Skyline](https://youtu.be/l7Ofzs10-b4) · Nulbarich
- [Yuumagadoki](https://youtu.be/QymmkKNb2dU) · Soraru to Rib

### Minami-ke

- [Keikenchi Joushouchuu☆](https://youtu.be/rY-LtltQonQ) · Rina Satoh, Marina Inoue, Minori Chihara

### Miss Caretaker of Sunohara-sou

- [Bitter Sweet Harmony](https://youtu.be/1RcbGQSwxw4) · Megumi Nakajima
- [Sonna no Boku ja Nai.](https://youtu.be/J_yHBoVpLt8) · Shino Shimoji

### Miss Kobayashi's Dragon Maid

- [Aozora no Rhapsody](https://youtu.be/A2qfQD-P0Ew) · fhána
- [Boku-tachi no Hibi](https://youtu.be/EuB_fFyVVR8) · Sachiko Kobayashi
- [Namida no Parade](https://youtu.be/0xW95IfvvPQ) · fhána
- [Negaigoto](https://youtu.be/YMtJk1vBSps) · kotringo

### Miss Kuroitsu from the Monster Development Department

- [Destiny](https://youtu.be/QNk4vqtBZS0) · Maybe ME
- [Special Force](https://youtu.be/F87Bnzf2QOg) · AXXX1S

### Mission: Yozakura Family

- [fam!](https://youtu.be/eNLIUc1AWzo) · CHiCO
- [Kekkon Koushinkyoku](https://youtu.be/JTX72PxQBEM) · ASOBI Doumei
- [Secret Operation](https://youtu.be/mSnBK7BDXFI) · fripSide feat. Yoshino Nanjo
- [Unmei-chan](https://youtu.be/kovJb35kpvA) · Ikimonogakari
- [What's "KAZOKU"?](https://youtu.be/05f6tEhsXqg) · Sakurazaka46

### Mistress Kanan is Devilishly Easy

- [Hatsukoi Moment](https://youtu.be/R_sLkSV5Abw) · Faulieu.
- [Pop Snack Junk na HUNNY](https://youtu.be/zg9fsJ4klO8) · Aogiri Koukou

### MM!

- [More-more LOVERS!!](https://youtu.be/vi5szmy2S18) · Natsuko Aso

### Mob Psycho 100

- [1](https://youtu.be/PB4VaN_qV3Q) · MOB CHOIR
- [99](https://youtu.be/aFPGhSkx7eA) · MOB CHOIR
- [99.9](https://youtu.be/Ip7H4dXrfMM) · MOB CHOIR feat. sajou no hana
- [Cobalt](https://youtu.be/NWwDm5AUFFw) · MOB CHOIR
- [Exist](https://youtu.be/UvnI1Sk5w2w) · MOB CHOIR
- [Gray](https://youtu.be/utjiq0hs7EU) · sajou no hana
- [Mabuta no Ura](https://youtu.be/yF-58z4pROw) · sajou no hana
- [Memo Sepia](https://youtu.be/YmAteKHBeA0) · sajou no hana
- [Refrain Boy](https://youtu.be/GIwaPalu9dI) · ALL OFF

### Mobile Suit Gundam

- [10 YEARS AFTER](https://youtu.be/NP63z97-EwA) · Chihiro Yonekura
- [Akatsuki no Kuruma ~ReTracks](https://youtu.be/kyKs53JNHiY) · FictionJunction YUUKA
- [Anna ni Issho Datta no ni](https://youtu.be/Wqsoiun3pnY) · See-Saw
- [Arashi no Naka de Kagayaite](https://youtu.be/vwGBwi82E7g) · Chihiro Yonekura
- [Ash Like Snow](https://youtu.be/COk-tUfGtBo) · the brilliant green
- [B-Bird](https://youtu.be/Q9_iCZvg27Q) · earthmind
- [Believe](https://youtu.be/DmwmFYeUfdg) · Nami Tamaki
- [BEYOND THE TIME ~Möbius no Sora o Koete~](https://youtu.be/DPYCaIbUz7A) · TM Network
- [BROKEN MIRROR](https://youtu.be/zH-j-4iDwTQ) · BOOM BOOM SATELLITES
- [Daybreak's Bell](https://youtu.be/y4B9GNs_Vyg) · L'Arc-en-Ciel
- [Distance](https://youtu.be/brMcQIbau0M) · FictionJunction
- [Eien ni Amuro](https://youtu.be/1YkGU5eFqSo) · Kou Ikeda
- [Eien no Astraea](https://youtu.be/czO1ZG8u1AY) · Kou Shibasaki
- [Fighter](https://youtu.be/ZxCSn2osKQQ) · KANA-BOON
- [FIND THE WAY](https://youtu.be/U1NSQ9eMBcw) · Mika Nakashima
- [Freesia](https://youtu.be/mI-mWEyORWg) · Uru
- [Friends](https://youtu.be/yiOda_oSVIU) · Stephanie
- [Hakanaku mo Towa no Kanashi](https://youtu.be/4LeFmvLA_Co) · UVERworld
- [Hasen no Namida](https://youtu.be/ePMhXgWlA9I) · Masayoshi Yamazaki
- [Hoshikuzu no Sunadokei](https://youtu.be/eGbG_XuGp5o) · Takayuki Hattori Presents GUNDAM THE ORIGIN featuring yu-yu
- [Houseki no Hibi](https://youtu.be/8O6Qidwe618) · AiNA THE END
- [I'ts Just Love](https://youtu.be/0x9EoG1HpjQ) · Lumi Ohishi
- [INVOKE](https://youtu.be/rkcaLGdwXcs) · T.M.Revolution
- [Itsuka Sora ni Todoite](https://youtu.be/oIskrahwiCc) · Megumi Shiina
- [JUST COMMUNICATION](https://youtu.be/I320E9Kg0z4) · TWO-MIX
- [Kaze yo 0074](https://youtu.be/wtSuTbB4h_M) · Takayuki Hattori Presents GUNDAM THE ORIGIN featuring Takumi Ishida
- [Kimi yo Kedakaku Are](https://youtu.be/cHyCkGHG6Pw) · Shiyui
- [merry-go-round](https://youtu.be/npkimnlrafY) · CHEMISTRY
- [Möbius](https://youtu.be/3y31G27Rn_U) · Hiroyuki Sawano feat. mpi & Laco & Benjamin
- [Namida no Mukou](https://youtu.be/YLYEoJS5HNM) · Stereopony
- [Plazma](https://youtu.be/02Ap3uMNiw8) · Kenshi Yonezu
- [Prototype](https://youtu.be/DhkiRsS9K8I) · Chiaki Ishikawa
- [RAGE OF DUST](https://youtu.be/PEVBOsSZkN8) · SPYAIR
- [Raise your flag](https://youtu.be/h8MB492MXgE) · MAN WITH A MISSION
- [RE:I AM](https://youtu.be/ptwH69_0EAo) · Aimer
- [Realize](https://youtu.be/AuMqQ6118QY) · Nami Tamaki
- [Red:birthmark](https://youtu.be/F9lZNgbOL5c) · AiNA THE END
- [RHYTHM EMOTION](https://youtu.be/FdyJDp_8FUs) · TWO-MIX
- [RIVER](https://youtu.be/Sr4liCNjR34) · Tatsuya Ishii
- [Ryuusei no Namida](https://youtu.be/HFIarLs7Cdk) · CHiAKi KURiYAMA
- [Senka no Tomoshibi](https://youtu.be/ziFPWtLpWHc) · Yuko Suzuhana
- [Senkou](https://youtu.be/oPGtAA2HaS8) · \[Alexandros\]
- [Shounen no Hate](https://youtu.be/KrqAUYEtkgY) · GRANRODEO
- [Shukufuku](https://youtu.be/2eNEQ0cQtkI) · YOASOBI
- [Sora no Kanata de](https://youtu.be/rm-YiQ4QSHI) · Hiroko Moriguchi
- [STEEL -Tekketsu no Kizuna-](https://youtu.be/gpoVQW2gEY0) · TRUE
- [Survivor](https://youtu.be/f48dPf3jWsE) · BLUE ENCOUNT
- [Tooi Kioku](https://youtu.be/R0yI-r2LXEQ) · Megumi Shiina
- [trust you](https://youtu.be/KBn0mNHeU-M) · Yuna Ito
- [Wana](https://youtu.be/keQI3EHZlEE) · THE BACK HORN

### Mobile Suit Zeta Gundam

- [Hoshizora no Believe](https://youtu.be/ffwlMWxOBj8) · Mami Ayukawa
- [Mizu no Hoshi e Ai o Komete](https://youtu.be/DH3Ywt7mQa4) · Hiroko Moriguchi

### Mono

- [Many Merry Memories!](https://youtu.be/ztQLIT_wY0Q) · Cinephoto-bu
- [Weekend Roll](https://youtu.be/poE4cgooPfY) · halca

### Monogatari Series: Off & Monster Season

- [UNDEAD](https://youtu.be/BryspbM6s3E) · YOASOBI

### Monogatari Series Second Season

- [Ai o Utae](https://youtu.be/KIgnD4gstY8) · Luna Haruna
- [snowdrop](https://youtu.be/MCJe5IiCEto) · Luna Haruna × Marina Kawano
- [Sono Koe o Oboeteru](https://youtu.be/4PYI37KrmC4) · Marina Kawano

### Mononoke

- [Kagen no Tsuki](https://youtu.be/aosCAYON2QU) · Ryouta Komatsu×Charlie Kosei
- [Love Sick](https://youtu.be/iCJnszeN-Nc) · AiNA THE END
- [Natsu no Hana](https://youtu.be/9tmcOccV4KI) · JUJU

### Monster Girl Doctor

- [Campanella Hibiku Sora de](https://youtu.be/tVNaDJLOLgI) · ARCANA PROJECT
- [Yasashisa no Namae](https://youtu.be/nB6MUavBNig) · Aina Suzuki

### Monthly Girls' Nozaki-kun

- [Kimi ja Nakya Dame Mitai](https://youtu.be/exYRNF0miVM) · Masayoshi Oishi

### Moonrise

- [Daijoubu](https://youtu.be/iGRotRPWEJ4) · AiNA THE END

### More than a Married Couple, but Not Lovers.

- [Stuck on you](https://youtu.be/FBcPZieacUg) · Nowlu
- [Swallows](https://youtu.be/wYFjUrTha_w) · Nowlu
- [TRUE FOOL LOVE](https://youtu.be/XNeOPXrjrno) · Liyuu

### Moriarty the Patriot

- [ALPHA](https://youtu.be/_15JlY6iOhc) · STEREO DIVE FOUNDATION
- [DYING WISH](https://youtu.be/tzg7L0ZXL9c) · Tasuku Hatanaka
- [OMEGA](https://youtu.be/Ifw2ccAFTvM) · STEREO DIVE FOUNDATION
- [TWISTED HEARTS](https://youtu.be/cJe9UGHkoZQ) · Tasuku Hatanaka

### Moribito: Guardian of the Spirit

- [Itoshii Hito e](https://youtu.be/WAefyic9gLI) · Sachi Tainaka
- [SHINE](https://youtu.be/ghDSPJFPKC8) · L'Arc~en~Ciel

### Mother of the Goddess' Dormitory

- [Naughty Love](https://youtu.be/ne56W3ql4b0) · Megami-ryousei
- [Zettai! Kimi Sengen♡](https://youtu.be/1q1Ql3FP_Ds) · Megami-ryousei+α

### Motto To LOVE-Ru

- [Baby Baby Love](https://youtu.be/jMZop51ytAg) · Haruka Tomatsu
- [Loop-the-Loop](https://youtu.be/tigBV96COxU) · KOTOKO

### Mr Love: Queen's Choice

- [Nibi-iro no Yoake](https://youtu.be/HaOt-pOd_24) · Yutaro Miura

### Mr. Osomatsu

- [Hanamaru Pippi wa Yoiko dake](https://youtu.be/Zzkkq6Hd0mo) · AOP
- [Zenryoku Batankyuu](https://youtu.be/ATL_UzkbnQU) · AOP

### Mr. Villain's Day Off

- [Yuuho](https://youtu.be/UxuYBdXGpr8) · Ivudot

### Mushi-Shi

- [SHIVER](https://youtu.be/wqLVrqHvSJg) · Lucy Rose
- [The Sore Feet Song](https://youtu.be/nDOEejaljYY) · Ally Kerr

### Mushoku Tensei

- [Hikari no Uta](https://youtu.be/GHXOutwjqyw) · Yuiko Ohara
- [Ichiru](https://youtu.be/r5DeWy_TxXs) · Yuiko Ohara
- [Inori no Uta](https://youtu.be/RIkDbB3De_8) · Yuiko Ohara
- [Inori, Owareba](https://youtu.be/23rHevTW288) · Mika Nakashima
- [Kage Kurabe no Uta](https://youtu.be/fDcufjgMoSA) · Yuiko Ohara
- [Kaze to Yuku Michi](https://youtu.be/mUZEnAeUvgA) · Yuiko Ohara
- [Keishou no Uta](https://youtu.be/uFtCdcbEuc8) · Yuiko Ohara
- [Ketsui no Uta](https://youtu.be/NvaiTxBEnh0) · Yuiko Ohara
- [Mamoritai Mono](https://youtu.be/v7FApIxb4Y8) · Yuiko Ohara
- [Mebuki no Uta](https://youtu.be/ARKWdKzLCvA) · Yuiko Ohara
- [Mezame no Uta](https://youtu.be/NEh3-Qmq1LE) · Yuiko Ohara
- [Musubime](https://youtu.be/wbq1Q0iykIw) · Yuiko Ohara
- [On the Frontline](https://youtu.be/HOiG8xfhadI) · HITORIE
- [spiral](https://youtu.be/dJth8oW7CAQ) · LONGMAN
- [Tabibito no Uta](https://youtu.be/V7tcjHd68WU) · Yuiko Ohara
- [Tabibito no Uta](https://youtu.be/hZ6TnKvB2rc) · Yuiko Ohara
- [Tooku no Komori no Uta](https://youtu.be/lDeIjANwEOM) · Yuiko Ohara
- [Tsubasa](https://youtu.be/s9u7oQ7aaV0) · Shion Wakayama

### My Awkward Senpai

- [Bukiyou na I love you](https://youtu.be/ZfoRV1RiVXs) · angela
- [Bukiyou ni Kimi no Tonari](https://youtu.be/R79goGJDl4M) · Ami Maeshima

### My Bride is a Mermaid

- [Asu e no Hikari](https://youtu.be/rg0tRAy4oEo) · Asuka Hinoi
- [Romantic summer](https://youtu.be/zK5o8a00VCk) · SUN&LUNAR

### My Clueless First Friend

- [Alcor to Polaris](https://youtu.be/wajsfn1W9Ss) · Reina Kondo
- [Kokorone](https://youtu.be/mlWCy4lybhk) · Kitri

### My Daughter Left the Nest and Returned an S-Rank Adventurer

- [homeward journey](https://youtu.be/5oB0lRIw22M) · yanaginagi
- [Sen](https://youtu.be/ZpLWHJtBwWw) · Yoshino Nanjo

### My Deer Friend Nokotan

- [Shika-iro Days](https://youtu.be/fxPcJTU-A8U) · Shika-bu
- [Shika Senbei no Uta](https://youtu.be/a84RdRtUf8U) · Megumi Han & Saki Fujita

### My Dress-Up Darling

- [Ao to Kirameki](https://youtu.be/T7lOP8v1ZCc) · Spira Spica
- [Kawaii Kaiwai](https://youtu.be/7ZOLkBqnQo4) · PiKi
- [Koi no Yukue](https://youtu.be/koefb_pSStw) · Akari Akase
- [Sunsun Days](https://youtu.be/QLoyZcco8NQ) · Spira Spica

### My First Girlfriend is a Gal

- [GAL-tic LOVE](https://youtu.be/sFWjoYYhdGs) · Erabareshi
- [Hajimete no SEASON](https://youtu.be/8OjsytZRtRQ) · Junjou no Afilia

### My Friend's Little Sister Has It In for Me!

- [Hoshi no Kodou](https://youtu.be/nXg8zwX9A9E) · Kohana Lam
- [Uza Kawaikute Nani ga Warui!](https://youtu.be/pQoFD3kyeVE) · Akami Karubi

### My Girlfriend is Shobitch

- [Eien Labyrinth](https://youtu.be/xwBP6fRzcaA) · Aoi Yuki

### My Happy Marriage

- [Anata no Soba ni.](https://youtu.be/m-ZAYFjSKWw) · riria.
- [Shiawase na Yakusoku.](https://youtu.be/k7fWYddaKZo) · riria.
- [Tsukikage Okuri](https://youtu.be/oUG3u4uP89Y) · Kashitaro Ito

### My Hero Academia

- [Ashiato](https://youtu.be/za4bPHPdmlE) · the peggies
- [CATCH!!!](https://youtu.be/o_UKclYQlc8) · THREEE
- [Curtain Call](https://youtu.be/m-Fhzepy7L8) · Yuuri
- [Dakara, Hitori ja Nai](https://youtu.be/qDxbghUTZAE) · Little Glee Monster
- [Datte Atashi no Hero](https://youtu.be/8A0hgdWuRnI) · LiSA
- [Empathy](https://youtu.be/2Yo5sMvyRIo) · ASIAN KUNG-FU GENERATION
- [Flowers](https://youtu.be/_hc1g7chGfk) · ASIAN KUNG-FU GENERATION
- [Gift](https://youtu.be/ymHi_JaDEmQ) · Vaundy
- [Here](https://youtu.be/qU3dTM8q6BA) · Yuly
- [HERO A](https://youtu.be/sM3WYL8JVZ0) · Yuly
- [Heroes](https://youtu.be/_O10BS6Md5g) · Brian the Sun
- [Higher Ground](https://youtu.be/7-RV9FIbDp0) · sumika
- [Hitamuki](https://youtu.be/CO3TkDBCMMs) · SUPER BEAVER
- [Homunculus](https://youtu.be/m1_Z_-2uAco) · Vaundy
- [I](https://youtu.be/KxaM3RMTWI0) · BUMP OF CHICKEN
- [Kekka Orai](https://youtu.be/KYXRCjS-1Tk) · Kocchi no Kento
- [Kitakaze](https://youtu.be/uEO_Qo1OaaY) · SIX LOUNGE
- [Koukai no Uta](https://youtu.be/eM5-2_NoO7w) · Sayuri
- [Long Hope Philia (TV Limited)](https://youtu.be/1C7diIYRVMk) · Masaki Suda
- [Make my story](https://youtu.be/4GHKBYPC9AI) · Lenny code fiction
- [Merry-Go-Round](https://youtu.be/eVbufROUlTA) · MAN WITH A MISSION
- [Might⁺U](https://youtu.be/P3HvdBkJQxI) · Makayla Phillips
- [Miss You](https://youtu.be/TUdeI7YGE0U) · shytaupe
- [No.1](https://youtu.be/rC6wtnFDygQ) · DISH//
- [Odd Future](https://youtu.be/dOVWGxU5YsU) · UVERworld
- [Peace Sign](https://youtu.be/EJAEzPwcQPs) · Kenshi Yonezu
- [Polaris](https://youtu.be/fMU6nclDzNs) · BLUE ENCOUNT
- [Rokutousei](https://youtu.be/7EqdN8jppSo) · ZARAME
- [Shout Baby](https://youtu.be/YOnqT1xVTM0) · Ryokuoushoku Shakai
- [SKETCH](https://youtu.be/CpYZYjy8ELk) · Kiro Akiyama
- [Sora ni Utaeba](https://youtu.be/MUGYErw8QU0) · amazarashi
- [Speed](https://youtu.be/IYyjVCrjLVs) · yutori
- [Star Marker](https://youtu.be/BOKqpx_4xrA) · KANA-BOON
- [Ta ga Tame](https://youtu.be/IIK-jV2mzY0) · TK from Ling tosite sigure
- [The Day](https://youtu.be/N8wfYwSDTa4) · Porno Graffitti
- [THE REVO](https://youtu.be/mIJUrQVjlj4) · Porno Graffitti
- [Tsubomi](https://youtu.be/9kyiykgZp2Y) · Omoinotake
- [Update](https://youtu.be/xukS_dTfK1w) · miwa
- [Uso ja Nai](https://youtu.be/z5-WTtgT8eE) · Soushi Sakiyama

### My-HiME

- [It's only the fairy tale](https://youtu.be/lUFOdRYhDEg) · Yuko Miyamura
- [Shining☆Days](https://youtu.be/enphJVt2nxc) · Minami Kuribayashi

### My Home Hero

- [Ai no Uta](https://youtu.be/zzFapn42VAo) · Chiai Fujikawa
- [Decided](https://youtu.be/6MgpGQ1g8bk) · Dizzy Sunfist

### My Instant Death Ability is Overpowered

- [Haze](https://youtu.be/UtB65_xIT0k) · Anna Suzuki
- [Killer Bars](https://youtu.be/RuwMmqbbJZY) · Hilcrhyme

### My Isekai Life: I Gained a Second Character Class and Became the Strongest Sage in the World!

- [Gohan da yo! Dadadadan!!](https://youtu.be/laL8E-Tfh2g) · Surachans△
- [Mujikaku no Tensai](https://youtu.be/a95nMYkvMGg) · Non Stop Rabbit

### My Life As Inukai's Dog

- [Gyakkyou☆Fuwaku☆Fraction](https://youtu.be/1NuTNpirpXk) · Miyuki Hashimoto, Yui Sakakibara, Rita with AiRI, Ayumi., Rekka Katakiri, Yumi Kawamura, Sayaka Sasaki, Duca, Mitsuki Nakae, nomico, Aki Misato, yozuca\*, rino, riya(eufonius)

### My Little Monster

- [Q&A Recital!](https://youtu.be/hUx0dhWAj-U) · Haruka Tomatsu
- [White Wishes](https://youtu.be/lqlD-T04-GI) · 9nine

### My Love Story!!

- [Gradation](https://youtu.be/x1QqL7A44FM) · KANA-BOON feat. Yuuho Kitazawa
- [Miraikei Answer](https://youtu.be/WrlC6WbpjLg) · TRUSTRICK
- [Shiawase no Arika](https://youtu.be/Zc3p1DiaSzU) · LOCAL CONNECT
- [Trick Art](https://youtu.be/A1sNn3maOW0) · Ryujin Kiyoshi

### My Mental Choices Are Completely Interfering With My School Romantic Comedy

- [S・M・L☆](https://youtu.be/V85Db8Yftyw) · Afilia Saga

### My Neighbor Totoro

- [Sanpo](https://youtu.be/jjXuqRghFOc) · Azumi Inoue
- [Tonari no Totoro](https://youtu.be/FA9Ho0i1MiQ) · Azumi Inoue

### My New Boss Is Goofy

- [Hanataba](https://youtu.be/c4hS8hvClLU) · Lenny code fiction
- [Planetaria](https://youtu.be/rpQbpFQ6yAo) · Fujifabric

### My Next Life as a Villainess: All Routes Lead to Doom!

- [Andante ni Koi o Shite!](https://youtu.be/sA9klAAcwfs) · angela
- [BAD END](https://youtu.be/V6UR-XxeuGs) · Shouta Aoi
- [give me ♡ me](https://youtu.be/2MtlTonFh6M) · Shouta Aoi
- [Hare Nochi Hallelujah!](https://youtu.be/xxuB1lmcqt8) · angela×Shouta Aoi
- [Otome no Route wa Hitotsu ja Nai!](https://youtu.be/zJreF6c_0qE) · angela

### My One-Hit Kill Sister

- [Follow You!](https://youtu.be/9IJtHebm11E) · TrySail
- [Karei One Turn](https://youtu.be/hS8QcNtaf6k) · TrySail
- [Mukyuu Platonic](https://youtu.be/3MaCATg6W90) · VALIS

### My Ribdiculous Reincarnation

- [Nannan desu ka?](https://youtu.be/EFTkw1ggJTY) · shallm
- [Tensei Ganbou](https://youtu.be/AaHG2iz1oj4) · shukatsuclub

### My Roommate is a Cat

- [Kimi no Tonari Watashi no Basho](https://youtu.be/FvNBeM2Ynxw) · Yoshino Nanjo
- [Unknown World](https://youtu.be/ZVqUb8tViwg) · Schrödinger's Cat adding kotringo

### My Senpai Is Annoying

- [Annoying! Sunsun Week!](https://youtu.be/G5LaznEd4gU) · Tomori Kusunoki, Saori Hayami, Reina Aoyama, Aoi Koga
- [Niji ga Kakaru made no Hanashi](https://youtu.be/eM7tcHKy0t0) · Yui Horie

### My Sister, My Writer

- [Secret Story](https://youtu.be/l4zC_mLkvGI) · Purely Monster

### My Status as an Assassin Obviously Exceeds the Hero's

- [Issen](https://youtu.be/INpItfN0hk0) · VESPERBELL
- [Like Gravity](https://youtu.be/5r3qMfB3PWw) · BONNIE PINK

### My Stepmom's Daughter is My Ex

- [Deneb to Spica](https://youtu.be/PIi9Usn4-s8) · DIALOGUE+
- [Futari Pinocchio](https://youtu.be/QfZauOizeR4) · harmoe

### My Teen Romantic Comedy SNAFU

- [Diamond no Jundo ~Yui Ballade~](https://youtu.be/vgxQHeDv1bg) · Nao Toyama
- [Harumodoki](https://youtu.be/OqpVlp-efzM) · yanaginagi
- [Megumi no Ame](https://youtu.be/kFEN7uCd5to) · yanaginagi
- [Yukitoki](https://youtu.be/rbgLbOssILo) · yanaginagi

### My Tiny Senpai

- [sugar](https://youtu.be/YCK4bhZMp0A) · YU-KA

### My Unique Skill Makes Me OP Even at Level 1

- [Chase Me](https://youtu.be/yimD_g1j-08) · Nora from Konya, anomachikara
- [Tambourine no Naru Oka](https://youtu.be/FVNj-jJkzmQ) · Airi Miyakawa

### My Wife Has No Emotion

- [Wave](https://youtu.be/Is82Uj25vd4) · Miisha Shimizu

### Myriad Colors Phantom World

- [Junshin Always](https://youtu.be/DcunH3lcEiU) · Azusa Tadokoro
- [Naked Dive](https://youtu.be/005gbsXmgvU) · SCREEN mode

### Myself; Yourself

- [Kimi to Yozora to Sakamichi to](https://youtu.be/LrVYb09IFa8) · Kanako Ito

### Mysterious Disappearances

- [Akaku Somete Shinzou](https://youtu.be/AdsVM03gyMA) · Nonoka Obuchi
- [Hazard Symbol](https://youtu.be/5gMCbho4vho) · yuyu

## N

### Nabari no Ou

- [Aru ga Mama](https://youtu.be/ULfO9CiJR8Q) · Anamu & Maki
- [CRAWL](https://youtu.be/N0WNZfoj7LE) · VELTPUNCH
- [HIKARI](https://youtu.be/jSh9GG7Lq3s) · ELISA

### Nadia: The Secret of Blue Water

- [Blue Water](https://youtu.be/vSJEimhFVGA) · Miho Morikawa

### Nagasarete Airantou

- [Days](https://youtu.be/i2hTTS99Tvw) · Yui Horie
- [Koi Suru Tenkizu](https://youtu.be/OOsLzqTy3y4) · Yui Horie
- [Say cheese!](https://youtu.be/ICGIBA6IB7U) · Yui Horie

### NAKAIMO: My Little Sister Is Among Them!

- [Choose me♡Darling](https://youtu.be/WVgsmlTLAKk) · StylipS

### Nana

- [a little pain](https://youtu.be/xW0qn2Ez_FE) · OLIVIA
- [Kuroi Namida](https://youtu.be/JH2ypl5ath0) · ANNA TSUCHIYA inspi' NANA(BLACK STONES)
- [LUCY](https://youtu.be/YkS9di-ZXQo) · ANNA TSUCHIYA inspi' NANA(BLACK STONES)
- [rose](https://youtu.be/k_MOplEpe1o) · ANNA inspi' NANA(BLACK STONES)
- [Rose](https://youtu.be/7QJyx0yhRjM) · Anna Tsuchiya
- [Stand By Me](https://youtu.be/b-AKyMwdmoU) · ANNA TSUCHIYA inspi' NANA(BLACK STONES)
- [Starless Night](https://youtu.be/YVk3rZwWk9o) · OLIVIA inspi' REIRA(TRAPNEST)
- [Winter sleep](https://youtu.be/1OzJVlp-qO4) · OLIVIA inspi' REIRA(TRAPNEST)
- [Wish](https://youtu.be/9yckAlPbWPA) · OLIVIA inspi' REIRA(TRAPNEST)

### Nanana's Buried Treasure

- [Butterfly Effect](https://youtu.be/UsRPUylSoEU) · Shiritsu Ebisu Chuugaku
- [Kasuka na Hisoka na Tashika na Mirai](https://youtu.be/71RCQtGRjjg) · Sphere

### Naruto

- [ALIVE](https://youtu.be/8OOEDENv3Ms) · RAICO
- [Ao no Lullaby](https://youtu.be/PG99C5R0m_8) · Kuroneko Chelsea
- [Bacchikoi!!!](https://youtu.be/gq7cgD0VU2Q) · DEV PARADE
- [Black Night Town](https://youtu.be/C1IW5rBLoys) · Akihisa Kondou
- [Blood Circulator](https://youtu.be/psUh0fbszsw) · ASIAN KUNG-FU GENERATION
- [Blue Bird](https://youtu.be/udNgJUiBCRg) · Ikimonogakari
- [Broken Youth](https://youtu.be/m7EPuB7fv6M) · NICO Touches the Walls
- [By My Side](https://youtu.be/3mKRHFe08g0) · Hemenway
- [Cascade](https://youtu.be/yJSib9jmsok) · UNLIMITS
- [CLOSER](https://youtu.be/mguVfQmYPu0) · Joe Inoue
- [Dame Dame da](https://youtu.be/Bzhe2jSaFEA) · Shiori Tomita
- [Ding! Dong! Dang!](https://youtu.be/VNFbG9bCDrs) · TUBE
- [distance](https://youtu.be/l-PeSNvZi0E) · LONG SHOT PARTY
- [Diver](https://youtu.be/nuxZTnJE_OE) · NICO Touches the Walls
- [FLAME](https://youtu.be/HQHSUTTcprk) · DISH//
- [For You](https://youtu.be/AD1-R7PxYx8) · AZU
- [FREEDOM](https://youtu.be/Fyo2qYenkRU) · HOME MADE Kazoku
- [Future Eve](https://youtu.be/uS-wFtRE2mY) · OKAMOTO'S
- [GO!!!](https://youtu.be/5etD8mRAsio) · FLOW
- [Good Bye, Good Luck](https://youtu.be/cGNRGqYT4Vo) · TOTALFAT
- [Guren](https://youtu.be/ZMWnvpacY9w) · DOES
- [Hajimete Kimi to Shabetta](https://youtu.be/KGiK_44feDk) · Gagaga SP
- [Harmonia](https://youtu.be/uoU6MZ1LbRo) · RYTHEM
- [Haruka Kanata](https://youtu.be/wCqpacYI6b0) · ASIAN KUNG-FU GENERATION
- [Hero's Come Back!!](https://youtu.be/o2Dw_lf3JMg) · nobodyknows+
- [Hotaru no Hikari](https://youtu.be/7GMPeHFy2Dk) · Ikimonogakari
- [I Can Hear](https://youtu.be/xr_hJFmTDbE) · DISH//
- [if](https://youtu.be/FCOZHrT_nbw) · Kana Nishino
- [Ima made Nando mo](https://youtu.be/UdnjEeE75GQ) · The Mass Missile
- [Jitensha](https://youtu.be/2mgh1OYtUns) · OreSkaBand
- [Kanashimi wo Yasashisa ni](https://youtu.be/rBnJ7KB9rPc) · little by little
- [Kara no Kokoro](https://youtu.be/B3GdBgj5m6s) · Anly
- [Kaze](https://youtu.be/bu2YH6eCfJ8) · Yamazaru
- [Kimi Monogatari](https://youtu.be/n5EiVGT3oQM) · little by little
- [Kono Koe Karashite](https://youtu.be/ipWMESv3miA) · AISHA feat. CHEHON
- [Lie-Lie-Lie](https://youtu.be/rb5vOZrt8m4) · DJ OZMA
- [Line](https://youtu.be/_joNo4A-8oU) · Sukima Switch
- [Long Kiss Good Bye](https://youtu.be/GfBy4Uqb4JA) · HALCALI
- [Lovers](https://youtu.be/vvN8jr-CGiE) · 7!!
- [Mayonaka no Orchestra](https://youtu.be/XH2izKVM0hY) · Aqua Timez
- [Mezamero! Yasei](https://youtu.be/urRWj16KwWs) · MATCHY with QUESTION?
- [Michi ~to you all](https://youtu.be/PPUdFkkyVlw) · aluto
- [Moshimo](https://youtu.be/C8h7FhS_ZDA) · Daisuke
- [MOTHER](https://youtu.be/PmFVz_dIIFc) · MUCC
- [My ANSWER](https://youtu.be/oaLO9BwX4RE) · SEAMO
- [Nagareboshi Shooting Star](https://youtu.be/4bKeOjbXCaU) · HOME MADE KAZOKU
- [Nakushita Kotoba](https://youtu.be/i6NPuCiFmWM) · No Regret Life
- [Namikaze Satellite](https://youtu.be/nnAI30uSmb8) · Snowkel
- [Never Change](https://youtu.be/5XFBRikGwqw) · SHUN feat.Lyu:Lyu
- [newsong](https://youtu.be/R9gz7uxEL4Q) · tacica
- [Niji](https://youtu.be/zPtyAzve2Dc) · Shinku Horou
- [Niji no Sora](https://youtu.be/xBu_neI52NU) · FLOW
- [Niwaka Ame ni mo Makezu](https://youtu.be/WvW5NoMB0tE) · NICO Touches the Walls
- [No Boy No Cry](https://youtu.be/Ssw44LPpEmE) · STANCE PUNKS
- [NO RAIN NO RAINBOW](https://youtu.be/rUPPI85_wMA) · HOME MADE Kazoku
- [Omae Dattanda](https://youtu.be/CcmG4pTE1Wo) · Kishidan
- [Otakebi](https://youtu.be/XUjLjH5y4ZM) · Yusuke
- [Parade](https://youtu.be/T30prABNlVM) · CHABA
- [Pino to Amélie](https://youtu.be/5M4ltVrNdTI) · Huwie Ishizaki
- [Pinocchio](https://youtu.be/A88HgHitla4) · OreSkaBand
- [Place to Try](https://youtu.be/gxZjm6tdowU) · TOTALFAT
- [Re:member](https://youtu.be/0FRnEHwZroM) · FLOW
- [Ryuusei](https://youtu.be/jBjxYNyipBs) · TiA
- [Sayonara Memory](https://youtu.be/d1kR92gkbaY) · 7!!
- [Sayonara Sekai](https://youtu.be/1Nkisvh7L-g) · Kishidan
- [Scenario](https://youtu.be/3wcJgXLsonM) · SABOTEN
- [Seishun Kyousoukyoku](https://youtu.be/B8TClXpFbC4) · Sambomaster
- [Shinkokyuu](https://youtu.be/WRLLtdupOdY) · SUPER BEAVER
- [Sign](https://youtu.be/csVeFCLhmAM) · FLOW
- [Silhouette](https://youtu.be/zqKrpw36xnU) · KANA-BOON
- [Soba ni Iru kara](https://youtu.be/Sh3gfhC3yAA) · AMADORI
- [Sonna Kimi, Konna Boku](https://youtu.be/4KgZObdc4F4) · Thinking Dogs
- [Speed](https://youtu.be/HBshEKFgO_w) · Analogfish
- [Spinning World](https://youtu.be/TT21SFa5JEI) · Diana Garnet
- [Sunao na Niji](https://youtu.be/GA0QgHGy184) · surface
- [Tabidachi no Uta](https://youtu.be/RCi9n9UzNGs) · Ayumikurikamaki
- [Toumei Datta Sekai](https://youtu.be/cMFrkiC8A48) · Motohiro Hata
- [Trouble Maker](https://youtu.be/U15kabhz9zE) · KANIKAPILA
- [Tsubomi](https://youtu.be/j8TnAknJjTg) · MARIA
- [Tsuki no Ookisa](https://youtu.be/C3dPPRHUuK0) · Nogizaka46
- [U can do it!](https://youtu.be/APJHNI5a0J8) · DOMINO
- [Utakata Hanabi](https://youtu.be/-JLHDmpgP8w) · supercell
- [Wind](https://youtu.be/WqGOaOHu5uY) · Akeboshi
- [Yellow Moon](https://youtu.be/9PG7r1hNWkE) · Akeboshi
- [Yokubou o Sakebe!!!!](https://youtu.be/RbSW_joD1T4) · OKAMOTO'S
- [Yume o Daite ~Hajimari no Crissroad~](https://youtu.be/0nsNcMTO5-I) · Rake
- [Yura Yura](https://youtu.be/et63MxFi6mU) · Hearts Grow
- [Zetsu Zetsu](https://youtu.be/2GnMlUygF18) · Swimy

### Natsume's Book of Friends Season 1

- [Issei no Sei](https://youtu.be/oxbosHpFweQ) · Shuhei Kita
- [Natsu Yuuzora](https://youtu.be/mjmxrKoUq_g) · Kousuke Atari

### Natsume's Book of Friends Season 2

- [Aishiteru](https://youtu.be/0PZoen64uvQ) · Callin
- [Ano Hi Time Machine](https://youtu.be/bk7fs0yz11E) · LONG SHOT PARTY

### Natsume's Book of Friends Season 3

- [Boku ni Dekiru Koto](https://youtu.be/p4nSmLd5lgk) · HOW MERRY MARRY
- [Kimi no Kakera](https://youtu.be/ZgQwk90imEg) · Kousuke Atari feat. Emiri Miyamoto

### Natsume's Book of Friends Season 4

- [Ima, Kono Toki.](https://youtu.be/mPFCcWGsttQ) · Hiiragi

### Natsume's Book of Friends Season 5

- [Akane Sasu](https://youtu.be/J8YiccoHXmc) · Aimer
- [Takarabako](https://youtu.be/qDUDd-rRpZU) · Sasanomaly

### Natsume's Book of Friends Season 6

- [Floria](https://youtu.be/3pGDVi7tMEo) · Tomohisa Sako
- [Kimi no Uta](https://youtu.be/mZHZviUWvDA) · Rei Yasuda

### Needless

- [modern strange cowboy](https://youtu.be/jiNo6fjD81Y) · GRANRODEO

### Needy Girl Overdose

- [Galge](https://youtu.be/Wr-VNyQ15mQ) · Aiobahn +81 feat. KOTOKO
- [INTERNET ANGEL](https://youtu.be/bjvNUIcAYSw) · Aiobahn +81 feat. Sally Amaki
- [INTERNET OVERDOSE (Anime version)](https://youtu.be/rHWtnsOQOKs) · Aiobahn +81 feat. Sally Amaki
- [Levitation](https://youtu.be/8wCTO8yTZZM) · Tatsuya Kitani

### Negative Positive Angler

- [Ito](https://youtu.be/Pl_v-nlGsYQ) · Van de Shop

### Negima!

- [Happy☆Material](https://youtu.be/GUwRKC0gung) · Mahora Gakuen Chuutoubu 2-A

### Nekomonogatari (Black)

- [Kieru daydream](https://youtu.be/S4CuHHyLqN8) · Marina Kawano

### Neon Genesis Evangelion

- [Tamashii no Refrain](https://youtu.be/Wl7IW7OiaHc) · Yoko Takahashi
- [Tamashii no Refrain](https://youtu.be/UMI20IxgGyU) · Yoko Takahashi
- [Zankoku na Tenshi no Thesis](https://youtu.be/xyVatKhd4s4) · Yoko Takahashi

### New Game!

- [Now Loading!!!!](https://youtu.be/GcxGo0XXMgA) · fourfolium
- [SAKURA Skip](https://youtu.be/eUYPGRjpqhc) · fourfolium

### New Game!!

- [JUMPin' JUMP UP!!!!](https://youtu.be/2jbSgaMyruk) · fourfolium
- [STEP by STEP UP↑↑↑↑](https://youtu.be/yirNgfGns9w) · fourfolium
- [Yume-iro Compass](https://youtu.be/PkbGvf3Qsb0) · fourfolium

### New Panty & Stocking with Garterbelt

- [RECKLESS](https://youtu.be/hAtLqrdG0ko) · m-flo loves Adee A.
- [Theme of New PANTY & STOCKING](https://youtu.be/7_W_PzbI7K4) · TeddyLoid & ☆Taku Takahashi with Ashley & E.V.P

### New Saga

- [Enja](https://youtu.be/WVOKJUDWQwg) · 4s4ki
- [her](https://youtu.be/DuYQDYfgVDc) · Mahiru Coda

### Ni no Kuni

- [MOIL](https://youtu.be/7688VVjB3_E) · Keina Suda

### Nia Liston: The Merciless Maiden

- [Respawn!!](https://youtu.be/ZoMRM3yzz14) · Tsunomaki Watame

### Nichijou: My Ordinary Life

- [Hyadain no Joujou Yuujou](https://youtu.be/1ESF1tw6T3k) · Hyadain
- [Hyadain no Kakakata☆Kataomoi-C](https://youtu.be/pzpqMSaf13k) · Hyadain
- [Zzz](https://youtu.be/mqc144YUM4Q) · Sayaka Sasaki
- [Zzz](https://youtu.be/h4Lpp5RzWi8) · Sayaka Sasaki
- [Zzz (Acapella version)](https://youtu.be/RHa7Xw_xMrM) · Sayaka Sasaki
- [Zzz (Bossa Nova version)](https://youtu.be/F92x4YHEvWw) · Sayaka Sasaki

### NieR:Automata Ver1.1a

- [Antinomy](https://youtu.be/vIXnzeYcJC0) · amazarashi
- [Black Box](https://youtu.be/mV_ToixCcoY) · LiSA
- [escalate](https://youtu.be/hcz6NXqc3AA) · Aimer
- [Weight of the World/Kowareta Sekai no Uta](https://youtu.be/Dsk3DTdTY3Y) · Marina Kawano

### Nina the Starry Bride

- [Hoshi no Dengon](https://youtu.be/NV0kstQpOSQ) · Nao Toyama
- [nina](https://youtu.be/PqXt39zsXis) · Maaya Sakamoto

### Ninja Kamui

- [Vengeance](https://youtu.be/wMFUfVoYsI8) · coldrain

### Nippon Sangoku: The Three Nations of the Crimson Sun

- [Chikai](https://youtu.be/xv7XuU-Wnl4) · Leina
- [Hidane](https://youtu.be/zchd0bybsKw) · Tatsuya Kitani

### Nisekoi

- [CLICK](https://youtu.be/7wkj5NCSzbU) · ClariS
- [STEP](https://youtu.be/Yqz_G25CjrE) · ClariS
- [Taisetsu no Tsukurikata](https://youtu.be/MS4UYzd-a1I) · Nao Toyama & Kana Hanazawa

### Nisekoi:

- [Rally Go Round](https://youtu.be/n9e9AcM4fj0) · LiSA

### Nisemonogatari

- [Naisho no Hanashi](https://youtu.be/qcIqeq83tO0) · ClariS

### No. 6

- [Rokutousei no Yoru](https://youtu.be/pHsaIsUTHdc) · Aimer
- [Spell](https://youtu.be/Tgq7oMqY2G8) · LAMA

### No Game No Life

- [THERE IS A REASON](https://youtu.be/1re05dQMhzw) · Konomi Suzuki
- [This game](https://youtu.be/kJ04dMmimn8) · Konomi Suzuki

### No Guns Life

- [Chaos Drifters](https://youtu.be/y9Od-PQm24g) · SawanoHiroyuki\[nZk\]:Jean-Ken Johnny
- [Game Over](https://youtu.be/g5FnbXkgs7E) · DATS
- [MOTOR CITY](https://youtu.be/JThg2wDjbYs) · Kenichi Asai
- [new world](https://youtu.be/Kog4TpyCjYs) · THIS IS JAPAN

### No Longer Allowed in Another World

- [Sayonara, Subarashiki Sekai yo](https://youtu.be/XzLgyTuiAQA) · Mayu Maeshima
- [Shura Nikki](https://youtu.be/udaw0v8Xogc) · Kashitaro Ito

### No-Rin

- [Himitsu no Door kara Ai ni Kite](https://youtu.be/zQvz7L_M33s) · Yukari Tamura

### Noble Reincarnation: Born Blessed, So I'll Obtain Ultimate Power

- [Break off](https://youtu.be/AD69mVaqiZk) · SUPER★DRAGON
- [Hokorobibana yo Mata Sakihokore](https://youtu.be/-7cOsAZtBiQ) · Azusa Tachibana
- [You'll Be In My Heart ~Soba ni~](https://youtu.be/3GUv3CyaqPo) · Azusa Tachibana

### Noblesse

- [BREAKING DAWN (Japanese Ver.) Produced by HYDE](https://youtu.be/UhEt6fw7cRU) · J-JUN
- [Etoile](https://youtu.be/Ipww2Ouo8R8) · OH MY GIRL

### Nobunaga Teacher's Young Bride

- [Koiseyo Minna, Hai!](https://youtu.be/F-iR3TCpqmI) · Pyxis
- [Returner Butterfly](https://youtu.be/8KT0dlBWgbw) · Rika Tachibana

### Nodame Cantabile

- [Allegro Cantabile](https://youtu.be/FtdidIC1t5w) · SUEMITSU & THE SUEMITH
- [Kaze to Oka no Ballad](https://youtu.be/ROdSCA-0TCc) · Real Paradis with Nodame Orchestra
- [Konna ni Chikaku de...](https://youtu.be/jierCwJ0yxk) · Crystal Kay
- [Sagittarius](https://youtu.be/OJoxqV8EVFQ) · SUEMITSU & THE NODAME ORCHESTRA
- [Sky High](https://youtu.be/Xo6Neoxzd8A) · Gospellers
- [Tokyo et Paris](https://youtu.be/LJRaKzF0v8I) · Emiri Miyamoto×solita

### Noein: To Your Other Self

- [Idea](https://youtu.be/Pl0Saxnj9eQ) · eufonius

### Noir

- [Coppelia no Hitsugi](https://youtu.be/3133Bmih3rg) · ALI PROJECT
- [Kirei na Kanjou](https://youtu.be/c2ryq74p4Lg) · Akino Arai

### Non Non Biyori

- [Kodama Kotodama](https://youtu.be/JipPkdB_Cok) · nano.RIPE
- [Nana-iro Biyori](https://youtu.be/Oxr7lLsjH4g) · nano.RIPE
- [Tsugihagi Moyou](https://youtu.be/fFShpKkPLM8) · nano.RIPE

### Noragami

- [Goya no Machiawase](https://youtu.be/M8w716ZKYY0) · Hello Sleepwalkers
- [Heart Realize](https://youtu.be/K-HmPIFinBQ) · Tia
- [Hey Kids!!](https://youtu.be/IHaUGQVrBa8) · THE ORAL CIGARETTES
- [Nirvana](https://youtu.be/sUaoCdvwigk) · Tia

### Now and Then, Here and There

- [Komoriuta...](https://youtu.be/39aaYshlPmM) · Reiko Yasuhara

### Nukitashi the Animation

- [Saikai-kei Joshi wa Dou Surya Ii desu ka?](https://youtu.be/WAuDoYX1EZM) · Rie Ayase
- [Utopia or Dystopia](https://youtu.be/8ozmE8qTX9w) · Yuki Yumeno

### Nura: Rise of the Yokai Clan

- [Brilliant☆Message](https://youtu.be/ylqat6sGXbk) · Katate☆SIZE
- [Departure](https://youtu.be/rHKUi59hNyg) · Katate☆SIZE
- [Fast Forward](https://youtu.be/9A2uEc68AHY) · MONKEY MAJIK
- [Sparky☆Start](https://youtu.be/d3rF-Xe6p7o) · Katate☆SIZE
- [Sunshine](https://youtu.be/9HJibe31iJQ) · MONKEY MAJIK
- [Symphonic☆Dream](https://youtu.be/VvAfbOBJSk0) · Katate☆SIZE
- [The LOVE SONG](https://youtu.be/4s8b84iH-uE) · LM.C

### Nyan Koi!

- [Nyandaful!](https://youtu.be/oLKJhtEZsvE) · Yui Sakakibara
- [Strawberry ~Amaku Setsunai Namida~](https://youtu.be/8j68Odn_fvY) · Asami Imai

### Nyaruko: Crawling with Love!

- [Ai Crusaders†Striver](https://youtu.be/tyjWxLe3yG8) · RAMM ni Haiyoru Mahiro-san to Yoichi-san
- [Kimi no Tonari de](https://youtu.be/niNZkwZAA3E) · RAMM ni Haiyoru Nyaruko-san
- [Kirai na Wake Lychee](https://youtu.be/Ts1mMN6I7Ns) · RAMM ni Haiyoru Tamao-san
- [Magamagashiku mo Sei Naru kana](https://youtu.be/RqaIxBrKVE4) · Ushiro kara Haiyori-tai
- [Sister, Friend, Lover](https://youtu.be/3O4QyHo6tc8) · RAMM ni Haiyoru Kuuko-san to Kuune-san
- [Taiyou Iwaku Moeyo Chaos](https://youtu.be/0y13j5JfKlQ) · Ushiro kara Haiyori-tai G
- [Wonder Nanda? Kataomoi](https://youtu.be/eSjjhWBbjeQ) · RAMM ni Haiyoru Jashin-san
- [Yotte S.O.S](https://youtu.be/L6jK4juNwCM) · RAMM ni Haiyoru Nyaruko-san
- [Zutto Be with you](https://youtu.be/Hcnv12tjKFM) · RAMM ni Haiyoru Nyaruko-san

## O

### O Maidens in Your Savage Season

- [Otome-domo yo.](https://youtu.be/WNDQ00V-Mow) · CHiCO with HoneyWorks
- [Yume Cinderella](https://youtu.be/q__NWw3cwRs) · Momo Asakura

### Oblivion Battery

- [Lilac](https://youtu.be/DO_aopUeFnw) · Mrs. GREEN APPLE
- [Wasurena Uta](https://youtu.be/bFtvd_CYPnM) · Macaroni Empitsu

### Occultic;Nine

- [Open your eyes](https://youtu.be/Mhy5VvEeES4) · Asaka
- [Seisuu 3 no Nijou](https://youtu.be/VSXKkxzk0tA) · Kanako Ito

### Odd Taxi

- [ODDTAXI](https://youtu.be/_pxsIRHq-M0) · Skirt to PUNPEE
- [Sugarless Kiss](https://youtu.be/f8I6M9jTZto) · Suzuko Mimori

### Oh Boy, Was I Wrong About Her

- [Tilt](https://youtu.be/T_neOtCjBbs) · harmoe

### Okami-san and Her Seven Companions

- [Akazukin-chan Goyoujin](https://youtu.be/AYk49D9PPFg) · OToGi8
- [Ready Go!](https://youtu.be/A3q_LsK5Itk) · May'n

### OKITSURA: Fell in Love with an Okinawan Girl, but I Just Wish I Know What She's Saying

- [Best Friend](https://youtu.be/dUzYDB3kYZo) · Fairouz Ai & Akari Kito
- [Dai Dai Daisuki](https://youtu.be/l9dPvYz23vA) · HY

### Omoi, Omoware, Furi, Furare

- [Gravity](https://youtu.be/qJW7O_hJlAU) · BUMP OF CHICKEN
- [Ribbon](https://youtu.be/nK2LYXA_GCA) · BUMP OF CHICKEN

### Once Upon a Witch's Death

- [Drops](https://youtu.be/_fwShtoiYDU) · Maaya Sakamoto
- [Hanasaku Michi de](https://youtu.be/-etzBTEE7yk) · Aoi Teshima

### One Outs

- [Bury](https://youtu.be/0TyH0srl2vQ) · Pay money To my Pain
- [Moment](https://youtu.be/k32AppC4GdM) · TRIBAL CHAIR

### One Piece

- [ADVENTURE WORLD](https://youtu.be/wXKFKT_4R1Q) · Delicatessen
- [Ano Basho e](https://youtu.be/UZJJ6HPWDsw) · HareBare
- [Asu wa Kuru kara](https://youtu.be/TDwOM3HCLSU) · Tohoshinki
- [Backlight](https://youtu.be/vHfAjfKVMew) · Ado
- [Bad Reputation](https://youtu.be/RKf6K7O0Hrk) · AVRIL LAVIGNE
- [BEFORE DAWN](https://youtu.be/kSsxTn_uVvY) · AI-SACHI
- [Believe](https://youtu.be/WmkRJd2Lv0A) · Folder5
- [Bon Voyage](https://youtu.be/6l2xK4HqJBM) · Bon-Bon Blanco
- [BRAND NEW WORLD](https://youtu.be/_ULPAtFBkxc) · D-51
- [Dear friends](https://youtu.be/hUAmkigXSeI) · TRIPLANE
- [Dear sunrise](https://youtu.be/CbC6mcx8mwc) · Maki Otsuki
- [DREAMIN' ON](https://youtu.be/UQXaQzRoKsY) · Da-iCE
- [FAITH](https://youtu.be/Oyetfa_C-p4) · Ruppina
- [fish](https://youtu.be/A5OO09ZANHc) · The Kaleidoscope
- [Free Will](https://youtu.be/D6QslGO9XKs) · Ruppina
- [GLORY-Kimi ga Iru kara-](https://youtu.be/B9wYJG3TIy8) · Takako Uehara
- [GONG](https://youtu.be/ytOM-heZT4g) · WANIMA
- [Hard Knock Days](https://youtu.be/FJejh9KbbCg) · GENERATIONS from EXILE TRIBE
- [Hikari e](https://youtu.be/XrQe_A1yQF8) · The Babystars
- [How You Remind Me](https://youtu.be/iIsjRvyC0HU) · AVRIL LAVIGNE
- [I'm invincible](https://youtu.be/XTDjp4YdS1o) · Ado
- [Ikari o Kure yo](https://youtu.be/EoUqxU-jJHE) · GLIM SPANKY
- [Jungle P](https://youtu.be/mFo75lNnMAM) · 5050
- [Kaze no Yukue](https://youtu.be/3HuyRf6tV4E) · Ado
- [Kokoro no Chizu](https://youtu.be/ok9BwfYHwJU) · BOYSTYLE
- [Luminous](https://youtu.be/cPSl2nvj8wc) · AiNA THE END
- [Mabushikute](https://youtu.be/L7ErKlCVV3Q) · DASEIN
- [Memories](https://youtu.be/4Vk0LItAhwI) · Maki Otsuki
- [New Genesis](https://youtu.be/ViOzYSYWCMM) · Ado
- [One day](https://youtu.be/-hd3xTneN2w) · THE ROOTLESS
- [OVER THE TOP](https://youtu.be/BuTz_PPMFj0) · Hiroshi Kitadani
- [PAINT](https://youtu.be/mkVyQpmDYG8) · I Don't Like Mondays.
- [PUNKS](https://youtu.be/fCwLp6PyolI) · CHAMELEON LIME WHOOPIEPIE
- [Raise](https://youtu.be/h_y6ajj4BuY) · Chilli Beans.
- [RUN! RUN! RUN!](https://youtu.be/2wVPyo_hnWw) · Maki Otsuki
- [Saikou Toutatsu-ten](https://youtu.be/WHKlMwYHb34) · SEKAI NO OWARI
- [sailing day](https://youtu.be/uYm4xArhHqE) · BUMP OF CHICKEN
- [Sekai no Tsuzuki](https://youtu.be/3ZJQ041XKig) · Ado
- [Shining ray](https://youtu.be/mXkCSuNGBso) · Janne Da Arc
- [Shouchi no Suke](https://youtu.be/bYghO6Pa1Cc) · Suitei Shoujo
- [Sono Mirai](https://youtu.be/J0txr8Qh04Q) · Jisoku 36km
- [Super Powers](https://youtu.be/TzKNadgUUyo) · V6
- [Tenshi to Akuma](https://youtu.be/Wnd2irlsY8s) · GRe4N BOYZ
- [The 1](https://youtu.be/NefIygtTu-8) · muque
- [Tot Musica](https://youtu.be/je5zd1nFdyk) · Ado
- [Tsuki to Taiyou](https://youtu.be/r_xSBBkUtew) · shela
- [Uuuuus!](https://youtu.be/W0WHjrUtrsc) · Hiroshi Kitadani
- [Wake up!](https://youtu.be/KfwhApeV5ZE) · AAA
- [We Are!](https://youtu.be/2mXQ4rqzFSQ) · Hiroshi Kitadani
- [We Are!~7-nin no Mugiwara Kaizoku-danpen](https://youtu.be/MV5_CY3GucQ) · 7-nin no Mugiwara Kaizoku-dan
- [We Can!](https://youtu.be/ofE0Jfs4J1M) · Kishidan to Hiroshi Kitadani
- [We Go!](https://youtu.be/IgEuCx2hYso) · Hiroshi Kitadani

### One Punch Man

- [Chizu ga Nakute mo Modoru kara](https://youtu.be/wrX42MAlRIw) · Makoto Furukawa
- [Get No Satisfied !](https://youtu.be/kVkgXt4l9k4) · JAM Project feat.BABYMETAL
- [Hoshi yori Saki ni Mitsukete Ageru](https://youtu.be/7pd5YTER_tQ) · Hiroko Moriguchi
- [Kanashimi-tachi o Dakishimete](https://youtu.be/yIUnJScUGnI) · Hiroko Moriguchi
- [Seijaku no Apostle](https://youtu.be/LlLiJ72rnp4) · JAM Project
- [Soko ni Aru Akari](https://youtu.be/679BS3tONk0) · Makoto Furukawa
- [THE HERO!!](https://youtu.be/wp_z_eLksQw) · JAM Project

### Onee-chan ga Kita

- [Piece](https://youtu.be/UmYYDa9Xzkw) · Misuzu Togashi

### OniAi

- [SELF PRODUCER](https://youtu.be/FjQy6QyxpdE) · Minori Chihara

### ONIMAI: I'm Now Your Sister!

- [Himegoto\*Crisisters](https://youtu.be/53MsnhKmTIc) · ONIMAI SISTERS
- [Identeitei Meltdown](https://youtu.be/SID2OofwYyM) · Enako feat. P-Maru-sama.

### Only Yesterday

- [Ai wa Hana, Kimi wa Sono Tane](https://youtu.be/viIw3G2bw6I) · Harumi Miyako
- [Sayonara wa Dance no Ato ni](https://youtu.be/ieT9F1Oza4M) · Chieko Baisho
- [Suki ni Natta Hito](https://youtu.be/JsAi0WRWiL4) · Harumi Miyako

### Orange

- [Hikari no Hahen](https://youtu.be/GZHvNd4k2YY) · Yuu Takahashi
- [Mirai](https://youtu.be/CDltCz41WiA) · Kobukuro

### Orb: On the Movements of the Earth

- [Aporia](https://youtu.be/FoAEEFH-zPs) · Yorushika
- [Hebi](https://youtu.be/eZU8lpm6R6g) · Yorushika
- [Kaijuu](https://youtu.be/ukYEgbe2QPw) · Sakanaction

### Oreimo

- [irony](https://youtu.be/XfjOSXQm5Eo) · ClariS
- [reunion](https://youtu.be/w8Ej-XtdTe0) · ClariS

### Orenchi no Furo Jijou

- [Chimeishou](https://youtu.be/zRkwy3a-AM8) · Matenrou Opera

### Oreshura

- [W:Wonder tale](https://youtu.be/b6Gu-GHXouk) · Yukari Tamura

### ORESUKI Are You the Only One Who Loves Me?

- [Papapa](https://youtu.be/d54zeL3vFgM) · Shuka Saitou

### Orient

- [Break out](https://youtu.be/YMXXJzAUtNw) · Da-iCE
- [Naniiro](https://youtu.be/2-I217b7ZRo) · Wataru Hatano

### Osamake: Romcom Where The Childhood Friend Won't Lose

- [Chance! & Revenge!](https://youtu.be/h4g7viS0zF8) · Riko Azuna

### Oshi no Ko

- [Fatal](https://youtu.be/kE-NIGt-S3M) · GEMN
- [Idol](https://youtu.be/IzJ_ioBHrPU) · YOASOBI
- [Mephisto](https://youtu.be/dLlD-dZNACM) · Queen Bee

### \[Oshi no Ko\]

- [Burning](https://youtu.be/Wq6cNNulue4) · Hitsujibungaku
- [Serenade](https://youtu.be/WiYkBISlv0w) · natori
- [TEST ME](https://youtu.be/ePXjA2jXF9I) · CHANMINA

### Otaku Elf

- [Kien Romance](https://youtu.be/9GGDbVHz3yU) · Akari Nanao
- [Odoru Hikari](https://youtu.be/LmVcqQsYNEM) · Cody Lee

### Otherside Picnic

- [Minikui Ikimono](https://youtu.be/OLMbIBbWuqo) · CHiCO with HoneyWorks
- [You & Me](https://youtu.be/oiik1oIO6HY) · satomiki

### Our Dating Story: The Experienced You and The Inexperienced Me

- [Aikotoba](https://youtu.be/voc11rGsSe0) · AliA
- [Love You Tender!](https://youtu.be/AvknN5nAMcM) · Maaya Uchida

### Our Last Crusade or the Rise of a New World

- [Against.](https://youtu.be/wdDL6IxOERk) · Kaori Ishihara
- [Koori no Torikago](https://youtu.be/g092KFkdZ5k) · Sora Amamiya
- [Para Bellum](https://youtu.be/kSHjAm5XTlY) · Sizuk feat. AYAME(from AliA)
- [Senaka Awase](https://youtu.be/yKQkBQ5su9A) · AliA

### Our Love Has Always Been 10 Centimeters Apart.

- [Non Fantasy](https://youtu.be/gkh3iVT3lKU) · LIP×LIP
- [Re:Hatsukoi no Ehon](https://youtu.be/NnvtqapOu6g) · HoneyWorks feat. Aki Toyosaki
- [Tokyo Winter Session](https://youtu.be/IR99DA8KEGU) · HoneyWorks feat. Hiroshi Kamiya, Haruka Tomatsu, Yuki Kaji, Kana Asumi, Kenichi Suzumura, Aki Toyosaki

### Ouran High School Host Club

- [Sakura Kiss](https://youtu.be/7wX_nUApNx4) · Chieko Kawabe
- [Shissou](https://youtu.be/fFe7SMLsZxQ) · LAST ALLIANCE

### Outlaw Star

- [Through The Night](https://youtu.be/dAMCYV8iQNg) · Masahiko Arimachi

### Over the Sky

- [Shunkan Dramatic](https://youtu.be/v94_igyRJkw) · saji

### Overflow

- [Overlove](https://youtu.be/O7hK8nmrIfs) · Uzuho

### Overgeared

- [Ray of Emotion](https://youtu.be/obP86ik2Y7A) · TAO
- [SATISFY](https://youtu.be/1bdkMOt8yoU) · Re:name

### Overlord

- [Clattanoia](https://youtu.be/opRwcvqXc7Y) · OxT
- [Crazy Scary Holy Fantasy](https://youtu.be/Bv_IRu8te6U) · MYTH & ROID
- [GO CRY GO](https://youtu.be/yaRhBBkeplE) · OxT
- [HOLLOW HUNGER](https://youtu.be/Tkkp3FhDVxQ) · OxT
- [HYDRA](https://youtu.be/qrvCAJbXc_o) · MYTH & ROID
- [L.L.L.](https://youtu.be/ZHy4sRaYQKI) · MYTH & ROID
- [Laughter Slaughter](https://youtu.be/ANi_JG1iK8o) · OxT
- [No Man's Dawn](https://youtu.be/cHJSeMDTk7I) · Mayu Maeshima
- [Silent Solitude](https://youtu.be/KnZhuGMnhds) · OxT
- [VORACITY](https://youtu.be/UhazA6PvjHA) · MYTH & ROID
- [WHEELER-DEALER](https://youtu.be/ItS8ujfGp2U) · OxT

### Overtake!

- [Tailwind](https://youtu.be/ZDYhWK3sx3c) · Kanae

### Owarimonogatari

- [Sayonara no Yukue](https://youtu.be/CNaTDWkJs9U) · Alisa Takigawa
- [SHIORI](https://youtu.be/X_k9qpsDm34) · ClariS

## P

### Pandora Hearts

- [Maze](https://youtu.be/v-pVf1EM8WQ) · savage genius feat. Tomoe Ohmi
- [Parallel Hearts](https://youtu.be/o3v3gIEWA68) · FictionJunction
- [Watashi o Mitsukete.](https://youtu.be/8Q85Lg-ydKc) · savage genius

### Panty & Stocking with Garterbelt

- [Fallen Angel](https://youtu.be/hH91cwQnVMk) · Mitsunori Ikeda feat. Aimee B

### Paradise Kiss

- [DO YOU WANT TO](https://youtu.be/LjrKPlKW9Kk) · Franz Ferdinand
- [♥Lonely in Gorgeous♥](https://youtu.be/hSTCeaMEs2s) · Tommy february⁶

### Parallel World Pharmacy

- [Musou-teki Chronicle](https://youtu.be/0qc9Kprsx7M) · Kaori Ishihara

### Parasyte

- [IT'S THE RIGHT TIME](https://youtu.be/hktr9_sRIS0) · Daichi Miura
- [Let Me Hear](https://youtu.be/4dOw3TpoHtk) · Fear, and Loathing in Las Vegas

### Pass the Monster Meat, Milady!

- [Kibou Koudo](https://youtu.be/30elFY6bLcI) · Shunichi Toki
- [Sugary Story](https://youtu.be/oPuIhW7I6BM) · AVAM

### Peach Boy Riverside

- [Dark spiral journey](https://youtu.be/d9y0z_39Te4) · Q-MHz feat. Yuko Suzuhana
- [Yoru o Koeru Ashioto](https://youtu.be/99ycjAr3WNo) · Mitei no Hanashi

### Penguin Highway

- [Good Night](https://youtu.be/1AUmQsqMf68) · Hikaru Utada

### Penguindrum

- [DEAR FUTURE](https://youtu.be/dydmLBQXtM0) · coaltar of the deepers feat. Yui Horie

### Persona 3 the Movie: #1 Spring of Birth

- [Deep Breath Deep Breath](https://youtu.be/plVZeAjl3tg) · Lotus Juice
- [Mass Destruction](https://youtu.be/S0GgBcNKK5g) · Lotus Juice & Yumi Kawamura
- [More Than One Heart](https://youtu.be/c5Nc8oFSw1A) · Yumi Kawamura

### Persona 3 the Movie: #2 Midsummer Knight's Dream

- [Fate is In Our Hands](https://youtu.be/qSNVZ3cYLEs) · Lotus Juice
- [When The Moon's Reaching Out Stars](https://youtu.be/Iupq4GUgiQ8) · Yumi Kawamura

### Persona 3 the Movie: #3 Falling Down

- [Light in Starless Sky](https://youtu.be/9LgZlxkqGQ4) · Lotus Juice & Yumi Kawamura

### Persona 3 the Movie: #4 Winter of Rebirth

- [Boku no Akashi](https://youtu.be/3Sm_E3nUegE) · Yumi Kawamura
- [Kimi no Kioku](https://youtu.be/wfUEmgoV8Gs) · Yumi Kawamura

### Persona 4 the Animation

- [Beauty of Destiny](https://youtu.be/8qZm-tAIjgk) · Shihoko Hirata feat. Lotus Juice
- [key plus words](https://youtu.be/mNc4RgDk0Gg) · Shihoko Hirata feat. Yumi Kawamura
- [Never More](https://youtu.be/68ke96CUW6M) · Shihoko Hirata
- [Pursuing My True Self](https://youtu.be/ROZVlIoSCkg) · Shihoko Hirata
- [sky's the limit](https://youtu.be/O0cI9N5rfrg) · Shihoko Hirata

### Persona 4 the Golden Animation

- [Dazzling Smile](https://youtu.be/t9cdObkWRRk) · Shihoko Hirata
- [Next Chance to Move On](https://youtu.be/4qcAXBg5yGo) · Shihoko Hirata
- [Shadow World](https://youtu.be/5qyvePW7Wh4) · Shihoko Hirata

### Persona 5 the Animation

- [Autonomy](https://youtu.be/LOXEWmJ4Js8) · Lyn
- [BREAK IN TO BREAK OUT](https://youtu.be/WHyXZQE7-bQ) · Lyn
- [Dark Sun...](https://youtu.be/D4qurAKMebM) · Lyn
- [INFINITY](https://youtu.be/slsePSVB0Fs) · Lyn

### Pet

- [Chou no Tobu Suisou](https://youtu.be/GNjqI-EyqiI) · TK from Ling tosite sigure
- [image \_\_\_\_\_](https://youtu.be/QHKfAO5bf4s) · Memai SIREN

### Petals of Reincarnation

- [Zero](https://youtu.be/SOmhpjy14O8) · Sizuk feat. AYAME

### Peter Grill and the Philosopher's Time

- [Koigokoro](https://youtu.be/hhIKxWwl_p0) · Hilcrhyme
- [Kurenazumu Yakusoku](https://youtu.be/NqdwhSUsThQ) · Isekaijoucho
- [Tsuranuite Yuuutsu](https://youtu.be/NcA9RenRGGk) · Yui Ninomiya
- [Yoridokoro](https://youtu.be/pG5WUM9YZlk) · Hilcrhyme

### Phantom: Requiem for the Phantom

- [Jigoku no Mon](https://youtu.be/k6BLs6iPuwY) · ALI PROJECT
- [Senritsu no Kodomo-tachi](https://youtu.be/8dNgmAJNEZo) · ALI PROJECT

### Phi Brain: Puzzle of God

- [Brain Diver](https://youtu.be/qB1lvlK9QBs) · May'n

### Photo Kano

- [Koi Suru Lens](https://youtu.be/FLYFXuV_Wdc) · hayatokaori

### Ping Pong The Animation

- [Ano Yoake Mae no Bokura ni Tsuite](https://youtu.be/hpKCDA0SH08) · Merengue
- [Tada Hitori](https://youtu.be/kboaffQRIic) · Bakudan Johnny

### Place to Place

- [Acchi de Kocchi de](https://youtu.be/ZAHeU_cZ0zE) · Acchi⇔Kocchi

### Planetarian

- [Hoshi Meguri no Uta](https://youtu.be/WFRHECdctJk) · MELL
- [Twinkle Starlight](https://youtu.be/K7-iBqQsNWo) · Sayaka Sasaki

### Planetes

- [Dive in the Sky](https://youtu.be/nC6BX5niR5I) · Mikio Sakai
- [PLANETES](https://youtu.be/t297hoHD_Qg) · Hitomi
- [Wonderful Life](https://youtu.be/4xhuNgd0Z2k) · Mikio Sakai

### Plastic Memories

- [Asayake no Starmine](https://youtu.be/LpBHdbLiBKs) · Asami Imai
- [Ring of Fortune](https://youtu.be/D8CQULPsfhg) · Eri Sasaki

### Platinum End

- [Koufukuron](https://youtu.be/b1Pp5F4DQlY) · Yuu Miyashita
- [Last Straw](https://youtu.be/AeqhqGZDBdk) · Kuhaku Gokko
- [Sense](https://youtu.be/ss11rU97V2I) · BAND-MAID

### Play It Cool, Guys

- [Warau na!](https://youtu.be/8xRwAS17GYk) · syudou

### Please Put Them On, Takamine-san

- [Baby Baby Baby](https://youtu.be/lNA6rCtjq9k) · Masami Okui with Bonjour Suzuki
- [Hightail it](https://youtu.be/yzHDEbHxSzQ) · Makoto Furukawa

### Please Take My Brother Away!

- [Sunny side up](https://youtu.be/_6by--p5YMs) · Brian the Sun

### Please Teacher!

- [Shooting Star](https://youtu.be/MuLs-r9svbI) · KOTOKO

### Plunderer

- [Kokou no Hikari Lonely dark](https://youtu.be/0zsPpTc9HeQ) · Miku Ito
- [Plunderer](https://youtu.be/cBazOlSSNlA) · Miku Ito

### Plus-Sized Elf

- [Fried☆Pride](https://youtu.be/h9hDe3G6KLI) · REAL AKIBA BOYZ loves Kasumi Taguchi & AiRyA from REAL AKIBA BAND
- [Minna DE Diet](https://youtu.be/dA7J-fOS9IM) · Ayasa Ito
- [Minna DE Diet](https://youtu.be/EKkHho-9_sM) · Ayasa Ito, Rena Hasegawa, Miyu Kubota, Ayaka Fukuhara, Sora Tokui, Madoka Asahina, Aya Uchida
- [Minna DE Diet](https://youtu.be/v6SHQbY29nI) · Ayasa Ito, Rena Hasegawa, Miyu Kubota, Ayaka Fukuhara, Sora Tokui, Madoka Asahina, Aya Uchida, Kotori Koiwai, Yuka Iguchi, Kaori Maeda, Aino Shimada

### Poco's Udon World

- [Sweet Darwin](https://youtu.be/7np98N7Bw2w) · GOODWARP

### Pokemon

- [1・2・3](https://youtu.be/L9sOpUAJvgI) · After the Rain
- [1・2・3 (Karaage Shimai)](https://youtu.be/0VZP4QOJ4Mw) · Karaage Shimai
- [1・2・3 (Nishikawa-kun to Kirisho)](https://youtu.be/XdjygZKYcPI) · Nishikawa-kun to Kirisho
- [Acacia (GOTCHA!)](https://youtu.be/4dnT-kKIO6Y) · BUMP OF CHICKEN
- [Alola!!](https://youtu.be/oBrgQkanQ5k) · Rica Matsumoto
- [Batsugun Type](https://youtu.be/QDB9jZzLGUA) · Pokemon Ongaku Club
- [Be with You ~Itsumo Soba ni~ (Movie Version)](https://youtu.be/gh6b2iGodKI) · Sarah Brightman
- [Biri-Biri](https://youtu.be/G7E-puFvS90) · YOASOBI
- [Boku no Best Friend e](https://youtu.be/Q9y6C30DSsw) · Hiromi Iwasaki
- [Breath](https://youtu.be/0hw8OcRA7xQ) · Porno Graffitti
- [Chiisaki Mono](https://youtu.be/I2lwBfsfV5k) · Asuca Hayashi
- [Coco](https://youtu.be/Cpbxj3GLZgw) · Taiiku Okazaki, Beverly
- [Dokimeki Diary](https://youtu.be/XEn8c4G6JXk) · asmi
- [DoriDori](https://youtu.be/53IKYbbIgOs) · Shoko Nakagawa
- [Egao](https://youtu.be/8eTdXQnITo8) · Ikimonogakari
- [Gao Gao All Stars](https://youtu.be/pJilp0QZ7KI) · Little Glee Monster
- [GET BACK](https://youtu.be/S-i8NrZ-9J0) · Yuzu
- [Getta Banban](https://youtu.be/W9SIGeMYLSA) · Tomohisa Sako
- [Hajimari no Uta](https://youtu.be/faE8KAVitlQ) · PUFFY
- [Halo](https://youtu.be/ReDoSl4F9qA) · yama, BotchiBoromaru
- [Ice Cream Syndrome](https://youtu.be/0EwwybXUl4U) · Sukima Switch
- [Iolite](https://youtu.be/l96CCKCktOU) · Eve
- [Jari Boy Jari Girl](https://youtu.be/WpSuuJn_LDY) · Taiiku Okazaki
- [Kaze to Issho ni](https://youtu.be/SDUEluI-jP4) · Sachiko Kobayashi
- [Kimi no Bouken](https://youtu.be/iHBT9615seg) · Taiiku Okazaki
- [Koe](https://youtu.be/qd5KGyP5Xaw) · Every Little Thing
- [Let me battle](https://youtu.be/zkT97TqVNXw) · 9Lana
- [Let me battle (feat. Tug, Wakabayashi, Myomyo)](https://youtu.be/zHrwEhD0IUI) · 9Lana
- [Mamorubeki Mono](https://youtu.be/aczr0bLdIJU) · Sowelu
- [Marching March](https://youtu.be/Nd5eJlBIOjs) · HALCALI
- [Mega V (Volt)](https://youtu.be/JnGM0wrB5ps) · Yusuke
- [Mezase Pokemon Master -with my friends-](https://youtu.be/7j9s5-JkRO8) · Rica Matsumoto
- [Mirai Connection](https://youtu.be/HlG8PNu1ttI) · ReaL
- [Mite Mite☆Kocchicchi](https://youtu.be/rNfIp-HTUwc) · Momoiro Clover Z
- [Moeyo Giza Mimi Pichu!](https://youtu.be/jX7i3RQfDEU) · Shoko Nakagawa
- [Natsumeku Sakamichi](https://youtu.be/9KPfMTJ1yuc) · Daisuke
- [Nete mo Samete mo](https://youtu.be/1I97KBnFNmk) · Polkadot Stingray
- [ONE](https://youtu.be/NM06YTTNbZI) · Crystal Kay
- [Only One Story](https://youtu.be/uNoR45UFooE) · ZEROBASEONE
- [Pikkaan!](https://youtu.be/KAGp6ZwbhtM) · Giga & TeddyLoid
- [Pocket ni Fantasy](https://youtu.be/wAC_J_EqIpE) · Sachi & Juri
- [Pokémon Theme](https://youtu.be/JuYeHPFR3f0) · Jason Paige
- [Pose](https://youtu.be/5z_wSRnTT1E) · Taiiku Okazaki
- [Post ni Koe wo Nageirete](https://youtu.be/gWR_xsOvv_s) · YUKI
- [Ready Go](https://youtu.be/zfJgkr6Kmeo) · ME:I
- [RVR (Rising Volt Tacklers Rap)](https://youtu.be/BSMbppMh_ow) · Minori Suzuki, Yuka Terasaki
- [Sakura Go Round](https://youtu.be/BNC193Sw9nk) · Shiritsu Ebisu Chugaku
- [Sekai Tsunagare](https://youtu.be/TmOOC5ZZiz8) · HoneyWorks
- [Show Window](https://youtu.be/qtWt6CrnrXk) · Taiiku Okazaki
- [Sora](https://youtu.be/wqzNMDt6BgI) · Every Little Thing
- [Tadaima to Okaeri](https://youtu.be/MWMjCF_FK84) · Taiiku Okazaki, Kaela Kimura
- [Te wo Tsunagou](https://youtu.be/ZhHlp1OORHo) · Shiritsu Ebisu Chugaku
- [Tweedia](https://youtu.be/sF94kFAq0qU) · Rei Yasuda
- [Type: Wild](https://youtu.be/GDj0v8HMmus) · Shoko Nakagawa
- [V (Volt)](https://youtu.be/AE_35FPXZ-Q) · Yusuke
- [Volt Tackle](https://youtu.be/qINKPKmJ59g) · DECO\*27 feat. Hatsune Miku
- [Will](https://youtu.be/Wwy3f3GZ_UA) · IVE
- [Yoake no Ryuuseigun](https://youtu.be/oWcxjN5RFdk) · SCANDAL
- [Yuu](https://youtu.be/kn-0CEAi-gg) · Yuzu

### Polar Bear's Café

- [Michinoku Shiiku Blues](https://youtu.be/2gh3XWwNO6E) · Wataru Hatano
- [Rough&Laugh](https://youtu.be/PjkAyDfDz1c) · clammbon

### Pompo: The Cinéphile

- [Mado o Akete](https://youtu.be/ujMC0C3rhPE) · CIEL
- [Tatoeba](https://youtu.be/XDRzoPAJGj8) · KAF

### Pop Team Epic

- [POP TEAM EPIC](https://youtu.be/TXT85RtQ6cU) · Sumire Uesaka
- [POPPY PAPPY DAY](https://youtu.be/aedhWu5aNZ4) · Hiromi Igarashi & Rei Matsuzaki
- [POPPY PAPPY DAY](https://youtu.be/f59lkmVNoPA) · Kenji Akabane & Shunsuke Takeuchi
- [POPPY PAPPY DAY](https://youtu.be/bwwADh4cP50) · Toshiki Masuda & Wataru Hatano
- [POPPY PAPPY DAY (Route66 Mix)](https://youtu.be/htE3IeG3ml8) · Yui Makino & Yui Watanabe
- [Twinkling star](https://youtu.be/aSt26XTBj0E) · Dropstars

### Porco Rosso

- [Sakuranbo no Minoru Koro](https://youtu.be/NK0lk0rpYwg) · Tokiko Kato
- [Toki ni wa Mukashi no Hanashi o](https://youtu.be/xS8Ujzyia4A) · Tokiko Kato

### Possibly the Greatest Alchemist of All Time

- [TREASURE!](https://youtu.be/EXZqDH83i6A) · DIALOGUE+
- [Twinkle Days](https://youtu.be/R7un53JX-0o) · harmoe

### Pretty Boy Detective Club

- [Beautiful Reasoning](https://youtu.be/vEoXJvJXVQk) · Bishounen Tanteidan
- [Shake & Shake](https://youtu.be/wPvmnes0KSo) · sumika
- [Welcoming Days](https://youtu.be/e5i9iwMo5sc) · Bishounen Tanteidan

### Pretty Cure

- [DANZEN! Futari wa Precure](https://youtu.be/yUxEMc0-qZc) · Mayumi Gojou
- [Get You! Love Love?!](https://youtu.be/yQQSlarizSA) · Mayumi Gojou

### Prince of Stride: Alternative

- [STRIDER'S HIGH](https://youtu.be/BUQRSd0hfsc) · OxT

### Princess Connect! Re:Dive

- [Connecting Happy!!](https://youtu.be/IiXdKjLKknA) · M・A・O, Miku Ito, Rika Tachibana
- [Lost Princess](https://youtu.be/JwaOXuWWyeE) · M・A・O, Miku Ito, Rika Tachibana
- [Soredemo Tomo ni Aruite Iku](https://youtu.be/0PX-AVa1wEs) · M・A・O, Miku Ito, Rika Tachibana
- [Tabidachi no Kisetsu](https://youtu.be/t9h75r9cp_I) · M・A・O, Miku Ito, Rika Tachibana

### Princess Jellyfish

- [Kimi no Kirei ni Kizuite Okure](https://youtu.be/lNFSL6To3zI) · Sambomaster
- [Koko dake no Hanashi](https://youtu.be/zHkSLQaFNvE) · Chatmonchy

### Princess Lover!

- [Princess Primp!](https://youtu.be/ml7_VxgLKxU) · Miyuki Hashimoto

### Princess Principal

- [The Other Side of the Wall](https://youtu.be/72_Z-JCxacY) · Void\_Chords feat.MARU

### Princess Tutu

- [Morning Grace](https://youtu.be/tITsAJE-X7A) · Ritsuko Okazaki
- [Watashi no Ai wa Chiisai Keredo](https://youtu.be/ygHIRGGjZ24) · Ritsuko Okazaki

### Private Tutor to the Duke's Daughter

- [Shoujo no Susume](https://youtu.be/rK0nA6r7j9o) · Miho Okasaki
- [Wish for you](https://youtu.be/NFTYv9GuNPE) · Ami Maeshima

### Problem Children Are Coming From Another World, Aren't They?

- [Black†White](https://youtu.be/49mn94gvJ5A) · Iori Nomizu

### Promare

- [Kakusei](https://youtu.be/7u052cW1e1Y) · Superfly
- [Koori ni Tojikomete](https://youtu.be/etTSoUEaTCc) · Superfly

### Pseudo Harem

- [Blouse](https://youtu.be/3UatQKxcVtA) · GOHOBI

### Psychic Detective Yakumo

- [Missing You](https://youtu.be/mIXcJt87pkI) · Lisa Komine

### Psychic School Wars

- [Sayonara no Hashi](https://youtu.be/eox2fXOR3Vs) · Mayu Watanabe

### Psycho-Pass

- [abnormalize](https://youtu.be/4jzKaFI8W_s) · Ling tosite sigure
- [All Alone With You](https://youtu.be/E2M_I9BxgcU) · EGOIST
- [bullet](https://youtu.be/6uNc8GNqza4) · Cö shu Nie
- [Enigmatic Feeling](https://youtu.be/sJggzM90uBI) · Ling tosite sigure
- [Fallen](https://youtu.be/bDGvErgFdkw) · EGOIST
- [Namae no Nai Kaibutsu](https://youtu.be/oH25LwzUYTU) · EGOIST
- [Out of Control](https://youtu.be/rqsHvAq4R40) · Nothing's Carved In Stone
- [Q-vism](https://youtu.be/fXcvJM18LM4) · Who-ya Extended
- [red strand](https://youtu.be/QtxQd3CiLHw) · Cö shu Nie
- [Synthetic Sympathy](https://youtu.be/ewomyPhc67Q) · Who-ya Extended
- [Who What Who What](https://youtu.be/EgL-AlqUvkk) · Ling tosite sigure

### Psyren

- [ICARUS](https://youtu.be/Xr2UTdQtQt4) · Who-ya Extended

### Puberty syndrome: Abnormal experiences during adolescence due to sensitivity and instability.

- [Fukashigi no Karte](https://youtu.be/YjrSkBjDVEw) · Atsumi Tanezaki
- [Kimi no Sei](https://youtu.be/KbT3JsJmd14) · the peggies

### Puella Magi Madoka Magica

- [Colorful](https://youtu.be/gcLZSyimDAg) · ClariS
- [Hikari Furu](https://youtu.be/sC_OtBXIaQg) · Kalafina
- [Kimi no Gin no Niwa](https://youtu.be/1mix2ls0wE0) · Kalafina
- [Luminous](https://youtu.be/Ijzxxa0clo0) · ClariS
- [Magia \[quattro\]](https://youtu.be/bhG81O0coYs) · Kalafina
- [Mata Ashita](https://youtu.be/62YJaw3wXe8) · Aoi Yuki
- [Mirai](https://youtu.be/bAZuZjMD7lE) · Kalafina
- [misterioso](https://youtu.be/7tNK3BGbd1k) · Kalafina

### Punch Line

- [Honey Honey Honey](https://youtu.be/D6iprFpFSB0) · Ayumikurikamaki

## Q

### Qualidea Code

- [AxxxiS](https://youtu.be/OmkoPjAfBSg) · LiSA
- [Brave Freak Out](https://youtu.be/s8K_qHBWh3s) · LiSA
- [clever](https://youtu.be/oDrqMNkDExo) · ClariS×GARNiDELiA
- [Gravity](https://youtu.be/xkAOZceoH6s) · ClariS

### Quality Assurance in Another World

- [LOOP](https://youtu.be/MQswcBFAoe4) · NACHERRY
- [No Complete](https://youtu.be/MU5bqoJ1RKk) · Liyuu

## R

### Radiant

- [Chittomo Shiranakatta](https://youtu.be/bYdXp_-nByQ) · NakamuraEmi
- [Naraku](https://youtu.be/GBN0OtYokJg) · Halo at Yojohan
- [Radiant](https://youtu.be/cMEexfyOwtQ) · Polkadot Stingray
- [Utopia](https://youtu.be/dkPE8EDBFAw) · 04 Limited Sazabys

### Rage of Bahamut: Virgin Soul

- [Cinderella step](https://youtu.be/q7LWz0QzOrI) · DAOKO
- [Haikei Goodbye Sayounara](https://youtu.be/lse1Zb65FUw) · DAOKO
- [LET iT END](https://youtu.be/GbrPUrcLSw4) · SiM
- [Walk This Way](https://youtu.be/qhX14uoZwkY) · THE BEAT GARDEN

### Ragna Crimson

- [Kannousei Liberation](https://youtu.be/HzZUIBmstoU) · saji
- [Rinkaku](https://youtu.be/YrtsSHad0f8) · Watashi Kobayashi
- [ROAR](https://youtu.be/Ndy6oMYokTY) · ulma sound junction
- [Sora ni Shime Yuu](https://youtu.be/zOgsJYEF5Cs) · Watashi Kobayashi

### RahXephon

- [Hemisphere](https://youtu.be/1_FBtoxWZjA) · Maaya Sakamoto
- [Yume no Tamago (English Version)](https://youtu.be/VpzDVZ55Dqo) · Ichiko Hashimoto & Mayumi Hashimoto

### Rail Wars!

- [Mukai Kaze ni Utarenagara](https://youtu.be/dDZ8l0mIVd8) · Minori Chihara
- [OVERDRIVER](https://youtu.be/qrRgEoAr3qY) · ZAQ

### Rainbow

- [A FAR-OFF DISTANCE](https://youtu.be/9H2QUcELuyw) · GALNERYUS
- [Best Friend](https://youtu.be/lGYMsXIxhvI) · Sonar Pocket
- [ONE-SIDED LOVE](https://youtu.be/WwKrfMqT9Bs) · Sonar Pocket
- [We're not alone](https://youtu.be/o57sPCm3JBw) · coldrain

### Rampo Kitan: Game of Laplace

- [Mikazuki](https://youtu.be/1BfIfMk3u0g) · Sayuri
- [Speed to Masatsu](https://youtu.be/8kS3_Fde9A8) · amazarashi

### Ranking of Kings

- [BOY](https://youtu.be/EUF47UGmREU) · King Gnu
- [Flare](https://youtu.be/teOh3lKKU20) · milet
- [GOLD](https://youtu.be/w4UxQB6nd_A) · PEOPLE 1
- [Hadaka no Yuusha](https://youtu.be/wWnak7V8hr0) · Vaundy
- [Oz.](https://youtu.be/rjJiMEx_4QA) · yama

### Ranma 1/2

- [Anta Nante.](https://youtu.be/k_ERtBrlSsQ) · riria.
- [EQUAL Romance](https://youtu.be/WrEdfVuHuDI) · COCO
- [Hinageshi](https://youtu.be/w9PCsSAzoLQ) · Michiyo Nakajima
- [Iinazukkyun](https://youtu.be/v7ok0O5AmkA) · ano
- [Little★Date](https://youtu.be/gAKTkdD1_H8) · ribbon
- [Mou Nakanaide](https://youtu.be/hmrA5OmA90Y) · Azusa Senou
- [Omoide ga Ippai](https://youtu.be/DdIZXm5U640) · COCO
- [Present](https://youtu.be/DfhWW1rp8OE) · Tokyo Shounen
- [Wo Ai Ni](https://youtu.be/0ifKJ_oNfpQ) · Wednesday Campanella
- [Zettai! Part 2](https://youtu.be/IT-m6zvjwls) · Yoshie Hayasaka

### Rascal Does Not Dream of a Sister Venturing Out

- [Muse ni Nacchau](https://youtu.be/tHmgcwuma_A) · Sweet Bullet
- [Otome Note](https://youtu.be/aFNGzwsseB4) · Sweet Bullet

### Rascal Does Not Dream of Santa Claus

- [Snowdrop](https://youtu.be/B479VdwkWmk) · Conton Candy
- [Suiheisen wa Boku no Furukizu](https://youtu.be/d3PyUcXxG6k) · Konomi Kohara

### Raven of the Inner Palace

- [MYSTERIOUS](https://youtu.be/nAUjOU6Sjlg) · Ziyoou-vachi
- [Natsu no Yuki](https://youtu.be/C_4k7oHU_tA) · krage

### Re:Creators

- [gravityWall](https://youtu.be/UmboauYnNYk) · SawanoHiroyuki\[nZk\]:Tielle & Gemie
- [NEWLOOK](https://youtu.be/DZU7lqxL1as) · Mashiro Ayano
- [Rubicon](https://youtu.be/RtBBFdQxGFU) · Sangatsu no Phantasia
- [shØut](https://youtu.be/PZjcussnmy4) · SawanoHiroyuki\[nZk\]:Tielle & Gemie

### Re: Hamatora

- [Brand New World](https://youtu.be/O9EX6-TsXw8) · ayami

### Re-Main

- [Forget Me Not](https://youtu.be/B7iWDz0gPi8) · ENHYPEN
- [Kowareta Sekai no Byoushin wa](https://youtu.be/mXszCOXq2AI) · Shugo Nakamura

### Re:Monster

- [Into the Fire](https://youtu.be/24OtESIN76o) · CHANSUNG(2PM) & AK-69 feat.CHANGMIN(2AM)

### Re Zero

- [Believe in you](https://youtu.be/zVMdd9GCs9s) · nonoc
- [Door](https://youtu.be/4LpNmCo2mEU) · Rie Takahashi
- [Ender Ember](https://youtu.be/qbK18D6DgA4) · MYTH & ROID feat. TK (Ling tosite sigure)
- [I Trust You](https://youtu.be/DZQgBR69g5Q) · Rie Takahashi
- [Long shot](https://youtu.be/kMagC2UvBAQ) · Mayu Maeshima
- [Memento](https://youtu.be/s1x5RmADjRQ) · nonoc
- [NOX LUX](https://youtu.be/3HVpe6GMC_0) · MYTH & ROID
- [Paradisus-Paradoxum](https://youtu.be/9amPGYrVxFA) · MYTH & ROID
- [Realize](https://youtu.be/67LVBH1dv5k) · Konomi Suzuki
- [Recollect](https://youtu.be/UnhtcRJVLlo) · Konomi Suzuki feat. Ashnikko
- [Redo](https://youtu.be/zDzCHBlNAAM) · Konomi Suzuki
- [Reweave](https://youtu.be/UFt2o1ekcME) · Konomi Suzuki
- [Stay Alive](https://youtu.be/84YBqfpCGW8) · Rie Takahashi
- [Stay Alive ~Regain~](https://youtu.be/yEnJ57zM12A) · Rie Takahashi
- [STRAIGHT BET](https://youtu.be/C5yc0FPP7po) · MYTH & ROID
- [STYX HELIX](https://youtu.be/nDBgoxSmcm0) · MYTH & ROID
- [theater D](https://youtu.be/BhC50WCgsjs) · MYTH & ROID
- [White White Snow](https://youtu.be/vIWKuW5Cgsk) · nonoc

### Real Girl

- [Futari Nara](https://youtu.be/3Q523QvAg18) · BiSH
- [Hagan](https://youtu.be/NXk_amd3DzU) · Fujifabric
- [HiDE the BLUE](https://youtu.be/ylSH1B0qm1w) · BiSH

### Reborn!

- [88](https://youtu.be/CUj-Or54XDg) · LM.C
- [Ameato](https://youtu.be/zJJ4-qCjGWQ) · w-inds.
- [Aoi Yume](https://youtu.be/A6z7ySfr3Zw) · Tsubasa Mori
- [Boku dake no Chiheisen](https://youtu.be/yyB6FxfCtW8) · Aina Aiba
- [BOYS & GIRLS](https://youtu.be/HOdSHz9M-gU) · LM.C
- [CYCLE](https://youtu.be/SNf_FjP2K7Q) · CHERRYBLOSSOM
- [DAY1](https://youtu.be/dvMN07hnYFE) · AUO feat. MORISAKI WIN
- [DIVE TO WORLD](https://youtu.be/x1oRZGnIcOg) · CHERRYBLOSSOM
- [Drawing days](https://youtu.be/JJpnHIBF_pg) · SPLAY
- [EASY GO](https://youtu.be/UCIsZ4zS9Ck) · Kazuki Kato
- [Echo again](https://youtu.be/ZP4utqTMjrM) · SPLAY
- [Familia](https://youtu.be/npA-ihX3IQw) · D-51
- [Fanfare](https://youtu.be/CMoer5cIGpM) · BRADIO
- [friend](https://youtu.be/OUO57Px_MI4) · Idoling!!!
- [Funny Sunny Day (Japanese Version)](https://youtu.be/R7OV698AU0U) · SxOxU
- [gr8 story](https://youtu.be/HPo_GlChgyI) · SuG
- [Itsumo no Soup](https://youtu.be/91TFFfdwTZs) · Peel the Apple
- [last cross](https://youtu.be/-vQAJ3CiLaY) · Masami Mitsuoka
- [LISTEN TO THE STEREO!!](https://youtu.be/n09u19l805k) · GOING UNDER GROUND
- [MY WAY](https://youtu.be/8Vo9T4wES9o) · ASTERISM
- [ONE NIGHT STAR](https://youtu.be/6ISHWLTzKQU) · the ARROWS
- [Sakura Rock](https://youtu.be/LIQ9HlgWCAQ) · CHERRYBLOSSOM
- [Self Hug Big Love](https://youtu.be/xYjFAVKxRqQ) · Yui Nishio
- [Smile for...](https://youtu.be/m8SFHkqTj_0) · Aya Ueto
- [STAND UP!](https://youtu.be/yKomC9va4rU) · Lead
- [Suberidai](https://youtu.be/wFCO7T-xb1w) · Tsubasa Mori
- [UNSTOPPABLE](https://youtu.be/xtsMwhZPBS8) · FLOW
- [Yume no Manual](https://youtu.be/B8DQGQ1KSDM) · CHERRYBLOSSOM

### Recently, My Sister is Unusual.

- [Charming Do!](https://youtu.be/LWae6M858Z0) · Yui Ogura

### Record of Grancrest War

- [PLEDGE](https://youtu.be/JtRMmDoLA7c) · ASCA
- [Rin](https://youtu.be/wQVdvMxH22A) · ASCA
- [Shoudou](https://youtu.be/8WJrKigX-iI) · Mashiro Ayano
- [starry](https://youtu.be/a-RodOCDKXU) · Mashiro Ayano

### Record of Lodoss War

- [Adèsso e Fortrna ~Honoo to Eien~](https://youtu.be/n7VYDNExf1I) · Sherry
- [Kaze no Fantasia](https://youtu.be/gBpyGaNQnmM) · Sherry

### Record of Ragnarok

- [Dead or Alive](https://youtu.be/4_kZPWQQuqM) · GLAY
- [Fukahi](https://youtu.be/6MXkHnMlWk4) · SymaG
- [Inori](https://youtu.be/3rMVZkopT1Y) · Masatoshi Ono
- [Last breath, Last record](https://youtu.be/uZOKLhEwgHs) · Saori Hayami
- [Rude Lose Dance](https://youtu.be/8OYi7YuNHFI) · Minami

### Recovery of an MMO Junkie

- [Hikari, Hikari](https://youtu.be/FxMA3bLm8rk) · Yuuka Aisaka
- [Saturday Night Question](https://youtu.be/6gkbi1X2lIc) · Megumi Nakajima

### Redline

- [REDLINE DAY](https://youtu.be/1VG5rb96nXk) · James Shimoji feat.Rob Laufer

### Redo of Healer

- [Yume de Sekai o Kaeru Nara](https://youtu.be/Qc_A7Qub9sU) · ARCANA PROJECT
- [Zankoku na Yume to Nemure](https://youtu.be/Q2MYkD4k4iA) · Minami Kuribayashi

### Reign of the Seven Spellblades

- [Aim](https://youtu.be/xcsJO4Jxw7g) · Kujira Yumemi feat. Shachi Tsumugi (from Kiminone)
- [Kenka](https://youtu.be/HpplC_wd3e0) · Kujira Yumemi feat. Mimizuku & Fukurou

### Reincarnated as a Dragon Hatchling

- [Gliding Claw](https://youtu.be/yAIe8gAZlAQ) · Sizuk feat. AYAME
- [Sky Clipper](https://youtu.be/0mTdrWcziXA) · TAO & SAK

### Reincarnated as a Sword

- [Baribari Buddy](https://youtu.be/O4xNr77VPk4) · HANABIE.
- [DREAM OF BUTTERFLY](https://youtu.be/CZQdi1sxd30) · FZMZ
- [more\<STRONGLY](https://youtu.be/ityCyrtAPck) · Maon Kurosaki
- [Tensei shitara Ken Deshita](https://youtu.be/Nt-ZYCuhKvo) · KISIDA KYODAN & THE AKEBOSI ROCKETS

### Release the Spyce

- [Hide & Seek](https://youtu.be/2s37I-QD6lw) · Tsukikage
- [Spatto! Spy & Spyce](https://youtu.be/38M1sIkrx_k) · Tsukikage
- [Tsukimusubi](https://youtu.be/nXDufrJ6FkE) · Aya Suzaki

### ReLIFE

- [Asu e no Tobira](https://youtu.be/xSz0Y7xXCj4) · I WiSH
- [Button](https://youtu.be/0iEqwPC_Lac) · PENGUIN RESEARCH
- [Button (Piano Version)](https://youtu.be/5t7E1UYs4VU) · PENGUIN RESEARCH
- [CHE.R.RY](https://youtu.be/_blGJS3rWow) · YUI
- [Hana](https://youtu.be/nZ1hmwEi8Gg) · ORANGE RANGE
- [HONEY](https://youtu.be/9S3aqvWKETM) · L'Arc~en~Ciel
- [HOT LIMIT](https://youtu.be/cjsfB0s-0bw) · T.M.Revolution
- [Kore ga Watashi no Ikiru Michi](https://youtu.be/8vXvbXvTs70) · PUFFY
- [LA LA LA LOVE SONG](https://youtu.be/6sGWb1A8Um4) · Toshinobu Kubota with Naomi Campbell
- [Natsumatsuri](https://youtu.be/K3cb3SLBdsM) · Whiteberry
- [PIECES OF A DREAM](https://youtu.be/HFPbBokCeMU) · CHEMISTRY
- [Saudade](https://youtu.be/Fd4k4y93v1o) · Porno Graffitti
- [Timing](https://youtu.be/T1SoRBJOj2Y) · BLACK BISCUITS
- [Yuki no Hana](https://youtu.be/7wmC_xX_JJU) · Mika Nakashima

### Remake Our Life!

- [Kanousei](https://youtu.be/yKwxW7xF4hA) · Argonavis
- [Koko kara Saki wa Uta ni Naranai](https://youtu.be/YfSxTmBzz9k) · Poppin'Party

### Rent-a-Girlfriend

- [204-goushitsu](https://youtu.be/OdYcZNwpqKg) · Nakigoto
- [Boku no Vega](https://youtu.be/tEHwUjgBMbE) · Regal Lily
- [Centimeter](https://youtu.be/e_1P-EX-mz8) · the peggies
- [Endroll](https://youtu.be/hCUmfCiFqig) · Amber's
- [Endroll (Ballad Version)](https://youtu.be/CgZeb1I6e4Y) · Amber's
- [FIRST DROP](https://youtu.be/KD0CpWSK5R0) · halca
- [Himitsu Koigokoro](https://youtu.be/n01B9lM7QV0) · CHiCO with HoneyWorks
- [Ienai](https://youtu.be/N5mtThfDp_Q) · MIMiNARI feat. asmi
- [Kokuhaku Bungee Jump](https://youtu.be/o1-6513uktk) · halca
- [Non-Scenario Etude](https://youtu.be/cnrfqXunKVk) · Sora Amamiya
- [Renai Milli Film](https://youtu.be/quP9xhJ774I) · halca
- [Umitsuki](https://youtu.be/2kf5WCebP9E) · ClariS

### Requiem of the Rose King

- [Akumu](https://youtu.be/EUGwoEks81A) · ZAQ
- [Ibara Rinbukyoku](https://youtu.be/3c93G3aiWaE) · Makoto Furukawa
- [Rasen](https://youtu.be/b0KLdlyGVT8) · Nowlu
- [Ware, Bara ni Insu](https://youtu.be/Nra0sEWWAq8) · Makoto Furukawa

### Restaurant to Another World

- [Chiisana Hitotsubu](https://youtu.be/TH50vFg00kM) · Kiyono Yasuno
- [One In A Billion](https://youtu.be/G_g8fW99NTA) · Wake Up, May'n!
- [Onnaji Kimochi.](https://youtu.be/ZL5eV0VsXLY) · Kiyono Yasuno
- [Samenai Mahou](https://youtu.be/CwOS8gkqyJY) · Nao Toyama

### Revenger

- [DownTimer](https://youtu.be/kqtJGuAsBnY) · RetBear
- [un\_mute](https://youtu.be/iWTsDKLagvY) · Maaya Sakamoto

### Revolutionary Girl Utena

- [Fiancé ni Naritai (Adolescence Mix)](https://youtu.be/311zjKSNIc8) · Mitsuhiro Oikawa
- [Rondo-revolution](https://youtu.be/Y_0VKKoj-A0) · Masami Okui
- [Toki ni Ai wa](https://youtu.be/sfCDycs57M4) · Masami Okui

### Revue Starlight

- [Hoshi no Dialogue](https://youtu.be/aI0qBwdsbeU) · Starlight Kuku-gumi
- [Watashi-tachi wa Mou Butai no Ue](https://youtu.be/CBaWQxBuxe0) · Starlight Kuku-gumi
- [wi(l)d-screen baroque](https://youtu.be/ijZ0WrCPUbg) · Moeka Koizumi

### Rewrite

- [Canoe](https://youtu.be/OTxf7WIMeyU) · Aoi Tada
- [End of the World](https://youtu.be/iSi49zOUbuk) · Anri Kumaki
- [Instincts](https://youtu.be/AO59Yb0wOyg) · Runa Mizutani (NanosizeMir)
- [Itsuwaranai Kimi e](https://youtu.be/F6bi5fW6aAk) · yanaginagi
- [Koibumi](https://youtu.be/AffNcVkRHpc) · yanaginagi
- [Last Desire](https://youtu.be/btcFl6y8-jw) · Maon Kurosaki
- [Philosophyz](https://youtu.be/vvb_BudGzJ8) · Runa Mizutani (NanosizeMir)
- [Sasayaka na Hajimari](https://youtu.be/jU_neRPE_XU) · Runa Mizutani (NanosizeMir)
- [Sunbright](https://youtu.be/a51gnzbZodo) · Ayaka Kitazawa
- [Watari no Uta](https://youtu.be/cHrjDqEedD0) · Aoi Tada
- [Word of Dawn](https://youtu.be/cocck6xLcRA) · Aoi Tada
- [Yami no Kanata e](https://youtu.be/YQre47J09Aw) · Runa Mizutani (NanosizeMir)

### Rich Girl Caretaker: I'm Secretly the Caregiver of the Most Popular Girl in This Rich Kid School

- [Kanpeki ja Nai Watashi](https://youtu.be/Bi1RHPAdQ5A) · Ami Maeshima
- [Saisaisaikoukyuu no Osewa Shite](https://youtu.be/DJciQowNW50) · angela

### Riddle Story of Devil

- [Concentration](https://youtu.be/7wIUAsKAbaY) · Manami Numakura
- [Tenshi no Smile♥](https://youtu.be/mMvb9qfay6s) · Azumi Asakura

### Ride Your Wave

- [Brand New Story](https://youtu.be/1gOljUOn5Os) · GENERATIONS from EXILE TRIBE

### Rin: Daughters of Mnemosyne

- [ALSATIA](https://youtu.be/7N4j4upZpsc) · GALNERYUS
- [CAUSE DISARRAY](https://youtu.be/uqQULNX0EqY) · GALNERYUS

### Road to Ninja: Naruto the Movie

- [Sore de wa, Mata Ashita](https://youtu.be/qCCV81vGAcs) · ASIAN KUNG-FU GENERATION

### Robotics;Notes

- [Houkyou no Messiah](https://youtu.be/oWq_u-oGkfE) · HARUKI
- [Umikaze no Brave](https://youtu.be/LoBeqyqVoms) · fumika

### Rock is a Lady's Modesty

- [Ready to Rock](https://youtu.be/5uOdE0j4h1E) · BAND-MAID
- [Yume ja Nai Nara Nan nano sa](https://youtu.be/q1sPz7RSJ0Y) · Little Glee Monster

### Rokka: Braves of the Six Flowers

- [Black Swallowtail](https://youtu.be/FNtlAPi-y5I) · UROBOROS
- [Cry for the Truth](https://youtu.be/Cy6kzKgudAE) · MICHI
- [Dance in the Fake](https://youtu.be/5zDirMZuEvY) · Yoko Hikasa
- [Secret Sky](https://youtu.be/eRWy0HXN3wA) · MICHI

### Rokudo's Bad Girls

- [ENDLESS LABYRINTH](https://youtu.be/EhT82y6C2K8) · EverdreaM
- [Love Will Find A Way](https://youtu.be/7qmMq4ImUcU) · THE RAMPAGE

### Roll Over and Die

- [I need](https://youtu.be/ieQp7lxwmi0) · Yuki Tanaka
- [Liberator](https://youtu.be/mfS7edE26mI) · PassCode

### Romelia War Chronicle

- [Akatsuki ni Naru](https://youtu.be/bgDd6CVEYkE) · Chogakusei

### Romeo × Juliet

- [Cyclone](https://youtu.be/RSo8borN3LM) · 12012

### Ron Kamonohashi's Forbidden Deductions

- [Feedback o Narashite](https://youtu.be/IyDxYYYJidA) · HUMBREADERS
- [Ikenai fool logic](https://youtu.be/qQxuLWiVSUk) · UNISON SQUARE GARDEN

### Room Camp

- [The Sunshower](https://youtu.be/7a03ysUTXXg) · Asaka

### Rooster Fighter

- [What's a Hero?](https://youtu.be/Jqw6EtfD3jY) · DARUMA Rollin'

### Rosario + Vampire

- [COSMIC LOVE](https://youtu.be/s6n-_-4kG1s) · Nana Mizuki
- [Dancing in the velvet moon](https://youtu.be/sjEFk-eos0o) · Nana Mizuki
- [DISCOTHEQUE](https://youtu.be/pQ6oN4Auwdw) · Nana Mizuki
- [Trinity Cross](https://youtu.be/fU3kE_gnXUE) · Nana Mizuki

### Rozen Maiden

- [Kinjirareta Asobi](https://youtu.be/fVYLkQ3X21c) · ALI PROJECT

### Rumbling Hearts

- [Hoshizora no Waltz](https://youtu.be/y-FtDnHNFco) · Minami Kuribayashi
- [Precious Memories](https://youtu.be/m2bUPAiEJbg) · Minami Kuribayashi
- [Rumbling hearts](https://youtu.be/eMw2HAzvKEM) · Minami Kuribayashi

### Run with the Wind

- [Catch up, latency](https://youtu.be/xbJRLVgue8M) · UNISON SQUARE GARDEN
- [Kaze Tsuyoku, Kimi Atsuku.](https://youtu.be/wWs-acF53vA) · Q-MHz feat. Mitsuhiro Hidaka a.k.a. SKY-HI
- [Michi](https://youtu.be/SJdr0kCWqdo) · Taichi Mukai
- [Reset](https://youtu.be/EzNuykE1y80) · Taichi Mukai

### Ruri Rocks

- [Hikari no Sumika](https://youtu.be/ay_Dta_0g6Y) · Rei Yasuda
- [Sapphire](https://youtu.be/0FM9HRdt0Bk) · Hana Hope

### Rurouni Kenshin

- [1/2](https://youtu.be/IDPIe-b7NFM) · Makoto Kawamoto
- [1/3 no Junjou na Kanjou](https://youtu.be/tDs0W-wo8dI) · SIAM SHADE
- [BURN](https://youtu.be/Hi-hDitGANc) · yama×WurtS
- [HEART OF SWORD ~Yoake Mae~](https://youtu.be/OAousczRk0s) · T.M.Revolution
- [Hiten](https://youtu.be/JmYEBPYAXIU) · Ayase×R-Shitei
- [It's gonna rain!](https://youtu.be/0hyn4-o8_kM) · Bonnie Pink
- [Kimi ni Fureru dake de](https://youtu.be/61wLLiFVpCU) · CURIO
- [Kissaki](https://youtu.be/v8Re7Yz5d7o) · Reol
- [Namida wa Shitteiru](https://youtu.be/p-1dpwsmMZw) · Mayo Suzukaze
- [Rurou no Katashiro](https://youtu.be/qTtroZUbS6Y) · Masaki Suda×Tokyo Ska Paradise Orchestra
- [Sobakasu](https://youtu.be/0DBkXcDU270) · Judy and Mary
- [Suikou Setten](https://youtu.be/1_nAFi3FHMo) · NOMELON NOLEMON
- [Tactics](https://youtu.be/4t_PYJolWIw) · THE YELLOW MONKEY
- [Tada Hitotsu](https://youtu.be/6FI19e-h5Oc) · ZARAME
- [the Fourth Avenue Cafe](https://youtu.be/h7iFEiy7-u0) · L'Arc~en~Ciel

### RWBY: Ice Queendom

- [Awake](https://youtu.be/I1ua0AfzAVM) · Saori Hayami
- [Beyond Selves](https://youtu.be/ObPD9v-U_Ww) · Void\_Chords feat. L

## S

### Sabikui Bisco

- [Houkou](https://youtu.be/_zFOUBY1jK8) · Natsuki Hanae
- [Kaze no Oto sae Kikoenai](https://youtu.be/TCtln32ZQXY) · JUNNA

### Sacrificial Princess and The King of Beasts

- [call your name](https://youtu.be/VynV-s-sgaw) · katagiri
- [LOVE INFINITY](https://youtu.be/bQWlW6C9OOg) · Hinano
- [Miles Away](https://youtu.be/dDYcNmHZTtA) · KOHTA YAMAMOTO feat. Ai Inoue
- [ONLY](https://youtu.be/HXVNkGlfzrU) · GARNiDELiA
- [Tsuitachi no Nie](https://youtu.be/gXatxumdLgU) · BIN

### Saekano: How to Raise a Boring Girlfriend

- [Colorful.](https://youtu.be/klbXQsHkHkA) · Miku Sawai
- [Kimi-iro Signal](https://youtu.be/vut9tq6PzT0) · Luna Haruna
- [Sakura-iro Diary](https://youtu.be/gCh8l3l-OA8) · Moso Calibration
- [Seishun Prologue](https://youtu.be/W7to64mQcMk) · Moso Calibration
- [Stella Breeze](https://youtu.be/phSV6nVx8DA) · Luna Haruna

### Saekano the Movie: Finale

- [glory days](https://youtu.be/XYpRws7mrik) · Luna Haruna

### Saga of Tanya the Evil

- [JINGO JUNGLE](https://youtu.be/w4saikdG9pQ) · MYTH & ROID
- [Remembrance](https://youtu.be/k-7tg5ek5Io) · MYTH & ROID
- [Why? RED induction](https://youtu.be/pqb4m84RsLE) · MYTH & ROID

### Sagrada Reset

- [Colors of Happiness](https://youtu.be/4J2bP97-mlk) · Yui Makino
- [Reset](https://youtu.be/PZmQWKaUgn0) · Yui Makino
- [Tonari Au](https://youtu.be/AN6HA7yGkTI) · THE ORAL CIGARETTES

### Sailor Moon

- [Gekkou](https://youtu.be/08TI0qw36mU) · Momoiro Clover Z
- [HEART MOVING](https://youtu.be/P1FkD9FEWuI) · Misae Takamatsu (Sakura Sakura)
- [Kaze mo Sora mo Kitto...](https://youtu.be/ZC0YoDPvw9E) · Alisa Mizuki
- [MOON PRIDE](https://youtu.be/tcZ6m1KaYJc) · Momoiro Clover Z
- [Moonlight Densetsu](https://youtu.be/obfP1lxjcXY) · DALI
- [Otome no Policy](https://youtu.be/ChRj7FagQ8U) · Yoko Ishida
- [Princess Moon](https://youtu.be/-F3Lf0fdBBc) · Ushio Hashimoto feat. Apple Pie
- ["Rashiku" Ikimasho](https://youtu.be/zfM7jQBZnYY) · Meu
- [Sailor Star Song](https://youtu.be/gouuowD8P0o) · Kae Hanazawa
- [Tuxedo Mirage](https://youtu.be/xScQ5iaYRe0) · Kotono Mitsuishi, Aya Hisakawa, Michie Tomizawa, Emi Shinohara, Rica Fukami

### Saint Cecilia and Pastor Lawrence

- [Koi Sekai](https://youtu.be/0Uetw5zJwog) · ClariS

### Saint Seiya

- [Eien Blue](https://youtu.be/c9si0t2ktR8) · MAKE-UP

### Saint Young Men

- [Gag](https://youtu.be/1AVErqlUdpM) · Gen Hoshino

### Sakamoto Days

- [Dandelion](https://youtu.be/Q5xuoiVvWUg) · go!go!vanillas
- [Futsuu](https://youtu.be/fvCxEfjZB0Y) · Conton Candy
- [Method](https://youtu.be/UEJsQAEPsmc) · Kroi
- [Somebody help us](https://youtu.be/f9oTHp0GIQE) · Vaundy

### Saki

- [Glossy:MMM](https://youtu.be/aHSY7aMVehM) · Miyuki Hashimoto

### Sakugan

- [Shine](https://youtu.be/tH7JtoWh3d0) · MindaRyn

### Sakura Quest

- [Baby's breath](https://youtu.be/zIYNjcl27W4) · (K)NoW\_NAME:NIKIIE
- [Freesia](https://youtu.be/0RpfxB4CkDg) · (K)NoW\_NAME:Ayaka Tachibana
- [Morning Glory](https://youtu.be/dF1LpKBXmDs) · (K)NoW\_NAME:NIKIIE

### Sakura Trick

- [Kiss(and)Love](https://youtu.be/92pavWBttD4) · SAKURA∗TRICK

### Salaryman's Club

- [Nisen Gohyaku Manbun no Ichi](https://youtu.be/wQ_F-CNy6IM) · Mafumafu
- [The Warrior](https://youtu.be/BfAwJl0VI64) · Novelbright

### Samurai 7

- [Fuhen](https://youtu.be/z5vXILcMzHU) · Rin'
- [UNLIMITED](https://youtu.be/QwpP1op-NN4) · Nanase Aikawa

### Samurai Bride

- [AI DO.](https://youtu.be/cRTAcyRou2s) · Miyuki Hashimoto

### Samurai Champloo

- [Battlecry](https://youtu.be/pTrNdtFQbek) · Nujabes feat. Shing02
- [FLY](https://youtu.be/l42KfnI0pR8) · tsutchie feat.AZUMA RIKI \[SMALL CIRCLE OF FRIENDS\]
- [san francisco](https://youtu.be/crOy_92pmSo) · midicronica
- [Shiki no Uta](https://youtu.be/UQbcyOxqDFw) · MINMI
- [Who's Theme](https://youtu.be/2loY-oxBE64) · MINMI
- [YOU](https://youtu.be/_VpSJvoQrXc) · tsutchie feat.KAZAMI

### Samurai Flamenco

- [Ai Ai Ai ni Utarete Bye Bye Bye](https://youtu.be/v5EDYj2OHm0) · FLOW
- [JUST ONE LIFE](https://youtu.be/SYI6KFGCvJ0) · SPYAIR

### Samurai Girls

- [Last vision for last](https://youtu.be/GGzccmqZ3Ds) · Faylan

### Samurai Harem

- [Life and proud](https://youtu.be/7ttvYu04ja8) · Aki Misato

### Sanda

- [Diary](https://youtu.be/Ij9cs2wwJE4) · Soushi Sakiyama

### Sankarea

- [Above your hand](https://youtu.be/W-f95zdSw4U) · Annabel
- [Esoragoto](https://youtu.be/nlwoLN8ZdZM) · nano.RIPE

### Sarazanmai

- [Stand By Me](https://youtu.be/nFPRI4qqoBE) · the peggies

### Sasaki and Miyano

- [Mabataki](https://youtu.be/NTDmlBHCIxY) · Miracle Chimpanzee
- [MARCH](https://youtu.be/pk_Gz__EqVg) · Miracle Chimpanzee

### Sasaki and Peeps

- [Aimai Girl](https://youtu.be/c_FoFHUASBw) · Aguri Onishi
- [FLY](https://youtu.be/E_VACjalIEc) · MADKID

### Sasami-san@Ganbaranai

- [Alteration](https://youtu.be/OCe0xV0r9fc) · ZAQ

### Saving 80,000 Gold in Another World for my Retirement

- [Hikatta Coin ga Shimesu Hou](https://youtu.be/fpwPyPfP8jI) · Kaori Maeda

### Say "I love you".

- [slow dance](https://youtu.be/YhZV6wmn1Dc) · Suneohair

### Sayonara Zetsubou Sensei

- [Gouin ni Mai Yeah~](https://youtu.be/jv9k2YHyGLw) · Zetsubou Shoujo-tachi
- [Hito toshite Jiku ga Bureteiru](https://youtu.be/K_ctPFhbRUo) · Kenji Ohtsuki to Zetsubou Shoujo-tachi
- [Zessei Bijin](https://youtu.be/U3PxQwPUlTI) · Zetsubou Shoujo-tachi

### Scarlet Nexus

- [Fire](https://youtu.be/3epLSJeAIjg) · Yamato(.S)
- [MACHINEGUN](https://youtu.be/sHOkdJq_RGY) · THE ORAL CIGARETTES
- [Red Criminal](https://youtu.be/c70E2RcoS8M) · THE ORAL CIGARETTES
- [Stranger](https://youtu.be/fGcQLofTLtg) · Ayumu Imazu

### School Days

- [Ai no Kakera](https://youtu.be/CY7Pgl_uzYo) · Miyuki Hashimoto
- [Namida no Riyuu](https://youtu.be/bdoSuxFxRT4) · Minami Kuribayashi

### School-Live!

- [F・Rie・N・D・Shi・Ta・I](https://youtu.be/iUiP1UuwHi0) · Gakuen Seikatsu-bu

### School Rumble

- [Scramble](https://youtu.be/fKE4uRsBA2Y) · Yui Horie with UNSCANDAL

### Schwarzes Marken

- [Kanashimi ga Jidai o Kakeru](https://youtu.be/OwV9sFXw9Ss) · Zähre
- [white forces](https://youtu.be/-cbJYzIDMLg) · fripSide

### Science Fell in Love, So I Tried to Prove It

- [Bibitto Love](https://youtu.be/T3IIkEseE-U) · CHiCO with HoneyWorks meets Mafumafu
- [Love-Evidence](https://youtu.be/sm93Rw3exXg) · Sora Amamiya
- [PARADOX](https://youtu.be/5NHrLGlKMnA) · Sora Amamiya
- [Turing Love](https://youtu.be/npSw6gt4PqI) · Akari Nanao feat. Sou

### Scooped Up By an S-Ranked Adventurer

- [Hikari Sasu Tobira](https://youtu.be/gc69M4B7RSM) · ChouCho
- [Junjou de Are.](https://youtu.be/vfrLFCX9rhQ) · Gakuto Kajiwara

### Scum's Wish

- [Heikousen](https://youtu.be/XrnKERoTKAE) · Sayuri
- [Uso no Hibana](https://youtu.be/WRhDPIfdMMc) · 96neko

### Secrets of the Silent Witch

- [Feel](https://youtu.be/OaQjDNoQV2E) · Hitsujibungaku
- [mild days](https://youtu.be/Z9v1CMwUxRs) · Hitsujibungaku

### See You Tomorrow at the Food Court

- [Mikansei ni Matataite](https://youtu.be/yzilWwDXDhA) · Oisicle Melonpan

### Seirei Gensouki: Spirit Chronicles

- [Auftakt](https://youtu.be/agf0646VYJM) · Aguri Onishi
- [Elder flower](https://youtu.be/s1zcMLByAyA) · Aguri Onishi
- [Harumachi Uta](https://youtu.be/Huf9Gwbxh5g) · Nanaka Suwa
- [New story](https://youtu.be/nWlu39yFfZ4) · Marika Kohno

### Seiren

- [Akane-iro ni Kakushite](https://youtu.be/bb5XUFbQ_HI) · Ayane Sakura
- [Futari Fuwarira](https://youtu.be/-2O1ky37gJM) · Juri Kimura
- [Kimi no Hana](https://youtu.be/rEiMuSvcSMg) · Hanako Oku
- [Koi no Theory](https://youtu.be/20m9wbu9XAQ) · Juri Kimura
- [Shunkan Happening](https://youtu.be/FnJHLKP24Lo) · Ayane Sakura

### Seitokai Yakuindomo

- [Aoi Haru](https://youtu.be/lvsq0ck-3dY) · angela
- [Yamato Nadeshiko Education](https://youtu.be/PW_-JlF7ugQ) · Triple Booking

### Seitokai Yakuindomo\*

- [Hanasaku☆Saikyou Legend Days](https://youtu.be/NsAzNJKHVgA) · Triple Booking
- [Mirai Night](https://youtu.be/_mSZ5yfIEio) · Satomi Sato
- [Sakura no Sora](https://youtu.be/IHO7qxqSjGI) · Suginami Jidou Gasshou-dan

### Sekai Ichi Hatsukoi: The World's Greatest First Love

- [Aikotoba](https://youtu.be/NHuuOV2kNQQ) · Sakura Merry-Men
- [Ashita, Boku wa Kimi ni Ai ni Iku.](https://youtu.be/SD6wv9iGQLo) · Wakaba
- [Sekai de Ichiban Koishiteru](https://youtu.be/VKARNy6yD7c) · Shuhei Kita
- [Sekai no Hate ni Kimi ga Itemo](https://youtu.be/KB1oL9CmoB4) · Shuhei Kita

### Selector Infected WIXOSS

- [killy killy JOKER](https://youtu.be/W6I1xm49Lpw) · Kanon Wakeshima

### Sengoku Basara: Samurai Kings

- [Break & Peace](https://youtu.be/TdGS0nSOJiA) · Dustz
- [JAP](https://youtu.be/2zFCyznYYXg) · abingdon boys school

### Sengoku Youko

- [HIBANA](https://youtu.be/qURtUxyX4tg) · MindaRyn
- [Yuuyami no Uta](https://youtu.be/hEeiV5CBhUU) · KEIKO

### Senki Zesshou Symphogear G

- [Kyoushitsu Monochrome](https://youtu.be/u1vmOEEU9fw) · Ayahi Takagaki
- [Next Destination](https://youtu.be/7OiVAmPhvoc) · Ayahi Takagaki
- [Vitalization](https://youtu.be/zSCfVxxko8s) · Nana Mizuki

### Senran Kagura: Ninja Flash!

- [Break your world](https://youtu.be/SfrJuAgAPrI) · Sayaka Sasaki

### Senryu Girl

- [Kotonoha no Omoi](https://youtu.be/cvErGb6T9lw) · Sonoko Inoue
- [ORDINARY LOVE](https://youtu.be/ZqBlAjArrnU) · Rikako Aida

### Sentenced to Be a Hero

- [Kill the Noise](https://youtu.be/1hG6iebBjFM) · SPYAIR

### Senyuu.

- [Believe ~Eien no Link~](https://youtu.be/tQkB2LGr0TM) · JAM Project
- [THE MONSTERS](https://youtu.be/3IKpKlMmZIc) · JAM Project

### Seraph of the End: Battle in Nagoya

- [Orarion](https://youtu.be/nGqN5JUg14E) · yanaginagi
- [Two souls -toward the truth-](https://youtu.be/q1bOcZelrlY) · fripSide

### Seraph of the End: Vampire Reign

- [scaPEGoat](https://youtu.be/UM7cvoa5q0E) · SawanoHiroyuki\[nZk\]:Yosh
- [X.U.](https://youtu.be/3jXiv7C_PVE) · SawanoHiroyuki\[nZk\]:Gemie

### Serial Experiments Lain

- [DUVET](https://youtu.be/o7fgFaXKVa0) · BOA
- [Tooi Sakebi](https://youtu.be/DuMjm5Vk5gw) · Reichi "CHABO" Nakaido

### Servamp

- [Deal with](https://youtu.be/kZADmTBbTEk) · OLDCODEX
- [sunlight avenue](https://youtu.be/qOFt8OFOybc) · Takuma Terashima

### Seven Mortal Sins

- [My Sweet Maiden](https://youtu.be/O33yuh-e_9s) · Mia REGINA
- [Welcome To Our Diabolic Paradise](https://youtu.be/PNXhTiUn2hY) · Mia REGINA

### Seven Senses of the Re'Union

- [360° Hoshi no Orchestra](https://youtu.be/k87Zn9uBwXs) · petit milady
- [Starlight](https://youtu.be/qsjHtwo4ziA) · Erii Yamazaki

### Shadows House

- [Masquerade](https://youtu.be/u4So5qM42d0) · ClariS
- [Nainai](https://youtu.be/vWx5QqR-Fqc) · ReoNa
- [Shall we Dance?](https://youtu.be/KffF-VKJbTo) · ReoNa

### Shakugan no Shana II (Second)

- [BLAZE](https://youtu.be/_oItO-tyWfo) · KOTOKO
- [JOINT](https://youtu.be/sQtwE_9Resc) · Mami Kawada
- [sense](https://youtu.be/kQd_jxDBtRw) · Mami Kawada
- [Sociometry](https://youtu.be/zhVRpcerDUY) · KOTOKO
- [triangle](https://youtu.be/ZNtNqaDt8e0) · Mami Kawada

### Shakugan no Shana III (Final)

- [I'll believe](https://youtu.be/vWX80P9U4W8) · ALTIMA
- [Light My Fire](https://youtu.be/tkTr6sP-4aQ) · KOTOKO
- [ONE](https://youtu.be/T0TZERSScZ0) · ALTIMA

### Shaman King

- [Adieu](https://youtu.be/odOKZcgM2qE) · Yui Horie
- [#Boku no Yubisaki](https://youtu.be/Mv4WEKEA8Jw) · Megumi Hayashibara
- [Courage Soul](https://youtu.be/6TKrguSn7pg) · Yoko Hikasa
- [Get up! Shout!](https://youtu.be/MEqgAMKBtZY) · Nana Mizuki
- [Hazuki](https://youtu.be/s8GilPhiScw) · saji
- [Northern lights](https://youtu.be/FaHg7oXdOdE) · Megumi Hayashibara
- [Omokage](https://youtu.be/SMb6K28LyiI) · Megumi Hayashibara
- [Osorezan Revoir](https://youtu.be/ZoeZ35YQdG8) · Megumi Hayashibara
- [Over Soul](https://youtu.be/G85XxnQyI0A) · Megumi Hayashibara
- [Soul salvation](https://youtu.be/N4smofVwRl8) · Megumi Hayashibara
- [trust you](https://youtu.be/jP6MoKRJR6A) · Megumi Hayashibara

### Shangri-La Frontier

- [Ace](https://youtu.be/-BGP4PG_aV8) · CHiCO
- [BROKEN GAMES](https://youtu.be/k6FdQMCiPME) · FZMZ
- [Danger Danger](https://youtu.be/rvFfHgNlj-I) · FZMZ feat. icy
- [Frontiers](https://youtu.be/8cAYlTjVdsQ) · Awich
- [Gajumaru ~Heaven in the Rain~](https://youtu.be/aNyz66cQbYY) · ReoNa
- [QUEEN](https://youtu.be/1r75nGkUA_A) · LiSA
- [realitYhurts.](https://youtu.be/oaZdwO4A6zE) · CVLTE

### She and Her Cat: Everything Flows

- [Sonata](https://youtu.be/a5oW3ImJMzE) · clammbon

### She Professed Herself Pupil of the Wise Man

- [Ambitious](https://youtu.be/JwJcpAIMobc) · Erabareshi
- [Ballad](https://youtu.be/mj6_CHRCyAA) · Asaka
- [Ready Set Go!!](https://youtu.be/sCcvuxqHvV8) · Asaka

### SHIBOYUGI: Playing Death Games to Put Food on the Table

- [Breathe](https://youtu.be/vSI4jm-2p2M) · Machico, LIN (MADKID)
- [Inori](https://youtu.be/nH2PEFHLR-k) · Chiai Fujikawa
- [ReBreathe](https://youtu.be/RFD8Kymj21k) · Machico, LIN (MADKID)
- [Whatever Will Be, Will Be (Que Sera, Sera)](https://youtu.be/hWc9j6Ly8BA) · Dris Day

### Shield Hero

- [RISE](https://youtu.be/e1e__KhL_hI) · MADKID

### Shigofumi: Letters from the Departed

- [Kotodama](https://youtu.be/ZZ7FzzmIDMo) · ALI PROJECT

### Shiki

- [Calendula Requiem](https://youtu.be/uyqy2yPiIzU) · kanon×kanon
- [Gekka Reijin](https://youtu.be/89qhaf-gzv0) · BUCK-TICK
- [Kuchizuke](https://youtu.be/Dqtm2DrcKWg) · BUCK-TICK
- [walk no Yakusoku](https://youtu.be/ZAe8aYi5v14) · nangi

### Shikimori's Not Just a Cutie

- [Honey Jet Coaster](https://youtu.be/kSV-Er6Uwos) · nasuo☆
- [Route BLUE](https://youtu.be/2Y-ZOHDbt8I) · Yuki Nakashima

### SHIMONETA: A Boring World Where the Concept of Dirty Jokes Doesn't Exist

- [B Chiku Sentai SOX](https://youtu.be/UmlQD_F8u8E) · SOX
- [Inner Urge](https://youtu.be/dqugcH3xV2c) · Sumire Uesaka

### Shinobi no Ittoki

- [Hikari](https://youtu.be/Gyl8w-6dDx8) · HUMBREADERS

### Shironeko Project Zero Chronicle

- [Libra](https://youtu.be/leaWUxPW1n8) · Takanori Nishikawa+ASCA
- [through the dark](https://youtu.be/5QaCY8Sp4TQ) · Rei Yasuda
- [Yasashiki Yami no Uta](https://youtu.be/CKL1zYP71tA) · Yui Horie

### Shomin Sample

- [Ichizu Recipe](https://youtu.be/2sUU-sUVGv8) · Idol College
- [Twilight ni Kienaide](https://youtu.be/pG73Xg6dAxs) · Yumi Hara

### SHOSHIMIN: How to Become Ordinary

- [Kaseijin](https://youtu.be/quPNXk6Iuws) · Yorushika
- [SugaRiddle](https://youtu.be/zgUXBA57t0c) · yanaginagi
- [Sweet Memory](https://youtu.be/SdHLJGjTNR0) · Eve

### Shouwa Genroku Rakugo Shinjuu

- [Usurahi Shinjuu](https://youtu.be/0qymtn27PoM) · Megumi Hayashibara

### Show Me Your Panties While You Give Me That Disgusted Look!

- [NEXT STAGE](https://youtu.be/5kWXFNgkV34) · Akari Tsuda

### Shuffle!

- [innocence](https://youtu.be/xGYwg9toTXw) · Miyuki Hashimoto

### Shy

- [Shiny Girl](https://youtu.be/sdxvtx8T1Ew) · MindaRyn

### Silver Spoon

- [Hello Especially](https://youtu.be/tHsXq-itUsI) · SUKIMASWITCH
- [kiss you](https://youtu.be/H2cbmtLHtM0) · miwa
- [LIFE](https://youtu.be/LKiy7BlfEk8) · Fujifabric
- [Oto no Naru Hou e→](https://youtu.be/QlIUHMLSVkw) · Goose house

### Sing "Yesterday" For Me

- [Aoibashi](https://youtu.be/zHi6AeKaH2U) · Sayuri
- [Kago no Naka ni Tori](https://youtu.be/qos0DriiFKk) · yourness

### SK8 the Infinity

- [Infinity](https://youtu.be/qWfnM-8yyBc) · Yuuri
- [Paradise](https://youtu.be/2LaFx6KywVQ) · Rude-α

### Skeleton Knight in Another World

- [Aa, Waga Roman no Michi yo](https://youtu.be/MeZ6ECW4tWk) · PelleK
- [Bokura ga Oroka da Nante Dare ga Itta](https://youtu.be/xIzBdq1CcH0) · DIALOGUE+
- [Kiseki wa Okinai](https://youtu.be/89RRH0C1Noo) · DIALOGUE+
- [Kiseki wa Okinai](https://youtu.be/RmfMnJL4Ga8) · PelleK
- [Roman Kaidou, Osanpo-chuu](https://youtu.be/Hik-WeENVDw) · PelleK

### SKET Dance

- [Comic Sonic](https://youtu.be/693bqT5ZZzk) · the pillows
- [Funny Bunny (Rock Stock Version)](https://youtu.be/393QXNGhP3U) · the pillows
- [Graffiti](https://youtu.be/O5DxGRZ4WS0) · GACKT
- [Kakko Warui I love you!](https://youtu.be/UnXViEa6U7w) · French Kiss

### Skip and Loafer

- [Hanauta to Mawarimichi](https://youtu.be/UkTyewofboI) · Rikako Aida
- [Mellow](https://youtu.be/4edSa-OFjGU) · Keina Suda

### Skip Beat!

- [Eien](https://youtu.be/uXrm5qJRm0U) · Yusaku Kiyama

### Skull-face Bookseller Honda-san

- [Book-end, Happy-end](https://youtu.be/B4ZFmYVUDGU) · TECHNOBOYS PULCRAFT GREEN-FUND feat. Hiroshi Takano

### Sky Wizards Academy

- [D.O.B.](https://youtu.be/E_xj4d6zkmc) · Iori Nomizu
- [Hallelujah](https://youtu.be/tHL7OfXbFhM) · la la larks

### Slam Dunk

- [Anata dake Mitsumeteru](https://youtu.be/d9eudCNJv1E) · Maki Ohguro
- [Dai Zero Kan](https://youtu.be/-eUYBNIntTI) · 10-FEET

### Sleepy Princess in the Demon Castle

- [Gimmme!](https://youtu.be/Yul78MVocq8) · ORESAMA

### Slow Loop

- [Shuwa Shuwa](https://youtu.be/vNiJQS9c_88) · Three∞Loop
- [Yajirushi→](https://youtu.be/8e7QKBn3zEk) · Poka Poka Ion
- [Yuru Yurariru](https://youtu.be/TxPXvTj6hRY) · Three∞Loop

### Slow Start

- [Kaze no Koe o Kikinagara](https://youtu.be/DYD-V8-CLww) · Sangatsu no Phantasia
- [ne! ne! ne!](https://youtu.be/qaYcDB9YblY) · STARTails☆
- [Yuuyake to Issho ni](https://youtu.be/NFjaQvcjy5k) · STARTails☆

### Smile Down the Runway

- [LION](https://youtu.be/adCqJEECMqo) · Ami Sakaguchi

### Smoking Behind the Supermarket with You

- [Fiction](https://youtu.be/T5yEypWLMM8) · imase
- [Ichijiku Kemuri](https://youtu.be/lPHThxD3pP0) · Zutto Mayonaka de Ii no ni.
- [Kuzuri Nen](https://youtu.be/UGjdBR5-9t0) · Zutto Mayonaka de Ii no ni.
- [NIGHT DANCER](https://youtu.be/0t0HtFYjcU8) · imase

### So I Can't Play H

- [Reason why XXX](https://youtu.be/T7XC9jFl-Fk) · Sayaka Sasaki

### So I'm a Spider, So What?

- [Bursty Greedy Spider](https://youtu.be/6jqpBoNKz6Q) · Konomi Suzuki
- [keep weaving your spider way](https://youtu.be/M1ebseO-xvA) · Riko Azuna

### So What's Wrong with Getting Reborn as a Goblin?

- [Chiisana Bokura](https://youtu.be/EAe-SsmPM8A) · AHUB

### Solo Camping for Two

- [Akari wa Tooku](https://youtu.be/iKsCbJhBjJI) · Skirt
- [Futari Camp](https://youtu.be/mGsf9W28gCM) · Masayoshi Oishi feat.SPECIAL OTHERS
- [Futari de Iyouka](https://youtu.be/NKXgbJcbyqw) · HOKUTO

### Solo Leveling

- [LEveL](https://youtu.be/MUQIQLsfGDY) · SawanoHiroyuki\[nZk\] TOMORROW X TOGETHER
- [ReawakeR](https://youtu.be/o4rpy5gaUJw) · LiSA feat. Felix
- [request](https://youtu.be/zUWp--XylNo) · krage
- [UN-APEX](https://youtu.be/ti6Mbd5Tx-0) · TK from Ling tosite sigure

### Somali and the Forest Spirit

- [Arigatou wa Kocchi no Kotoba](https://youtu.be/GQ6Btmz7SeA) · Naotaro Moriyama
- [Kokoro Somali](https://youtu.be/mS7F5deVVx0) · Inori Minase

### Someone's Gaze

- [Sore de Ii yo](https://youtu.be/AfC8NN1QIBA) · Kazusa

### Sonic X

- [Hikaru Michi](https://youtu.be/pFGkz4EwsKg) · Aya Hiroshige

### Sonny Boy

- [Shounen Shoujo](https://youtu.be/XU7f1Lo75zw) · Ging Nang BOYZ

### Soul Eater

- [Ai ga Hoshii yo](https://youtu.be/kJBZSnkEwJI) · Shion Tsuji
- [Ao no Kaori](https://youtu.be/sUXydhduCso) · Yui Makino
- [Bakusou Yume Uta](https://youtu.be/JaoduykWM_4) · Diggy-MO'
- [Counter Identity](https://youtu.be/wHMMzb_TYGk) · UNISON SQUARE GARDEN
- [I Wanna Be](https://youtu.be/dLB75cA_cRA) · STANCE PUNKS
- [monochrome](https://youtu.be/PVxLDXb_ZnQ) · Dancing Dolls
- [Northern Lights](https://youtu.be/WxqUnRaVisw) · HOW MERRY MARRY
- [PAPERMOON](https://youtu.be/UCSUreTFd1s) · Tommy heavenly6
- [Style.](https://youtu.be/tqczZbO0uE8) · Kana Nishino

### Sound! Euphonium

- [Blast!](https://youtu.be/vuTVGV92yLI) · TRUE
- [DREAM SOLISTER](https://youtu.be/tnAmGvb_eUM) · TRUE
- [Neiro no Kanata](https://youtu.be/DPwoVnxqM7M) · Kitauji Quartet
- [ReCoda](https://youtu.be/MWSkfgc2v6M) · TRUE
- [Soundscape](https://youtu.be/Vq-Fx1XcbLE) · TRUE
- [Tutti!](https://youtu.be/3Fv9q5uDEDE) · Kitauji Quartet
- [Vivace!](https://youtu.be/TsmnaZ3VZK0) · Kitauji Quartet

### Sound of the Sky

- [Girls, Be Ambitious.](https://youtu.be/YS4n3yWp7pA) · Haruka Tomatsu
- [Hikari no Senritsu](https://youtu.be/6HJTqIYlRxY) · Kalafina

### Space Brothers

- [Anata ga Ireba OK!](https://youtu.be/NoPf_uW2wVA) · Serena
- [B.B.](https://youtu.be/XOIoGVJjEiY) · THE Yatou
- [BEYOND](https://youtu.be/I3KccAva-pI) · Miho Fukuhara
- [Crater](https://youtu.be/ykiqHYtulZU) · Merengue
- [Eureka](https://youtu.be/aet5Vb-zxeg) · SUKIMASWITCH
- [Feel So Moon](https://youtu.be/JQsVsXfR3WQ) · UNICORN
- [Goodbye Isaac](https://youtu.be/XzmSp8DUjWQ) · Motohiro Hata
- [HALO](https://youtu.be/xoNjqMJaNLM) · tacica
- [Kienai E](https://youtu.be/pe55O78p0ow) · Magokoro Brothers
- [Kokuhaku](https://youtu.be/iVxuegOEwtI) · Angela Aki
- [New World](https://youtu.be/1PEhJ77wU7c) · Kasarinchu
- [Small World](https://youtu.be/TsFwmwl-xMk) · Fujifabric
- [Subarashiki Sekai](https://youtu.be/Eo579nzeRHg) · Rake
- [Tete](https://youtu.be/qn3Q3Kr78rU) · Akihisa Kondou
- [Yozora no Taiyou](https://youtu.be/WVJDnSrGCqg) · Flower Companyz
- [Yumemiru Sekai](https://youtu.be/wgLVcOE5pSw) · DOES

### Space Patrol Luluco

- [CRY Max Do Heijitsu](https://youtu.be/CXBF9cSnYT4) · Fujirokkyu (Kari)
- [Pipo Password](https://youtu.be/Oa0Jt1j_h6I) · TeddyLoid feat. Bonjour Suzuki

### Space☆Dandy

- [Kanchigai Lonely Night](https://youtu.be/57mZRgelUKE) · DROPKIX
- [SPACE FUN CLUB](https://youtu.be/XyvvOH6tjdE) · ZEN-LA-ROCK feat. Robochuu
- [Viva Namida](https://youtu.be/Qv7e8MZRIEQ) · Yasuyuki Okamura

### Sparks of Tomorrow

- [Eureka Evrika](https://youtu.be/Uflf1zRVHIs) · Luna Goami
- [Soarin'](https://youtu.be/R7hcy44LFB4) · Ginger Root

### Spice and Wolf

- [Andante](https://youtu.be/knuEhrS6Otg) · ClariS
- [Mitsu no Yoake](https://youtu.be/6mj95GsaxaU) · Akino Arai
- [Perfect World](https://youtu.be/TBEIHpXa4Cc) · ROCKY CHACK
- [Ringo Biyori](https://youtu.be/hO5KQgFjIxI) · ROCKY CHACK
- [Ringo to Kimi](https://youtu.be/nE3MW1sjwag) · Neriame
- [Sign](https://youtu.be/fQrnYqcDDa0) · Aimer
- [Tabi no Tochuu](https://youtu.be/9ydC2pUQpNQ) · Natsumi Kiyoura
- [Tabi no Yukue](https://youtu.be/PGB9L8TnvNE) · Hana Hope

### Spy Classroom

- [Secret Code](https://youtu.be/TWR9peNp5yc) · Konomi Suzuki

### Spy × Family

- [Actor](https://youtu.be/4g7MXfMWKwY) · Lilas Ikuta
- [Shikisai](https://youtu.be/n8F-E5f-cos) · yama
- [Todome no Ichigeki](https://youtu.be/v_RADg2mgP0) · Vaundy feat. Cory Wong

### Spy x Family

- [Comedy](https://youtu.be/JyRmSOle6ps) · Gen Hoshino
- [Kura Kura](https://youtu.be/gh87sZtbYTA) · Ado
- [Mixed Nuts](https://youtu.be/EZy_vHyFedw) · Official HIGE DANdism
- [SOUVENIR](https://youtu.be/4DBnfKPbixs) · BUMP OF CHICKEN

### Squid Girl

- [HIGH POWERED](https://youtu.be/rVeY9FwzKZw) · Sphere
- [Metamerism](https://youtu.be/fSw8TerPvos) · Kanae Ito

### SSSS.DYNAZENON

- [Imperfect](https://youtu.be/T61K4VU1iEM) · Masayoshi Oishi
- [Strobe Memory](https://youtu.be/JBkJ9-95JYY) · Maaya Uchida

### SSSS.GRIDMAN

- [UNION](https://youtu.be/CUCh9TqLUso) · OxT
- [youthful beautiful](https://youtu.be/R9sCQhbjieI) · Maaya Uchida

### Star Blazers: Space Battleship Yamato 2199

- [Ai no Hoshi](https://youtu.be/Q3gR9eL3twA) · Nana Mizuki
- [Aikotoba](https://youtu.be/r-iMTdtsuWA) · Mika Nakashima
- [Best of my Love](https://youtu.be/yTBURtYtdk0) · Rei Yasuda
- [Distance](https://youtu.be/NCRKZhKtOgw) · JUJU
- [Fight For Liberty](https://youtu.be/dBElJTEiH80) · UVERworld
- [Hoshi ga Towa o Terashiteru](https://youtu.be/dwTeiCSdUjU) · Aira Yuuki
- [R.I.P ~Tomo yo Shizuka ni Nemure~](https://youtu.be/FU5mXkoW3Nk) · JAM Project
- [Uchuu Senkan Yamato](https://youtu.be/lCQ392MwsYo) · Project Yamato 2199
- [Utsukushii Hoshi o Shiru Mono yo](https://youtu.be/pqpnWNMQ954) · Aki Misato
- [Yousorou ~Hoshi no Umi o Koete~](https://youtu.be/OLK3UEQjFOo) · Hironobu Kageyama

### Star Driver

- [Cross Over](https://youtu.be/uogQ3yYIFFs) · 9nine
- [GRAVITY Ø](https://youtu.be/Y7X-2Zxii8E) · Aqua Timez
- [Pride](https://youtu.be/Z1mRpWSx-74) · SCANDAL
- [SHINING☆STAR](https://youtu.be/G_0EYoFa0sI) · 9nine

### Stardust Telepath

- [Ten to Sen](https://youtu.be/HyZxnbtWwHw) · Miku Ito

### Stars Align

- [Kago no Naka no Bokura wa](https://youtu.be/JVR-x6gMegU) · AIKI from bless4
- [Suisou](https://youtu.be/07nFQYjAQGA) · Megumi Nakajima

### Steel Ball Run: JoJo's Bizarre Adventure

- [Shinu ka Ikiru ka](https://youtu.be/R48VvxBN78Q) · Yuki Chiba
- [SPIN](https://youtu.be/0bsObTAGYqM) · Kroi

### Steins Gate

- [Hacking to the Gate](https://youtu.be/3TADlbgAXHY) · Kanako Itou

### Steins;Gate

- [Amadeus](https://youtu.be/TkWLbqlWf4E) · Kanako Ito
- [Anata no Eranda Kono Toki o](https://youtu.be/EoU0ouqzFwI) · Kanako Ito
- [Another Heaven](https://youtu.be/Pvt4zgNmz80) · Kanako Ito
- [Fatima](https://youtu.be/hgFPAJNuVhM) · Kanako Ito
- [GATE OF STEINER](https://youtu.be/G9YX0pO9qfM) · Eri Sasaki
- [Hoshi no Kanaderu Uta](https://youtu.be/9UQYYjiYKPI) · Kana Hanazawa & Megumi Han
- [Itsumo Kono Basho de](https://youtu.be/cSoZK4TBuvs) · Ayane
- [LAST GAME](https://youtu.be/Z1MqhNxX4SI) · Zwei
- [Lyra](https://youtu.be/9vXXQpohTo0) · Zwei
- [Skyclad no Kansokusha](https://youtu.be/k2LDC0sTsEQ) · Kanako Ito
- [World-Line](https://youtu.be/vRK8eVS-KDw) · Asami Imai

### Strawberry Panic!

- [Kuchibiru Daydream](https://youtu.be/NRra3Q9P6iU) · Aki Misato
- [Shoujo Meiro de Tsukamaete](https://youtu.be/1lDAYGU0K2s) · Aki Misato

### Stray Cats Overrun!

- [GO! Grand Braver!](https://youtu.be/HvhleV4lQjo) · Yoshiki Fukuyama

### Strike the Blood

- [Fight 4 Real](https://youtu.be/bk6GlYshgmw) · ALTIMA
- [LOVE STOIC](https://youtu.be/xvkkQfb1qTQ) · Risa Taneda
- [signal](https://youtu.be/WNg3mK0-tN0) · Kanon Wakeshima
- [Strike the Blood](https://youtu.be/P0fS2GyRaJQ) · KISIDA KYODAN & THE AKEBOSI ROCKETS

### Strike Witches

- [STRIKE WITCHES ~Watashi ni Dekiru Koto~](https://youtu.be/NunTnaEfxkE) · Yoko Ishida

### Student Council's Discretion

- [Mousou☆Fetish! ~Sasuga!! Chizuru ver.~](https://youtu.be/RVLvV0-j-5I) · Hekiyou Gakuen Seitokai
- [Treasure](https://youtu.be/Klxz9U5niCc) · Hekiyou Gakuen Seitokai
- [Zettai Kaichou Sengen?](https://youtu.be/ljyusmfEPZs) · Mariko Honda

### Studio Apartment, Good Lighting, Angel Included

- [Kimi-iro no Kiseki](https://youtu.be/byqcPr95LyM) · Yui Ogura
- [Sunny Canvas](https://youtu.be/B2QC1QxWdes) · SoundOrion

### Sugar Apple Fairy Tale

- [door](https://youtu.be/10B33rDGvv4) · Nao Toyama
- [I Will Go On](https://youtu.be/_9YAZU_yF3M) · Sumire Morohoshi
- [Kanaeru](https://youtu.be/qXiA5SRhBfo) · Sumire Morohoshi
- [Musical](https://youtu.be/IR3RvR9d3q4) · Minori Suzuki
- [Surprise](https://youtu.be/OV-lUVfQ3QI) · Rei Nakashima

### Suicide Squad Isekai

- [Go-Getters](https://youtu.be/WTfxzvMDYQs) · Mori Calliope

### Summer Pockets

- [ALKATALE](https://youtu.be/_r5IMxwqCNw) · Konomi Suzuki
- [FINISTELLER](https://youtu.be/lLdVOHLgxdg) · Konomi Suzuki
- [Hane no Yurikago](https://youtu.be/60RRnS9OYBU) · Runa Mizutani (NanosizeMir)
- [Lasting Moment](https://youtu.be/olGxm3yu1Sk) · Konomi Suzuki
- [Mahou no Enikki](https://youtu.be/kUdjS5J4Qv4) · Konomi Kohara & Aimi Tanaka

### Summer Time Rendering

- [Hoshi ga Oyogu](https://youtu.be/n-WBKL8wPuQ) · Macaroni Empitsu
- [Kaika](https://youtu.be/DwlLgthKlTE) · cadode
- [Natsuyume Noisy](https://youtu.be/symoNlVe_no) · Asaka
- [Shitsuren Song Takusan Kiite Naite Bakari no Watashi wa Mou.](https://youtu.be/8Uhfd5AzvX4) · riria.

### Summoned to Another World for a Second Time

- [Be ambitious!!!](https://youtu.be/JDqAzC2RvQI) · Maybe ME

### Sunday Without God

- [Birth](https://youtu.be/Q_djXKktpkM) · Eri Kitamura
- [Owaranai Melody o Utaidashimashita.](https://youtu.be/rZh21OqruDc) · Mikako Komatsu

### Super Crooks

- [ALPHA](https://youtu.be/ZPnvU14dqog) · TOWA TEI WITH TAPRIKK SWEEZEE

### Super Cub

- [Mahou no Kaze](https://youtu.be/2qW1vXqB9zs) · Akane Kumada

### Super HxEros

- [Lost emotion](https://youtu.be/NTfESh0ns5o) · Ai Kakuma
- [Wake Up H×ERO!](https://youtu.be/_GO0ycgr1nU) · HXEROS SYNDROMES feat. Yoshitsugu Matsuoka

### Suppose a Kid From the Last Dungeon Boonies Moved to a Starter Town

- [I'mpossible?](https://youtu.be/rx9uKIALHEs) · Luce Twinkle Wink☆
- [Tatoeba Sore wa Yuuki no Mahou](https://youtu.be/ofcT8VdZxjU) · Haruka Yamazaki

### Survival Game Club!

- [YES!!](https://youtu.be/vpPE6k1ePWc) · Ayaka Ohashi

### Suzume

- [Kanata Haruka](https://youtu.be/y6YwiNFuTtw) · RADWIMPS
- [Kenka o Yamete](https://youtu.be/s88b_BG88Gc) · Naoko Kawai
- [Rouge no Dengon](https://youtu.be/F9lYzWkz8Zs) · Yumi Arai
- [Suzume](https://youtu.be/9LW9DpmhrPE) · RADWIMPS feat. Toaka
- [SWEET MEMORIES (Re-Mix Version)](https://youtu.be/O5QpdAfNlCw) · Seiko Matsuda

### Sweet Blue Flowers

- [Aoi Hana](https://youtu.be/6Se5r5DCKrQ) · kukikodan

### Sweet Reincarnation

- [Brand new day](https://youtu.be/z5yIOHAWFU4) · sana (sajou no hana)
- [Fuumi Zekka](https://youtu.be/Mx2zJRoNj4Y) · YuNi

### Sweetness & Lightning

- [Maybe](https://youtu.be/AWBWs6C3hMM) · Brian the Sun

### Sword Art Online

- [ADAMAS](https://youtu.be/UljR2IQAVfw) · LiSA
- [ANIMA](https://youtu.be/5OxPxamlP00) · ReoNa
- [Break Beat Bark!](https://youtu.be/LuVIdzfWF0o) · Sayaka Kanda
- [Catch the Moment](https://youtu.be/GWysc_zFTIA) · LiSA
- [courage](https://youtu.be/AuwxFEXhALU) · Haruka Tomatsu
- [crossing field](https://youtu.be/F9GXgPHeKfA) · LiSA
- [delete](https://youtu.be/rwjBtNlTKa8) · Sayaka Kanda
- [forget-me-not](https://youtu.be/0HMoPzj1BeM) · ReoNa
- [GG](https://youtu.be/AA8zVZ3zBD0) · ReoNa
- [I will...](https://youtu.be/66ExbVl6LV0) · Eir Aoi
- [IGNITE](https://youtu.be/XXV6oIory8s) · Eir Aoi
- [INNOCENCE](https://youtu.be/ELQL6P21ZFg) · Eir Aoi
- [Iris](https://youtu.be/mmeDg1gtj1Y) · Eir Aoi
- [longing](https://youtu.be/Eppci-N4UOs) · Sayaka Kanda
- [Niji no Kanata ni](https://youtu.be/GICwp59Hags) · ReoNa
- [Niji no Oto](https://youtu.be/us70EBXslAM) · Eir Aoi
- [No More Time Machine](https://youtu.be/LvKSkwk4DoA) · LiSA
- [Oh UnHappy Day](https://youtu.be/UcSmMQkenFA) · ReoNa
- [Overclock](https://youtu.be/Uk6MjucYxcI) · Tomori Kusunoki
- [Overfly](https://youtu.be/Wm85WWsyOo0) · Luna Haruna
- [RESISTER](https://youtu.be/_Zo87EDFGyw) · ASCA
- [Resolution](https://youtu.be/6sI4FQZfe0E) · Haruka Tomatsu
- [Ryuusei](https://youtu.be/TuFBgo-hnMI) · Eir Aoi
- [Separate Ways](https://youtu.be/5164DjFYf0k) · Haruka Tomatsu
- [Shinzou](https://youtu.be/rmgbR2vrrT8) · Eir Aoi
- [Shirushi](https://youtu.be/M6_7CyDVdPM) · LiSA
- [smile for you](https://youtu.be/wFjPOOYTFnI) · Sayaka Kanda
- [Startear](https://youtu.be/apihZDgqkIQ) · Luna Haruna
- [To see the future](https://youtu.be/IqfDmoNDvDY) · Tomori Kusunoki
- [Toxic](https://youtu.be/pBQwIQqfw4M) · ReoNa
- [Ubiquitous dB](https://youtu.be/ozx4R6usDbw) · Sayaka Kanda
- [unlasting](https://youtu.be/z9N_5CcYAio) · LiSA
- [Yuke](https://youtu.be/r2t7T-i5COA) · LiSA
- [Yume Sekai](https://youtu.be/U7ETmpacZOE) · Haruka Tomatsu

### Sword of the Demon Hunter

- [Ash](https://youtu.be/s8g_cfVeHxY) · \[Alexandros\]
- [Continue](https://youtu.be/fsFJXqyNgOk) · NEE
- [Tsuburasuzu](https://youtu.be/yf2p4tW3xv0) · FAKE TYPE.

### Symphogear

- [Gyakkou no Flügel](https://youtu.be/ARnlcCWTjYI) · Zwei Wing
- [Synchrogazer](https://youtu.be/pJzNzllwNUI) · Nana Mizuki

### Synduality: Noir

- [Eureka](https://youtu.be/EyEPrLVFC4Q) · ARCANA PROJECT
- [RAYTRACER](https://youtu.be/lensyVdPsoc) · STEREO DIVE FOUNDATION

## T

### Taboo Tattoo

- [Belief](https://youtu.be/E9lGm9hwZ38) · May'n

### Tada Never Falls In Love

- [Otomodachi Film](https://youtu.be/2eKcgyBLPqE) · Masayoshi Oishi

### Taisho Otome Fairy Tale

- [Koi no Uta](https://youtu.be/KKJEt1LuHxo) · Ayasa Ito
- [Magokoro ni Kanade](https://youtu.be/LlSkhXQ4lv4) · Shunichi Toki
- [Otome no Kokoroe](https://youtu.be/OA3AzxXz1q4) · GARNiDELiA

### Takopi's Original Sin

- [Glass no Sen](https://youtu.be/V2j5lOOn_PU) · Tele
- [Happy Lucky Chappy](https://youtu.be/zE17PudRSL8) · ano

### Takt Op.Destiny

- [SYMPHONIA](https://youtu.be/lt7ReVor5Es) · Mika Nakashima
- [Takt](https://youtu.be/f_uWREhJ2Vk) · ryo (supercell) feat. Mafumafu, gaku

### Talentless Nana

- [Bakemono to Yobarete](https://youtu.be/-NzNM5FmNDU) · Chiai Fujikawa
- [Broken Sky](https://youtu.be/6SCoDx0D46M) · Miyu Tomita

### Tales of the Abyss

- [Bouken Suisei](https://youtu.be/amMOz7I65F0) · Kurumi Enomoto
- [Karma](https://youtu.be/CTPAQIUs_vk) · BUMP OF CHICKEN

### Tales of Wedding Rings

- [any if](https://youtu.be/CWC-bnuy6zE) · Akari Kito
- [Daybreak](https://youtu.be/S9vkGp5t6fE) · Sizuk feat. AYAME
- [Kokoro no Naka](https://youtu.be/xJvuwbdLqfQ) · AliA
- [Lover's Eye](https://youtu.be/FByQQiWTYwA) · Sizuk feat. AYAME(from AliA)

### Tales of Zestiria the X

- [calling](https://youtu.be/x9aw_p4nLPg) · fhána
- [illuminate](https://youtu.be/IKoK0pejVjM) · Minami
- [INNOSENSE](https://youtu.be/uebkK45WOkI) · FLOW
- [Kaze no Uta](https://youtu.be/phjJEQp0678) · FLOW

### Tamako Love Story

- [Koi no Uta](https://youtu.be/NyLCaQQKJeo) · Aya Suzaki
- [Principle](https://youtu.be/RkeP25WRe00) · Aya Suzaki

### Tamon's B-Side

- [F/ACE OFF](https://youtu.be/uwp6uUwZykA) · F/ACE
- [Hana to Yume](https://youtu.be/MPWiQeMVqKg) · F/ACE
- [Hana to Yume ~Nautical Starlight~](https://youtu.be/NxQTqOf2oZQ) · F/ACE
- [RAIN](https://youtu.be/rwC4f83gnNA) · F/ACE
- [Sweet Magic](https://youtu.be/H6L4hKqDcME) · F/ACE

### Tatami Time Machine Blues

- [Demachiyanagi Parallel Universe](https://youtu.be/JaT8nhcKzgU) · ASIAN KUNG-FU GENERATION
- [Time Machine Blues](https://youtu.be/aDAJI6jJxh0) · Chloe Yhun/Phil Matthews

### Tatsuki Fujimoto 17-26

- [H.O.B.A](https://youtu.be/CkTor_rWcDw) · Yuqi from UQiYO

### Tearmoon Empire

- [Queen of the Night](https://youtu.be/40MgVpxpewU) · KanoeRana

### Teasing Master Takagi-san

- [Ai Uta](https://youtu.be/5LLu-WKm74I) · Rie Takahashi
- [AM11:00](https://youtu.be/YHDS1D-Xz7Y) · Rie Takahashi
- [Hajimari no Natsu](https://youtu.be/xEm1FO-_isY) · Yuiko Ohara
- [Hamabou no Hana](https://youtu.be/MGO1VzUmI4E) · Yuiko Ohara
- [Jitensha](https://youtu.be/qpPFZ9_DILw) · Rie Takahashi
- [Massugu](https://youtu.be/ZP-80OpWk1Y) · Yuiko Ohara

### Tegami Bachi Letter Bee

- [Hajimari no Hi](https://youtu.be/fV-Lx1v5u1M) · Shikao Suga
- [Hatenaki Michi](https://youtu.be/XXkfevUkZLg) · HIMEKA
- [Hikari no Kioku](https://youtu.be/xzY9_iieisM) · Angelo
- [Love Letter no Kawari ni Kono Uta o.](https://youtu.be/tvqO7_bxODk) · Seira

### Tekkonkinkreet

- [Aru Machi no Gunjou](https://youtu.be/4wqGormcLWw) · ASIAN KUNG-FU GENERATION

### Tenchi Muyo! War on Geminar

- [Follow Me](https://youtu.be/wmrnnrdDPbk) · Seira Kagami feat.Sound Around

### Tenjho Tenge

- [Aishitene♥Motto](https://youtu.be/KgII_1pJFLk) · Aiko Kayo
- [Bomb A Head! V](https://youtu.be/bhrVI4L5zYE) · m.c.A・T

### TenPuru: No One Can Live on Loneliness

- [Bonnou☆Paradise](https://youtu.be/6rSGJ_Yobt8) · Aimi
- [Culture Gap Temptation](https://youtu.be/hgnily4Zo_o) · Madoka Asahina & Sumire Uesaka
- [Itsuka wa Mangetsu no You ni!](https://youtu.be/gYoUjLQ7uGA) · Aimi, Yu Serizawa, Nanami Yamashita

### Terraformars

- [AMAZING BREAK](https://youtu.be/8DIaUHhd23k) · TERRASPEX
- [Lightning](https://youtu.be/HBgBUMfL9l0) · TERRASPEX

### Terror in Resonance

- [Dare ka, Umi o.](https://youtu.be/uw25cRdZi_0) · Aimer
- [Trigger](https://youtu.be/oT33MXomUPs) · Yuuki Ozaki(from Galileo Galilei)

### Texhnolyze

- [Tsuki no Uta](https://youtu.be/4d_UMxlMV7k) · GACKT

### That Time I Got Reincarnated as a Slime

- [Another colony](https://youtu.be/PEEsHhrtN8o) · TRUE
- [Believer](https://youtu.be/yEVeiJLAcDA) · Rin Kurusu
- [Esoragoto](https://youtu.be/NQPdN4udyQY) · Eir Aoi
- [Harmonics](https://youtu.be/C0JK9-LHzxU) · STEREO DIVE FOUNDATION, ASH
- [Hikari Hanatsu](https://youtu.be/aFU03proKUk) · Takuma Terashima
- [Hymnal](https://youtu.be/40dW3gN06l4) · Azusa Tadokoro
- [Katsubou](https://youtu.be/SubxSk7MxHU) · CiON
- [Kokoro Travel](https://youtu.be/0B6qIStKBUE) · Miho Okasaki
- [Like Flames](https://youtu.be/qpHdgXETruI) · MindaRyn
- [Little Soldier](https://youtu.be/b5Sid4VeTNM) · Azusa Tadokoro
- [Make Me Feel Better](https://youtu.be/FE9dmGKoDw0) · MindaRyn
- [Meguru Mono](https://youtu.be/jYDLbuxWIu0) · Takuma Terashima
- [Miracle soup](https://youtu.be/3DE_PN_pGZI) · MindaRyn
- [Nameless story](https://youtu.be/IufY4E3cuB0) · Takuma Terashima
- [PEACEKEEPER](https://youtu.be/X7M8WjlKBkE) · STEREO DIVE FOUNDATION
- [Reimei](https://youtu.be/h6nOxxbTZUw) · TRUE
- [Reincarnate](https://youtu.be/eWYRcLLDDzY) · Takuma Terashima
- [Renacer Serenade](https://youtu.be/0d2rhw8kZso) · Momoiro Clover Z
- [Renai No](https://youtu.be/b8aDpUn0QYs) · ARCANA PROJECT
- [Soukoku](https://youtu.be/NOMgkpQQhgE) · Saori Onishi
- [SPARKLES](https://youtu.be/sHo-J89nmAM) · STEREO DIVE FOUNDATION
- [STORYSEEKER](https://youtu.be/uN-9Iy_WntY) · STEREO DIVE FOUNDATION
- [Storyteller](https://youtu.be/eAYbS9G-FQU) · TRUE
- [TACTIC](https://youtu.be/26E9P78PVnY) · Daoko
- [Utopia](https://youtu.be/NDjfrXD5vX0) · TRUE
- [Walk on your way](https://youtu.be/RHrLHckGkMA) · Eir Aoi

### The 100 Girlfriends Who Really, Really, Really, Really, REALLY Love You

- [Arigato, Daisuki ni Natte Kurete](https://youtu.be/5lHN-adhBrs) · Rentaro Family
- [Daidaidaidaidaisuki na Kimi e♡](https://youtu.be/fBm66d5YSvs) · Kaede Hondo, Miyu Tomita, Maria Naganawa, Asami Seto, Ayaka Asai
- [Daisuki♡Zutto Eien ni♡](https://youtu.be/wRroEVXmXW4) · Rentaro Family
- [Kitare Koi Itare Ai](https://youtu.be/ldGdGl9fdP4) · Rentaro Family
- [Kyou no Ending wa Watashi ga Kaitotta kara Suki ni Shite Ii wa yo ne♡](https://youtu.be/bt-crbAkn7g) · Sumire Uesaka
- [Sweet Sign](https://youtu.be/ZHdWwb2KQQw) · Nako Misaki
- [Unmei?](https://youtu.be/g07glt58MLQ) · Amane Shindo, Rie Takahashi, Lynn, Kanon Takao

### The 8th son? Are you kidding me?

- [Tsukiakari no Monologue](https://youtu.be/C27ZzBqlNAQ) · AKINO arai×AKINO from bless4

### The Ambition of Oda Nobuna

- [Hikari](https://youtu.be/cSZToc5medQ) · Makino Mizuta
- [Link](https://youtu.be/U9rRXJRCgCg) · Aimi

### The Ancient Magus' Bride

- [Dear](https://youtu.be/BX3azgD9U8E) · JUNNA
- [fam](https://youtu.be/-DXPmE2W3w0) · yuyu
- [Here](https://youtu.be/2BMp7mOs450) · JUNNA
- [Mubansou](https://youtu.be/O5dkZ0DBBiE) · edda
- [Nemurasareta Lineage](https://youtu.be/GTaK5ppKd8M) · JUNNA
- [Tsuki no Mou Hanbun](https://youtu.be/PWavjarfaK8) · AIKI & AKINO from bless4
- [Wa -cycle-](https://youtu.be/SP-k9OeA2Ts) · Hana Itoki
- [You](https://youtu.be/34wQQnerT4c) · May'n

### The Angel Next Door Spoils Me Rotten

- [Chiisana Koi no Uta](https://youtu.be/lBxOXJmIZTo) · Manaka Iwami
- [Gift](https://youtu.be/gdcP-s7zXio) · Masayoshi Oishi
- [Heavy Rotation](https://youtu.be/BjBIYXkOXQA) · Manaka Iwami & Haruka Shiraishi feat. Taito Ban, Taku Yashiro, Kensho Ono
- [Kimi ni Todoke](https://youtu.be/3a3iAC2nuYo) · Manaka Iwami
- [Kimi wa Koibito](https://youtu.be/z-dms3ZsLwY) · Masayoshi Oishi

### The Anthem of the Heart

- [Akogare no Butoukai](https://youtu.be/XoGtwLHUOdM) · Sora Amamiya & Haruki Ishiya
- [Harmonia](https://youtu.be/NbT8v2Ou69M) · kotringo
- [Ima, Hanashitai Dare ka ga Iru](https://youtu.be/PDX6svC2QNs) · Nogizaka46
- [Moeagare](https://youtu.be/Wo5HQjRwVe0) · Kouhei Amasaki, Makoto Furukawa, Ai Kakuma, Takanori Ooyama, Ayaka Suwa
- [Watashi no Koe](https://youtu.be/Uex2SQVn3Gw) · Inori Minase

### The Apothecary Diaries

- [Ai wa Kusuri](https://youtu.be/_saK61jNPtE) · wacci
- [Aikotoba](https://youtu.be/FmHA5_d2NjU) · AiNA THE END
- [AIYOU](https://youtu.be/9WN3htZzDF4) · Eve
- [Ambivalent](https://youtu.be/lnI-C4EH5_k) · Uru
- [Hitorigoto](https://youtu.be/3q1u9GAdb8E) · Omoinotake
- [Kumo o Nuke Kazashimo e Watashi dake](https://youtu.be/YImYMQpNjqc) · Yorushika
- [Kusushiki](https://youtu.be/0Po9x1n0aQE) · Mrs. GREEN APPLE
- [Shiawase no Recipe](https://youtu.be/A6ws54gDgk8) · Dai Hirai

### The Aquatope on White Sand

- [Gekkai no Yurikago](https://youtu.be/sjpwXCCkYgc) · Mia REGINA
- [Tayutae, Nana-iro](https://youtu.be/oobwS274eLA) · ARCANA PROJECT
- [Tomedonai Shiosai ni Boku-tachi wa Nani o Utau Darou ka](https://youtu.be/b0nmh9ug9Vg) · ARCANA PROJECT

### The Aristocrat's Otherworldly Adventure: Serving Gods Who Go Too Far

- [Nana-iro no Enogu de](https://youtu.be/SnL4s9jjbbs) · Nanaland
- [Preview](https://youtu.be/4aFDHcgdMyE) · Aya Uchida

### The Asterisk War

- [Brand-new World](https://youtu.be/ZXbw1_YEJj8) · Shiena Nishizawa
- [The Asterisk War](https://youtu.be/DHC0kUv6_6M) · Shiena Nishizawa
- [Waiting for the rain](https://youtu.be/vgAopceoMgk) · Maaya Sakamoto

### The Banished Court Magician Aims to Become the Strongest

- [Kakera](https://youtu.be/Sygt_ZGT9EY) · aruma
- [Quest](https://youtu.be/V0d-0TaKHoc) · Kiro Akiyama

### The Banished Former Hero Lives as He Pleases

- [EVOLVE](https://youtu.be/gytjgKYlxRI) · Shouta Aoi

### The Beast Claw

- [Auvers Blue](https://youtu.be/grzSoeW_zp4) · Katteni-Shiyagare

### The Beast Player Erin

- [Kitto Tsutaete](https://youtu.be/4-drxlZBlik) · Takako Matsu
- [Shizuku](https://youtu.be/8B8hinx3voA) · Chitose Hajime
- [Shizuku](https://youtu.be/DhFE9-uHczA) · SUKIMASWITCH

### The Beginning After The End

- [Futatsu no Michi](https://youtu.be/bKWE8xYrTig) · 22/7
- [KINGSBLOOD](https://youtu.be/7ar7GYFOMuo) · KALA
- [Mahiru no Tsuki](https://youtu.be/P7ylas76Fe8) · seiza
- [Sayonara ja Nai Hou ga Ii](https://youtu.be/gPZl6EwvqvA) · SIX LOUNGE

### The Boy and the Heron

- [Chikyuugi](https://youtu.be/zO-iApOlZHE) · Kenshi Yonezu

### The Brilliant Healer's New Life in the Shadows

- [Light Maker](https://youtu.be/ziS0jFIBQZA) · bokula.
- [Tsuki ni Negau](https://youtu.be/RDuHsE_PkaE) · sorato

### The Café Terrace and Its Goddesses

- [Charge!](https://youtu.be/wOQ2fQI1OD8) · Hikari Codama
- [Dramatic](https://youtu.be/h223PjEcbDE) · satomiki
- [Nacchatta!](https://youtu.be/rSH50PNNMUI) · Aglio Olio e Peperoncino
- [Unmei Kyoudoutai!](https://youtu.be/NziDfDYTEJA) · Neriame

### The Case Files of Jeweler Richard

- [Only for you](https://youtu.be/jBZE87A3iWw) · Da-iCE

### The Case Study of Vanitas

- [0 (zero)](https://youtu.be/zO51vOKcmWw) · LMYK
- [salvation](https://youtu.be/FIahEVlIseE) · MONONKVL
- [Sora to Utsuro](https://youtu.be/_058b3pqzjI) · Sasanomaly
- [Your Name](https://youtu.be/IewxynZA6Qo) · Little Glee Monster

### The Cat and the Dragon

- [Tadaima no Basho](https://youtu.be/7ULW8OsCpmc) · shallm

### The Cat Returns

- [Kaze ni Naru](https://youtu.be/eQj3uvNP4Ew) · Ayano Tsuji

### The Catcher in the Ballpark!

- [Akiramerarenai no sa](https://youtu.be/mE6V9y0ybD4) · GENIC
- [Ballpark de Shake! Don't Shake!](https://youtu.be/RNE4-vf0l2U) · Fairouz Ai, Ikumi Hasegawa, Maaya Uchida, Mayu Sagara, Momoko Seto
- [Convert](https://youtu.be/43s_r3d6SAY) · Seiya Matsumuro
- [Hurray!!](https://youtu.be/7uEjKTTv0uY) · GENIC

### The Classroom of a Black Cat and a Witch

- [Tune Up☆](https://youtu.be/JFrljosA8wo) · Spira Spica
- [Twilight Magic](https://youtu.be/bLQUG9_-X2o) · Shoko Nakagawa

### The Cold Sato-san is Only Sweet to Me

- [Sugar Salt](https://youtu.be/3MN3RLYtftg) · Masayoshi Oishi

### The Comic Artist and His Assistants

- [Junsui na Fujunbutsu](https://youtu.be/-yax7dyWduQ) · StylipS
- [Spica.](https://youtu.be/7GYSIybUuDo) · StylipS

### The Daily Life of a Middle-Aged Online Shopper in Another World

- [Aicraft](https://youtu.be/lUG_Gooy93o) · Kiminone
- [GIVE & TAKE](https://youtu.be/9jPECdrT0Mk) · Asaka

### The Dangers in My Heart

- [Akane](https://youtu.be/wyz1uyeRvBg) · Yorushika
- [Boku wa...](https://youtu.be/ipiQ0lpayoo) · Atarayo
- [Haru to Nari](https://youtu.be/vuTM8OyZMIU) · Atarayo
- [Kamisama no Byoushin o Kowashita](https://youtu.be/2stNcoH0ry0) · Kohana Lam
- [Koishiteru Jibun Sura Aiserunda](https://youtu.be/TXdKMcu8M5g) · Kohana Lam
- [Shayou](https://youtu.be/hcb_QNndmsc) · Yorushika
- [Suu Sentimental](https://youtu.be/-RWFLeeSOxY) · Kohana Lam

### The Dark History of the Reincarnated Villainess

- [Black Flame](https://youtu.be/kBybWq7geoA) · KID PHENOMENON
- [Regene](https://youtu.be/_Bmbo2oyStM) · Zerofrom

### The Darwin Incident

- [Make Me Wonder](https://youtu.be/v6y7Z0F1h5g) · Official HIGE DANdism
- [Turn It Up](https://youtu.be/l3V7zTRD228) · Ako

### The Dawn of the Witch

- [dawn of infinity](https://youtu.be/TSRLVQ-m_xQ) · fripSide
- [Imprinting](https://youtu.be/cA_XB6h_iAQ) · ▽▲TRiNITY▲▽

### The Day I Became a God

- [Goodbye Seven Seas](https://youtu.be/HpMLfcktBnE) · Jun Maeda×yanaginagi
- [Kimi to Iu Shinwa](https://youtu.be/fmv9HL0cUu4) · Jun Maeda×yanaginagi
- [Takaramono ni Natta Hi](https://youtu.be/-sLIAhftgHo) · Jun Maeda×yanaginagi

### The Demon Girl Next Door

- [Machikado Tangent](https://youtu.be/4koCpY4iYhI) · shami momo
- [Tokimeki Rendezvous](https://youtu.be/lmyDgLkbznw) · shami momo
- [Yoikagen Tetragon](https://youtu.be/oL2gDDjkCb4) · Kouro Machikado
- [Yoimachi Cantare](https://youtu.be/vTDSUOlLhwg) · Kouro Machikado

### The Demon King's Daughter Is Too Kind!!

- [We Can Do!!](https://youtu.be/uAsa-E11Ubk) · Kaori Ishihara

### The Demon Prince of Momochi House

- [Aiyue](https://youtu.be/BkNW_uo9K80) · Muto

### The Demon Sword Master of Excalibur Academy

- [1000-nen Ai](https://youtu.be/2LCnCW4Br2Y) · Chiai Fujikawa

### The Detective Is Already Dead

- [Kodou](https://youtu.be/QRjD85OqL9g) · Kagura Nana
- [Koko de Ikiteru](https://youtu.be/nWwbeG58V6I) · mary×jon-YAKITORY

### The Devil is a Part-Timer!

- [bloomin'](https://youtu.be/WHlIrAvJ58E) · Liyuu
- [Gekka](https://youtu.be/HdsGlIJIt58) · nano.RIPE
- [Hikari no Nai Machi](https://youtu.be/wE_blsKASBU) · nano.RIPE
- [Mizukagami no Sekai](https://youtu.be/QMHsBaevDfM) · Marina Horiuchi
- [Star Chart](https://youtu.be/CYznTZaGMZo) · nano.RIPE
- [Tsumabiku Hitori](https://youtu.be/p_4S2ugrUAw) · nano.RIPE
- [WITH](https://youtu.be/Rvp_C_UKF2Y) · Minami Kuribayashi
- [ZERO!!](https://youtu.be/se4VTu6SK4E) · Minami Kuribayashi

### The Disappearance of Haruhi Suzumiya

- [Yasashii Boukyaku](https://youtu.be/57HsXTjPUko) · Minori Chihara

### The Disappearance of Nagato Yuki-chan

- [Arigatou, Daisuki](https://youtu.be/XgfcxOC68yk) · Minori Chihara
- [Fure Fure Mirai](https://youtu.be/bZQtwou2ol0) · Kitakou Bungei-bu Joshikai

### The Disastrous Life of Saiki K.

- [Ψ desu I LIKE YOU](https://youtu.be/jGwi0JplgDk) · Dempagumi.inc
- [Ψ Hakkenden!](https://youtu.be/Dj7tbkVcahU) · Dempagumi.inc
- [Oteage Psychics](https://youtu.be/0N7UhOgrsvY) · Shiggy Jr.
- [Sai Ψ Sai Kouchou!](https://youtu.be/AG8IPniOqSY) · Dempagumi.inc

### The Do-Over Damsel Conquers the Dragon Emperor

- [Awaku Kasuka](https://youtu.be/zBjfUeGbu68) · sajou no hana
- [gradation](https://youtu.be/RgKwMPEys1Q) · HaNaTaN

### The Dreaming Boy is A Realist

- [Paraglider](https://youtu.be/m8d4T8QKrDs) · Kaori Ishihara
- [#Yume wa Mijikashi Koiseyo Otome](https://youtu.be/XL0_Yl3waf0) · Akiho Suzumoto

### The Duke of Death and His Maid

- [Cinematic Parade](https://youtu.be/lOcT2p4QGBE) · nasuo☆
- [Hoshikuzu Requiem](https://youtu.be/SMZoh2cMZqI) · nasuo☆
- [Nocturne](https://youtu.be/jmFs-Xdkps8) · Ayumi Mano

### The Dungeon of Black Company

- [Shimi](https://youtu.be/m-l_dabftnA) · HOWL BE QUIET
- [World Is Mine](https://youtu.be/4b3MWBj6niY) · HUMBREADERS

### The Eccentric Family

- [Que sera sera](https://youtu.be/1oRldlObfhk) · fhána
- [Uchouten Jinsei](https://youtu.be/vjLVn7w6kL0) · milktub

### The Eden of Grisaia

- [Kimi o Sagashi ni](https://youtu.be/fkznkkm9TFI) · Yoshino Nanjo
- [Setsuna no Kajitsu](https://youtu.be/xLBavhRoWd0) · Maon Kurosaki
- [Tasogare no Starlight](https://youtu.be/C3jr3YbaEFE) · Yoshino Nanjo

### The Elusive Samurai

- [Kamakura STYLE](https://youtu.be/t0vHZMtFw8Q) · BotchiBoromaru
- [Onigoto](https://youtu.be/n_nUjc1wiew) · Kento Nakajima
- [Plan A](https://youtu.be/k2fOCQEHpVA) · DISH//
- [Romantic ga Hoshii Nara](https://youtu.be/NtzVxlPubcs) · BotchiBoromaru feat. Nao Kosaka, Yoko Shogenji, Kaho Fujishima (Hinatazaka46)

### The Eminence in Shadow

- [Darling in the Night](https://youtu.be/28LA40XBBJM) · Shichikage
- [Everything is Changing](https://youtu.be/8SYZODsEEwg) · Mayu Maeshima
- [grayscale dominator](https://youtu.be/Or2djDhg1jk) · OxT
- [HIGHEST](https://youtu.be/T9MLjIsfUOU) · OxT

### The Empire of Corpses

- [Door](https://youtu.be/8NmmTZ0autw) · EGOIST

### The Executioner and Her Way of Life

- [Paper Bouquet](https://youtu.be/A0aXWSCbik8) · Mili
- [Tomoshibi Serenade](https://youtu.be/1UP7iK9Zmf0) · ChouCho

### The Exiled Heavy Knight Knows How to Game the System

- [Awake](https://youtu.be/_IMGP2GzfYE) · SPYAIR
- [Contemporary Dance](https://youtu.be/9aQPAEo_iUI) · PompadollS
- [Lv.1 Shokugyou: Ningen](https://youtu.be/hfS-eGNmHLY) · ReoNa
- [Rewrite the Answer](https://youtu.be/50C6XFeSIBg) · Tokoyami Towa

### The Fable

- [BEYOND](https://youtu.be/qQHUmAlzQiQ) · ALI feat. MaRI
- [Odd Numbers](https://youtu.be/vKEiRzrIJL0) · Umeda Cypher
- [Professionalism](https://youtu.be/_a0MbGLPLD0) · ALI feat. Hannya

### The Family Circumstances of the Irregular Witch

- [Sugar Doughnuts](https://youtu.be/UXcgkC9FSvY) · Nana Mizuki
- [Welcome!](https://youtu.be/72lerbiMCLg) · angela

### The Faraway Paladin

- [Inochibi](https://youtu.be/jU45tiyUBw0) · yanaginagi
- [Puzzle](https://youtu.be/6SsIVOZ7gLI) · KOTOKO
- [Shirushibi](https://youtu.be/kOR-8Dyxd5s) · yanaginagi
- [The Sacred Torch](https://youtu.be/XXMsN7_7cuA) · H-el-ical//

### The First Slam Dunk

- [LOVE ROCKETS](https://youtu.be/0lacdwPbX9E) · The Birthday

### The Foolish Angel Dances with the Devil

- [Gift](https://youtu.be/idxuHsBbTNg) · Kaori Ishihara
- [Otowa](https://youtu.be/8hsOigDChZk) · Taiyou to Odore Tsukiyo ni Utae

### The Fragrant Flower Blooms With Dignity

- [Hare no Hi ni](https://youtu.be/CFZKYvBVTmQ) · Reira Ushio

### The Frontier Lord Begins with Zero Subjects

- [Hoshi Furu Yoru no Yakusoku](https://youtu.be/ecCUqYBvMtA) · KAYA
- [Wonder](https://youtu.be/0kJUkcFR--Q) · CROWN HEAD

### The Fruit of Evolution 2: Before I Knew It, My Life Had It Made

- [Adore me](https://youtu.be/XYh6wbw7GiE) · Erii Yamazaki
- [Evolution](https://youtu.be/7S0NsGMuBFs) · nano

### The Fruit of Evolution: Before I Knew It, My Life Had It Made

- [EVOLUTiON:](https://youtu.be/ERzgKAu0Muo) · Yoshino Nanjo
- [Moonlight Walk](https://youtu.be/Ie0-J4-CMk4) · Poppin'Party

### The Fruit of Grisaia

- [Anata no Aishita Sekai](https://youtu.be/KiPPvGndvL4) · Yoshino Nanjo
- [Eden's Song](https://youtu.be/uFPrDWexOT4) · Hana
- [Rainy veil](https://youtu.be/2eWQcSgdLkg) · yanaginagi
- [Rakuen no Tsubasa](https://youtu.be/qYRt3ntQnVs) · Maon Kurosaki
- [SKIP](https://youtu.be/SQyM73WOlpw) · Chata

### The Future Diary

- [Blood teller](https://youtu.be/fA8rOJ0VA1s) · Faylan
- [filament](https://youtu.be/btW2OBx8_dY) · Yousei Teikoku
- [Kuusou Mesorogiwi](https://youtu.be/kHmMKh8FJlI) · Yousei Teikoku
- [Kyouki Chinden](https://youtu.be/qvx9BnAR3tM) · Yousei Teikoku
- [The Creator](https://youtu.be/EbPufMMvn08) · Yousei Teikoku

### The Garden of Sinners

- [ARIA](https://youtu.be/Nyq0nQUA-2c) · Kalafina
- [fairytale](https://youtu.be/l2LlxvH2YVY) · Kalafina
- [Kimi ga Hikari ni Kaete Iku](https://youtu.be/PrXClc6tIMM) · Kalafina
- [Kizuato](https://youtu.be/PuQRpiZS40M) · Kalafina
- [oblivious](https://youtu.be/UI8Iy7kmRxo) · Kalafina
- [seventh heaven](https://youtu.be/i-EzIFW7mtc) · Kalafina
- [snow is falling](https://youtu.be/MS93GAshbU0) · Kalafina
- [sprinter](https://youtu.be/94gsbQAajnY) · Kalafina

### The Garden of Words

- [Rain](https://youtu.be/kKYoH7O1Kdg) · Motohiro Hata

### The Genius Prince's Guide to Raising a Nation Out of Debt

- [Hitori to Kimi to](https://youtu.be/ZSDnbvd7HsA) · Yoshino Nanjo
- [LEVEL](https://youtu.be/LbvsV5jp-RE) · yanaginagi×THE SIXTH LIE

### The Ghost in the Shell

- [Blue](https://youtu.be/Yt7ZGcfJIL0) · MILLENNIUM PARADE
- [GO GHOST](https://youtu.be/KcDvGQXYSyI) · King Gnu

### The Girl from the Other Side: Siúil, a Rún

- [Touch of Hope](https://youtu.be/pw1FAC9Bozo) · Yui Makino

### The Girl I Like Forgot Her Glasses

- [Megane Go Round](https://youtu.be/6OODTDD5-lk) · Masayoshi ga Megane o Wasureta
- [NAME](https://youtu.be/5-SBalhMAJA) · Tsuzuri

### The God of High School

- [Contradiction](https://youtu.be/YMYxb_7m6o4) · KSUKE feat. Tyler Carter
- [WIN](https://youtu.be/rSHbV5010kw) · CIX

### The Gorilla God's Go-To Girl

- [Illuminate](https://youtu.be/uKqH5gdVYFc) · Shugo Nakamura
- [Serendipity](https://youtu.be/CHyHWT5tVI0) · Megumi Ogata

### The Great Cleric

- [A NEW DAY](https://youtu.be/5UnRCn94pho) · Yuki Nakashima
- [Bug-chan](https://youtu.be/hRYVKqYCAwg) · nasuo☆

### The Great Jahy Will Not Be Defeated!

- [Fightin★Pose](https://youtu.be/jGYshn4pCrk) · Yui Ogura
- [Petals](https://youtu.be/q5VmEP5-n4o) · Miho Okasaki
- [Seikatsu Konkyuu Dame Dinero](https://youtu.be/870vsPX2a5o) · Sumire Uesaka
- [Tsumari wa Itsumo Kujikenai!](https://youtu.be/D2PAGHD-qT8) · NEGI☆U

### The Great Passage

- [I&I](https://youtu.be/f-ACGZJ7yxg) · Leola
- [Shiokaze](https://youtu.be/TzLze79hj0g) · Taiiku Okazaki

### The Greatest Demon Lord is Reborn as a Typical Nobody

- [Be My Friend!!!](https://youtu.be/d6xf9z8oh78) · Ayaka Ohashi
- [reincarnation](https://youtu.be/4EhGP8F2HVU) · ChouCho

### The Healer Who Was Banished From His Party, Is, in Fact, the Strongest

- [Only](https://youtu.be/lqaxSnq8uJ0) · Sizuk feat. Kotoha
- [Saikyou? Saikou! Brave My Heart](https://youtu.be/opxOCOhF6ek) · Hina Tachibana

### The Heike Story

- [Hikaru Toki](https://youtu.be/K9L9vJ0gEfY) · Hitsujibungaku

### The Heroic Legend of Arslan

- [blaze](https://youtu.be/zwuO-acKYe4) · Kalafina
- [Boku no Kotoba de wa Nai Kore wa Boku-tachi no Kotoba](https://youtu.be/cv0PUmi36DE) · UVERworld
- [Lapis Lazuli](https://youtu.be/0MACMIRwtpM) · Eir Aoi
- [One Light](https://youtu.be/JQslllt_428) · Kalafina
- [Tsubasa](https://youtu.be/rsSq5BKOJBM) · Eir Aoi
- [Uzu to Uzu](https://youtu.be/0OmteKsPdak) · NICO Touches the Walls

### The Hidden Dungeon Only I Can Enter

- [Nemophila](https://youtu.be/btZuFGBE-0Q) · Coalamode.
- [Pyramid Daigyakuten](https://youtu.be/xjy5YkTkNHs) · Spira Spica

### The Holy Grail of Eris

- [Happy Ever After](https://youtu.be/LYCw7KbKmgs) · Reina Washio feat. YU-KA

### The Honor at Magic High School

- [101](https://youtu.be/TiBY3rG_CYQ) · Sangatsu no Phantasia
- [Double Standard](https://youtu.be/BGYLQ0H3zPo) · Philosophy no Dance

### The Ice Guy and His Cool Female Colleague

- [FROZEN MIDNIGHT](https://youtu.be/29DDvqC6OjI) · Takao Sakuma
- [Linaria](https://youtu.be/XWIWUWZmrcc) · Nowlu

### The Iceblade Sorcerer Shall Rule the World

- [COMPRESSION :\[](https://youtu.be/QdYsaWZ8IMk) · Maaya Uchida
- [Diamond Dust](https://youtu.be/WkUZzlmsBRo) · Sizuk feat. AYAME
- [Dystopia](https://youtu.be/MLoCLzjdQQo) · Sizuk feat. AYAME(from AliA)
- [Loud Hailer](https://youtu.be/TfORCxzVhUc) · Maaya Uchida

### The Idaten Deities Know Only Peace

- [Raika](https://youtu.be/u0x7BRVV2DA) · Akari Nanao
- [Seija no Koushin](https://youtu.be/qN4AOoyZ3Xc) · Tatsuya Kitani

### The Idol Master

- [Aoi Tori (TV ARRANGE)](https://youtu.be/BLMKfDj4lUk) · Asami Imai
- [Kazahana](https://youtu.be/K_HzLzV-AoE) · Yumi Hara
- [Mahou o Kakete!](https://youtu.be/NuwC9yukwuQ) · Naomi Wakabayashi
- [Reimei Starline](https://youtu.be/MEaWhx22sLY) · Asami Shimoda
- [Shocking na Kare!](https://youtu.be/12fPhKMMtSk) · Akiko Hasegawa
- [Sora](https://youtu.be/HNCdUstR9Fg) · Juri Takita
- [START!!](https://youtu.be/ZL39Sy3jiQo) · Eriko Nakamura

### The Insipid Prince's Furtive Grab for the Throne

- [Script](https://youtu.be/-tB-xz7HeEQ) · BUDDiiS

### The Invisible Man and His Soon-to-Be Wife

- [Ding-dong](https://youtu.be/uaxTBwpWTKM) · Mao Abe
- [Hoshi Megane](https://youtu.be/lZh--Mt8TwE) · Kaori Ishihara

### The Irregular at Magic High School

- [grilletto](https://youtu.be/T7Y1xGI6ncs) · GARNiDELiA
- [Howling](https://youtu.be/XS8_e29Jjl8) · ASCA
- [Millenario](https://youtu.be/S6kCnQ88Go4) · ELISA
- [Mirror](https://youtu.be/djTwko5rWck) · Rei Yasuda
- [Ripe Aster](https://youtu.be/TeynEC1Q2o4) · Kairi Yagi
- [Rising Hope](https://youtu.be/wqmn8LewOew) · LiSA
- [Shion no Hanataba o](https://youtu.be/HmzYTUzygc8) · ASCA
- [Shouted Serenade](https://youtu.be/I3NYC9xvkyA) · LiSA
- [Snow Noir](https://youtu.be/AD5ceVfhLcA) · Sangatsu no Phantasia
- [SPEED STAR](https://youtu.be/TSRqUPjwMc8) · GARNiDELiA

### The Kawai Complex Guide to Manors and Hostel Behavior

- [Itsuka no, Ikutsuka no Kimi to no Sekai](https://youtu.be/MqBsLtindR0) · fhána

### The Kingdoms of Ruin

- [Kieru made](https://youtu.be/VvgMV8Ef8ag) · Hana Hope
- [Prayer](https://youtu.be/io4uwSu4WAE) · Who-ya Extended

### The Klutzy Class Monitor and the Girl with the Short Skirt

- [Heya to Garakuta to Watashi](https://youtu.be/LPERGt53ulc) · MEminor
- [Hitorigoto](https://youtu.be/5TDnH6_01Yk) · osage

### The Laid-Off Cheat-Granting Mage Enjoys a Second Lease on Life

- [Ember Torch](https://youtu.be/FAJbAk3ftb8) · sumika
- [Roleplaying Life](https://youtu.be/5kFsa90aWn8) · Luov

### The Last: Naruto the Movie

- [Hoshi no Utsuwa](https://youtu.be/JPiQQ6Ks6p0) · SUKIMASWITCH

### The Law of Ueki

- [Falco](https://youtu.be/49a3xM8fQ-0) · Hitomi Shimatani
- [Kokoro no Wakusei ~Little planets~](https://youtu.be/m97xMDG75-Q) · Aiko Kayo
- [No Regret](https://youtu.be/-qZlzy7kIBg) · Kumi Koda
- [True Blue](https://youtu.be/imui6Zg_4Sg) · Hitomi Shimatani

### The Legend of the Legendary Heroes

- [Hikari no Filament](https://youtu.be/sfWW083zIPI) · Ayahi Takagaki
- [LAMENT~Yagate Yorokobi o~](https://youtu.be/16hMsGBkMUs) · Aira Yuuki

### The Legendary Hero is Dead!

- [Kawaikutte Ijiwaru Shichau](https://youtu.be/bE7clUA_7C8) · Yurika Kubo
- [Shinda!](https://youtu.be/rd7GM0_pqd4) · Masayoshi Oishi

### The Lost Village

- [Gensou Drive](https://youtu.be/qrRnMZWYNiM) · Ami Wajima
- [Ketsuro](https://youtu.be/jM1NScIxhf8) · Rina Katahira

### The Magical Girl and The Evil Lieutenant Used to Be Archenemies

- [Itsumo Futari ga Ii ne](https://youtu.be/tC9Bvcgw7lA) · Yuki Ono & Mai Nakahara
- [Mikansei Rendezvous](https://youtu.be/wG8_0zwkOME) · Lezel

### The Maid I Hired Recently Is Mysterious

- [Himitsu no Niwa no Futari](https://youtu.be/GVwY5MJt1Lc) · Yui Horie
- [Su, Suki ja Nai!](https://youtu.be/9ihzRDeiwdU) · ≠ME

### The Many Sides of Voice Actor Radio

- [Now On Air](https://youtu.be/d0muW9IptmE) · Miku Ito

### The Master of Ragnarok & Blesser of Einherjar

- [Bright way](https://youtu.be/lp7TbWYq3LY) · Aya Uchida

### The Masterful Cat Is Depressed Again Today

- [Hakai Zenya no Koto](https://youtu.be/je3ztL-xd0o) · asmi
- [Ureu Kado ni wa Fuku Kitaru](https://youtu.be/Npz1aoB-iPY) · somei

### The Melancholy of Haruhi Suzumiya

- [Bouken Desho Desho?](https://youtu.be/4P6IiWT-muk) · Aya Hirano
- [Hare Hare Yukai](https://youtu.be/C3S3YJW9-CA) · Aya Hirano, Minori Chihara, Yuuko Gotou
- [Super Driver](https://youtu.be/BV-dtWAnp-M) · Aya Hirano
- [Tomare!](https://youtu.be/3hguR2VK3Ks) · Aya Hirano, Minori Chihara, Yuuko Gotou

### The Millionaire Detective: Balance: Unlimited

- [NAVIGATOR](https://youtu.be/-oIJTSh-cm0) · SixTONES
- [Welcome My Friend](https://youtu.be/AWxk7ZsB54c) · OKAMOTO'S

### The Misfit of Demon King Academy

- [Esoa](https://youtu.be/zIsZuKW2SkQ) · Momosumomosu
- [Esoa (Ballad ver.)](https://youtu.be/mPjXv28PWew) · Momosumomosu
- [Hamidashimono](https://youtu.be/vmQIXFFPZhs) · Tomori Kusunoki
- [Maou](https://youtu.be/mfMc1nAIVfc) · BURNOUT SYNDROMES×Nao Toyama
- [SEIEN](https://youtu.be/ea6cW6WLhj0) · Lenny code fiction
- [Seikai Fuseikai](https://youtu.be/71-lNuY0Ua4) · CIVILIAN
- [Shingetsu](https://youtu.be/Vg7L_ldJT64) · Tomori Kusunoki

### The Moment You Fall in Love

- [Daikirai na Hazu Datta.](https://youtu.be/etyt3Y9V4q4) · HoneyWorks meets Sayuringo Gundan + Manatsu-san Respect Gundan from Nogizaka46
- [Hana ni Akai Ito](https://youtu.be/ppEbYnMgfuE) · Momo Asakura
- [Romeo](https://youtu.be/w7xL_KKwmGE) · LIP×LIP
- [Senpai.](https://youtu.be/hJVFRZpRM6A) · HoneyWorks meets TrySail
- [Suki to Suki no Houteishiki](https://youtu.be/XXWwsiY0AuM) · HoneyWorks meets Mafumafu

### The Morose Mononokean

- [Tomodachi Meter](https://youtu.be/NIlWNOSGl90) · The Super Ball

### The Most Heretical Last Boss Queen: From Villainess to Savior

- [Ego](https://youtu.be/yXAFlCHo1E4) · RETRORIRON
- [Kyuuseishu](https://youtu.be/0I25axTqk5w) · Tsukuyomi
- [PRIDE](https://youtu.be/tW9FKpKF7Bo) · ChoQMay
- [Tarareba](https://youtu.be/I24xTrmrAXY) · Garakuta

### The Most Notorious "Talker" Runs the World's Greatest Clan

- [Liberation](https://youtu.be/YsXPVfD1tZA) · KOHTA YAMAMOTO feat. AAAMYYY
- [Tactics](https://youtu.be/WBLrapJGQeU) · KOHTA YAMAMOTO feat. SAIKI

### The New Gate

- [Kanataboshi](https://youtu.be/HQlyDGm2LRY) · Miho Okasaki
- [Sekai o Inuite](https://youtu.be/sEa0GAHVuho) · Sou

### The Night is Short, Walk on Girl

- [Kouya o Aruke](https://youtu.be/1k8oNG0fwic) · ASIAN KUNG-FU GENERATION

### The Numbers

- [Rin! Rin! Hi! Hi!](https://youtu.be/8Eg6AAcSisc) · Hashiguchikanaderiya
- [Rin! Rin! Hi! Hi!](https://youtu.be/SC049QkHuKk) · Hashiguchikanaderiya hugs The Super Ball

### The Oblivious Saint Can't Contain Her Power

- [Unknown Me](https://youtu.be/v_JHRmTkxPI) · UTAHIME DREAM All Stars
- [Windmaker](https://youtu.be/fLGW8tUDs70) · KAYA

### The Ogre's Bride

- [Hitokoto](https://youtu.be/SnOERcG_5E4) · ClariS
- [Shinboshi](https://youtu.be/BJkUtA5dh9c) · Ikusaburo Yamazaki

### The Ones Within

- [Boku o Mitsukete](https://youtu.be/j0PMrmExuLk) · fhána
- [not GAME](https://youtu.be/VEE3qbYDGo8) · Tasuku Hatanaka
- [where you are](https://youtu.be/KqExO9C7GV4) · fhána

### The Ossan Newbie Adventurer, Trained to Death by the Most Powerful Party, Became Invincible

- [Kouya ni Sake yo Boukensha-tachi](https://youtu.be/JQuF8WFs2JQ) · Akira Kushida
- [Sagashimono](https://youtu.be/dRhy-gSLqhM) · Chiai Fujikawa

### The Perfect Insider

- [Nana Hitsuji](https://youtu.be/VJf9manrth4) · Scenarioart
- [talking](https://youtu.be/ocgibgfWUn8) · KANA-BOON

### The Pet Girl of Sakurasou

- [DAYS of DASH](https://youtu.be/asSqfb7YP4Y) · Konomi Suzuki
- [Yume no Tsuzuki](https://youtu.be/NPc__cmzLL8) · Konomi Suzuki

### The Pilot's Love Song

- [Kaze ga Shitteru](https://youtu.be/N2uzmZXOrL4) · Akai Ko-en

### The Promised Neverland

- [Identity](https://youtu.be/LQgVtmsrQ_A) · Kiro Akiyama
- [Lamp](https://youtu.be/hDRUbjhQx4Y) · Cö shu Nie
- [Mahou](https://youtu.be/Nuhp848z-gE) · Myuk
- [Touch off](https://youtu.be/GA9Yw5t-Mto) · UVERworld
- [Zettai Zetsumei](https://youtu.be/P9SX0AMi3To) · Cö shu Nie

### The Quintessential Quintuplets

- [Gotoubun no Kimochi](https://youtu.be/SdkPlkxfwCU) · Nakano-ke no Itsutsugo
- [Sign](https://youtu.be/BbPoxe_KLg0) · Aya Uchida

### The Quintessential Quintuplets\*

- [Gotoubun no Egao](https://youtu.be/Zvt5iTey2r0) · Nakano-ke no Itsutsugo
- [Memories](https://youtu.be/Q1DxFRLwFbQ) · Nakano-ke no Itsutsugo

### The Quintessential Quintuplets∽

- [Gotoubun no Hanayome ~Arigatou no Hana~](https://youtu.be/kAUPUZmpsoU) · Nakano-ke no Itsutsugo
- [Gotoubun no Katachi](https://youtu.be/eWmyPgluj2U) · Nakano-ke no Itsutsugo
- [Gotoubun no Kiseki](https://youtu.be/4FG7wK3jF1M) · Nakano-ke no Itsutsugo
- [Gotoubun no Mirai](https://youtu.be/Q3gZscf_qVk) · Nakano-ke no Itsutsugo
- [Hatsukoi](https://youtu.be/CqGCdL6MxMA) · Nakano-ke no Itsutsugo
- [Love☆Vacation](https://youtu.be/3UYdNRydqBI) · Ayana Taketatsu
- [Takaramono](https://youtu.be/uHyO-Ftoibc) · Nakano-ke no Itsutsugo

### The Qwaser of Stigmata

- [Baptize](https://youtu.be/QtgG-b5pVm4) · Yousei Teikoku
- [Errand](https://youtu.be/tVw2tCCmqJQ) · Faylan
- [metaphor](https://youtu.be/qf8lGuwn0E4) · Shoujo Byou
- [Rasen, Arui wa Seinaru Yokubou.](https://youtu.be/0L2rhGWK4Nc) · Faylan

### The Ramparts of Ice

- [Escort](https://youtu.be/KkbVggzS_hk) · THE BEAT GARDEN
- [Hanakage](https://youtu.be/Iwd5HsrilEE) · Superfly
- [Sakasama](https://youtu.be/5Z2vGB9s0mI) · Polkadot Stingray
- [Toumei](https://youtu.be/jJiHrLUfBX0) · Novelbright

### The Red Ranger Becomes an Adventurer in Another World

- [Cuz I](https://youtu.be/70188FltEZA) · Hikaru Makishima
- [Explosive Heart](https://youtu.be/yLOkqBF4fKs) · Aya Uchida
- [Saa Ikou! Kizuna Five](https://youtu.be/2KbNLKL4wo4) · Ryusei

### The Reincarnation of the Strongest Exorcist in Another World

- [Link](https://youtu.be/lDhnWLpp0vw) · Nene Hieda
- [RECONNECTION](https://youtu.be/BQKWbeoy5CY) · angela
- [Tsukiyo no Tact](https://youtu.be/0GzwToM0Wj0) · Sou

### The Rising of the Shield Hero

- [Atashi ga Tonari ni Iru Uchi ni](https://youtu.be/22T4Ij8FyAw) · Chiai Fujikawa
- [Bring Back](https://youtu.be/WPChKkUUlTk) · MADKID
- [Cold Illusions](https://youtu.be/7e9FolUAF8Y) · Ryan Greaves
- [FAITH](https://youtu.be/U33FEwx6cPc) · MADKID
- [Falling Through Starlight](https://youtu.be/ItwAG-HjxRg) · Asami Seto
- [Kimi no Namae](https://youtu.be/c35CilEWqeM) · Chiai Fujikawa
- [Resolution](https://youtu.be/MWxh7943Bfk) · MADKID
- [SIN](https://youtu.be/x9rvSA4dQr4) · MADKID
- [Suki ni Natte wa Ikenai Riyuu](https://youtu.be/6seU01EPaBA) · Chiai Fujikawa
- [Yuzurenai](https://youtu.be/dXXqj1wDME4) · Chiai Fujikawa

### The Rolling Girls

- [Hito ni Yasashiku](https://youtu.be/lFI1_A2u4mE) · THE ROLLING GIRLS
- [Tsuki no Bakugekiki](https://youtu.be/hMNQIBXWLWc) · THE ROLLING GIRLS

### The Ryuo's Work is Never Done!

- [Ano Hi no Yume](https://youtu.be/8p-QH3yH6ts) · Miku Ito
- [Kore kara](https://youtu.be/sWleWDus7sw) · Machico
- [Mamoritai Mono no Tame ni](https://youtu.be/Wv6hUltlw70) · Miku Ito

### The Saint's Magic Power is Omnipotent

- [Blessing](https://youtu.be/KTNxFlvhNMM) · Aira Yuuki
- [Lilac Melody](https://youtu.be/lGDS73FyPFU) · Aina Suzuki
- [Page for Tomorrow](https://youtu.be/eVwTRSgA--w) · NOW ON AIR
- [Semisweet Afternoon](https://youtu.be/xSbQqjHlACE) · Aira Yuuki

### The Seven Deadly Sins

- [7-seven-](https://youtu.be/bV-PMKWtPGs) · FLOW×GRANRODEO
- [Ame ga Furu kara Niji ga Deru](https://youtu.be/hHNnGXD0hrg) · Sky Peace
- [Beautiful](https://youtu.be/huNL3rLqK7A) · Anly
- [Chikai](https://youtu.be/66kNrHdIiyY) · Sora Amamiya
- [CLASSIC](https://youtu.be/6LFA5xVJ1eA) · MUCC
- [delete](https://youtu.be/Kn2BQZGQo_s) · SID
- [Eien no Aria](https://youtu.be/6DRbEb_nT3I) · Sora Amamiya
- [Friends Are For](https://youtu.be/EUdrbZtiGO4) · MOONCHILD
- [Good day](https://youtu.be/_CcG-Fz9zV0) · Kana Adachi
- [Hikari Are](https://youtu.be/SccW5znsH1Y) · Akihito Okano
- [Howling](https://youtu.be/tEG3MXhgvAo) · FLOW×GRANRODEO
- [Iroasenai Hitomi](https://youtu.be/aTDG7-HeQCQ) · Alisa Takigawa
- [Mikansei](https://youtu.be/23K_pAq5Q7M) · zakinosuke.
- [NAMELY](https://youtu.be/n15AM2q3ZIM) · UVERworld
- [Netsujou no Spectrum](https://youtu.be/cU22947XIYo) · Ikimonogakari
- [Perfect Time](https://youtu.be/HxlysqrFjHo) · Mika Kobayashi & mpi
- [Perfect Time \<HNMT\>](https://youtu.be/xHJrk3wATWs) · mpi & Eliana
- [Regeneration](https://youtu.be/L1UGpsQ1_6U) · Sora Amamiya
- [ROB THE FRONTIER](https://youtu.be/Xr_1oJruGUE) · UVERworld
- [Season](https://youtu.be/ML1Fbejl1SM) · Alisa Takigawa
- [Seven Deadly Sins](https://youtu.be/mAENQIa-MtM) · MAN WITH A MISSION
- [Sono Saki no Hikari e](https://youtu.be/EJK3Hd9AB34) · Akihito Okano
- [Sora Tobira](https://youtu.be/u9gi9gkAYRE) · Nogizaka46
- [time](https://youtu.be/mCfYrlc_OcY) · SawanoHiroyuki\[nZk\]:ReoNa
- [UP TO ME!](https://youtu.be/YKIkrXddulM) · Little Glee Monster
- [Your Key](https://youtu.be/ECYpf2iWx5U) · JO1

### The Severing Crime Edge

- [Kimi to Futari](https://youtu.be/h7LrPM2-n0Y) · YURI\*KARI
- [Unmei no Ori](https://youtu.be/bPxbvqL-4uo) · Aimi

### The Shiunji Family Children

- [Honey Lemon](https://youtu.be/8JNDtye2CB0) · NACHERRY
- [LIKE YOU o(\>\< = \>\<)o LOVE YOU?](https://youtu.be/XhsVDlDkxBU) · Shiunji-ke no Kodomo-tachi

### The Shy Hero and the Assassin Princesses

- [Tenden Barabara](https://youtu.be/cbmg5uOvTpc) · Yoshino

### The Slayers

- [Get along](https://youtu.be/C4M5i1u6LUQ) · Megumi Hayashibara & Masami Okui
- [KUJIKENAIKARA!](https://youtu.be/700nhU5tVRw) · Megumi Hayashibara & Masami Okui

### The Slime Diaries

- [Brand new diary](https://youtu.be/se_a6DbibJc) · Akane Kumada

### The Stranger by the Shore

- [Zokkon](https://youtu.be/pNKZI2yJCqM) · MONO NO AWARE

### The Strongest Job is Apparently Not a Hero or a Sage, but an Appraiser (Provisional)!

- [Compass wa Toumei](https://youtu.be/TFXNZcCKV14) · Ryushen
- [Mou Ii Kai?](https://youtu.be/RCADUDB9QU4) · Phantom Siita

### The Strongest Magician in the Demon Lord's Army was a Human

- [Ctrl C](https://youtu.be/Y4mXx4gw1E0) · KOHTA YAMAMOTO feat. Shun Ikegai
- [I still](https://youtu.be/P5xAoRVnvrg) · KOHTA YAMAMOTO feat. Maya Akechi

### The Strongest Sage With the Weakest Crest

- [Day of Bright Sunshine](https://youtu.be/kixy1HCZ6yU) · Yuki Nakashima
- [Leap of faith](https://youtu.be/I4R8jWToFKY) · fripSide

### The Summer Hikaru Died

- [Aitakatta](https://youtu.be/LdL8yFy3ZY4) · AKB48
- [Anata wa Kaibutsu](https://youtu.be/6ubj7zYcvOk) · TOOBOE
- [Saikai](https://youtu.be/4flRaFrBqFU) · Vaundy

### The Tatami Galaxy

- [Kamisama no Iutoori](https://youtu.be/0_qh3Cs14ig) · Junji Ishiwatari & Yoshinori Sunahara + Etsuko Yakushimaru
- [Maigo Inu to Ame no Beat](https://youtu.be/12sLLzvrkEQ) · ASIAN KUNG-FU GENERATION
- [Maigo Inu to Ame no Beat](https://youtu.be/IJT-Jkza5fk) · Scenarioart

### The Too-Perfect Saint: Tossed Aside by My Fiancé and Sold To Another Kingdom

- [Ai toka.](https://youtu.be/kEO59IpN5A4) · riria.
- [Sister](https://youtu.be/SkbzrmlxKAs) · WON

### The Troubled Life of Miss Kotoura

- [Kibou no Hana](https://youtu.be/-7I__A9eE7g) · Haruka Chisuga
- [Sonna Koto Ura no Mata Urabanashi Desho?](https://youtu.be/SGRv-qAuvpY) · Megumi Nakajima
- [Tsurupeta](https://youtu.be/JPSar-EZjI8) · Hisako Kanemoto

### The Tunnel to Summer, the Exit of Goodbyes

- [Finale.](https://youtu.be/k9r74T2d5zc) · eill
- [Katappo - Acoustic Version](https://youtu.be/QjYrBbI3L7g) · eill
- [Pre-romance](https://youtu.be/6C_N8Q1KwRQ) · eill

### The Twelve Kingdoms

- [Getsumei Fuuei](https://youtu.be/H0gQb9WxsjI) · Mika Arisaka

### The Unaware Atelier Master

- [FACSTORY](https://youtu.be/ofIRo8-C48k) · MeseMoa.

### The Unwanted Undead Adventurer

- [IMMORTAL](https://youtu.be/5p9tpBzBdGM) · JUVENILE
- [Keep Your Fire Burning](https://youtu.be/eZYFOkeM0Rc) · Mao Abe

### The Vampire Dies in No Time

- [DIES IN NO TIME](https://youtu.be/_YRbp31qNdg) · Jun Fukuyama
- [Strangers](https://youtu.be/ZRTltBacWA4) · TRD

### The Vexations of a Shut-In Vampire Princess

- [Nemurenai](https://youtu.be/vdJn2OERPNg) · MIMiNARI feat. Tomori Kusunoki
- [Red Liberation](https://youtu.be/aOSCT8QLsj4) · fripSide

### The Villager of Level 999

- [HP](https://youtu.be/kPdwTtJHF-w) · YUKIMURA.
- [Not a Hero](https://youtu.be/m3hWS2HGeak) · Nakuru Aitsuki & Itsuki Natsume

### The Villainess Is Adored by the Prince of the Neighbor Kingdom

- [Ai no Fanfare](https://youtu.be/GYwpDYOj-ck) · Ayahi Takagaki feat. Yu Shirota
- [Mahou no Oto](https://youtu.be/DJ3MiS5hehE) · Ayahi Takagaki feat. Yu Shirota

### The Vision of Escaflowne

- [MYSTIC EYES](https://youtu.be/JYcPrsoNd28) · Hiroki Wada
- [Yakusoku wa Iranai](https://youtu.be/pPZ8QRfzOko) · Maaya Sakamoto

### The Wallflower

- [Carnation](https://youtu.be/VzMdE3tqy2Q) · Kiyoharu
- [slow](https://youtu.be/m61UrXgGIYw) · Kiyoharu

### The Warrior Princess and the Barbaric King

- [BEAUTIFUL](https://youtu.be/IsAxgroxCZI) · Mayu Maeshima
- [Shirubeki Koto](https://youtu.be/W3PYcpaP84w) · sajou no hana

### The Water Magician

- [Blue Motion](https://youtu.be/kJ5p2LTw3Cc) · Meiyo Densetsu
- [Tayutau Mama ni](https://youtu.be/8aPy-O9wBcI) · Misaki

### The Way of the Househusband

- [Kiwami Meotokaidou](https://youtu.be/4TLFaQWcqH8) · Uchikubi Gokumon Doukoukai
- [Shufu no Michi](https://youtu.be/RzA4hqgdNUE) · Uchikubi Gokumon Doukoukai

### The Weakest Tamer Began a Journey to Pick Up Trash

- [because](https://youtu.be/oJ9noFMS5Y4) · Tei
- [Hate no Nai Tabi](https://youtu.be/m1xXChUKAlU) · Aina Suzuki

### The Wind Rises

- [Hikoukigumo](https://youtu.be/24g3l_IJuIE) · Yumi Arai

### The Witch and the Beast

- [Hikari no Trill](https://youtu.be/LReyG5TYPX8) · Yoshino Nanjo
- [Soumonka](https://youtu.be/Kzcg0WHGpWU) · Sokoninaru

### The World Ends with You the Animation

- [Carpe Diem](https://youtu.be/uFA87WkLbC8) · ASCA

### The World God Only Knows

- [A Whole New World God Only Knows](https://youtu.be/W2qOxBlhS6U) · Oratorio The World God Only Knows
- [Ai no Yokan](https://youtu.be/QJHeYeZiqeg) · Kami nomi zo Shiri-tai
- [Hajimete Koi o Shita Kioku](https://youtu.be/t7jmZMz8bOU) · 2B PENCILS & Nao Toyama
- [Hikari no Kiseki](https://youtu.be/Kl5GD3HwU1M) · eyelis
- [Kizuna no Yukue](https://youtu.be/JuyT26Ap3sk) · Jupiter no Shimai
- [Koi no Shirushi](https://youtu.be/0esUbeigC6s) · Kami nomi zo Shiri-tai feat. Aoi Yuki
- [Koi no Shirushi](https://youtu.be/NpPj1ke9aLw) · Kami nomi zo Shiru Sekai
- [Mirai e no Tobira](https://youtu.be/orLsaW4F92Y) · eyelis

### The World Is Dancing

- [Na mo Nai Hana](https://youtu.be/CmJK3rnofzY) · hockrockb
- [Shuushou](https://youtu.be/oKonwul9mQI) · Macaroni Empitsu

### The World Is Still Beautiful

- [BEAUTIFUL WORLD](https://youtu.be/IkBQ3Jg7lQU) · Joanna Koike

### The World's Finest Assassin Gets Reincarnated in a Different World as an Aristocrat

- [A Promise](https://youtu.be/9lNtItrLHtU) · Aira Yuuki
- [A Promise](https://youtu.be/ryAu_NxSgiM) · Reina Ueda
- [Dark seeks light](https://youtu.be/7z7kOb5kDEk) · Yui Ninomiya

### The World's Strongest Rearguard

- [license](https://youtu.be/TA3PW2B9Vxg) · Redhair Rosy
- [Owaranai Yoru no Mamorikata](https://youtu.be/rXf6qAde3X8) · Inner Journey

### The World's Strongest Witch

- [Eikyouryoku∞Idol](https://youtu.be/rf7gBCG236g) · HoneyWorks feat. HaKoniwalily
- [Hoshi o Meguru](https://youtu.be/g-rL4skq4K4) · Rokudenashi

### The Wrong Way to Use Healing Magic

- [Cure](https://youtu.be/MDqyLDqrDG8) · waterweed

### The Yakuza's Guide to Babysitting

- [Mirai no Hero-tachi e](https://youtu.be/HkWjFjaG1cY) · Syou Takeyaki

### The Yuzuki Family's Four Sons

- [Naite Iinda](https://youtu.be/I4zJtl1WIlI) · flumpool
- [Sasakure](https://youtu.be/rKvay9W6ehI) · Aoi Kubo

### There's No Freaking Way I'll Be Your Lover! Unless...

- [Dear My Special Precious Marvelous Sweet Darlings](https://youtu.be/no7rwDPT7Gc) · QUEENTET
- [Mayocchau wa](https://youtu.be/ZXB0ffwkhW0) · Philosophy no Dance
- [Muri Muri Shinkaron](https://youtu.be/lBIyB8w-bwQ) · Akari Nanao

### There Was a Cute Girl in the Hero's Party, So I Tried Confessing to Her

- [Kimi Kouryaku Game](https://youtu.be/TXWmQroy0jE) · Hiyori Omiya
- [Lavish!!](https://youtu.be/7XDyWi9flBI) · Yoshino

### This Art Club Has a Problem!

- [Koi Suru Zukei (cubic futurismo)](https://youtu.be/Cnzw6EuZeGs) · Sumire Uesaka
- [STARTING NOW!](https://youtu.be/ekZf-AwMiRk) · Nana Mizuki

### This Monster Wants to Eat Me

- [Lily](https://youtu.be/PIDl3jFcXd8) · Reina Ueda
- [Lily \[Another ver.\]](https://youtu.be/WLucHcCeSgw) · Yui Ishikawa
- [nie](https://youtu.be/7CTSLtuTDfc) · Yoshino
- [Taiyou, Natte Ageyokka?♡](https://youtu.be/W4QWuL7xCdI) · Fairouz Ai

### Those Snow White Notes

- [BLIZZARD](https://youtu.be/_gI_qdo9wiU) · BURNOUT SYNDROMES
- [Ginsekai](https://youtu.be/gw0m-U4AYf0) · BURNOUT SYNDROMES
- [Kono Yume ga Sameru made](https://youtu.be/u6YdlI2rLZk) · Miliyah Kato feat. Yoshida Brothers

### Though I Am an Inept Villainess

- [Houkiboshi](https://youtu.be/Fc1k04PlWWE) · Rokudenashi
- [Sunny](https://youtu.be/sxqDXLXquWE) · milet

### Thus Spoke Kishibe Rohan

- [FINDING THE TRUTH](https://youtu.be/3Fi6aW9KNps) · Coda

### Tiger & Bunny

- [Hoshi no Sumika](https://youtu.be/4mvOgzkKH6I) · Aobozu
- [Mind Game](https://youtu.be/zvtN-rNCvAA) · Tamaki
- [Missing Link](https://youtu.be/i1On44JQp9A) · NOVELS

### Time of Eve

- [I have a dream](https://youtu.be/t6-4LKuYFz0) · Kalafina
- [Yasashii Jikan no Naka de](https://youtu.be/fl40KK_iflI) · Rie Tanaka

### 'Tis Time for "Torture," Princess

- [Ashita wa Ashita no Kaze ga Fuku](https://youtu.be/F_aQWbTPHlo) · LEEVELLES

### To Be Hero X

- [INERTIA](https://youtu.be/OPDJsHsNlFA) · SawanoHiroyuki\[nZk\]:Rei & SennaRin
- [KONTINUUM](https://youtu.be/Jr3rucXoTLw) · SennaRin

### To Every You I've Loved Before

- [Kumo o Kou](https://youtu.be/IzMZI1S7X4U) · Keina Suda
- [Rakka Ryuusui](https://youtu.be/nagvKYRuoYI) · Keina Suda
- [Shion](https://youtu.be/RNXRolmlGMo) · Saucy Dog

### To LOVE-Ru

- [forever we can make it!](https://youtu.be/9TrUxCSY-y4) · THYME
- [Foul Play ni Kurari](https://youtu.be/dTYHTvd4LPA) · Kanon Wakeshima
- [Gardens](https://youtu.be/2NI73MVW-Cc) · Mami Kawada
- [kiss no Yukue](https://youtu.be/_VEOjaNvQtI) · Anna (BON-BON BLANCO)
- [secret arms](https://youtu.be/idEAIjbaX-o) · Ray

### To Me, The One Who Loved You

- [Summer Daydream](https://youtu.be/8o_L-Pu5_es) · Saucy Dog

### To the Abandoned Sacred Beasts

- [HHOOWWLL](https://youtu.be/OiBCMXmz9WE) · Gero×ARAKI
- [Sacrifice](https://youtu.be/5bdBzQjux-A) · Mafumafu

### To Your Eternity

- [Fumetsu no Anata](https://youtu.be/QKS2-HsQ_cM) · Perfume
- [PINK BLOOD](https://youtu.be/y9h6S5v4kQw) · Hikaru Utada

### Today's Menu for the Emiya Family

- [Apron Boy](https://youtu.be/qJZPv1N3tdI) · DJ Misoshiru to MC Gohan
- [Collage](https://youtu.be/8fKogksgfBM) · Sangatsu no Phantasia

### Toilet-Bound Hanako-kun

- [Kagome Kagome](https://youtu.be/xDcrOpYEDlM) · Masayoshi Oishi
- [L'oN](https://youtu.be/bzfyQuhWmKE) · Masayoshi Oishi
- [mo∞ent](https://youtu.be/I37_89gai64) · Akari Kito
- [No.7](https://youtu.be/f7lVJTyXh8A) · Jibaku Shounen Band
- [Tiny Light](https://youtu.be/YYX9SZfDF8o) · Akari Kito
- [With a Wish](https://youtu.be/j79F0U9-x5s) · Akari Kito

### Tojima Wants to Be a Kamen Rider

- [One More Time](https://youtu.be/SL4X55zd9Xk) · TeddyLoid feat. Ryoji Tokito
- [Wanna be](https://youtu.be/rUe_yojM9zY) · TeddyLoid feat. Shigeru Matsuzaki & TOPHAMHAT-KYO

### Tokyo 24th Ward

- [Papersky](https://youtu.be/GllaA2XCez8) · Survive Said The Prophet

### Tokyo ESP

- [Tokyo Zero Hearts](https://youtu.be/79ttr8uk4DQ) · Faylan

### Tokyo Ghoul

- [asphyxia](https://youtu.be/Y4vZUSkshCg) · Cö shu Nie
- [HALF](https://youtu.be/n9gt1gdM2h4) · Ziyoou-vachi
- [katharsis](https://youtu.be/rF1LaYmCQw0) · TK from Ling tosite sigure
- [Kisetsu wa Tsugitsugi Shindeiku](https://youtu.be/HPMwDxi9-e0) · amazarashi
- [Rakuen no Kimi](https://youtu.be/mEejHML14HQ) · österreich
- [Seijatachi](https://youtu.be/ZJgXyaENGwg) · People In The Box
- [unravel](https://youtu.be/C0ppulkmXPw) · TK from Ling tosite sigure

### Tokyo Magnitude 8.0

- [Kimi no Uta](https://youtu.be/xoApNM6VU24) · abingdon boys school
- [M/elody](https://youtu.be/OgV11829dbc) · Shion Tsuji

### Tokyo Ravens

- [Break a spell](https://youtu.be/WXj62ZGLH2I) · Mami Kawada
- [Kimi ga Emu Yuugure](https://youtu.be/chsjoDoZTzE) · Yoshino Nanjo
- [~Outgrow~](https://youtu.be/4uyCrzv1I-M) · Gero
- [X-encounter](https://youtu.be/mhGKpUGrfXg) · Maon Kurosaki

### Tokyo Revengers

- [Cry Baby](https://youtu.be/tty54CzXZDg) · Official HIGE DANdism
- [IGNITE](https://youtu.be/YCJAAaWj8Wk) · JO1
- [Kizutsukedo, Aishiteru.](https://youtu.be/ojnhfDAdtPQ) · TUYU
- [Koko de Iki o Shite](https://youtu.be/HVaUJOiOQno) · eill
- [Say My Name](https://youtu.be/OLDSU7w1GRU) · HEY-SMITH
- [Tokyo Wonder.](https://youtu.be/a_oBqex4vRE) · Nakimushi
- [Trickstar](https://youtu.be/ziKCDBeB9EU) · go!go!vanillas
- [White Noise](https://youtu.be/kWkRqhRGzUo) · Official HIGE DANdism

### Tomo-chan Is a Girl!

- [Kurae! Telepathy](https://youtu.be/dxKGYspPAjA) · Maharajan

### Tomodachi Game

- [Double Shuffle](https://youtu.be/G_XGWGA8hEo) · Nana Mizuki
- [Tomoshibi](https://youtu.be/cCra6edZaQw) · saji

### Tomorrow's Joe 2

- [Hateshinaki Yami no Kanata ni](https://youtu.be/F18tJBMytIk) · Ichiro Araki
- [Hateshinaki Yami no Kanata ni](https://youtu.be/aRhQP6fDjG8) · Takeshi Obo
- [Kizu-darake no Eikou](https://youtu.be/FJ_KQ9EP3kY) · Takeshi Obo
- [MIDNIGHT BLUES](https://youtu.be/smq_WQ1vlAw) · Ichiro Araki

### Tonari no Seki-kun: The Master of Killing Time

- [Set Them Free](https://youtu.be/1sEq_PQj2Us) · Akira Jimbo feat. Ai Ikegami

### TONIKAWA: Over The Moon For You

- [Koi no Uta (feat. Tsukasa Yuzaki)](https://youtu.be/NQSeENqfskI) · Yunomi feat. Akari Kito
- [plan](https://youtu.be/ulYkMygUGng) · Saori Hayami
- [Setsuna no Chikai (feat. Tsukasa Yuzaki)](https://youtu.be/MKcJPHLLjCI) · Neko Hacker feat. Akari Kito
- [Tsuki to Hoshizora](https://youtu.be/4XdvI1z1ocU) · KanoeRana

### Toradora

- [Orange](https://youtu.be/s2bECQLBPdg) · Rie Kugimiya
- [Pre-Parade](https://youtu.be/ylPEBnmRRxQ) · Rie Kugimiya
- [Silky Heart](https://youtu.be/YhNtpHwLlWc) · Yui Horie

### Toradora!

- [Holy Night](https://youtu.be/bCih9L78dHE) · Rie Kugimiya & Eri Kitamura
- [Vanilla Salt](https://youtu.be/wBQPW6lxQZM) · Yui Horie

### Toriko

- [Akai Kutsu](https://youtu.be/KP4JOlrUf2Y) · Salley
- [Believe in Yourself!](https://youtu.be/nJhXOpS24R8) · palet
- [Lovely Fruit](https://youtu.be/kE6oKuvld0o) · Nana Mizuki
- [Sabrina](https://youtu.be/b6llrzCWVaM) · Leo Ieiri
- [Samba de Toriko!!!](https://youtu.be/jCZOnW2NhKU) · Hyadain
- [SATISFACTION](https://youtu.be/a6V9GGLtLy4) · FT ISLAND
- [Tautology](https://youtu.be/GWRcWxmi55g) · Dresscodes

### Tougen Anki

- [ACTION](https://youtu.be/VdxlBAvl6Vo) · eill
- [Amidakuji](https://youtu.be/wiWeqEK1990) · Chogakusei
- [BACKLASH](https://youtu.be/EMNkjgvw4Sw) · Hiromitsu Kitayama
- [OVERNIGHT](https://youtu.be/aNNZmYc37kg) · THE ORAL CIGARETTES
- [Te to Te](https://youtu.be/ndYIPRg80gM) · TRACK15
- [What is justice?](https://youtu.be/vu2D3lzH7Y0) · BAND-MAID

### Tower of God

- [BELIEVE](https://youtu.be/V3U5N3wWUdM) · NiziU
- [RISE UP](https://youtu.be/lVXYY6hfCEo) · NiziU
- [SLUMP -Japanese ver.-](https://youtu.be/9Tb9gOl0fvU) · Stray Kids
- [TOP -Japanese ver.-](https://youtu.be/jKyrPBRLfCA) · Stray Kids

### Train to the End of the World

- [Eureka](https://youtu.be/SOuPSWYV0zk) · Rokudenashi
- [GA-TAN GO-TON](https://youtu.be/yk5P6_8fp50) · Rei Nakashima

### Trapped in a Dating Sim: The World of Otome Games is Tough for Mobs

- [Jinsei Endroll](https://youtu.be/5e8PX_1E4EE) · Ando
- [selfish](https://youtu.be/3KjXj_KX5bQ) · Riko Azuna
- [Silent Minority](https://youtu.be/kEA6aZFpHd4) · Kashitaro Ito

### Trickster

- [1HOPE SNIPER](https://youtu.be/K04zLud0ZnY) · Azusa Tadokoro
- [Kimi dake no Boku de Iru kara](https://youtu.be/gXsiijSfivI) · GACKT
- [Tsumi no Keishou ~ORIGINAL SIN~](https://youtu.be/zlTopABtOu8) · GACKT
- [Unmei Dilemma](https://youtu.be/aTdGOjs6M6Y) · Azusa Tadokoro

### Trigun

- [Kaze wa Mirai ni Fuku](https://youtu.be/ESxGy5ErOZQ) · AKIMA & NEOS
- [Picaresque Hero](https://youtu.be/zMqnYrjnWu4) · ano
- [Seija no Koushin](https://youtu.be/BsXwTmd1CmQ) · Salyu×haruka nakamura
- [Stardust](https://youtu.be/KKQDIj2aWmA) · FOMARE
- [TOMBI](https://youtu.be/BHplf1Zl8GA) · Kvi Baba

### Trinity Blood

- [Broken Wings](https://youtu.be/m_ekChzK4To) · Tomoko Tane
- [Dress (bloody trinity mix)](https://youtu.be/R7M3JBE9-v4) · BUCK-TICK

### Trinity Seven

- [Against The Abyss](https://youtu.be/dkaTRnBXawc) · ZAQ
- [Last Proof](https://youtu.be/cb__kDI7PKQ) · ZAQ
- [OVER THE TRINITY](https://youtu.be/XnFBAakPBm0) · √venustas
- [Reflective φ Emotion](https://youtu.be/ryJPcUbb1dI) · HollYMillorS
- [ReSTART "THE WORLD"](https://youtu.be/NjaOiGfAsx0) · TWINKle MAGIC
- [Seven Doors](https://youtu.be/a7FPdVNdhvs) · ZAQ
- [THANKSGIVING ≡ LYRICS](https://youtu.be/otWyGKOh834) · LILIc's

### True Tears

- [Sekai no Namida](https://youtu.be/ExhOKzxvRgQ) · Aira Yuuki

### Tsubasa RESERVoir CHRoNiCLE

- [Loop](https://youtu.be/K-Wp69wc2PM) · Maaya Sakamoto

### Tsugu Tsugumomo

- [Kaze Fukeba Tsukiyo no Hate ni](https://youtu.be/8VVZYvVFMUQ) · AOP

### Tsugumomo

- [I4U](https://youtu.be/3gwqnsM8TB0) · MICHI
- [METAMORISER](https://youtu.be/PqHggNC8t_M) · Band Ja Naimon!

### Tsukigakirei

- [Ima Koko](https://youtu.be/BjMDzQ3yQQY) · Nao Toyama
- [Tsuki ga Kirei](https://youtu.be/Yeyo54qc4Cg) · Nao Toyama

### Tsukimichi: Moonlit Fantasy

- [Beautiful Dreamer](https://youtu.be/EuhrRUxlB2A) · Ezoshika Gourmet Club
- [Joushiki Hazure Human](https://youtu.be/Rp2eqpjACBY) · Kaori Maeda
- [My Factor](https://youtu.be/3gghdmhv6t8) · Kent Itou
- [Reversal](https://youtu.be/r3-qKiHHKrk) · syudou
- [Utopia](https://youtu.be/Z2oSQCQWNXs) · Keina Suda

### Tsukimonogatari

- [border](https://youtu.be/UcusLRuvEnA) · ClariS

### TsumaSho

- [Ai no Reunion](https://youtu.be/yrjwtZu4_Cw) · pachae
- [Hidamari](https://youtu.be/g4xXhY8F2wg) · Ms.OOJA

### Tsurezure Children

- [Aimai Moko](https://youtu.be/-8TZAXp0XdQ) · Inori Minase
- [Dear](https://youtu.be/i-ZAr1xA-jw) · Yui Ogura

### Tsurune: Kazemai Koukou Kyuudou-bu

- [Naru](https://youtu.be/XIQm1e6pzxA) · Luck Life
- [Orange-iro](https://youtu.be/TaRdp1rFiW4) · ChouCho

### Tune In to the Midnight Heart

- [Koe no Kiseki](https://youtu.be/RuR3R1qQwOI) · Soala
- [Tsuki ni Mukatte Ute](https://youtu.be/GBf_dIZUVIc) · Hoshimachi Suisei

### Turn A Gundam

- [CENTURY COLOR](https://youtu.be/BCW1hWrEcq0) · RAY-GUNS
- [Kagiri Naki Tabiji](https://youtu.be/CxOPVBryQYE) · Aki Okui
- [Tsuki no Mayu](https://youtu.be/sAgC94Wob2M) · Aki Okui
- [Turn A Turn](https://youtu.be/5vV_Spdjruc) · Hideki Saijo

### Twilight Out of Focus

- [Crank Up](https://youtu.be/Rfhy85EHKtQ) · Ikusaburo Yamazaki
- [Unchain×Unchain](https://youtu.be/ukMtHNpNXIE) · Amber's

### Twin Star Exorcists

- [15](https://youtu.be/Umc3umVqnEY) · GIRLFRIEND
- [Eyes](https://youtu.be/CKfu1_psXL0) · Hitomi Kaji
- [Hide&Seek](https://youtu.be/O4aD1KybA-M) · GIRLFRIEND
- [Hotarubi](https://youtu.be/z4J076hhD-0) · Wagakki Band
- [Kanadeai](https://youtu.be/NEQJdeacP18) · Itowokashi
- [Re:Call](https://youtu.be/enahAQ1Tx1M) · i☆Ris
- [sync](https://youtu.be/IuvUsXQ4d98) · lol
- [Yadoriboshi](https://youtu.be/aESnSSRKzwg) · Itowokashi

### Tying the Knot With an Amagami Sister

- [Kamisama no Iutoori!](https://youtu.be/kNbRGfAHakE) · ≠ME
- [Yawaku Koishite ~Zutto Bokura de Iraremasu You ni~](https://youtu.be/Up9RviUQyvE) · Momoiro Clover Z

## U

### Übel Blatt

- [Stella](https://youtu.be/eMtCqvRAZWQ) · Hina Tachibana
- [Zainin](https://youtu.be/wg75Y2ifms4) · GARNiDELiA

### Uglymug, Epicfighter

- [Bansoukou](https://youtu.be/eN2K56JIVZo) · Miyu Kaneko
- [My Way](https://youtu.be/G0jtbXJil_Q) · TEMPEST

### Ultimate Otaku Teacher

- [DREAMIN'](https://youtu.be/viCaf7GIL2w) · Tokyo Performance Doll
- [MY ONLY ONE](https://youtu.be/w46R42GY_q4) · 9nine
- [vivid brilliant door!](https://youtu.be/TZyb0Vfv72I) · Sphere
- [Youthful Dreamer](https://youtu.be/aJl3w8sQj3s) · TrySail

### Ultramarine Magmell

- [Dash&Daaash!!](https://youtu.be/qgPDBK6kkhQ) · Fudanjuku
- [The Key](https://youtu.be/ryyNe91NYhg) · a flood of circle

### Uma Musume: Cinderella Gray

- [Futari](https://youtu.be/Q4J3iNW6bxA) · Tomoyo Takayanagi & Naomi Oozora
- [Koeru](https://youtu.be/KvXK_IL1hUE) · \[Alexandros\]
- [NEXT FRONTIER](https://youtu.be/QuVTwZl1HO4) · Tomoyo Takayanagi, Naomi Oozora, Yumiri Hanamori
- [Spurt Syndromer](https://youtu.be/JqVoZ432CAg) · 10-FEET

### Uma Musume: Pretty Derby

- [Akogare Challenge Dash!!](https://youtu.be/eBq_kNnVHks) · Hinaki Yano, Azumi Waki, Marika Kohno, Machico, Ayaka Ohashi, Chisa Kimura, Hitomi Ueda, Saori Onishi
- [Ambitious World](https://youtu.be/_qHONVvlyPU) · Hina Tachibana & Hinaki Yano
- [Beyond the Finale](https://youtu.be/m089inrFS_I) · Yuri Fujimoto
- [Find My Only Way](https://youtu.be/eZ_cgC25ZVc) · Spica
- [Glorious Moment!](https://youtu.be/O44r1_NZ8ZY) · Kanna Nakamura, Hitomi Sasaki, Sora Tokui
- [Komorebi no Yell](https://youtu.be/QkSCy3r8N9M) · Machico & Saori Onishi
- [Lost Shine](https://youtu.be/bFNDMrpNk_Y) · Hinaki Yano
- [Make debut!](https://youtu.be/aOfbMnp37xY) · Azumi Waki, Marika Kohno, Machico, Ayaka Ohashi, Chisa Kimura, Hitomi Ueda, Saori Onishi
- [Ready!! Steady!! Derby!!](https://youtu.be/tKzqJzEuTEA) · Yuri Fujimoto, Sumire Uesaka, Yui Ogura, Haruna Fukushima
- [Sasayaka na Inori](https://youtu.be/Cs70yKJmUvs) · Manaka Iwami
- [Silent Star](https://youtu.be/FuKPzkNr0uY) · Marika Kohno
- [Sora no Hohoemikata](https://youtu.be/oZo7UJwKXd8) · Hinaki Yano
- [winning the soul](https://youtu.be/78wEqO-Nia0) · Machico
- [Yume no Kotae](https://youtu.be/JOz43KYxc58) · Hina Tachibana
- [Yume o Kakeru!](https://youtu.be/vIo3GWaAbw8) · Azumi Waki, Marika Kohno, Machico, Ayaka Ohashi, Chisa Kimura, Hitomi Ueda, Saori Onishi

### Un-Go

- [Fantasy](https://youtu.be/3WYMHwqYTjI) · LAMA
- [How to go](https://youtu.be/e3kHGt4l50U) · School Food Punishment

### Uncle From Another World

- [story](https://youtu.be/Z9eegL7nISw) · Mayu Maeshima

### Undead Murder Farce

- [Crack-Crack-Crackle](https://youtu.be/Pti1AYOJI-g) · CLASS:y
- [reversal](https://youtu.be/9DzkjO7JT9M) · Anna

### Undead Unluck

- [01](https://youtu.be/-yGI2uFaacY) · Queen Bee
- [know me...](https://youtu.be/hC_j_fejk1U) · Kairi Yagi
- [Love Call](https://youtu.be/FPmqfaS1fT0) · Shiyui

### Undefeated Bahamut Chronicle

- [Hiryuu no Kishi](https://youtu.be/xm5yiCZbuwA) · TRUE
- [Lime Tree](https://youtu.be/57yl64OU8lE) · nano.RIPE

### Under Ninja

- [Himitsu](https://youtu.be/yB3CRt4VF60) · KOTORI
- [Hyper](https://youtu.be/RwxgFaFH_a0) · Kroi

### Unlimited Fafnir

- [FLYING FAFNIR](https://youtu.be/Zh38lLdXr48) · TRUSTRICK

### Unlimited Psychic Squad

- [LΛST RESOLUTION (Japanese ver.)](https://youtu.be/pDQGDO4J0Fk) · Emblem of THE UNLIMITED
- [OUTLAWS](https://youtu.be/Dde8LVbEweE) · eyelis

### Unnamed Memory

- [blan\_](https://youtu.be/foRefp4MlOI) · Arika
- [inclusion](https://youtu.be/2gfbVqI6UqE) · Arika
- [Unsung ballad](https://youtu.be/Y6H0i7cWV2s) · TRUE
- [Yobigoe](https://youtu.be/-6hZ7WW7BkI) · Tei

### UQ Holder! Magister Negi Magi! 2

- [Steady→GO!!](https://youtu.be/hq556-27nrE) · Yuka Takakura, Yuuki Hirose, Ai Kayano, Yui Ogura, Sayaka Harada, Akari Kito

### Urara Meirocho

- [go to Romance\>\>\>\>\>](https://youtu.be/1b66WMO_IuY) · Luce Twinkle Wink☆

### Urusei Yatsura

- [Aiue](https://youtu.be/v4a9MsyL2bY) · MAISONdes feat. Minami, SAKURAmoti
- [Haru Magai](https://youtu.be/yaIVsK5TlaY) · MAISONdes feat. Ayuni D, Nito.
- [Hoshizora Cycling](https://youtu.be/CSN2sEGQ3v0) · Virgin VS
- [I Wanna Muchuu](https://youtu.be/QCBIXV7cqgc) · MAISONdes feat. asmi, THREEE
- [Lock On](https://youtu.be/pxK7ajuEILE) · MAISONdes feat. Hashimero, Megurimeguru
- [Rock The Planet](https://youtu.be/4veus37-s0g) · Steffanie
- [Tokyo Shandy Rendezvous](https://youtu.be/ROnMerCyv_A) · MAISONdes feat. KAF, tsumiki
- [Tonogata Gomen Asobase](https://youtu.be/aH1HUCMxIys) · Shoko Minami

### Ushio & Tora

- [HERO](https://youtu.be/aU3G3o9ImGY) · Sonar Pocket
- [Kessen Zenya](https://youtu.be/slvrEF--0Kw) · LUNKHEAD
- [Mazeru na Kiken](https://youtu.be/c7F8Siu2zTs) · Kinniku Shoujo-tai
- [Shuugawari no Kiseki no Shinwa](https://youtu.be/rszMnRwho8k) · Kinniku Shoujo-tai

### Uta no☆Prince-sama♪Maji Love 1000%

- [Maji LOVE1000%](https://youtu.be/ein8in8zJro) · ST☆RISH

### Utawarerumono

- [Amakakeru Hoshi](https://youtu.be/X8OKHyscrCU) · Suara
- [Fuantei na Kamisama](https://youtu.be/qLC9vyjLOAM) · Suara
- [Hoshi Furu Sora Aogimite](https://youtu.be/R2m8KnGyZfM) · Suara
- [Kimi ga Tame](https://youtu.be/Z_K7OVC5Zvo) · Suara
- [Musouka](https://youtu.be/9Rpw1Tw3iA4) · Suara
- [SADAME](https://youtu.be/LU1_mAF4g3g) · Risa Taneda
- [Yume ka Utsutsu ka](https://youtu.be/TtRC2MnqAkU) · Suara

### Uzaki-chan Wants to Hang Out!

- [Kokoro Knock](https://youtu.be/drIA0LFcBvU) · YuNi
- [Nadamesukashi Negotiation](https://youtu.be/8TqbkDpqtD4) · Kano to Uzaki-chan

## V

### Val x Love

- [for...](https://youtu.be/U043NJYP7gk) · Rikako Aida
- [UP-DATE × PLEASE!!! ver 3.4.5](https://youtu.be/HaynHgfS56g) · Ayaka Shimizu/Rikako Aida/Ai Kakuma

### Valkyria Chronicles

- [Ano Kaze ni Notte](https://youtu.be/FpHlw91xMCk) · pe'zmoku
- [Asu e no Kizuna](https://youtu.be/7J7bTCfIDTM) · HIMEKA
- [Kanashimi Rensa](https://youtu.be/vWFAM3EpqJc) · MARIA

### Valkyrie Drive: Mermaid

- [Overdrive](https://youtu.be/0g6UOWYzNaA) · Hitomi Harada

### Valvrave the Liberator

- [Kakumei Dualism](https://youtu.be/FreBUILMCAA) · Nana Mizuki×T.M.Revolution
- [Preserved Roses](https://youtu.be/_KZqEPJjvjw) · T.M.Revolution×Nana Mizuki
- [REALISM](https://youtu.be/R4tc_N8jvlE) · ELISA
- [Soba ni Iru yo](https://youtu.be/y_OuXyh3xNM) · ELISA

### Vampire Dormitory

- [Sugar Blood Kiss](https://youtu.be/N2BIQGO0Lss) · FANTASTICS

### Vampire Hunter D

- [Tooku made](https://youtu.be/WvyUfarPblE) · Do As Infinity
- [YOUR SONG](https://youtu.be/fZsNyIoNBtY) · TM NETWORK

### Vampire in the Garden

- [Oratio nocturna~Yoru no Inori~](https://youtu.be/RDSyrcuoJKs) · Mari Toyota

### Vampire Knight

- [Futatsu no Kodou to Akai Tsumi](https://youtu.be/RAxZogA4KCw) · ON/OFF
- [Rondo](https://youtu.be/3h8tYDL1jtg) · ON/OFF
- [still doll](https://youtu.be/o1wY3RTR9tQ) · Kanon Wakeshima
- [Suna no Oshiro](https://youtu.be/OHcFfF3w0Ok) · Kanon Wakeshima

### Vermeil in Gold

- [Abracada-Boo](https://youtu.be/r_iK0Fw66kw) · Kaori Ishihara

### Villainess Level 99: I May Be the Hidden Boss but I'm Not the Demon Lord

- [LOVE or HATE?](https://youtu.be/l5CIDinQFcw) · Mayu Maeshima

### Vinland Saga

- [Dark Crow](https://youtu.be/1iBZB-IFaO8) · MAN WITH A MISSION
- [Drown](https://youtu.be/WzfOm6jpQvs) · milet
- [Ember](https://youtu.be/2bA7jZjSl04) · haju:harmonics
- [MUKANJYO](https://youtu.be/jdb8fzY-oVA) · Survive Said The Prophet
- [Paradox](https://youtu.be/oSgGnmh4sQo) · Survive Said The Prophet
- [River](https://youtu.be/1fJQCPMd8pc) · Anonymouz
- [Torches](https://youtu.be/_jTCDPWy0tw) · Aimer
- [Without Love](https://youtu.be/jIhBMFZAkgE) · LMYK

### Violet Evergarden

- [Amy](https://youtu.be/MOLFCblvaGM) · Minori Chihara
- [Believe in...](https://youtu.be/tWEw-gd_L1c) · Aira Yuuki
- [Michishirube](https://youtu.be/VnIWMxnr7WU) · Minori Chihara
- [Mirai no Hito e](https://youtu.be/kCR4Pz1j8tk) · TRUE
- [Sincerely](https://youtu.be/DeUa4ewSFiQ) · TRUE
- [Violet Snow](https://youtu.be/eEdNYXaBrsI) · Aira Yuuki
- [WILL](https://youtu.be/kzFO0Vj4Uu4) · TRUE

### Viral Hit

- [Viral Hack](https://youtu.be/Coiu75QKtIE) · Crab Kani Club
- [Wild Boy](https://youtu.be/42SvXPaQdgg) · MA55IVE THE RAMPAGE

### Virgin Punk: Clockwork Girl

- [Breakin' Down](https://youtu.be/u9b4Ni32riA) · Laco

### ViVid Strike!

- [Future Strike](https://youtu.be/5knI1P8-p0s) · Yui Ogura
- [Starry Wish](https://youtu.be/fGSMy91fk0Y) · Inori Minase

### Vivy: Fluorite Eye's Song

- [A Tender Moon Tempo](https://youtu.be/fZkze8cKHgI) · Kairi Yagi
- [Ensemble for Polaris](https://youtu.be/rweQmBxc2lc) · Licca & Noa
- [Galaxy Anthem](https://youtu.be/nbSwgEWkM6w) · Kairi Yagi
- [Happy Together](https://youtu.be/zj-3skQJUAo) · Miya Kotuki
- [Sing My Pleasure](https://youtu.be/JqN4_mufE2U) · Kairi Yagi

## W

### Waiting in the Summer

- [sign](https://youtu.be/xhRZvniSS94) · Ray
- [Vidro Moyou](https://youtu.be/5WRJTe6avu4) · yanaginagi

### Walkure Romanze

- [MoonRise Romance](https://youtu.be/SFLBHvuTWlI) · Natsuko Aso
- [UN-DELAYED](https://youtu.be/rBnxF0FqtXM) · Miyuki Hashimoto

### Wandance

- [Stare In Wonder](https://youtu.be/aKxRuwDuXaM) · BE:FIRST
- [Wondrous](https://youtu.be/BNpcgSAV_oI) · ELSEE

### Wandering Son

- [For You](https://youtu.be/y9c9gSaOZBM) · Rie fu
- [Itsudatte.](https://youtu.be/6FnxZ3ZTMKE) · Daisuke

### Wandering Witch: The Journey of Elaina

- [Hai-iro no Saga](https://youtu.be/FBJHwIfj-Tg) · ChouCho

### Wash it All Away

- [Kirei.](https://youtu.be/rpYHYMcqp7w) · Yuu.
- [Wakaba no Koro](https://youtu.be/RxIw-9op3kw) · Natsumi Kiyoura

### Watari-kun's \*\*\*\*\*\* is About to Collapse

- [Ai Ai Ai Ai Ai](https://youtu.be/FTzE58WYBso) · PEDRO
- [Futaribun](https://youtu.be/ayQhj9A-Wxo) · shallm
- [Shippai Shinai Menhera no Sodatekata](https://youtu.be/05nULE75Uas) · Yurina Hirate
- [Yuurei ni Naritai](https://youtu.be/KOlr2G_jFzk) · Yuika

### Wataten!: An Angel Flew Down to Me

- [Happy Happy Friends](https://youtu.be/RQVUsWlq8yw) · Wataten☆5
- [Kimama na Tenshi-tachi](https://youtu.be/KE_eUJeyMzM) · Wataten☆5

### Wave, Listen to Me!

- [Believe In Myself](https://youtu.be/-WorMk30q-A) · Harumi
- [Pride](https://youtu.be/O3QBD-T4tbQ) · Harumi

### We Never Learn!: BOKUBEN Season 2

- [Houkago no Liberty](https://youtu.be/9rpezmYLxiw) · halca

### Weathering With You

- [Daijoubu (Movie edit)](https://youtu.be/VcQIpQB4Fiw) · RADWIMPS
- [Grand Escape](https://youtu.be/saDmN2f3HI0) · RADWIMPS
- [Grand Escape (Movie edit)](https://youtu.be/WwyDpKXG83A) · RADWIMPS feat. Toko Miura
- [Is There Still Anything That Love Can Do](https://youtu.be/4YBNqNPjVM0) · RADWIMPS
- [Kaze-tachi no Koe (Movie edit)](https://youtu.be/0HVbR8eP3k4) · RADWIMPS

### Welcome to Demon School! Iruma-kun

- [Devi-kyuu](https://youtu.be/pJc-5upQymU) · Yu Serizawa
- [Girigiri Ride it out](https://youtu.be/79OFoRsI4gw) · FANTASTICS from EXILE TRIBE
- [Ichi Ni no San](https://youtu.be/ava4h4G96-s) · Penthouse
- [Kokoro Showtime](https://youtu.be/37gy_08v9J8) · Amatsuki
- [Magical Babyrinth](https://youtu.be/RHMaIluGaX4) · DA PUMP
- [Nabe Bugyou](https://youtu.be/GkFqe3tZVpg) · Wednesday Campanella
- [No! No! Satisfaction!](https://youtu.be/xPxvEsXTJhQ) · DA PUMP

### Welcome to Japan, Ms. Elf!

- [Yummy Yummy](https://youtu.be/fv3cpLPJwlc) · Kaede Higuchi, Kanae

### Welcome to the Ballroom

- [10% roll, 10% romance](https://youtu.be/1xOCDG3Xou4) · UNISON SQUARE GARDEN
- [Invisible Sensation](https://youtu.be/7VLFarT7GQY) · UNISON SQUARE GARDEN
- [Maybe the next waltz](https://youtu.be/UeNQEu0F75Y) · Mikako Komatsu
- [Swing heart direction](https://youtu.be/e5f2QzRod48) · Mikako Komatsu

### Welcome to the NHK

- [Modokashii Sekai no Ue de](https://youtu.be/rXc6PrKNc9w) · Yui Makino
- [Puzzle](https://youtu.be/Vn2AGYiLrXY) · ROUND TABLE featuring Nino

### Welcome to the Outcast's Restaurant!

- [Magokoro My Heart](https://youtu.be/eo_LFczXzOo) · Cho Tokimeki♡Sendenbu
- [Unique](https://youtu.be/7I9-L52d5P4) · Dannie May

### When They Cry

- [Higurashi no Naku Koro ni](https://youtu.be/HHE7ZbsZOwc) · Eiko Shimamiya
- [Naraku no Hana](https://youtu.be/3Ak5en4eHgw) · Eiko Shimamiya
- [Super scription of data](https://youtu.be/Ql3aSenmx50) · Eiko Shimamiya

### When Will Ayumu Make His Move?

- [Kakehiki wa Poker Face](https://youtu.be/s3HPX5UNFZA) · Kana Hanazawa

### Whisper Me a Love Song

- [Follow your arrows](https://youtu.be/GMML5ax3AHM) · SSGIRLS
- [Itarazu](https://youtu.be/5lop2i9LliE) · Laureley
- [Meritocracy](https://youtu.be/2Eu4CSJ93kM) · Laureley

### White Album

- [After All ~Tsuzuru Omoi~ '13](https://youtu.be/mu6z92flci0) · Rena Uehara
- [closing '13](https://youtu.be/aZTC9-Qfjv0) · Rena Uehara
- [Maiochiru Yuki no You ni](https://youtu.be/3-SsvodraUs) · Suara
- [Sayonara no Koto](https://youtu.be/CvtfcqvOvPI) · Rena Uehara
- [Shinai](https://youtu.be/sf9tCg1gKo0) · Nana Mizuki
- [Todokanai Koi '13](https://youtu.be/SNlkg9k-Tw0) · Rena Uehara
- [Twinkle Snow '13](https://youtu.be/qG74e8MaiCY) · Akari Tsuda

### Why Does Nobody Remember Me in This World?

- [Ai, Amnesia](https://youtu.be/GTDl0JLMNxQ) · URBANGARDE
- [Sekai Rinne](https://youtu.be/WLcLOt7wH-0) · Unlucky Morpheus
- [Togirenaide](https://youtu.be/_1jKOSd03m8) · SUSU
- [UMBRA](https://youtu.be/LfMKv7CGfMM) · ELFENSJóN

### Why Raeliana Ended Up at the Duke's Mansion

- [Always and Forever](https://youtu.be/EoEla49hMu0) · SERRA
- [Fireworks](https://youtu.be/uZfw8EaWv5c) · MindaRyn
- [SURVIVE](https://youtu.be/YTS1sRg80tQ) · MindaRyn

### Why the Hell Are You Here, Teacher!?

- [Bon♡Kyuu♡Bon wa Kare no Mono♡](https://youtu.be/p1fIqaQp4uA) · Sumire Uesaka

### Wind Breaker

- [BOYZ](https://youtu.be/LbV0P3q5e1E) · SixTONES
- [It's myself](https://youtu.be/5sQ2T8uF4QM) · shytaupe
- [Muteki](https://youtu.be/EWDIS_cU2qk) · Young Kee
- [Zettai Reido](https://youtu.be/215H46OjbWs) · Natori

### Wise Man's Grandchild

- [Ultimate☆MAGIC](https://youtu.be/FhKLgStWMeI) · i☆Ris

### Wistoria: Wand and Sword

- [BELIEVERS](https://youtu.be/ankl_23ngWA) · ASH DA HERO
- [Fire and Fear](https://youtu.be/eq6ACXnCLoQ) · PENGUIN RESEARCH
- [Frozen](https://youtu.be/reULINXBGHg) · TRUE

### Witch Craft Works

- [divine intervention](https://youtu.be/KScsa0oZgNY) · fhána

### Witch Hat Atelier

- [Hikari](https://youtu.be/ENcABC0bdes) · Hak Nakamura
- [Tada Utsukushii Noroi](https://youtu.be/nNRue6R6ObE) · Hak Nakamura
- [Yoru ni Ukabu](https://youtu.be/hosk8IuLfDQ) · Hak Nakamura

### Witch Watch

- [Bitter end](https://youtu.be/V8Lb8Fpomvk) · Who-ya Extended
- [FLASHBACK SYNDROME](https://youtu.be/dwU0uoHw5Wg) · ALI
- [Mahou wa Spice](https://youtu.be/8Eo3Kktjb3E) · Aooo
- [Tokihanate!](https://youtu.be/yDChK7w4II8) · Hashimero
- [Tsuki to Watashi no Kakurenbo](https://youtu.be/ZpLQ082Njmg) · yutori
- [Watch me!](https://youtu.be/ttfLNUIYXH0) · YOASOBI

### Witchblade

- [Ashita no Te](https://youtu.be/xSgtZ8_O-5s) · Mamiko Noto
- [XTC](https://youtu.be/NhLqr46iZJ4) · Psychic Lover

### With You and the Rain

- [filled](https://youtu.be/G0d6edh2jLY) · Kei Sugawara

### Wolf Children

- [Okaa-san no Uta](https://youtu.be/Yn62y_grvPc) · Ann Sally

### Wolf Girl & Black Prince

- [LOVE GOOD TIME](https://youtu.be/zFRx4wXMYTw) · SpecialThanks
- [Ookami Heart](https://youtu.be/4cHM_Ytaf6E) · ORESAMA

### Wolf's Rain

- [gravity](https://youtu.be/5OBi7SWjwQI) · maaya sakamoto
- [stray](https://youtu.be/Tn4vp9mAgjs) · steve conte
- [TELL ME WHAT THE RAIN KNOWS](https://youtu.be/y-Tx1ekm_VU) · maaya sakamoto

### Wonder Egg Priority

- [Life is Cider](https://youtu.be/6hfwIGE2j8w) · Anemoneria
- [Sudachi no Uta](https://youtu.be/ckXtZrTzJbM) · Anemoneria

### Words Bubble Up Like Soda Pop

- [Cider no You ni Kotoba ga Wakiagaru](https://youtu.be/LcTWBnFMsCk) · never young beach
- [YAMAZAKURA](https://youtu.be/iZGleXXX1pI) · Taeko Ohnuki

### World Conquest Zvezda Plot

- [Be mine!](https://youtu.be/kfOfykqfkUM) · Maaya Sakamoto

### World's End Harem

- [ENDiNG MiRAGE](https://youtu.be/wEumCPdSQHk) · EXiNA
- [JUST DO IT](https://youtu.be/-ZmSP121BhI) · H-el-ical//

### World Trigger

- [Ashita no Hikari](https://youtu.be/vvDpqxq4x9w) · AAA
- [Dream Trigger](https://youtu.be/jbftD_c_47M) · Pile
- [Force](https://youtu.be/pMtcZobMwag) · TOMORROW X TOGETHER
- [GIRIGIRI](https://youtu.be/_EwOAYSxgOE) · Sonar Pocket
- [Mirai Eigou](https://youtu.be/Cw5CVP8tXD8) · KAMI WA SAIKORO WO FURANAI
- [Time Factor](https://youtu.be/ADuIBunQ8JA) · KAMI WA SAIKORO WO FURANAI
- [Ungai Shoukei](https://youtu.be/rEt6aV-cRF4) · FantasticYouth

### WorldEnd: What are you doing at the end of the world? Are you busy? Will you save us?

- [DEAREST DROP](https://youtu.be/GIoSqMf6atw) · Azusa Tadokoro
- [Ever be my love](https://youtu.be/WhrTtLhED9U) · Tamaru Yamada
- [From](https://youtu.be/ysotRCoM5Tk) · TRUE
- [Kinema](https://youtu.be/2QGAHKuXqZI) · TRUE
- [Scarborough Fair](https://youtu.be/dxqMJ4SGYCc) · Tamaru Yamada

### Wotakoi: Love is Hard for Otaku

- [Ashita mo Mata](https://youtu.be/biqBX_j03ro) · halca
- [Fiction](https://youtu.be/XyuLpZAywH0) · sumika
- [Kimi no Tonari](https://youtu.be/BYuU4kUOMFY) · halca
- [Love or Respect](https://youtu.be/PJlNrmt9AEU) · Arisa Date & Kent Itou

## X

### Xam'd: Lost Memories

- [BACK ON MY FEET](https://youtu.be/C17-YzcNf4c) · BOOM BOOM SATELLITES
- [Just Breathe](https://youtu.be/SzEkuGO0DHA) · Kylee
- [SHUT UP AND EXPLODE](https://youtu.be/Bm47bjvXiVo) · BOOM BOOM SATELLITES
- [Vacancy](https://youtu.be/lHegdut_WRg) · Kylee

### xxxHOLiC

- [19-sai](https://youtu.be/qOTYspCTdm4) · Shikao Suga
- [Honey Honey](https://youtu.be/uA8iBLqxXC0) · SEAMO feat. AYUSE KOZUE
- [Kagerou](https://youtu.be/nRbT-6yaxnE) · BUCK-TICK
- [NOBODY KNOWS](https://youtu.be/o6Z7RJEVfxw) · Shikao Suga
- [Reason](https://youtu.be/J0Qw8kLdgEU) · Fonogenico

## Y

### Ya Boy Kongming!

- [Chiki Chiki Bang Bang](https://youtu.be/_UCl8krLzF4) · QUEENDOM
- [Kibun Joujou↑↑](https://youtu.be/9g7SPRkoZAA) · 96neko, Ryotaro Okiayu, Shouya Chiba, Lezel

### Yaiba: Samurai Legend

- [BLADE](https://youtu.be/Fv7JYF7DzGY) · BLUE ENCOUNT
- [pineapple tart](https://youtu.be/lPVwrjiFZlA) · otoha

### Yakuza Fiancé: Raise wa Tanin ga Ii

- [Nani Warotonnen](https://youtu.be/J6gJckAJwDU) · Yoshino
- [UNDER and OVER](https://youtu.be/0Jo1GCfnlXc) · THE ORAL CIGARETTES

### Yamada-kun and the Seven Witches

- [Oddloop](https://youtu.be/9mWbCPJuoIo) · FREDERIC

### Yamada's First Time: B Gata H Kei

- [Hadashi no Princess](https://youtu.be/gxEPfZ8Zot0) · Yukari Tamura
- [Oshiete A to Z](https://youtu.be/lU0ZkrqIHhM) · Yukari Tamura

### Yandere Dark Elf: She Chased Me All the Way From Another World!

- [Omoi Ai](https://youtu.be/c9cprBeQ-bo) · HATENKO-FOOFU
- [Sunadokei](https://youtu.be/HPsaZcpjBcM) · Kecori

### Yano-kun's Ordinary Days

- [Better Off](https://youtu.be/J5V3v9dG2u0) · iScream
- [POP LIFE](https://youtu.be/XRc-Xpa43rA) · FANTASTICS

### Yashahime: Princess Half-Demon

- [Break](https://youtu.be/tAoXQ3DR6mk) · Uru
- [BURN](https://youtu.be/dD_mz6mxD5Y) · NEWS
- [Kesshou](https://youtu.be/DM1zy4qCGBo) · Ryokuoushoku Shakai
- [NEW ERA](https://youtu.be/CEouLIXjtK0) · SixTONES

### Yatagarasu: The Raven Does Not Choose Its Master

- [poi](https://youtu.be/WLWMusQE0ic) · Saucy Dog

### Yona of the Dawn

- [Akatsuki](https://youtu.be/KyuSarQvt5U) · Akiko Shikata
- [Akatsuki no Hana](https://youtu.be/zqpNJ_ShWso) · Cyntia

### Yosuga no Sora: In Solitude Where We Are Least Alone

- [Hiyoku no Hane](https://youtu.be/Q3GrcwZqZNU) · eufonius
- [Pinky Jones](https://youtu.be/0pmsvwgR_MA) · Momoiro Clover
- [Tsunagu Kizuna](https://youtu.be/NAGTD9S4XN4) · Team.Nekokan \[Neko\] featuring. Junca Amaoto

### You and I Are Polar Opposites

- [Megane o Hazushite](https://youtu.be/EMVOdIYcbFU) · noa
- [Nekojarashi](https://youtu.be/x-37TLZcqbQ) · 7co
- [Pure](https://youtu.be/tI9T0uGx4kI) · PAS TASTA feat. Eriko Hashimoto
- [Unmei no Kimi](https://youtu.be/LjuJgrdh5eY) · Mega Shinnosuke

### You and Me.

- [Bye Bye](https://youtu.be/YryUoZ9-l1k) · 7!!
- [Nakimushi.](https://youtu.be/4cCr5Pd5IYo) · Miku Sawai

### You are Ms. Servant

- [Hyoujou Sabun](https://youtu.be/gl83iUTLDro) · DUSTCELL
- [Otozure](https://youtu.be/fMLKOSJtDYc) · tricot

### You Can't Be In a Rom-Com with Your Childhood Friends!

- [Amanojaku](https://youtu.be/j7UvYLw6NHg) · Hikari Codama
- [I Love You♡](https://youtu.be/bS5cnp62GuQ) · HoneyWorks meets Rin Kusumi・Yu Serizawa・Sae Hiratsuka・Yuuki Yamamoto

### Young Ladies Don't Play Fighting Games

- [Inochi Mijikashi Tai Suru Otome yo](https://youtu.be/9KK7Uw-4dKQ) · HANABIE.

### Your Lie in April

- [Hikaru Nara](https://youtu.be/c6rCRy6SrtU) · Goose house
- [Kirameki](https://youtu.be/8UJdn1k0JBg) · wacci
- [Nanairo Symphony](https://youtu.be/7mMx2vgRHrA) · Coalamode.
- [Orange](https://youtu.be/O48gok_FLCg) · 7!!
- [Orange (Acoustic Ver.)](https://youtu.be/l_k0hbfCIkU) · 7!!

### Your Name

- [Nandemonaiya](https://youtu.be/n89SKAymNfA) · RADWIMPS
- [Sparkle](https://youtu.be/MgNItWdfEIU) · RADWIMPS
- [Zenzenzense](https://youtu.be/qp0AktOIAag) · RADWIMPS

### Your Name.

- [Nandemonaiya (movie edit)](https://youtu.be/xAj3Ru5sOBI) · RADWIMPS
- [Zen Zen Zense movie ver.](https://youtu.be/Mw66DyjQxBI) · RADWIMPS

### Yowamushi Pedal

- [Determination](https://youtu.be/rif8T56-mVo) · LASTGASP
- [Kaze o Yobe](https://youtu.be/JcES4IakJK4) · UNDER GRAPH
- [Realize](https://youtu.be/ahTQtrdBox0) · ROOKiEZ is PUNK'D
- [Reclimb](https://youtu.be/W67pYQhdTyU) · ROOKiEZ is PUNK'D
- [Remind](https://youtu.be/Hh5TqiKRJbM) · ROOKiEZ is PUNK'D

### Yowayowa Sensei

- [COMIT COMET](https://youtu.be/rJyTF0uVBLo) · Daoko
- [Yowayowa Tsuyotsuyo Minimini Kowakowa](https://youtu.be/dKzdYOIiqF0) · Marika Kohno, Yurie Igoma, Yu Sasahara

### Yozakura Quartet

- [JUST TUNE](https://youtu.be/XxUfPt7ac-A) · savage genius
- [kid, I like quartet](https://youtu.be/RnQuWy32Xkk) · UNISON SQUARE GARDEN
- [Nagareboshi](https://youtu.be/6Ne8IlmSaRo) · ROUND TABLE featuring Nino
- [Sakura no Ato (all quartets lead to the?)](https://youtu.be/ANKZOoqN_ms) · UNISON SQUARE GARDEN
- [Tsukiyomi](https://youtu.be/NAmVWdcLQOc) · phatmans after school

### Yu-Gi-Oh!

- [Ano Hi no Gogo](https://youtu.be/p_0l1l6SsSM) · Masami Okui
- [Boku Quest](https://youtu.be/7p273ro39cw) · Golden Bomber
- [Genki no Shower](https://youtu.be/Qg8eaJUVD38) · Aki Maeda
- [Kawaita Sakebi](https://youtu.be/sFvCfGJQMhM) · FIELD OF VIEW
- [Kizuna](https://youtu.be/-JxNeQbC2j4) · Kra
- [Masterpiece](https://youtu.be/A2v-ZrEIAT4) · mihimaru GT
- [Mirai Iro](https://youtu.be/Bs4RWJErM0c) · Plastic Tree
- [OVERLAP](https://youtu.be/bk239XQ6MJQ) · Kimeru
- [Precious Time, Glory Days](https://youtu.be/XTQ_45lYKk0) · Psychic Lover
- [Rakuen](https://youtu.be/pdiun8klAck) · CAVE
- [Setsubou no Freesia](https://youtu.be/XEJLsJUGqbU) · DaizyStripper
- [Shuffle](https://youtu.be/Zh332VFYZjg) · Masami Okui
- [Tamashii Drive](https://youtu.be/NPGN9UUbr2s) · Color Bottle
- [voice](https://youtu.be/nNWpq5QlYyo) · CLOUD
- [Wild Child](https://youtu.be/W45w6Myhark) · moumoon

### YU-NO: A Girl Who Chants Love at the Bound of This World

- [Kami no Suushiki](https://youtu.be/qvCbIBG3d8g) · Asaka
- [Kono Yo no Hate de Koi o Utau Shoujo](https://youtu.be/E72ivJl0JcY) · Asaka
- [MOTHER](https://youtu.be/OFwyWrtCHHQ) · Konomi Suzuki
- [Shinri no Kagami, Tsurugi no You ni](https://youtu.be/o2XFtnlzltM) · Konomi Suzuki

### Yu Yu Hakusho

- [Daydream Generation](https://youtu.be/N-zNTXdysjI) · Matsuko Mawatari
- [Hohoemi no Bakudan](https://youtu.be/9ZbVCs3EJUA) · Matsuko Mawatari
- [Homework ga Owaranai](https://youtu.be/HN9D12yUX_k) · Matsuko Mawatari
- [Sayonara bye bye](https://youtu.be/aE4OcHfaAFY) · Matsuko Mawatari
- [Taiyou ga Mata Kagayaku Toki](https://youtu.be/rH9MJlv1a_U) · Hiro Takahashi
- [Unbalance na Kiss o Shite](https://youtu.be/uGvCm_S5fgE) · Hiro Takahashi

### Yuki Yuna is a Hero

- [Aurora Days](https://youtu.be/dTZTvi094eQ) · Sanshuu Chuugaku Yuusha-bu
- [Hoshi to Hana](https://youtu.be/yA7BzjINVlI) · Sanshuu Chuugaku Yuusha-bu
- [Inori no Uta](https://youtu.be/l-TskL-6UWs) · Tomoyo Kurosawa

### Yuri Is My Job!

- [Himitsu♡Melody](https://youtu.be/wFW1jrmzIS8) · Yui Ogura

### Yuri!!! on Ice

- [Duet 'Hanarezu ni Soba ni Ite'](https://youtu.be/YYdVKgAUjBk) · Kazuma Kudou & Rinko Matsubara
- [History Maker](https://youtu.be/G1m6An4GZcA) · DEAN FUJIOKA
- [You Only Live Once](https://youtu.be/eC8llBsZYzQ) · YURI!!! on ICE feat. w.hatano

### Yurikuma Arashi

- [Ano Mori de Matteru](https://youtu.be/VGyc1iqgfE8) · Bonjour Suzuki

### YuruYuri Nachu Yachumi!

- [Yuru Yurin Rin Rin Rin Rin](https://youtu.be/tyvO86AuLpU) · Nanamori Chu☆Goraku-bu

### YuruYuri Season 1

- [My Pace de Ikimashou](https://youtu.be/P4QKFP_Zss8) · Nanamori Chu☆Goraku-bu

### YuruYuri Season 2

- [100% Chuugakusei](https://youtu.be/xEbGlwAfrH0) · Nanamori Chu☆Goraku-bu
- [Yes! Yuyuyu☆Yuru Yuri♪♪](https://youtu.be/dWVr4KyMDRk) · Nanamori Chu☆Goraku-bu
- [Yonde Mirakurun!](https://youtu.be/30VTo1AG_b8) · Ayana Taketatsu

### YuruYuri Season 3

- [Acchuuma Seishun!](https://youtu.be/ZmocAEO-rm8) · Nanamori Chu☆Goraku-bu
- [Chochocho! Yuru Yuri☆Capriccio!!!](https://youtu.be/qpNHzrM0CKQ) · Nanamori Chu☆Goraku-bu
- [Kimi ga Kureta Shiny Story](https://youtu.be/OPi4BDT9_uU) · Nanamori Chu☆Goraku-bu

### Yuuna and the Haunted Hot Springs

- [Momo-iro Typhoon](https://youtu.be/oNLpWzuFm10) · Luna Haruna

## Z

### Zakuro

- [MOON SIGNAL](https://youtu.be/bGhijGrHaPc) · Sphere

### Zan Sayonara Zetsubou Sensei

- [Ringo Mogire Beam!](https://youtu.be/-IxPFvG5taA) · Kenji Ohtsuki to Zetsubou Shoujo-tachi

### Zatch Bell!

- [Idea](https://youtu.be/BtzDTK66gaQ) · Tsukiko Amano
- [Kimi ni Kono Koe ga Todokimasu You ni](https://youtu.be/4NyqoxaT91A) · Takayoshi Tanimoto

### Zenshu

- [Tada, Kimi no Mama de](https://youtu.be/xI4gNPWjVlM) · Sou
- [Zen](https://youtu.be/XHuBR4nAjrE) · BAND-MAID

### Zetman

- [dots and lines](https://youtu.be/s4lVg7cJ4Z0) · Yo Hitoto loves Mummy-D
- [Tomeru](https://youtu.be/dr_KBOMzWZg) · Yo Hitoto

### Zoku Owarimonogatari

- [azure](https://youtu.be/w8DRVTse9xE) · TrySail

### Zoku Sayonara Zetsubou Sensei

- [Koiji Romanesque](https://youtu.be/InupLimeUiY) · Zetsubou Shoujo-tachi
- [Kuusou Rumba](https://youtu.be/51AU6Y2BCY8) · Kenji Ohtsuki to Zetsubou Shoujo-tachi
- [Marionette](https://youtu.be/Xs6JGxRcFRs) · ROLLY to Zetsubou Shoujo-tachi
- [Omamori](https://youtu.be/-iWSaxzrgZo) · Zetsubou Shoujo-tachi

### Zom 100

- [Happiness of the Dead](https://youtu.be/oJv6r9gLH78) · Shiyui
- [Song of the Dead](https://youtu.be/yrx5dtJ-oa4) · KANA-BOON

### Zombie Land Saga

- [Adabana Necromancy](https://youtu.be/0Nlb4lGRhH4) · FranChouChou
- [FLAG o Hatamekasero](https://youtu.be/hzfSPHoOct8) · FranChouChou
- [Hikari e](https://youtu.be/jTzbSU2btmU) · FranChouChou
- [Kaze no Tsuyoi Hi wa Kirai ka? FranChouChou cover](https://youtu.be/7kKfhzL-HV4) · FranChouChou
- [Mezame RETURNER (Electric Returner)](https://youtu.be/5juinZSj7Ys) · FranChouChou
- [Oikaze Travelers](https://youtu.be/EMV3URec_FA) · FranChouChou
- [REVENGE](https://youtu.be/NeHHd3Pjd2w) · FranChouChou
- [Saga Jihen](https://youtu.be/3G77d4z9u3M) · FranChouChou
- [Taiga yo Tomo ni Naite Kure](https://youtu.be/tYSDYQxu630) · FranChouChou
- [To my Dearest](https://youtu.be/4Dyk5weh6CE) · FranChouChou
- [Tokkou DANCE](https://youtu.be/Rkxiq8sgBII) · FranChouChou
- [Yume o Te ni, Modoreru Basho mo Nai Hibi o](https://youtu.be/8Alp-waM9_U) · FranChouChou

## Other

### Songs without an anime

- [COLORs](https://youtu.be/O4DaFgWgyw8) · SawanoHiroyuki\[nZk\], Motohiro Hata
