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

Download `Utalong.apk` from the [latest release](https://github.com/Arin117Kaushik/utalong/releases/latest), open it on your phone and allow installs from your browser when asked. It fetches lyrics on the phone, like the desktop setup does, and keeps playing with the screen off. About 2500 songs work on the phone. **Anime playlists** on the home screen lists every anime. Playing or shuffling from a playlist stays inside it.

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

2791 songs from 772 anime, A to Z. Each song links to YouTube.

[0-9](#0-9) · [A](#a) · [B](#b) · [C](#c) · [D](#d) · [E](#e) · [F](#f) · [G](#g) · [H](#h) · [I](#i) · [J](#j) · [K](#k) · [L](#l) · [M](#m) · [N](#n) · [O](#o) · [P](#p) · [R](#r) · [S](#s) · [T](#t) · [U](#u) · [V](#v) · [W](#w) · [X](#x) · [Y](#y) · [Z](#z) · [Other](#other)

## 0-9

### 2.5 Dimensional Seduction

- [Shutter Chance](https://youtu.be/N7XhYYqPkYI) · Meychan
- [Tsugihagi no Tsubasa](https://youtu.be/H5rntYkEUZc) · Soraru

### 5 Centimeters Per Second

- [Kimi no Ichiban ni...](https://youtu.be/bgHY0ia7ilU) · LINDBERG
- [One more time, One more chance](https://youtu.be/GgDLuuiKVPs) · Masayoshi Yamazaki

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

### A Certain Magical Index

- [Chikaigoto~Sukoshi dake Mou Ichido~](https://youtu.be/RSBtGDlYcN4) · IKU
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

### A Couple of Cuckoos

- [Dekoboko](https://youtu.be/L_Bkf00dmCA) · Kiyoe Yoshioka
- [Glitter](https://youtu.be/04hiGHax01g) · sumika
- [HELLO HELLO HELLO](https://youtu.be/ahdxxYEIhgg) · Eir Aoi
- [Shikaku Unmei](https://youtu.be/NWjfkLelnwY) · Sangatsu no Phantasia

### A Galaxy Next Door

- [Tonari Awase](https://youtu.be/o6eqqaVzjhU) · Chinatsu Matsumoto

### A Lull in the Sea

- [Aqua Terrarium](https://youtu.be/TKHU6EQoWO0) · yanaginagi
- [ebb and flow](https://youtu.be/F1Ee5VxoApI) · Ray
- [lull ~Earth color of a calm~](https://youtu.be/0_WEoEyRvaY) · Ray
- [lull ~Soshite Bokura wa~](https://youtu.be/GQgXPByTaIA) · Ray
- [Mitsuba no Musubime](https://youtu.be/7bmu9TSIXNU) · yanaginagi

### A Place Further Than the Universe

- [Mata ne](https://youtu.be/GB5NIucpg4U) · saya
- [The Girls Are Alright!](https://youtu.be/2VtepSkxrmE) · saya

### A Returner's Magic Should Be Special

- [6 o Naderu](https://youtu.be/TamCCKrCLxE) · Momosumomosu
- [GET BACK](https://youtu.be/sWU2TJ1IJ9A) · FLOW

### A Sign of Affection

- [snowspring](https://youtu.be/JKGwmoCl4Tc) · ChoQMay
- [Yuki no Ne](https://youtu.be/2M5Vq57sUdU) · Novelbright

### A Silent Voice

- [Koi wo Shita no wa](https://youtu.be/kh7rV6y1lZE) · aiko
- [MY GENERATION](https://youtu.be/MgJ9K7cPRKk) · THE WHO

### A Sister's All You Need.

- [Ashita no Kimi sae Ireba Ii.](https://youtu.be/fMzaRsR6OwM) · ChouCho
- [Donna Hoshizora yori mo, Donna Omoide yori mo (Piano Version)](https://youtu.be/lgjXvzk3wCU) · Aira Yuuki

### A Whisker Away

- [Hana ni Bourei](https://youtu.be/qaOPHnbaBdM) · Yorushika
- [Usotsuki](https://youtu.be/utpMm8qi4hg) · Yorushika
- [Yako](https://youtu.be/0mIumii4S-4) · Yorushika

### Absolute Duo

- [Absolute Soul](https://youtu.be/Mdl-iQA0fLc) · Konomi Suzuki

### Accel World

- [Burst the Gravity](https://youtu.be/Qn8dJA3WM3M) · ALTIMA
- [Chase the world](https://youtu.be/OVE23IrbcFY) · May'n
- [→unfinished→](https://youtu.be/HR8TZn-xKk4) · KOTOKO

### Ace of the Diamond

- [CLOUD NINE](https://youtu.be/1NOxz99IQqM) · Seidou Koukou Yakyuu-bu
- [FINAL VICTORY](https://youtu.be/ah1Ui9XBvXc) · Seidou Koukou Yakyuu-bu
- [Go EXCEED!!](https://youtu.be/Pf1rqYWhUB4) · Tom-H@ck featuring Masayoshi Oishi
- [Hashire! Mirai](https://youtu.be/BghTnzcat08) · GLAY
- [Perfect HERO](https://youtu.be/eZdnlkdidVw) · Tom-H@ck featuring Masayoshi Oishi
- [Seek Diamonds](https://youtu.be/rSj5O5biEXw) · Yoko Hikasa

### Actually, I Am...

- [Himitsu o Choudai](https://youtu.be/HjXNi1oaSbM) · ARSMAGNA
- [Ienai Ienai](https://youtu.be/0yEgEAIf59M) · Hilcrhyme

### Adachi and Shimamura

- [Kimi no Tonari de](https://youtu.be/DXMKdtpYGwQ) · Akari Kito

### Aesthetica of a Rogue Hero

- [Ai no Sei de Nemurenai](https://youtu.be/GulAx414wDU) · Aki Misato

### After the Rain

- [Nostalgic Rainfall](https://youtu.be/9hECSMmjfzA) · CHiCO with HoneyWorks
- [Ref:rain](https://youtu.be/XF1Cblkt3Ic) · Aimer

### Aharen-san is Indecipherable

- [AHAREN HEART](https://youtu.be/fj9YdJdaacM) · Inori Minase
- [Hanarenai Kyori](https://youtu.be/heSr4QKtquk) · TrySail
- [Kyori-kan](https://youtu.be/UzHLKeQHYm8) · HaKoniwalily

### Aho-Girl

- [Odore! Kyuukyoku Tetsugaku](https://youtu.be/myWZc16YDfU) · Sumire Uesaka
- [Zenryoku☆Summer!](https://youtu.be/IvpJ2A54rso) · angela

### AIR

- [Tori no Uta](https://youtu.be/7mZlRSAUSsU) · Lia

### Ajin: Demi-Human

- [HOW CLOSE YOU ARE](https://youtu.be/zZ4V2E1PF8Y) · Mamoru Miyano
- [Yoru wa Nemureru kai?](https://youtu.be/Ca6u6YMnyWw) · flumpool

### Akame ga Kill

- [Liar Mask](https://youtu.be/hEvLtFnbF7c) · Rika Mayama
- [Skyreach](https://youtu.be/zLo27DtiP04) · Sora Amamiya

### Akame ga Kill!

- [Konna Sekai, Shiritakunakatta.](https://youtu.be/q6j5Z9FmkSs) · Miku Sawai
- [Tsukiakari](https://youtu.be/1PmGCW6AJBk) · Sora Amamiya

### Akashic Records of Bastard Magical Instructor

- [Blow out](https://youtu.be/4x7tKIiXrvk) · Konomi Suzuki

### Akebi's Sailor Uniform

- [Baton](https://youtu.be/dB-cLiYsRwY) · Manatsu Murakami
- [Hajimari no Setsuna](https://youtu.be/T9_Tzxe4VSs) · Roubai Gakuen Chuutoubu 1-nen 3-kumi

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

### Am I Actually the Strongest?

- [HimiCHU★Puri Love Magic](https://youtu.be/ivysihtbEqY) · Star★Shiμ'ne!!!

### Amagami SS

- [Anata shika Mienai](https://youtu.be/ti1XCHMeVPM) · Hiromi Konno
- [i Love](https://youtu.be/nmoeHYxTExQ) · azusa
- [Kimi no Mama de](https://youtu.be/VeV-9HaTlIA) · azusa
- [Koi wa Aserazu](https://youtu.be/AtSAlQEZ3Kw) · Ryoko Shintani
- [Koi wa Mizu-iro](https://youtu.be/_47eO5_ljCc) · Yukana
- [Nageki no Tenshi](https://youtu.be/2ipO3y_SK90) · Kaori Nazuka

### Amagi Brilliant Park

- [Elementario de Aimashou!](https://youtu.be/UuwrxuwuHBY) · BRILLIANT4
- [Extra Magic Hour](https://youtu.be/H8LZko3oZpo) · AKINO with bless4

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

### Anohana

- [Aoi Shiori](https://youtu.be/rhQBXoaTLx0) · Galileo Galilei
- [Circle Game](https://youtu.be/RoSSbIdGFKk) · Galileo Galilei
- [Dear Love](https://youtu.be/Lps4BaoJrcY) · REMEDIOS
- [secret base](https://youtu.be/B0GpxW8K0vY) · Ai Kayano

### Another

- [anamnesis](https://youtu.be/LsiDcpPScI4) · Annabel

### Anti-Magic Academy: The 35th Test Platoon

- [Calling my Twilight](https://youtu.be/yVXwCfwIFsw) · Kanako Ito
- [Embrace Blade](https://youtu.be/4OvraNSURdE) · Afilia Saga

### Ao-chan Can't Study!

- [WONDERFUL WONDER](https://youtu.be/4TT5Soav8O0) · EDOGA-SULLIVAN

### Aoashi

- [Blue Diary](https://youtu.be/qvsag27DC_0) · Rinne
- [Mu Shinpakusuu](https://youtu.be/2QVVO0LKWjo) · \[Alexandros\]
- [Presence](https://youtu.be/GZMq2HPHoj4) · Superfly

### Apothecary Diaries

- [Be a flower](https://youtu.be/voAu0YRWUNE) · Ryokuoushoku Shakai
- [Hyakkaryoran](https://youtu.be/0KdiViqaK5E) · Lilas Ikuta

### Apparently, Disillusioned Adventurers Will Save the World

- [Glorious World](https://youtu.be/OOSkTNHB6N8) · Shunichi Toki
- [Never Fear](https://youtu.be/MsKNLPqNO-4) · Mao Abe

### Arakawa Under the Bridge

- [Sakasama Bridge](https://youtu.be/yplIq30AAwY) · Suneohair
- [Venus to Jesus](https://youtu.be/jirLJ76W5mc) · Etsuko Yakushimaru

### Aria the Scarlet Ammo

- [Camellia no Hitomi](https://youtu.be/l5GHA-9Fkqs) · Aiko Nakano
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

### Armed Girl's Machiavellism

- [Shocking Blue](https://youtu.be/2e9KPOREsqE) · Miku Ito

### As a Reincarnated Aristocrat, I'll Use My Appraisal Skill to Rise in the World

- [Blue Days](https://youtu.be/yfAKTBEIqAQ) · TRUE
- [Finally](https://youtu.be/RfGHSp4oViI) · Kana Hanazawa

### Ascendance of a Bookworm

- [Ephemera o Atsumete](https://youtu.be/bltgm6ZSgzo) · Minori Suzuki
- [Kami-kazari no Tenshi](https://youtu.be/Niaz-7aFN1g) · Megumi Nakajima
- [Masshiro](https://youtu.be/f8aL4Nq7CIE) · Sumire Morohoshi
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
- [Spica](https://youtu.be/z5FzJTFMYzY) · Kaerinokai
- [Tsuki no Fune](https://youtu.be/fTACwX3HyDo) · Atarayo

### Assassins Pride

- [Share the light](https://youtu.be/oLCmyU-o3zw) · Run Girls, Run!

### Astra Lost in Space

- [star\*frost](https://youtu.be/5nh8-ZJL46Y) · nonoc

### Attack on Titan

- [Akatsuki no Requiem](https://youtu.be/KFETh_4GbcM) · Linked Horizon
- [Akuma no Ko](https://youtu.be/tdzsOODJiX8) · Ai Higuchi
- [Boku no Sensou](https://youtu.be/7ASDxYz3KyE) · Shinsei Kamattechan
- [Call your name \<Gv\>](https://youtu.be/glCgRS8eGhs) · Gemie
- [great escape](https://youtu.be/mWIaFbHG44s) · cinema staff
- [Guren no Yumiya](https://youtu.be/2B6nj38AdD0) · Linked Horizon
- [Itterasshai](https://youtu.be/sgQWCZWuTAs) · Ai Higuchi
- [Jiyuu no Tsubasa](https://youtu.be/W8UNLOOogU4) · Linked Horizon
- [Name of Love](https://youtu.be/XV0R-5GxyyU) · cinema staff
- [Nisen-nen... Moshiku wa... Niman-nen Go no Kimi e...](https://youtu.be/Dl2mFdZN6M0) · Linked Horizon
- [Red Swan](https://youtu.be/oYQmw6axrdQ) · YOSHIKI feat. HYDE
- [Saigo no Kyojin](https://youtu.be/HR7GlUqQrK4) · Linked Horizon
- [Seishun wa Hanabi no You ni](https://youtu.be/Ga90sLZfjMw) · Linked Horizon
- [Shinzou wo Sasageyo](https://youtu.be/8QPyFlJNmus) · Linked Horizon
- [Shougeki](https://youtu.be/Ccidm4djKaM) · Yuko Ando
- [Shoukei to Shikabane no Michi](https://youtu.be/czJHHta2vz8) · Linked Horizon
- [The Rumbling](https://youtu.be/qpHvj5pvvhg) · SiM
- [UNDER THE TREE](https://youtu.be/XODtqpgaox0) · SiM
- [Utsukushiki Zankoku na Sekai](https://youtu.be/BbTR1i2UrqM) · Yoko Hikasa
- [Yuugure no Tori](https://youtu.be/akKQ3N6Lk2I) · Shinsei Kamattechan

## B

### B: The Beginning

- [The Perfect World](https://youtu.be/MnG6KUfnhWk) · Marty Friedman feat. Jean-Ken Johnny, KenKen

### Backstabbed in a Backwater Dungeon

- [Hira yori Rai ya, Sarari ya Takaki](https://youtu.be/SmozH2HbNI8) · Tei
- [Shirogarasu](https://youtu.be/6DgXTP6Y59I) · Nowlu

### Baka & Test: Summon the Beasts

- [Perfect-area complete!](https://youtu.be/pdCm6dqLchg) · Natsuko Aso

### Bakemonogatari

- [Kimi no Shiranai Monogatari](https://youtu.be/0VpGoDp3FCE) · supercell
- [staple stable](https://youtu.be/CXDUXjsU5ao) · Kana Hanazawa

### Baki

- [BEASTFUL](https://youtu.be/Y2ybjPeibNQ) · GRANRODEO
- [RESOLVE](https://youtu.be/4636d06cZd0) · Azusa Tadokoro
- [The Gong of Knockout](https://youtu.be/uX5L3BwyY0w) · Fear, and Loathing in Las Vegas

### Bakuman.

- [Blue Bird](https://youtu.be/gUvTkN58a7A) · Kobukuro
- [Genjitsu to Iu Na no Kaibutsu to Tatakau Mono-tachi](https://youtu.be/30FIIDh1Gog) · Yuu Takahashi

### Banana Fish

- [found & lost](https://youtu.be/QTr_FEtGWl8) · Survive Said The Prophet
- [FREEDOM](https://youtu.be/nqbsRqWdj94) · BLUE ENCOUNT
- [RED](https://youtu.be/4-wbmzQUsZc) · Survive Said The Prophet

### Banished from the Hero's Party, I Decided to Live a Quiet Life in the Countryside

- [Iki o Suu Koko de Suu Ikiteku](https://youtu.be/d_pRzQkCf70) · Yui Nishio
- [Minna Onaji](https://youtu.be/CDTEc5jfYss) · JYOCHO

### Barakamon

- [Innocence](https://youtu.be/B2oNWLaj9Ss) · NoisyCell

### Battle Game in 5 Seconds

- [No Continue](https://youtu.be/p6oCpRbpozg) · Akari Kito

### Beast Tamer

- [Change The World](https://youtu.be/nDTkBxW5TAU) · MADKID
- [LOVE&MOON](https://youtu.be/ogoNafgZ93k) · Marika Kohno

### Beastars

- [Kaibutsu](https://youtu.be/k0g04t7ZeSw) · YOASOBI
- [Le zoo](https://youtu.be/vYALB4Awz0M) · YURiKA
- [Many Stories-epilogue-](https://youtu.be/q3RqX-LIWgI) · Chica
- [Marble](https://youtu.be/cZJPv6y4oUI) · YURiKA
- [Nemureru Honnou](https://youtu.be/xhSgrAEqd8k) · YURiKA
- [Tsuki ni Ukabu Monogatari](https://youtu.be/SiP3e1bD4F4) · YURiKA
- [Wild Side](https://youtu.be/u5heWZ9occg) · ALI
- [Yasashii Suisei](https://youtu.be/tVjvDBD80fo) · YOASOBI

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

### Belle

- [U](https://youtu.be/wyzpqC42bCk) · millennium parade × Kaho Nakamura

### Berserk

- [Ao no Genseki](https://youtu.be/2lmWxML7Nig) · EverdreaM
- [Jekyll & Hyde](https://youtu.be/KaZkcxebysI) · EverdreaM
- [Meimoku no Kanata](https://youtu.be/Omj0DUoWSEg) · yanaginagi
- [TELL ME WHY](https://youtu.be/UAszkm7I_Rg) · PENPALS
- [Waiting So Long](https://youtu.be/z9ZrOxkiCi4) · Silver Fins

### Beyond the Boundary

- [Daisy](https://youtu.be/P56L11l_7H0) · STEREO DIVE FOUNDATION

### Black Bullet

- [black bullet](https://youtu.be/5q8PJ-ldGoo) · fripSide
- [Tokohana](https://youtu.be/Ae-PcPGvQNQ) · yanaginagi
- [Wasurenai Tame ni](https://youtu.be/FF6znakfXLI) · yanaginagi

### Black Butler

- [Aoki Tsuki Michite](https://youtu.be/miG6XXbR1A4) · AKIRA
- [Bird](https://youtu.be/r-VTaD1SvtA) · Yuya Matsushita
- [ENAMEL](https://youtu.be/jD_J9W9c-50) · SID
- [Kagayaku Sora no Shijima ni wa](https://youtu.be/Ui9YLBHq490) · Kalafina
- [Lacrimosa](https://youtu.be/1E9OJfKyVZc) · Kalafina
- [SHIVER](https://youtu.be/jxOshe9ogm4) · the GazettE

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

### Black Lagoon

- [Red fraction](https://youtu.be/McVHrQVIhbA) · MELL

### Black Summoner

- [Wherever](https://youtu.be/H3AdtI3BN20) · Minori Suzuki
- [Wherever remix](https://youtu.be/fyRNGj4qLrU) · Minori Suzuki

### Black Torch

- [FREEZE ME UP](https://youtu.be/xbzntTpMzPM) · SiM
- [Groooovy](https://youtu.be/dmYz-6FqKPo) · I Don't Like Mondays.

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
- [Hitohira no Hanabira](https://youtu.be/GXHJDBl3vrQ) · Stereopony
- [Houki Boshi](https://youtu.be/rb0cTo_aVKA) · Younha
- [I-BULL](https://youtu.be/pvXTPiRjw5w) · jo0ji
- [Ichirin no Hana](https://youtu.be/_oqGqdJueXM) · HIGH and MIGHTY COLOR
- [Kansha.](https://youtu.be/5hxMWTR-_gM) · RSP
- [Kimi o Mamotte, Kimi o Aishite](https://youtu.be/PMSO0RUnkIw) · Sambomaster
- [Kotoba ni Sezutomo](https://youtu.be/3--cEm3Ueio) · SIX LOUNGE
- [Last Moment](https://youtu.be/pyiOWNMfIMw) · SPYAIR
- [LIFE](https://youtu.be/YtwjioLbw9M) · YUI
- [Life is Like a Boat](https://youtu.be/6B67YpRsmtw) · Rie Fu
- [Mad Surfer](https://youtu.be/JJuVtIQ2CKs) · Kenichi Asai
- [MASK](https://youtu.be/9akaGyO9dwY) · Aqua Timez
- [MONOCHROME](https://youtu.be/Ueawj0ST2jw) · suisoh
- [MOVIN!!](https://youtu.be/ekv9JmJaeH8) · Takacha
- [My Pace](https://youtu.be/k_27-d1Tm1M) · SunSet Swish
- [Number One - Bankai](https://youtu.be/7JEjQG4-tpU) · Shiro SAGISU featuring Hazel Fernandes
- [Orange](https://youtu.be/1fqRTXU6x_8) · Lil'B
- [Ranbu no Melody](https://youtu.be/MSG4p7rMyn4) · SID
- [Rasen -Acoustic Ver.-](https://youtu.be/CTdGQIeWQM0) · 9Lana
- [Re:pray](https://youtu.be/JGJSdgX1DtU) · Aimer
- [Rolling star](https://youtu.be/L1RG1YqWwuo) · YUI
- [Saihate](https://youtu.be/kyiXc2UQ79A) · SennaRin
- [Sakura Biyori](https://youtu.be/OooxmU5CA4g) · Mai Hoshimura
- [Sakurabito](https://youtu.be/09BMZwW4o8M) · SunSet Swish
- [Scar](https://youtu.be/pfcxDFn2uhM) · Tatsuya Kitani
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
- [Raion](https://youtu.be/4Fy6neJmX9s) · Jinn
- [SEASON'S CALL](https://youtu.be/9CPxQvJONgc) · HYDE
- [spiral](https://youtu.be/TLbwU1aNaNg) · DUSTZ
- [Step Up LOVE](https://youtu.be/u0Mb_EBA5m4) · DAOKO×Yasuyuki Okamura
- [Sugar Song to Bitter Step](https://youtu.be/mFNFmnYio90) · UNISON SQUARE GARDEN
- [This Love](https://youtu.be/ssLMMdXJh90) · Angela Aki
- [ViViD](https://youtu.be/AiiM5wpWmzk) · May'n

### Blue Box

- [Contrast](https://youtu.be/v9Y79jXKMkk) · TOMOO
- [Same Blue](https://youtu.be/hID1Wt1ByEQ) · Official HIGE DANdism
- [Saraba](https://youtu.be/AsVxRkqNbsw) · Macaroni Empitsu
- [Teenage Blue](https://youtu.be/PjuFk62s1N4) · Eve

### Blue Exorcist

- [CORE PRIDE](https://youtu.be/Avs-yTQ53cI) · UVERworld
- [In My World](https://youtu.be/j-5F1QjPAkI) · ROOKiEZ is PUNK'D
- [Itteki no Eikyou](https://youtu.be/UCVCyMOxdzM) · UVERworld
- [Kono Te de](https://youtu.be/l_Qzpw1ovWs) · Rin Akatsuki
- [Take off](https://youtu.be/tgFS8YcK5XY) · 2PM
- [Wired Life](https://youtu.be/mLOjfP1BdVQ) · Meisa Kuroki

### Blue Lock

- [Boujaku no Charisma](https://youtu.be/4KYaD6UdSgQ) · UNISON SQUARE GARDEN
- [Chaos ga Kiwamaru](https://youtu.be/ajyrFcteWMY) · UNISON SQUARE GARDEN
- [Judgement](https://youtu.be/97_7EoaIg0M) · ASH DA HERO
- [Numbness like a ginger](https://youtu.be/MPARAPubd9g) · UNISON SQUARE GARDEN
- [One](https://youtu.be/XSDpRWg1xp4) · Snow Man
- [WINNER](https://youtu.be/PZ_N9AKnebk) · Shugo Nakamura

### Blue Period

- [EVERBLUE](https://youtu.be/VGWAkXfG0Mk) · Omoinotake
- [Replica](https://youtu.be/cYtGrOJQoMg) · mol-74

### Blue Spring Ride

- [Blue](https://youtu.be/T6-rCHHgRDg) · Fujifabric
- [Sekai wa Koi ni Ochiteiru](https://youtu.be/PwzmIDwbpc8) · CHiCO with HoneyWorks

### Boarding School Juliet

- [Itsuka Sekai ga Kawaru made](https://youtu.be/EXh08B47Ejo) · Riho Iida
- [Love with You](https://youtu.be/rbHjHaEWR_k) · fripSide

### Bocchi the Rock

- [Distortion!!](https://youtu.be/5RSHNMkKGLs) · kessoku band
- [Guitar, Loneliness and Blue Planet](https://youtu.be/SDk1RA4g8CA) · kessoku band
- [Seishun Complex](https://youtu.be/7FDRQifEMUQ) · kessoku band

### Bocchi the Rock!

- [Karakara](https://youtu.be/IwHwv-lcxi4) · Kessoku Band
- [Korogaru Iwa, Kimi ni Asa ga Furu](https://youtu.be/E5O0mCrUdAM) · Kessoku Band
- [Nani ga Warui](https://youtu.be/BVvcQ4ge8Ow) · Kessoku Band

### BOFURI: I Don't Want to Get Hurt, so I'll Max Out My Defense.

- [Kono Tate ni, Kakuremasu.](https://youtu.be/VseSvbvxHh0) · Junjou no Afilia
- [Kyuukyoku Unbalance!](https://youtu.be/6izatLNDE8s) · Junjou no Afilia
- [Play the world](https://youtu.be/x6v7Di4QkfU) · Rico Sasaki
- [Step for Joy](https://youtu.be/zt4Z-zOnRj8) · FRAM

### Boogiepop and Others

- [shadowgraph](https://youtu.be/CsgFaOyilNU) · MYTH & ROID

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

### Bottom-Tier Character Tomozaki

- [Ayafuwa Asterisk](https://youtu.be/bgljf35jvUA) · DIALOGUE+
- [Ayafuwa Asterisk (for Aoi Hinami)](https://youtu.be/FbUH9f0YlMI) · Hisako Kanemoto
- [Ayafuwa Asterisk (for Minami Nanami)](https://youtu.be/dg9Fvn267v0) · Ikumi Hasegawa
- [Jinsei Easy?](https://youtu.be/0_ytFe0hVqI) · DIALOGUE+

### Brynhildr in the Darkness

- [Virtue and Vice](https://youtu.be/PFpYAt_d6YM) · Fear, and Loathing in Las Vegas

### Btooom!

- [Aozora](https://youtu.be/ADsBRGtQz-Q) · May'n
- [Exist](https://youtu.be/8A-vW5VJuLc) · nano
- [No pain, No game](https://youtu.be/H--aFiuOV4g) · nano

### Bubble

- [Bubble feat. Uta](https://youtu.be/tkvm2up21vI) · Eve feat. riria.
- [Jaa ne, Mata ne.](https://youtu.be/nemEFeoSnd8) · riria.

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

### By the Grace of the Gods

- [BLUE ROSE knows](https://youtu.be/Oog5FXXjHvc) · MindaRyn
- [Yasashii Sekai](https://youtu.be/NQCuqq5SJ5k) · Azusa Tadokoro

## C

### C: Control

- [Matryoshka](https://youtu.be/snbDIq9wDQc) · NICO Touches the Walls
- [RPG](https://youtu.be/bwyFYXeF-AM) · School Food Punishment

### Call of the Night

- [Daten](https://youtu.be/SpgK_2j-h0I) · Creepy Nuts
- [Mirage](https://youtu.be/jH5bSmaXwzE) · Creepy Nuts
- [Nemure](https://youtu.be/5A6CClKu7QQ) · Creepy Nuts
- [Yofukashi no Uta](https://youtu.be/zArhnXbh3Yc) · Creepy Nuts

### Campfire Cooking in Another World with My Absurd Skill

- [Happy-go-Journey](https://youtu.be/WA7B37B3m7U) · Yuma Uchida
- [Zeitaku na Saji](https://youtu.be/KeJ4sIFqetU) · Van de Shop

### Campione!

- [Raise](https://youtu.be/bYk6jmMkRaE) · Yui Ogura

### Can a Boy-Girl Friendship Survive?

- [Dear my Soleil](https://youtu.be/9BK-eCenmHg) · Hina Tachibana
- [Shitsumon, Koi tte Nan Deshou ka?](https://youtu.be/aAWxfpOQrUM) · HoneyWorks feat. HaKoniwalily

### Cardcaptor Sakura

- [Catch You Catch Me](https://youtu.be/6gpcPYDkPdg) · GUMI
- [FRUITS CANDY](https://youtu.be/WnfJZuxZH7w) · Megumi Kojima
- [Groovy!](https://youtu.be/mOgGGSMVvTA) · Kohmi Hirose
- [Honey](https://youtu.be/8mfopTeGSJU) · chihiro
- [Platinum](https://youtu.be/AzPWGoHvJsM) · Maaya Sakamoto
- [Tobira o Akete](https://youtu.be/F816uhjqgvU) · ANZA

### Carole & Tuesday

- [Endless](https://youtu.be/3U1tgcfb47U) · Alisa
- [Hold Me Now](https://youtu.be/sUs8KcN4ow0) · Nai Br.XX&Celeina Ann
- [Kiss Me](https://youtu.be/3FX-0Z9pdgw) · Nai Br.XX&Celeina Ann
- [Not Afraid](https://youtu.be/RH3qySD0pjM) · Alisa
- [Polly Jean](https://youtu.be/JN4aleFWctQ) · Nai Br.XX&Celeina Ann
- [The Tower](https://youtu.be/ND8_6NSkXCY) · Alisa

### Castle in the Sky

- [Kimi o Nosete](https://youtu.be/Z6DZP3fwVmg) · Azumi Inoue

### Cautious Hero: The Hero Is Overpowered But Overly Cautious

- [TIT FOR TAT](https://youtu.be/_F-AIS-f5xQ) · MYTH & ROID

### Cells at Work!

- [CheerS](https://youtu.be/rsC4optmKAo) · ClariS
- [Mission! Ken・Kou・Dai・Ichi](https://youtu.be/GqCmiERw3Lw) · Kana Hanazawa, Tomoaki Maeno, Daisuke Ono, Kikuko Inoue

### Cells at Work!!

- [Fight!!](https://youtu.be/Di16Zre17FM) · ClariS
- [Ue o Muite Hakobou](https://youtu.be/-MVg4qotfl0) · POLYSICS with Junya Enoki & Yoko Hikasa

### Chaika: The Coffin Princess

- [DARAKENA](https://youtu.be/j8X8apevy68) · Iori Nomizu

### Chained Soldier

- [CHA∞IN](https://youtu.be/mNoPUOGbJR0) · Maaya Uchida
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

### Charlotte

- [Bravely You](https://youtu.be/oDdysk3bDdw) · Lia
- [Kimi no Moji](https://youtu.be/aDBqNTpHYsM) · Anri Kumaki
- [Yake Ochinai Tsubasa](https://youtu.be/2kBD6ZueXNo) · Aoi Tada

### Chihayafuru

- [Soshite Ima](https://youtu.be/JufjJ4fH6yE) · Asami Seto
- [YOUTHFUL](https://youtu.be/_uA6gdKjxw4) · 99RadioService
- [YOUTHFUL ~from Studio Yamato~](https://youtu.be/0ObVQcGUXP0) · 99RadioService

### Children of the Whales

- [Hashitairo](https://youtu.be/-_kDNzfN9Xg) · rionos

### Chillin' in Another World with Level 2 Super Cheat Powers

- [Utopia Gaku Gairon](https://youtu.be/zYuz9umHgxA) · DIALOGUE+

### Chillin' in My 30s After Getting Fired from the Demon King's Army

- [CHANGEMAKER](https://youtu.be/D2-vj_ZVhbk) · Hinano
- [Dear Doze Days](https://youtu.be/q9jyaGsj2GE) · Akari Kito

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

### Citrus

- [Azalea](https://youtu.be/RrHQViFGwd0) · nano.RIPE
- [Dear Teardrop](https://youtu.be/W5JeaUkUbO4) · Mia REGINA

### Clannad

- [Ana](https://youtu.be/mf1ECJeQrDo) · Lia
- [Dango Daikazoku](https://youtu.be/NweUS90PRLQ) · Chata
- [Toki o Kizamu Uta](https://youtu.be/-AYDR7S0SCE) · Lia
- [TORCH](https://youtu.be/ZlRn71T9bDI) · Lia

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

### Claymore

- [Raison d'etre](https://youtu.be/hDdAycoH3yU) · NIGHTMARE

### Clevatess

- [Destiny](https://youtu.be/j8OlDiUTvsg) · Ellie Goulding
- [Ruler](https://youtu.be/uQEGKnAuWTA) · Mayu Maeshima

### Code:Breaker

- [DARK SHAME](https://youtu.be/m9Cy-wp_VkE) · GRANRODEO
- [Shiroi Karasu](https://youtu.be/8fLtIKLuJg8) · Kenichi Suzumura

### Code Geass

- [COLORS](https://youtu.be/GrIEGraOuSQ) · FLOW
- [Daydream Believer](https://youtu.be/zGlAyzdR-Is) · FLOW×ORANGE RANGE
- [DICE](https://youtu.be/VlyL370LYT8) · FLOW
- [Face2](https://youtu.be/PDiGcWh5lOE) · Lozareena
- [Hitomi no Tsubasa](https://youtu.be/Ci7BQB72Clc) · access
- [Kaidoku Funou](https://youtu.be/koX7Bua4WZs) · Jinn
- [Kono Sekai de](https://youtu.be/WQUg2u_Hxpg) · Leo Ieiri
- [Mosaic Kakera](https://youtu.be/_tITiKEaclQ) · SunSet Swish
- [Mushoku Toumei](https://youtu.be/UdBMJVDnyX0) · Yutaro Yamashita
- [O2](https://youtu.be/ZFCjEazt7S8) · ORANGE RANGE
- [Revive](https://youtu.be/MIpcIB9ZEJc) · UNIONE
- [SAKURA BURST](https://youtu.be/rdryKml2YXI) · Cö shu Nie
- [Shiawase Neiro](https://youtu.be/-tlE9BbWxsE) · ORANGE RANGE
- [Waga Routashi Aku no Hana](https://youtu.be/52MyfphGa5M) · ALI PROJECT
- [will-ill](https://youtu.be/WkIpCKfOO8A) · TK from Ling tosite sigure
- [WORLD END](https://youtu.be/g9MbO7FIJ6o) · FLOW
- [Yuukyou Seishunka](https://youtu.be/FtGL1UJ2PM8) · ALI PROJECT

### Combatants Will Be Dispatched!

- [Home Sweet Home](https://youtu.be/DneQXbE1zZs) · Miyu Tomita, Sayaka Kikuchi, Natsumi Murakami, Minami Takahashi
- [No.6](https://youtu.be/u0xYNBJDuA0) · Miku Ito

### Corpse Party: Tortured Souls - Bougyakusareta Tamashii no Jukyou

- [Hoshikuzu no Ring](https://youtu.be/rlER1udgji4) · Asami Imai
- [Hotarubi](https://youtu.be/kCyy4WTR1p8) · Yumi Hara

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
- [Pride of Tomorrow](https://youtu.be/cFXFT4bs7KI) · JUNE
- [regret](https://youtu.be/Fks_AF-rPkU) · Mai Hoshimura
- [SNOW KISS](https://youtu.be/OTnYN_xvCeo) · NIRGILIS
- [Wish](https://youtu.be/1U_Fsq-4GuM) · Sowelu
- [Yume no Tsuzuki e](https://youtu.be/pTRtuYtUd_w) · surface

### Daemons of the Shadow Realm

- [back shot](https://youtu.be/6e7VipWSoQc) · Masanori Otoda
- [Kujaku](https://youtu.be/9TeqoL2TuoA) · Kei Sugawara
- [Tobou yo](https://youtu.be/qoasWl0lpsQ) · yama
- [Tobu Toki](https://youtu.be/LVCwdZoUFQ8) · Vaundy

### Dagashi Kashi

- [Checkmate!?](https://youtu.be/o0iHkFlSWvM) · MICHI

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

### Danganronpa The Animation

- [Zetsubousei: Hero Chiryouyaku](https://youtu.be/YHf18qwkZmI) · Suzumu feat. Soraru

### Dark Gathering

- [Hai-iro](https://youtu.be/St1t4VYxGpM) · Kana Hanazawa
- [Intaglio](https://youtu.be/iALRv9llObs) · Kana Hanazawa

### Darker than Black

- [Dreams](https://youtu.be/b6CVXxpSl84) · HIGH and MIGHTY COLOR
- [HOWLING](https://youtu.be/jJaW8NUdUUc) · abingdon boys school
- [Kakusei Heroism ~THE HERO WITHOUT A "NAME"~](https://youtu.be/KvQ8Z3oG3vg) · An Cafe
- [Tsukiakari](https://youtu.be/xdY-nijUawg) · Rie fu

### Darling in the FranXX

- [KISS OF DEATH (Produced by HYDE)](https://youtu.be/N0ixzrZe--0) · Mika Nakashima

### Darwin's Game

- [Alive](https://youtu.be/qx0jpELS3g8) · Mashiro Ayano
- [CHAIN](https://youtu.be/OYzhgqVAdeY) · ASCA

### Date A Live

- [Date A Live](https://youtu.be/Vz_BqxcdHMM) · sweet ARMS
- [Day to Story](https://youtu.be/AG5GlsyNkaw) · Kaori Sadohara
- [Hatsukoi Winding Road](https://youtu.be/7ViBqnDwXrA) · Kayoko Tsumita, Risako Murai, Midori Tsukimiya
- [I swear](https://youtu.be/g9biTrDIHNs) · sweet ARMS
- [Last Promise](https://youtu.be/v7IVypdqrKo) · Erii Yamazaki
- [My Treasure](https://youtu.be/QfRrvC7vLaU) · Minori Chihara
- [OveR](https://youtu.be/K7MEVWku24A) · Miyu Tomita
- [S.O.S.](https://youtu.be/FWK0U9eTY5c) · sweet ARMS
- [SAVE MY HEART](https://youtu.be/d6Fl-e15sOQ) · Iori Nomizu
- [SAVE THE WORLD](https://youtu.be/CMfm4ahB4gw) · Iori Nomizu
- [Strawberry Rain](https://youtu.be/z3axRcdd6vw) · Iori Nomizu
- [Trust in you](https://youtu.be/-J53vFGqffA) · sweet ARMS

### Days with My Stepsister

- [Suisou no Buranko](https://youtu.be/A0gjrjJNC4A) · Kitri
- [Tenshi-tachi no Uta](https://youtu.be/33BHjJvXAa8) · fhána

### Dead Mount Death Play

- [Iolite](https://youtu.be/MIjnwp82la4) · Inori Minase
- [Nero](https://youtu.be/wjlIt2r8T6Y) · Sou

### Deadman Wonderland

- [One Reason](https://youtu.be/n9XNZ6eS4-A) · DWB feat. fade
- [SHINY SHINY](https://youtu.be/44F_pl-JUtg) · DWB feat. NIRGILIS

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

### Demon King Daimao

- [Everyday sunshine line!](https://youtu.be/KqN0DnGGhBA) · Natsuko Aso
- [REALOVE:REALIFE](https://youtu.be/jex2LJOMwOQ) · Sphere

### Demon Lord, Retry!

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

### Detective Conan

- [7 DAYS](https://youtu.be/YRN0JXKYRqw) · Rainy.
- [Ai no FIRE](https://youtu.be/zI-6Tr5R6p4) · Leon Niihama
- [...and Rescue Me](https://youtu.be/W1HjxMl8iMk) · Rainy.
- [But No Love](https://youtu.be/6R5cG39yTU4) · Rainy.
- [Fun! Fun! Fun!](https://youtu.be/PH-Wd6BsRsY) · Leon Niihama
- [Kimi ga Inai Natsu](https://youtu.be/i65uoTtwJWw) · DEEN
- [Poker Face](https://youtu.be/g71N5ViefSQ) · amyuri
- [RAISE INSIGHT](https://youtu.be/55RQazGvID4) · WANDS
- [Reboot](https://youtu.be/2udAUagkcDs) · Airi Miyakawa
- [Sissy Sky](https://youtu.be/VStv6VyW1CI) · Airi Miyakawa
- [Sukoshi Zutsu Sukoshi Zutsu](https://youtu.be/W3ONA67Faec) · SARD UNDERGROUND
- [TRUTH](https://youtu.be/Fdjzl8hJg_s) · TWO-MIX

### Devils' Line

- [Eclipse](https://youtu.be/I5PssALeFr8) · Shouta Aoi
- [Sotto Tokete Yuku You ni](https://youtu.be/m2Czbacx9Uk) · Mamoru Miyano

### Digimon Adventure

- [Limitless Dreams](https://youtu.be/eyCEThDcE_I) · Ayumi Miyazaki・Takayoshi Tanimoto
- [SHAKARIKI!!](https://youtu.be/G8aZvodNQ6s) · Ayumi Miyazaki・Takayoshi Tanimoto

### Do You Love Your Mom and Her Two-Hit Multi-Target Attacks?

- [Iya yo Iya yo mo Suki no Uchi!](https://youtu.be/7oqJ1VL4kS4) · Spira Spica

### Domestic Girlfriend

- [Always](https://youtu.be/GBMuovsHDi8) · Alisa Takigawa
- [Kawaki o Ameku](https://youtu.be/gxp3R7l1iSk) · Minami
- [Wagamama](https://youtu.be/Oa-K8QYAFrg) · Alisa Takigawa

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
- [Dragon Soul](https://youtu.be/bdU0J4_TCLQ) · Takayoshi Tanimoto (Dragon Soul)
- [Forever Dreaming](https://youtu.be/e7a6o2L6rMw) · Czecho No Republic
- [Haruka](https://youtu.be/abn4S9AMCOc) · LACCO TOWER
- [HERO ~Kibou no Uta~](https://youtu.be/3y-BWmaLMsU) · FLOW
- [Hitori ja Nai](https://youtu.be/-8G8nIcMuKg) · DEEN
- [LAGRIMA](https://youtu.be/VUecmKC_rcM) · ONEPIXCEL
- [Romantic Ageru yo](https://youtu.be/7p-jT0WjByQ) · Ushio Hashimoto
- [Starring Star](https://youtu.be/7Zq5zZRykHg) · KEYTALK
- [Usubeni](https://youtu.be/lgi2Nfr0UlM) · LACCO TOWER
- [We Gotta Power](https://youtu.be/sUtmqZ634qY) · Hironobu Kageyama
- [Yeah! Break! Care! Break!](https://youtu.be/-ibZ3SaSIJ0) · Takayoshi Tanimoto (Dragon Soul)

### Drifters

- [Gospel Of The Throttle Kyouhon REMIX ver.](https://youtu.be/vdeMuSLbE7s) · Minutes Til Midnight
- [VERMILLION](https://youtu.be/yphVXeoGy8I) · Maon Kurosaki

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

### Dusk Maiden of Amnesia

- [CHOIR JAIL](https://youtu.be/lyDAsYdNtt0) · Konomi Suzuki

## E

### Eden of the East

- [FALLING DOWN](https://youtu.be/yipLbVPL8Wg) · OASIS
- [futuristic imagination](https://youtu.be/OYmkMP75P_A) · school food punishment

### Edens Zero

- [Bouken no VLOG](https://youtu.be/yfe5vbwhMlM) · CHiCO with HoneyWorks
- [Eden through the rough](https://youtu.be/VgNxgchzV0A) · Takanori Nishikawa
- [Sekai no Himitsu](https://youtu.be/Hp4p98IeG8M) · Sayuri

### Elfen Lied

- [be your girl](https://youtu.be/0b1Oqbyq2_Q) · Chieko Kawabe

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
- [Kyou no Hi wa Sayounara](https://youtu.be/COw1pRQrTOo) · Megumi Hayashibara with Special Kids
- [One Last Kiss](https://youtu.be/GYeOVn0PhSk) · Hikaru Utada
- [Tsubasa o Kudasai](https://youtu.be/PLAHsB7EJpA) · Megumi Hayashibara with Special Kids
- [You are the only one](https://youtu.be/8QyioMu3jvg) · Kotono Mitsuishi

## F

### Failure Frame: I Became the Strongest and Annihilated Everything With Low-Level Spells

- [Hazure](https://youtu.be/XI7AqZ7VMt8) · Chogakusei

### Fairy Tail

- [Ashita o Narase](https://youtu.be/COhKiPzij78) · SHISHIDO KAVKA
- [Believe in Myself](https://youtu.be/x2i_fsR0Lb8) · EDGE of LIFE
- [Boys Be Ambitious!!](https://youtu.be/pIvpO4i0kbQ) · Hi-Fi CAMP
- [BREAK OUT](https://youtu.be/gRBMrT2Ob2k) · V6
- [Break through](https://youtu.be/417W6s7Hl3M) · GOING UNDER GROUND
- [Don't let me down](https://youtu.be/ckquRX5AbYw) · Mariya Nishiuchi
- [Don't think. Feel !!!](https://youtu.be/Jj40LOZyFRo) · Idoling!!!
- [DOWN BY LAW](https://youtu.be/QHHCb_EEqgw) · THE RAMPAGE from EXILE TRIBE
- [Egao no Mahou](https://youtu.be/MAlYO3kydRQ) · MAGIC PARTY
- [Endless Harmony](https://youtu.be/d6phBfKgyes) · Beverly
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
- [STRIKE BACK](https://youtu.be/843CY72yGBw) · BACK-ON
- [Tenohira](https://youtu.be/IwxKUcUoMKI) · HERO
- [The Rock City Boy](https://youtu.be/xxE0blTkhxI) · JAMIL
- [Tsuioku Merry-Go-Round](https://youtu.be/w4X8cYeakPM) · onelifecrew
- [YELL~Kagayaku Tame no Mono~](https://youtu.be/PNbqEGwaehE) · Sata Andagi

### Farming Life in Another World

- [Feel the winds](https://youtu.be/upRt9_dvixQ) · Hizuki Yui
- [Flower Ring](https://youtu.be/0Fk7ca1eSvc) · Shino Shimoji & Aya Suzaki

### Fate/Apocrypha

- [ASH](https://youtu.be/GhSf0HQ-XvA) · LiSA
- [Désir](https://youtu.be/G3p5vN-Hsj4) · GARNiDELiA
- [Eiyuu Unmei no Uta](https://youtu.be/XZa9bPs9UYs) · EGOIST
- [KOE](https://youtu.be/qUD-gBP5RX8) · ASCA

### Fate/Grand Order Absolute Demonic Front: Babylonia

- [Hoshi ga Furu Yume](https://youtu.be/iIpkOs1ZA6I) · Eir Aoi
- [Phantom Joke](https://youtu.be/TM2RHzXONCI) · UNISON SQUARE GARDEN
- [Prover](https://youtu.be/_5UcnQueFaE) · milet
- [Tell me](https://youtu.be/Ge_YTVsefO8) · milet

### Fate/Grand Order: First Order

- [Shikisai](https://youtu.be/YqgculuTh2I) · Maaya Sakamoto

### Fate/kaleid liner Prisma☆Illya

- [Prism Sympathy](https://youtu.be/UinfsTMOGW0) · StylipS
- [starlog](https://youtu.be/CGz2I_5ikI4) · ChouCho
- [Tsunagu Kizuna Tsutsumu Kodoku](https://youtu.be/L2wEPkBOj1Y) · StylipS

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
- [veil](https://youtu.be/xj-4fxPo2JQ) · Keina Suda

### Fireworks

- [Forever Friends](https://youtu.be/kph4V--WCBY) · DAOKO
- [Uchiage Hanabi](https://youtu.be/KKP-mgYhjjY) · DAOKO x Kenshi Yonezu
- [Uchiage Hanabi](https://youtu.be/yuTesDwv6uA) · DAOKO×Kenshi Yonezu

### Flavors of Youth

- [WALK](https://youtu.be/xZMFEcHg-08) · VK Blanka

### FLCL

- [Ride on shooting star](https://youtu.be/9cC8Q8RAEso) · the pillows

### Flip Flappers

- [find the wind](https://youtu.be/C3cvqZNWB9w) · ZAQ
- [Serendipity](https://youtu.be/Q-nVG75XPN0) · ZAQ

### Flying Witch

- [Shanranran](https://youtu.be/m7mpydGGxJ8) · miwa feat.96neko

### Food Wars! Shokugeki no Soma

- [Rising Rainbow](https://youtu.be/8XAXdlrKTRE) · Misokkasu
- [Spice](https://youtu.be/kCv3LcmD8e0) · Tokyo Karan Koron

### Food Wars! The Fifth Plate

- [Crossing Road](https://youtu.be/tdsl57qreHg) · Mai Fuchigami
- [Last Chapter](https://youtu.be/-KgXyZGQ1Ho) · nano.RIPE

### Food Wars! The Fourth Plate

- [Chronos](https://youtu.be/eyRf1mR9kws) · STEREO DIVE FOUNDATION
- [Emblem](https://youtu.be/0VVIfT7saY8) · nano.RIPE

### Food Wars! The Second Plate

- [ROUGH DIAMONDS](https://youtu.be/FRDZdHupDvM) · SCREEN mode
- [Snow Drop](https://youtu.be/crslA5StNHs) · nano.RIPE

### Food Wars! The Third Plate

- [Atria](https://youtu.be/fw6blHWyAUo) · Fo'xTails
- [BRAVER](https://youtu.be/WHBFpKQVSOg) · ZAQ
- [Kyokyo Jitsujitsu](https://youtu.be/hV5RhRMHqQI) · nano.RIPE
- [Symbol](https://youtu.be/y3xJbilbhR8) · Luck Life

### Free! Eternal Summer

- [Dried Up Youthful Fame](https://youtu.be/hFBQfMFaTvQ) · OLDCODEX
- [FUTURE FISH](https://youtu.be/tjSxz8U8_R8) · STYLE FIVE

### Free!: Iwatobi Swim Club

- [EVER BLUE](https://youtu.be/nhf3yFffHso) · STYLE FIVE
- [Rage on](https://youtu.be/phnPPJe00nk) · OLDCODEX
- [SPLASH FREE](https://youtu.be/JcBqTp0icE0) · STYLE FIVE

### Frieren

- [Anytime Anywhere](https://youtu.be/OqQAFmkrzew) · milet
- [bliss](https://youtu.be/xqAJprQyTRU) · milet
- [晴る](https://youtu.be/PXkHAlskFAM) · Yorushika
- [lulu.](https://youtu.be/_fqWx6sy9K4) · Mrs. GREEN APPLE
- [The Story of Us](https://youtu.be/eDpiKwdf-wQ) · milet
- [Trace](https://youtu.be/zndGiDC2aTQ) · milet
- [Yuusha](https://youtu.be/M4-XU0a2hf0) · YOASOBI

### From Old Country Bumpkin to Master Swordsman

- [Alright!!!](https://youtu.be/234SJr_w76Y) · FLOW
- [HEROES](https://youtu.be/2VMu-PYdjtE) · Takanori Nishikawa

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
- [One Step Closer](https://youtu.be/IYpwAaI8IVk) · INTERSECTION
- [Pleasure](https://youtu.be/FnTrR-V47CQ) · WARPs UP
- [Prism](https://youtu.be/FvdL0XQrlzk) · AmPm feat. Miyuna

### Full Dive: This Ultimate Next-Gen Full Dive RPG Is Even Shittier than Real Life!

- [ANSWER](https://youtu.be/eHdWwEGaEw0) · Mayu Maeshima

### Full Metal Panic!

- [Karenai Hana](https://youtu.be/HKOy3b5ZSVQ) · Mikuni Shimokawa
- [tomorrow](https://youtu.be/3O34JnA_C_4) · Mikuni Shimokawa

### Fullmetal Alchemist

- [Again](https://youtu.be/0NJCpJZ19n8) · YUI
- [Hologram](https://youtu.be/o71vyLnNtBo) · NICO Touches the Walls
- [I Will](https://youtu.be/vxokhP6NmqI) · Sowelu
- [Kesenai Tsumi](https://youtu.be/8y6IglGWAjY) · Nana Kitade
- [LET IT OUT](https://youtu.be/D1Cx8Zr3tfg) · Miho Fukuhara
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

## G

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

### Gargantia on the Verdurous Planet

- [Sora to Kimi no Message](https://youtu.be/sefCtCaXS0A) · ChouCho

### Gate

- [GATE II~Sekai o Koete~](https://youtu.be/zvx76J2x3DM) · KISIDA KYODAN & THE AKEBOSI ROCKETS
- [GATE~Sore wa Akatsuki no You ni~](https://youtu.be/JX5vgvcQLQk) · KISIDA KYODAN & THE AKEBOSI ROCKETS

### Gekijouban Jujutsu Kaisen 0

- [Greatest Strength](https://youtu.be/fyRaPGJJLwc) · Toft Willingham, Chez, Jessica Gelinas
- [The Real You](https://youtu.be/EBTqkqPCtbs) · Toft Willingham

### Gekijouban Spy × Family: Code: White

- [Hikari no Ato](https://youtu.be/0izDjaaBa-A) · Gen Hoshino
- [SOULSOUP](https://youtu.be/7PIgSFJWM6s) · Official HIGE DANdism

### Ghost in the Shell: Stand Alone Complex

- [GET9](https://youtu.be/V4XN_C3bXd8) · jillmax
- [I do](https://youtu.be/YskAjKsA7GA) · Ilaria Graziano
- [lithium flower](https://youtu.be/Wolcpa9s6NU) · Scott Matthew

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

- [SILVER](https://youtu.be/gd90Ipw6HGw) · RIZE

### Gintama°

- [Acchi Muite](https://youtu.be/NjdfjjvY_yM) · Swimy
- [Beautiful Days](https://youtu.be/TiBq9onTh2I) · OKAMOTO'S
- [DAY×DAY](https://youtu.be/RzgLJ1jgL1k) · BLUE ENCOUNT
- [DESTINY](https://youtu.be/XGqT9OgWOTo) · NEGOTO
- [Glorious Days](https://youtu.be/WEoZSH_gp20) · THREE LIGHTS DOWN KINGS
- [KNOW KNOW KNOW](https://youtu.be/k1Ey101ysL0) · DOES
- [Pride Kakumei](https://youtu.be/NLVVF2Op9Zc) · CHiCO with HoneyWorks
- [Saigo made II](https://youtu.be/0SOpTpBf4TY) · Aqua Timez

### Girlfriend, Girlfriend

- [Fuzaketenai ze](https://youtu.be/b0LaC4hRT8I) · Necry Talkie
- [Pinky Hook](https://youtu.be/E_vA4suRt90) · Momo Asakura

### Girls Band Cry

- [Dare ni mo Narenai Watashi dakara](https://youtu.be/dJottC7FmYc) · TOGENASHI TOGEARI
- [Zattou, Bokura no Machi](https://youtu.be/MSmfAa_oSqE) · TOGENASHI TOGEARI

### Girls und Panzer

- [DreamRiser](https://youtu.be/qnMXrDLxdUw) · ChouCho
- [Enter Enter MISSION!](https://youtu.be/y3XtKIuOSf8) · Ankou Team

### Given

- [Bokura dake no Shudaika](https://youtu.be/s08iRoC_x_U) · Centimillimental
- [Fuyu no Hanashi](https://youtu.be/AYT7OtS4p74) · Centimillimental
- [Kizuato](https://youtu.be/lJkz39pDi0g) · Centimillimental
- [Marutsuke](https://youtu.be/ZzOuunm6Vow) · Given
- [Yoru ga Akeru](https://youtu.be/_UE3NNYOAxs) · Given

### Gleipnir

- [Altern-ate-](https://youtu.be/bRP2cd9zgX0) · H-el-ical//
- [Ame to Taieki to Nioi](https://youtu.be/HrkFQAQyFGc) · Mili

### Go! Go! Loser Ranger!

- [Seikai wa Iranai](https://youtu.be/q4OOOfD--kM) · Akari Nanao

### Goblin Slayer

- [Gin no Kisei](https://youtu.be/EKiNTg-M9XE) · Soraru
- [Kasumi no Mukou e](https://youtu.be/64E8PogFwuc) · Yuki Nakashima
- [Rightfully](https://youtu.be/p9kRn52_nrc) · Mili
- [Static](https://youtu.be/ha4-_8xrWhU) · Mili
- [Within](https://youtu.be/urJ8Cntv8PQ) · Mili

### God Eater

- [Feed A](https://youtu.be/l9csuIWfZYE) · OLDCODEX

### Golden Boy

- [STUDY A GO!! GO!!](https://youtu.be/mKD5Ib_5XIA) · Golden Girls

### Golden Kamuy

- [Reimei](https://youtu.be/fJqjPyHKsZI) · Sayuri×MY FIRST STORY
- [Tokeidai no Kane](https://youtu.be/lzRumY3MtnQ) · eastern youth
- [Winding Road](https://youtu.be/VbAal3Rp27Q) · MAN WITH A MISSION

### Golden Time

- [Golden Time](https://youtu.be/sJuwHqm0xoc) · Yui Horie
- [Haneikyuu-teki ni Aishite yo♡](https://youtu.be/tHkhzEcb_sU) · Yui Horie
- [Sweet&Sweet CHERRY](https://youtu.be/_94nwPhPN9w) · Yui Horie
- [The♡World's♡End](https://youtu.be/gYIWQN1rIeA) · Yui Horie

### Gosick

- [Resuscitated Hope](https://youtu.be/afe7bEF9tdg) · Lisa Komine

### Grand Blue Dreaming

- [Grand Blue](https://youtu.be/yGqhuP4SMaE) · Shonan no Kaze
- [Hadaka de Dotsukiai](https://youtu.be/znI3ld4OJco) · SEAMO feat. May'n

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
- [The Everlasting Guilty Crown](https://youtu.be/-p0IjnBhG10) · EGOIST

### Gundam Unicorn

- [StarRingChild](https://youtu.be/pzwkfKqBhhM) · Aimer

### Gundam Witch from Mercury

- [slash](https://youtu.be/L6kuyouYMHA) · yama
- [The Blessing](https://youtu.be/7QrZUhiTK8s) · YOASOBI

### Gurren Lagann

- [happily ever after](https://youtu.be/Kq_plVrBPx4) · Shoko Nakagawa
- [Minna no Peace](https://youtu.be/lN7-Z0PQO28) · Afromania
- [Sorairo Days](https://youtu.be/svO1L1uIxjM) · Shoko Nakagawa
- [UNDERGROUND](https://youtu.be/MlNpe2FxJXw) · HIGH VOLTAGE

### Gushing Over Magical Girls

- [My dream girls](https://youtu.be/sqfH-pkoPA0) · NACHERRY

## H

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
- [Kessen Spirit](https://youtu.be/AyXwQ3bZZ7c) · CHiCO with HoneyWorks
- [LEO](https://youtu.be/mJwsbGpYYcA) · tacica
- [Mashi Mashi](https://youtu.be/MxYdEpvMdmk) · NICO Touches the Walls
- [One Day](https://youtu.be/NoV8XEOjmTM) · SPYAIR
- [Toppakou](https://youtu.be/ylaAXMpXh5g) · SUPER BEAVER

### Hajime no Ippo

- [Under Star](https://youtu.be/gKKki0QYP70) · SHOCKING LEMON

### Hanamonogatari

- [shirushi](https://youtu.be/Gj7NYQb9njs) · Marina Kawano

### Hanasaku Iroha: Blossoms for Tomorrow

- [Hana no Iro](https://youtu.be/aG1t-MvjUD4) · nano.RIPE
- [Hanasaku Iroha](https://youtu.be/TZS-pLgW37Q) · clammbon
- [Hazy](https://youtu.be/XdczBzp9rDc) · Sphere
- [High Leap](https://youtu.be/JlobBntwK68) · nano.RIPE
- [Omokage Warp](https://youtu.be/byfzJFossuo) · nano.RIPE
- [Tsukikage to Buranko](https://youtu.be/uVgT1yzaoOM) · nano.RIPE

### Handa-kun

- [The LiBERTY](https://youtu.be/Wa7XhKLHv9w) · Fo'xTails

### Handyman Saitou in Another World

- [Hidamari no Saido](https://youtu.be/av63OvhtmJ4) · konoco
- [kaleidoscope](https://youtu.be/Fi58ZjcEN78) · Teary Planet

### Happy Sugar Life

- [Canaria](https://youtu.be/1WOQ6ggJuAg) · ReoNa
- [One Room Sugar Life](https://youtu.be/6UGho1UN8J4) · Akari Nanao
- [SWEET HURT](https://youtu.be/tkBpACQBIdI) · ReoNa

### Haven't You Heard? I'm Sakamoto

- [Nakushita Hibi ni Sayonara](https://youtu.be/fzhXjsrhuKs) · Suneohair

### Heaven's Lost Property

- [Yuke! Yuke! Kawaguchi Hiroshi](https://youtu.be/DDg35UIDlto) · Tatsuo Kamon

### Heavenly Delusion

- [Dare mo Kare mo Doko mo Nani mo Shiranai](https://youtu.be/Joceu42ZycA) · ASOBI Doumei
- [Dare mo Kare mo Doko mo Nani mo Shiranai (#08 Special Arrange)](https://youtu.be/KawW9QIEHaE) · ASOBI Doumei
- [innocent arrogance](https://youtu.be/Z83mEbMJ_zk) · BiSH

### Hell Girl

- [Sakasama no Chou](https://youtu.be/OcSlkpVUGX0) · SNoW

### Hell's Paradise

- [Kamihitoe](https://youtu.be/iaW48kKjQx0) · Uru
- [Kasukana Hana](https://youtu.be/Mx4oZob-etg) · Tatsuya Kitani feat. BABYMETAL
- [W●RK](https://youtu.be/I0Oa-4s9aZ8) · millennium parade × Ringo Sheena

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

### Hi Score Girl

- [Houkago Distraction](https://youtu.be/ed-JHdQrqWQ) · Etsuko Yakushimaru
- [New Stranger](https://youtu.be/iUu6aFQmpnQ) · sora tob sakana

### Higehiro: After Being Rejected, I Shaved and Took in a High School Runaway

- [Omoide Shiritori](https://youtu.be/iUHA-G_1rC8) · DIALOGUE+
- [Plastic Smile](https://youtu.be/8VWqzFpnAGQ) · Kaori Ishihara

### High-Rise Invasion

- [HON-NO](https://youtu.be/vJVEbU5zwoM) · EMPiRE
- [Watashi no Na wa Blue](https://youtu.be/jSWt2fk_7CE) · Have a Nice Day!

### High School DxD

- [BLESS YoUr NAME](https://youtu.be/7fRx1pqJYQk) · ChouCho
- [Gekijouron](https://youtu.be/8mihBGuIH3k) · ZAQ
- [Give Me Secret](https://youtu.be/HQEKCrsscgs) · StylipS
- [STUDY×STUDY](https://youtu.be/8HmyWJXohv0) · StylipS
- [SWITCH](https://youtu.be/QVSTtLkR7dE) · Minami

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

- [Fukisokusei Entropy](https://youtu.be/MlHEEcIUofY) · Ayane
- [Higurashi no Naku Koro ni](https://youtu.be/0p5nCAXhEcI) · Eiko Shimamiya
- [I believe what you said](https://youtu.be/dNxDdQw91iE) · Asaka
- [Kamisama no Syndrome](https://youtu.be/Baly3XgFxJk) · Ayane
- [why, or why not](https://youtu.be/IOKLUUGdoMQ) · Hiroyuki Oshima feat. Rekka Katagiri

### Hokkaido Gals Are Super Adorable!

- [Namaramenkoi Gal](https://youtu.be/LpS6SA74inQ) · Masayoshi Oishi
- [Wayawayawaa!](https://youtu.be/jpU73Oyn3Ws) · Asaka

### Horimiya

- [Iro Kousui](https://youtu.be/pIZ_tApNslQ) · Yoh Kamiyama
- [Shiawase](https://youtu.be/1R9tY4Hmq1Q) · Omoinotake
- [URL](https://youtu.be/24Qd89cT2U4) · Ami Sakaguchi
- [Yakusoku](https://youtu.be/QZZocDOcHMo) · Friends

### How a Realist Hero Rebuilt the Kingdom

- [HELLO HORIZON](https://youtu.be/2TkELqVhqcM) · Inori Minase
- [Kazanear](https://youtu.be/4W8ohqjVI9g) · Aimi
- [LIGHTS](https://youtu.be/RHedg3bQRG4) · Aimi
- [REAL-EYES](https://youtu.be/Qbbx3iOvNVw) · Inori Minase

### How Not to Summon a Demon Lord

- [DeCIDE](https://youtu.be/Hu2zZcBONF0) · SUMMONERS 2+
- [Saiaku na Hi demo Anata ga Suki.](https://youtu.be/o4mCG1PljD8) · Yu Serizawa

### How Not to Summon a Demon Lord Ω

- [EVERYBODY! EVERYBODY!](https://youtu.be/O7q7YIQBVnE) · Yu Serizawa with DJ KOO & MOTSU

### Hunter x Hunter

- [departure!](https://youtu.be/3SqhXiimlrg) · Masatoshi Ono
- [Hunting for Your Dream](https://youtu.be/CyIoNt2m1Gw) · Galneryus
- [Hyouri Ittai](https://youtu.be/tV8zhwgiL2A) · Yuzu
- [Just Awake](https://youtu.be/5nv9mWy0prg) · Fear, and Loathing in Las Vegas
- [Nagareboshi Kirari (Yuzu Version)](https://youtu.be/YFyKUQVEmfg) · Yuzu
- [REASON](https://youtu.be/1eJ64vfCWdY) · Yuzu
- [Taiyou wa Yoru mo Kagayaku](https://youtu.be/ucmohl1Cvk8) · WINO

### Hybrid x Heart Magias Academy Ataraxia

- [Chi](https://youtu.be/28Db6BM9mF0) · Iori Nomizu
- [miele paradiso](https://youtu.be/7SyN5_YAnl0) · Iori Nomizu

### Hyouka

- [Yasashisa no Riyuu](https://youtu.be/_fK8sE0Ifvo) · ChouCho

## I

### I Couldn't Become a Hero, so I Reluctantly Decided to Get a Job.

- [Extra Revolution](https://youtu.be/o0BwUBTMPBY) · ZAQ
- [Sticking Places](https://youtu.be/j015DuwlABc) · Sphere

### I Got a Cheat Skill in Another World and Became Unrivaled in the Real World, Too

- [Gyakuten Geki](https://youtu.be/hNOl2Hqylns) · Tsukuyomi
- [Hachimitsu](https://youtu.be/li_YNf4Y48Y) · Shikao Suga

### I'm Getting Married to a Girl I Hate in My Class

- [Suki Kirai mo Oikoshite](https://youtu.be/RWHYNjAohqo) · Kaori Maeda
- [Suki Kirai mo Oikoshite](https://youtu.be/XMGMK-tLxVc) · Nene Hieda

### I'm Quitting Heroing

- [BROKEN IDENTITY](https://youtu.be/z1efpUGxCXg) · Minori Suzuki
- [de messiah](https://youtu.be/XmcuzOA0lic) · Nao Toyama
- [Growing](https://youtu.be/lFQAI3hYiu0) · Nao Toyama

### I'm Standing on a Million Lives

- [Anti world](https://youtu.be/ZYgNbQj6OzI) · Kanako Takatsuki
- [Carpe Diem](https://youtu.be/Ea2qXAGa_p0) · Liyuu

### I'm the Villainess, So I'm Taming the Final Boss

- [Kyoukan Sarenakute mo Ii ja Nai](https://youtu.be/fpMY3qVNgMM) · Rie Takahashi
- [Nomic](https://youtu.be/xV6ANNcW8a0) · ACCAMER

### I Made Friends with the Second Prettiest Girl in My Class

- [Submarine Youth](https://youtu.be/0qtsQ1UeEEc) · reGretGirl
- [Zutto 1-ban ni Shite ne](https://youtu.be/0GE7-r6iq4c) · Koresawa

### I Parry Everything

- [AMBITION](https://youtu.be/jxAhY6SKcMw) · Anna Suzuki

### I've Always Liked You

- [Byoumei Koi Wazurai](https://youtu.be/U-5zVOzDwag) · HoneyWorks feat. sana
- [Destiny~Zutto Mae kara Kimi ga Suki Deshita~](https://youtu.be/LmYTKq78d9A) · HoneyWorks meets YURiCa/Hanatan
- [Ippun Ichibyou Kimi to Boku no](https://youtu.be/Acjr179P5U8) · HoneyWorks meets Sphere
- [Koi-iro ni Sake](https://youtu.be/GLrqyzcW_dA) · CHiCO with HoneyWorks
- [Kokuhaku Yokou Renshuu](https://youtu.be/UtfhijR_3oM) · HoneyWorks feat. Haruka Tomatsu
- [Nichiyoubi no Himitsu](https://youtu.be/SWrmMYTeDGo) · HoneyWorks meets CHiCO & sana

### I've Been Killing Slimes For 300 Years And Maxed Out My Level

- [Gudafuwa Everyday](https://youtu.be/rOmdJf5wJpc) · Aoi Yuki
- [Viewtiful Days!](https://youtu.be/DxpAhTR6_oo) · Azumi Waki

### I Want To Eat Your Pancreas

- [Fanfare](https://youtu.be/wH4LMevqy3s) · sumika
- [Himitsu](https://youtu.be/Vawlw-k7Xy8) · sumika
- [Shunkashuutou](https://youtu.be/KFvVslApCPc) · sumika

### I Want to End This Love Game

- [Kimi no Sei de Aishiteru](https://youtu.be/WOqPb2ZhhBI) · CHiCO with HoneyWorks
- [Little World](https://youtu.be/O90CPgt7nMA) · PompadollS

### I Was Reincarnated as the 7th Prince So I Can Take My Time Perfecting My Magical Ability

- [CALLING†](https://youtu.be/XxVEDkKkwJI) · Kaede Higuchi
- [Kyunrious](https://youtu.be/mlODY0uwO50) · Kaede Higuchi
- [Meteor](https://youtu.be/cPeFTzYx1Do) · Nako Misaki

### Id: Invaded

- [Mr. Fixer](https://youtu.be/citH7jl6qmY) · Sou
- [Other Side](https://youtu.be/15FKY0uXro0) · MIYAVI

### If It's for My Daughter, I'd Even Defeat a Demon Lord

- [Hana no Eda](https://youtu.be/480VLM1mQRE) · Kanon Takao
- [I'm with you](https://youtu.be/DlUjdm92jdI) · Kanon Takao
- [This is Yuusha, but Zannen!?](https://youtu.be/q4dpGr4HYY4) · Nobuhiko Okamoto

### In Another World With My Smartphone

- [Another World](https://youtu.be/reazSSj6Hu4) · AOP

### In/Spectre

- [LAST DANCE](https://youtu.be/KFP8pn1ElTU) · Mamoru Miyano
- [Mononoke in the Fiction](https://youtu.be/I3xLuSXNJT8) · Uso to Chameleon

### Infinite Stratos

- [STRAIGHT JET](https://youtu.be/2oK45vJ3Jq4) · Minami Kuribayashi
- [True Blue Traveler](https://youtu.be/M9asnx95Zvc) · Minami Kuribayashi

### Initial D

- [around the world](https://youtu.be/zLq2J9T3Xqo) · move
- [BREAK IN 2 THE NITE](https://youtu.be/wKnsyqWOZ1I) · move
- [Deja Vu](https://youtu.be/qrhb3mlzhfI) · Dave Rodgers
- [Kiseki no Hana](https://youtu.be/UD79b3T5vsU) · Galla
- [Rage your dream](https://youtu.be/ECwKc39xj5k) · m.o.v.e

### Insomniacs After School

- [Herz](https://youtu.be/Fs3dfM--5DE) · Homecomings
- [Lapse](https://youtu.be/ZmWgEnQ_Lnc) · Homecomings

### Interviews with Monster Girls

- [Fairy Tale](https://youtu.be/zrb5Gr3QxKw) · Sangatsu no Phantasia
- [Original.](https://youtu.be/9SHa6SIMGfo) · TrySail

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
- [Fukai Mori](https://youtu.be/7seg5bDSG9M) · Do As Infinity

### Inuyashiki Last Hero

- [Ai o Oshiete Kureta Kimi e](https://youtu.be/_quw1aVFKgc) · Qaijff
- [My Hero](https://youtu.be/6bbMXyXms0c) · MAN WITH A MISSION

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
- [Poppin Jump♪](https://youtu.be/iFb_bgCEUI4) · Chimame-tai

### Is This a Zombie?

- [Kizuite Zombie-sama, Watashi wa Classmate desu](https://youtu.be/ac9CDsySNzI) · Rie Yamaguchi with manzo
- [Koi no Beginner Nan desu (T\_T)](https://youtu.be/mUrXrmW8nhQ) · Rie Yamaguchi
- [Ma・Ka・Se・Te Tonight](https://youtu.be/mXiKMUXtf3U) · Iori Nomizu
- [\*\*\* Passionate](https://youtu.be/o0opf_fMs_s) · Iori Nomizu

### Isekai Cheat Magician

- [PANTA RHEI](https://youtu.be/Zt1OGsPMtp8) · MYTH & ROID

### Isekai Quartet

- [Hollow Veil](https://youtu.be/54DSOYmbZ_o) · nonoc

## J

### Jack-of-All-Trades, Party of None

- [Shirube](https://youtu.be/8LyXln4P2aM) · Tokoyami Towa
- [sukuu](https://youtu.be/-Gl_0CqyUjU) · Nowlu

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

### Jormungand

- [Ambivalentidea](https://youtu.be/DIydb7TB0Ps) · yanaginagi
- [Borderland](https://youtu.be/xv-98ZNZbD0) · Mami Kawada
- [Shiroku Yawaraka na Hana](https://youtu.be/sKI5Dho8ntk) · yanaginagi

### Josee, the Tiger and the Fish

- [Ao no Waltz](https://youtu.be/_0esc9Pab5k) · Eve
- [Shinkai](https://youtu.be/VR7XSvW_9gA) · Eve

### Jujutsu Kaisen

- [AIZO](https://youtu.be/wQiz17AKhjM) · King Gnu
- [Akari](https://youtu.be/RUSBABcGf2c) · Soushi Sakiyama
- [青のすみか](https://youtu.be/65xX7zyr-fA) · Tatsuya Kitani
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

### Just Because!

- [behind](https://youtu.be/V7KjRf78zQQ) · Karin Isobe, Yuna Yoshino, Lynn
- [over and over](https://youtu.be/tmJibXSG4_U) · yanaginagi

## K

### K

- [Circle of Friends](https://youtu.be/w_9SRYEORPk) · Yuki Kaji
- [KINGS](https://youtu.be/zP_UXwyZQpM) · angela
- [To be with U!](https://youtu.be/WgWRMCfNxro) · angela
- [Tsumetai Heya, Hitori](https://youtu.be/LC2o-QbiwUM) · Mikako Komatsu

### K-On!

- [Cagayake! GIRLS](https://youtu.be/ua02dloykJ4) · Sakurakou K-On-bu
- [Don't say "lazy"](https://youtu.be/5CSNv9MNEC4) · Sakurakou K-On-bu
- [Fuwa Fuwa Time](https://youtu.be/I0xRbWqIohQ) · Ho-Kago Tea Time
- [GO! GO! MANIAC](https://youtu.be/IwYZTBzbsYs) · Houkago Tea Time

### K: Return of Kings

- [Asymmetry](https://youtu.be/mansyiYWPR4) · Yui Horie
- [KIZUNA](https://youtu.be/6KZ16Vf5_kU) · angela

### Kabaneri of the Iron Fortress

- [KABANERI OF THE IRON FORTRESS](https://youtu.be/Bkcouyoj9Sg) · EGOIST
- [ninelie](https://youtu.be/tGfnuK8EWsE) · Aimer with chelly (EGOIST)
- [Through My Blood \<AM\>](https://youtu.be/ujTOCZUd-i0) · Aimer

### Kaguya-sama: Love is War

- [Chikatto Chika Chika♡](https://youtu.be/I7hhdMO1ta0) · Konomi Kohara
- [heart notes](https://youtu.be/vWJ186EbWG8) · Airi Suzuki
- [Heart wa Oteage](https://youtu.be/xOoBNMEO0Kg) · Airi Suzuki
- [Kaze ni Fukarete](https://youtu.be/KEwN-bdzsyA) · Haruka Fukuhara
- [Love is Show](https://youtu.be/fs2wya5w4Zo) · Masayuki Suzuki feat. Reni Takagi
- [My Nonfiction](https://youtu.be/kuEl3LL3CD0) · Makoto Furukawa & Konomi Kohara
- [Romantic Manifest](https://youtu.be/fUirg2OEjHY) · halca
- [Sentimental Crisis](https://youtu.be/l3e_ZSM68eQ) · halca

### Kaiji: Ultimate Survivor

- [Makeinu-tachi no Requiem](https://youtu.be/VXRT9ZdBB9A) · Hakuryuu
- [Mirai wa Bokura no Te no Naka](https://youtu.be/ru-r6ZZJzbg) · Kaiji with Red Bonchiris

### Kaiju No. 8

- [Abyss](https://youtu.be/Ge4YBT2H8Vk) · YUNGBLUD
- [Beautiful Colors](https://youtu.be/DbxnRL9-UpI) · ONEREPUBLIC
- [Nobody](https://youtu.be/OvGYSfMJf40) · OneRepublic
- [You Can't Run From Yourself](https://youtu.be/hcQ_p1lgxiA) · Aurora

### Kakegurui

- [Deal with the devil](https://youtu.be/pJ-MywdW98o) · Tia
- [LAYon-theLINE](https://youtu.be/SNaF5yKqx9w) · D-selections

### Kakegurui××

- [AlegriA](https://youtu.be/yl1Lg5RrCx0) · D-selections
- [Kono Yubi Tomare](https://youtu.be/_gI_zC7_mlE) · JUNNA

### Kakushigoto

- [Chiisana Hibi](https://youtu.be/1DFjsOryJFw) · flumpool
- [Kimi wa Tennenshoku](https://youtu.be/xv3q-np-AGg) · Eiichi Ohtaki

### KamiKatsu: Working for God in a Godless World

- [I wish](https://youtu.be/J-UEe9KsFxg) · Rin Kurusu
- [Steppin' Up Life!](https://youtu.be/rMTtJl77N2A) · Akari Kito

### Kamisama Kiss

- [Kamisama Hajimemashita](https://youtu.be/CpDpUewAgpE) · Hanae
- [Kamisama no Kamisama](https://youtu.be/Vzr-X68fG1M) · Hanae
- [Ototoi Oide](https://youtu.be/cVu2MX6eDJE) · Hanae

### Katanagatari

- [Akashi](https://youtu.be/GJym_9eHa2M) · Annabel
- [Bourei-tachi yo Yabou no Hate ni Nemure](https://youtu.be/1UPccgfsM_0) · Faylan
- [Hakushu Kassai Utaawase](https://youtu.be/JqU5b8u4ctg) · supercell
- [Katana to Saya](https://youtu.be/7FcHytbXxAk) · ALI PROJECT
- [Kotonoha](https://youtu.be/Dh6aOFyWta4) · Piko
- [Senbon Sennyo no Hamari Uta](https://youtu.be/MGBp-PJYDdw) · Aki Hata
- [Toki Sude ni Hajimari o Kizamu](https://youtu.be/CDLi4TJhC7g) · Minami Kuribayashi

### Keep Your Hands Off Eizouken!

- [Easy Breezy](https://youtu.be/PriNj4gtwBs) · chelmico
- [Namae no Nai Ao](https://youtu.be/pQpXtEptlwQ) · Kamisama, Boku wa Kizuite Shimatta

### Kemono Jihen

- [Kemono Michi](https://youtu.be/5xhexxtlWaw) · Daisuke Ono

### Kids on the Slope

- [Sakamichi no Melody](https://youtu.be/rgxVV4Tk1l4) · YUKI

### Kiki's Delivery Service

- [Yasashisa ni Tsutsumareta Nara](https://youtu.be/2gAGzN4rjHY) · Yumi Arai

### Kill la Kill

- [ambiguous](https://youtu.be/2oqeIu2G2fw) · GARNiDELiA
- [Gomen ne, Ii Ko ja Irarenai.](https://youtu.be/7VAoZXwDSpw) · Miku Sawai
- [Shinsekai Koukyougaku](https://youtu.be/yScym5Nbj7c) · Sayonara Ponytail
- [Sirius](https://youtu.be/sfPoZKmyBEw) · Eir Aoi

### Kimi ni Todoke: From Me to You

- [Kataomoi](https://youtu.be/jJk3TVCoasY) · Chara
- [Kimi ni Todoke...](https://youtu.be/eHDs4OjZpyo) · MAY'S

### King's Game The Animation

- [FEED THE FIRE](https://youtu.be/JJdClQz7m1Y) · coldrain
- [Lost Paradise](https://youtu.be/J8etU6o_Gho) · Pile

### Kino's Journey

- [all the way](https://youtu.be/ZjvQ6Vj_wuw) · Mikuni Shimokawa
- [the Beautiful World](https://youtu.be/LXqzQpWxgWU) · Ai Maeda

### Kiss Him, Not Me

- [Dokidoki no Kaze](https://youtu.be/A134wt7SXm8) · Rie Murakawa

### Kiznaiver

- [Hajimari no Sokudo](https://youtu.be/aylMQKwqZeo) · Sangatsu no Phantasia
- [LAY YOUR HANDS ON ME](https://youtu.be/RjbF7vEeNOM) · BOOM BOOM SATELLITES

### Knight's & Magic

- [Hello!My World!!](https://youtu.be/ZOCsiSY2Ue4) · fhána

### Koikimo

- [Linaria](https://youtu.be/c1X30bFSV9A) · MaRuRi to Ryuga
- [Monoqlo City](https://youtu.be/1n5kLqM8gz0) · ACE COLLECTION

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

- [Speechless](https://youtu.be/7hSdYcHF4UU) · Yuma Uchida
- [Tone](https://youtu.be/PDH5U8guOAU) · Shouta Aoi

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

### Kubo Won't Let Me Be Invisible

- [Dramatic ja Nakute mo](https://youtu.be/lGiezUKlxrI) · Kana Hanazawa
- [Kasuka de Tashika](https://youtu.be/24A8-pqJw_0) · DIALOGUE+

### Kuroko's Basketball

- [Can Do](https://youtu.be/IlH5TJBGYi4) · GRANRODEO
- [Catal Rhythm](https://youtu.be/_sDNhYV7dfQ) · OLDCODEX
- [GLITTER DAYS](https://youtu.be/drz1AOAgucM) · Fo'xTails
- [Glorious days](https://youtu.be/x3TxQYjhzFg) · GRANRODEO
- [Lantana](https://youtu.be/7xQ7sy5WfTI) · OLDCODEX
- [Memories](https://youtu.be/gvSeQBCf0cY) · GRANRODEO
- [Punky Funky Love](https://youtu.be/dGQQlnUs3xM) · GRANRODEO
- [Rimfire](https://youtu.be/__s6eYUAVxU) · GRANRODEO
- [Start it right away](https://youtu.be/4udc1AYqLLA) · Hyadain
- [The Other self](https://youtu.be/KmlnV_FcYTo) · GRANRODEO
- [WALK](https://youtu.be/tFUDwtZ_Mvg) · OLDCODEX

### Kyousougiga

- [Koko](https://youtu.be/RN0RNelYYxQ) · Tamurapan
- [Shissou Ginga](https://youtu.be/4rWWpjLKxHE) · TEPPAN

## L

### Laid-Back Camp

- [Fuyu Biyori](https://youtu.be/lXOLSJqEc5Y) · Eri Sasaki
- [Haru no Tonari](https://youtu.be/Nwyxx30JFe8) · Eri Sasaki
- [Seize The Day](https://youtu.be/hJqGuLfglNw) · Asaka
- [SHINY DAYS](https://youtu.be/rFMo9PULMtk) · Asaka

### Land of the Lustrous

- [Kirameku Hamabe](https://youtu.be/JRj8J9unIzc) · Yuiko Ohara
- [Kyoumen no Nami](https://youtu.be/swi8YKz0fsE) · YURiKA

### Lazarus

- [Dark Will Fall](https://youtu.be/0cC8eG7bNHs) · Bonobo feat. Jacob Lusk
- [Lazarus](https://youtu.be/7tiAktyaYoI) · The Boo Radleys

### Legend of the Galactic Heroes

- [Uchuu no Kakehashi](https://youtu.be/8XprhliS7y0) · Kei Ogura

### Let This Grieving Soul Retire

- [Kattou Tomorrow](https://youtu.be/OTBt7xG1opI) · Lezel
- [Scream!](https://youtu.be/G3apSJbD7Ek) · P-Maru-sama.

### Liar Liar

- [fakey merry game](https://youtu.be/3oBuC0jSOQM) · SMILE PRINCESS
- [LIES GOES ON](https://youtu.be/7MzHx-ZP-9Y) · May'n

### Life Lessons with Uramichi Oniisan

- [Dream on](https://youtu.be/7EeVFOklIBk) · Mamoru Miyano

### Life with an Ordinary Guy Who Reincarnated into a Total Fantasy Knockout

- [Akatsuki no Salaryman](https://youtu.be/GHlAYOpEDcM) · Yoshiki Fukuyama
- ["FA"NTASY to!](https://youtu.be/AZdtm9bfLw0) · Luce Twinkle Wink☆

### Little Busters!

- [Alicemagic](https://youtu.be/oxqOPWFuCuA) · Rita
- [Ame Nochi Hare](https://youtu.be/zNVXW7TWeCc) · Rita
- [Little Busters! ~TV animation ver.~](https://youtu.be/c5ukjjxeG_w) · Rita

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
- [Kokoro no Namae](https://youtu.be/X2_nMo-3cfA) · ZAQ
- [Please, Take on me♡](https://youtu.be/8Z-P8o4D5yo) · ZAQ
- [Sparkling Daydream](https://youtu.be/vJ8txrytqA8) · ZAQ
- [VOICE](https://youtu.be/cnYEO7irGOg) · ZAQ

### Love Flops

- [Love? Reason why!!](https://youtu.be/FzVFranh3R0) · Konomi Suzuki

### Love is War

- [DADDY! DADDY! DO!](https://youtu.be/1zwaZkOXXqw) · Masayuki Suzuki
- [GIRI GIRI](https://youtu.be/40xWiV58kXs) · Masayuki Suzuki
- [Love Dramatic](https://youtu.be/BC4zaaiXNMI) · Masayuki Suzuki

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

### Love of Kill

- [Makoto Period](https://youtu.be/y_bD48Pcc-0) · Aika Kobayashi
- [Midnight Dancer](https://youtu.be/lLnvW3aP7r4) · Toshiki Masuda

### Love Tyrant

- [Koi? de Ai? de Boukun desu!](https://youtu.be/I8tCjDu6Qp8) · Wake Up, Girls!

### Lovely★Complex

- [Hey! Say!](https://youtu.be/vYYhBqxsxv0) · Hey! Say! 7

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

### Lycoris Recoil

- [ALIVE](https://youtu.be/2h-rVO85XBg) · ClariS
- [Hana no Tou](https://youtu.be/Rwzy6Qt8gq8) · Sayuri

## M

### Made in Abyss

- [Endless Embrace](https://youtu.be/01L4CFQdrWA) · MYTH & ROID
- [FOREVER LOST](https://youtu.be/HE5ld2PCWvw) · MYTH & ROID
- [Underground River (opening version)](https://youtu.be/cMy0xkzbxfs) · Kevin Penkin ft.Raj Ramayya

### Madoka Magica

- [Connect](https://youtu.be/A8CbP6Pjqko) · ClariS
- [Magia](https://youtu.be/_Gixyv8n-58) · Kalafina

### Magi

- [ANNIVERSARY](https://youtu.be/IuBQFPl0PtM) · SID
- [Eden](https://youtu.be/1Iu8Ifi-Wxk) · Aqua Timez
- [HIKARI](https://youtu.be/aUKppCxhQYc) · ViViD
- [Matataku Hoshi no Shita de](https://youtu.be/F09UPz-I5og) · Porno Graffitti
- [The Bravery](https://youtu.be/wUcF-k65ers) · supercell
- [V.I.P](https://youtu.be/ZKAxYKc_GeI) · SID
- [With You / With Me](https://youtu.be/Xe84vFQPvjA) · 9nine
- [Yubi Bouenkyou](https://youtu.be/REUPyFuZuJQ) · Nogizaka46

### Magical Girl Site

- [Changing point](https://youtu.be/vZqvvANuYoU) · i☆Ris
- [Zenzen Tomodachi](https://youtu.be/Ioa3WSNf_sM) · Haruka Yamazaki

### Magical Sempai

- [Dame wa Dame](https://youtu.be/zXM8RipLjMg) · Minori Suzuki
- [FANTASTIC ILLUSION](https://youtu.be/iKo5bZjlz1c) · i☆Ris

### Maid Sama!

- [∞ Loop](https://youtu.be/f3bGT1Cfn0g) · heidi.
- [My Secret](https://youtu.be/tOExDsDQm24) · Saaya Mizuno
- [Yokan](https://youtu.be/FyY0mzNdcgE) · heidi.

### Makeine: Too Many Losing Heroines!

- [CRAZY FOR YOU](https://youtu.be/fWVhcojPqQI) · Shion Wakayama
- [feel my soul](https://youtu.be/7vEp8UPHdnE) · Momoka Terasawa
- [Tsuyogaru Girl](https://youtu.be/HZgpZCk_tbc) · BotchiBoromaru feat. Mossa (from Necry Talkie)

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

### Marriagetoxin

- [Kill or Kiss](https://youtu.be/EKfE92OUDJw) · Yurina Hirate
- [Shake na Baby](https://youtu.be/UPdJ1fkXrRM) · AKASAKI

### Masamune-kun's Revenge

- [Elemental World](https://youtu.be/qNB894jidmM) · ChouCho
- [Please, please!](https://youtu.be/zGY0ldsYVqc) · Ayaka Ohashi
- [twilight little star](https://youtu.be/Va_9I-jXQ6Y) · ChouCho
- [Wagamama MIRROR HEART](https://youtu.be/c0vSh5uV3Ao) · Ayaka Ohashi

### Mashle

- [Bling-Bang-Bang-Born](https://youtu.be/6gMBmZ28Xg4) · Creepy Nuts
- [Chou Cream Funk](https://youtu.be/-BVqGATtafg) · Philosophy no Dance
- [Tokyo's Way!](https://youtu.be/41hazqYlo-0) · Shiritsu Ebisu Chuugaku

### May I Ask for One Final Thing?

- [Inferior](https://youtu.be/60edyxugjCA) · Shiyui
- [Senjou no Hana](https://youtu.be/qYpK36ZIEeU) · CHiCO with HoneyWorks

### Mayo Chiki!

- [Be Starters!](https://youtu.be/955FLiGKdj0) · Eri Kitamura

### Megalobox

- [Bite](https://youtu.be/kE9a0GWCcv0) · LEO Imai
- [Kakatte Koi yo](https://youtu.be/hZ3qw308zew) · NakamuraEmi

### Mekakucity Actors

- [Ayano no Koufuku Riron](https://youtu.be/QGuw1-9umgY) · Jin ft. Aki Okui
- [days](https://youtu.be/rju7DACS6Sc) · Jin ft. Lia
- [daze](https://youtu.be/3iWMuek4zf4) · Jin ft. MARiA from GARNiDELiA
- [Headphone Actor](https://youtu.be/nnyACg_WQLw) · Jin ft. LiSA
- [Summertime Record](https://youtu.be/TAgyp_cyo9s) · Jin
- [Yuukei Yesterday](https://youtu.be/FYDhRZZf0dk) · Jin ft. LiSA

### Miss Kobayashi's Dragon Maid

- [Aozora no Rhapsody](https://youtu.be/A2qfQD-P0Ew) · fhána

### Mission: Yozakura Family

- [fam!](https://youtu.be/eNLIUc1AWzo) · CHiCO
- [Kekkon Koushinkyoku](https://youtu.be/JTX72PxQBEM) · ASOBI Doumei
- [Secret Operation](https://youtu.be/mSnBK7BDXFI) · fripSide feat. Yoshino Nanjo
- [Unmei-chan](https://youtu.be/kovJb35kpvA) · Ikimonogakari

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

### Mobile Suit Gundam 00

- [Daybreak's Bell](https://youtu.be/y4B9GNs_Vyg) · L'Arc-en-Ciel

### Mobile Suit Gundam: Iron-Blooded Orphans

- [Raise your flag](https://youtu.be/h8MB492MXgE) · MAN WITH A MISSION
- [Senka no Tomoshibi](https://youtu.be/ziFPWtLpWHc) · Yuko Suzuhana
- [STEEL -Tekketsu no Kizuna-](https://youtu.be/gpoVQW2gEY0) · TRUE
- [Survivor](https://youtu.be/f48dPf3jWsE) · BLUE ENCOUNT

### Mobile Suit Gundam: The Witch from Mercury

- [Kimi yo Kedakaku Are](https://youtu.be/cHyCkGHG6Pw) · Shiyui
- [Shukufuku](https://youtu.be/2eNEQ0cQtkI) · YOASOBI

### Monogatari Series Second Season

- [Ai o Utae](https://youtu.be/KIgnD4gstY8) · Luna Haruna
- [snowdrop](https://youtu.be/MCJe5IiCEto) · Luna Haruna × Marina Kawano
- [Sono Koe o Oboeteru](https://youtu.be/4PYI37KrmC4) · Marina Kawano

### Mononoke

- [Kagen no Tsuki](https://youtu.be/aosCAYON2QU) · Ryouta Komatsu×Charlie Kosei
- [Natsu no Hana](https://youtu.be/9tmcOccV4KI) · JUJU

### Monster Girl Doctor

- [Campanella Hibiku Sora de](https://youtu.be/tVNaDJLOLgI) · ARCANA PROJECT
- [Yasashisa no Namae](https://youtu.be/nB6MUavBNig) · Aina Suzuki

### Monthly Girls' Nozaki-kun

- [Kimi ja Nakya Dame Mitai](https://youtu.be/exYRNF0miVM) · Masayoshi Oishi

### More than a Married Couple, but Not Lovers.

- [Stuck on you](https://youtu.be/FBcPZieacUg) · Nowlu
- [Swallows](https://youtu.be/wYFjUrTha_w) · Nowlu
- [TRUE FOOL LOVE](https://youtu.be/XNeOPXrjrno) · Liyuu

### Moriarty the Patriot

- [ALPHA](https://youtu.be/_15JlY6iOhc) · STEREO DIVE FOUNDATION
- [OMEGA](https://youtu.be/Ifw2ccAFTvM) · STEREO DIVE FOUNDATION

### Mother of the Goddess' Dormitory

- [Naughty Love](https://youtu.be/ne56W3ql4b0) · Megami-ryousei
- [Zettai! Kimi Sengen♡](https://youtu.be/1q1Ql3FP_Ds) · Megami-ryousei+α

### Motto To LOVE-Ru

- [Baby Baby Love](https://youtu.be/jMZop51ytAg) · Haruka Tomatsu
- [Loop-the-Loop](https://youtu.be/tigBV96COxU) · KOTOKO

### Mushi-Shi

- [SHIVER](https://youtu.be/wqLVrqHvSJg) · Lucy Rose
- [The Sore Feet Song](https://youtu.be/nDOEejaljYY) · Ally Kerr

### Mushoku Tensei: Jobless Reincarnation

- [Hikari no Uta](https://youtu.be/GHXOutwjqyw) · Yuiko Ohara
- [Ichiru](https://youtu.be/r5DeWy_TxXs) · Yuiko Ohara
- [Inori, Owareba](https://youtu.be/23rHevTW288) · Mika Nakashima
- [Kage Kurabe no Uta](https://youtu.be/fDcufjgMoSA) · Yuiko Ohara
- [Ketsui no Uta](https://youtu.be/NvaiTxBEnh0) · Yuiko Ohara
- [Mamoritai Mono](https://youtu.be/v7FApIxb4Y8) · Yuiko Ohara
- [Mebuki no Uta](https://youtu.be/ARKWdKzLCvA) · Yuiko Ohara
- [Mezame no Uta](https://youtu.be/NEh3-Qmq1LE) · Yuiko Ohara
- [On the Frontline](https://youtu.be/HOiG8xfhadI) · HITORIE
- [spiral](https://youtu.be/dJth8oW7CAQ) · LONGMAN
- [Tabibito no Uta](https://youtu.be/hZ6TnKvB2rc) · Yuiko Ohara
- [Tsubasa](https://youtu.be/s9u7oQ7aaV0) · Shion Wakayama

### My Deer Friend Nokotan

- [Shika Senbei no Uta](https://youtu.be/a84RdRtUf8U) · Megumi Han & Saki Fujita

### My Dress-Up Darling

- [Ao to Kirameki](https://youtu.be/T7lOP8v1ZCc) · Spira Spica
- [Kawaii Kaiwai](https://youtu.be/7ZOLkBqnQo4) · PiKi
- [Koi no Yukue](https://youtu.be/koefb_pSStw) · Akari Akase
- [Sunsun Days](https://youtu.be/QLoyZcco8NQ) · Spira Spica

### My First Girlfriend is a Gal

- [GAL-tic LOVE](https://youtu.be/sFWjoYYhdGs) · Erabareshi
- [Hajimete no SEASON](https://youtu.be/8OjsytZRtRQ) · Junjou no Afilia

### My Girlfriend is Shobitch

- [Eien Labyrinth](https://youtu.be/xwBP6fRzcaA) · Aoi Yuki

### My Happy Marriage

- [Anata no Soba ni.](https://youtu.be/m-ZAYFjSKWw) · riria.

### My Hero Academia

- [Ashiato](https://youtu.be/za4bPHPdmlE) · the peggies
- [Curtain Call](https://youtu.be/m-Fhzepy7L8) · Yuuri
- [Dakara, Hitori ja Nai](https://youtu.be/qDxbghUTZAE) · Little Glee Monster
- [Datte Atashi no Hero](https://youtu.be/8A0hgdWuRnI) · LiSA
- [Empathy](https://youtu.be/2Yo5sMvyRIo) · ASIAN KUNG-FU GENERATION
- [Flowers](https://youtu.be/_hc1g7chGfk) · ASIAN KUNG-FU GENERATION
- [Here](https://youtu.be/qU3dTM8q6BA) · Yuly
- [HERO A](https://youtu.be/sM3WYL8JVZ0) · Yuly
- [Heroes](https://youtu.be/_O10BS6Md5g) · Brian the Sun
- [Higher Ground](https://youtu.be/7-RV9FIbDp0) · sumika
- [Hitamuki](https://youtu.be/CO3TkDBCMMs) · SUPER BEAVER
- [I](https://youtu.be/KxaM3RMTWI0) · BUMP OF CHICKEN
- [Kekka Orai](https://youtu.be/KYXRCjS-1Tk) · Kocchi no Kento
- [Kitakaze](https://youtu.be/uEO_Qo1OaaY) · SIX LOUNGE
- [Koukai no Uta](https://youtu.be/eM5-2_NoO7w) · Sayuri
- [Long Hope Philia (TV Limited)](https://youtu.be/1C7diIYRVMk) · Masaki Suda
- [Make my story](https://youtu.be/4GHKBYPC9AI) · Lenny code fiction
- [Merry-Go-Round](https://youtu.be/eVbufROUlTA) · MAN WITH A MISSION
- [Might⁺U](https://youtu.be/P3HvdBkJQxI) · Makayla Phillips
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

### My Instant Death Ability is Overpowered

- [Haze](https://youtu.be/UtB65_xIT0k) · Anna Suzuki
- [Killer Bars](https://youtu.be/RuwMmqbbJZY) · Hilcrhyme

### My Isekai Life: I Gained a Second Character Class and Became the Strongest Sage in the World!

- [Gohan da yo! Dadadadan!!](https://youtu.be/laL8E-Tfh2g) · Surachans△
- [Mujikaku no Tensai](https://youtu.be/a95nMYkvMGg) · Non Stop Rabbit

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

### My Next Life as a Villainess: All Routes Lead to Doom!

- [Andante ni Koi o Shite!](https://youtu.be/sA9klAAcwfs) · angela
- [BAD END](https://youtu.be/V6UR-XxeuGs) · Shouta Aoi
- [give me ♡ me](https://youtu.be/2MtlTonFh6M) · Shouta Aoi
- [Otome no Route wa Hitotsu ja Nai!](https://youtu.be/zJreF6c_0qE) · angela

### My Senpai Is Annoying

- [Annoying! Sunsun Week!](https://youtu.be/G5LaznEd4gU) · Tomori Kusunoki, Saori Hayami, Reina Aoyama, Aoi Koga
- [Niji ga Kakaru made no Hanashi](https://youtu.be/eM7tcHKy0t0) · Yui Horie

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

### Myriad Colors Phantom World

- [Junshin Always](https://youtu.be/DcunH3lcEiU) · Azusa Tadokoro
- [Naked Dive](https://youtu.be/005gbsXmgvU) · SCREEN mode

## N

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
- [distance](https://youtu.be/l-PeSNvZi0E) · LONG SHOT PARTY
- [Diver](https://youtu.be/nuxZTnJE_OE) · NICO Touches the Walls
- [FLAME](https://youtu.be/HQHSUTTcprk) · DISH//
- [For You](https://youtu.be/AD1-R7PxYx8) · AZU
- [FREEDOM](https://youtu.be/Fyo2qYenkRU) · HOME MADE Kazoku
- [GO!!!](https://youtu.be/5etD8mRAsio) · FLOW
- [Good Bye, Good Luck](https://youtu.be/cGNRGqYT4Vo) · TOTALFAT
- [Guren](https://youtu.be/ZMWnvpacY9w) · DOES
- [Hajimete Kimi to Shabetta](https://youtu.be/KGiK_44feDk) · Gagaga SP
- [Harmonia](https://youtu.be/uoU6MZ1LbRo) · RYTHEM
- [Haruka Kanata](https://youtu.be/wCqpacYI6b0) · ASIAN KUNG-FU GENERATION
- [Hero's Come Back!!](https://youtu.be/o2Dw_lf3JMg) · nobodyknows+
- [Hotaru no Hikari](https://youtu.be/7GMPeHFy2Dk) · Ikimonogakari
- [I Can Hear](https://youtu.be/xr_hJFmTDbE) · DISH//
- [Ima made Nando mo](https://youtu.be/UdnjEeE75GQ) · The Mass Missile
- [Jitensha](https://youtu.be/2mgh1OYtUns) · OreSkaBand
- [Kanashimi wo Yasashisa ni](https://youtu.be/rBnJ7KB9rPc) · little by little
- [Kara no Kokoro](https://youtu.be/B3GdBgj5m6s) · Anly
- [Kaze](https://youtu.be/bu2YH6eCfJ8) · Yamazaru
- [Kimi Monogatari](https://youtu.be/n5EiVGT3oQM) · little by little
- [Kono Koe Karashite](https://youtu.be/ipWMESv3miA) · AISHA feat. CHEHON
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
- [Omae Dattanda](https://youtu.be/CcmG4pTE1Wo) · Kishidan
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

### Nekomonogatari (Black)

- [Kieru daydream](https://youtu.be/S4CuHHyLqN8) · Marina Kawano

### Neon Genesis Evangelion

- [Tamashii no Refrain](https://youtu.be/Wl7IW7OiaHc) · Yoko Takahashi
- [Zankoku na Tenshi no Thesis](https://youtu.be/xyVatKhd4s4) · Yoko Takahashi

### New Game!

- [Now Loading!!!!](https://youtu.be/GcxGo0XXMgA) · fourfolium
- [SAKURA Skip](https://youtu.be/eUYPGRjpqhc) · fourfolium

### New Game!!

- [JUMPin' JUMP UP!!!!](https://youtu.be/2jbSgaMyruk) · fourfolium
- [STEP by STEP UP↑↑↑↑](https://youtu.be/yirNgfGns9w) · fourfolium
- [Yume-iro Compass](https://youtu.be/PkbGvf3Qsb0) · fourfolium

### Nichijou: My Ordinary Life

- [Hyadain no Joujou Yuujou](https://youtu.be/1ESF1tw6T3k) · Hyadain
- [Hyadain no Kakakata☆Kataomoi-C](https://youtu.be/pzpqMSaf13k) · Hyadain
- [Zzz](https://youtu.be/mqc144YUM4Q) · Sayaka Sasaki
- [Zzz](https://youtu.be/h4Lpp5RzWi8) · Sayaka Sasaki
- [Zzz (Acapella version)](https://youtu.be/RHa7Xw_xMrM) · Sayaka Sasaki
- [Zzz (Bossa Nova version)](https://youtu.be/F92x4YHEvWw) · Sayaka Sasaki

### NieR:Automata Ver1.1a

- [Antinomy](https://youtu.be/vIXnzeYcJC0) · amazarashi
- [escalate](https://youtu.be/hcz6NXqc3AA) · Aimer

### Ninja Kamui

- [Vengeance](https://youtu.be/wMFUfVoYsI8) · coldrain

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

### No Longer Allowed in Another World

- [Sayonara, Subarashiki Sekai yo](https://youtu.be/XzLgyTuiAQA) · Mayu Maeshima
- [Shura Nikki](https://youtu.be/udaw0v8Xogc) · Kashitaro Ito

### Noblesse

- [BREAKING DAWN (Japanese Ver.) Produced by HYDE](https://youtu.be/UhEt6fw7cRU) · J-JUN
- [Etoile](https://youtu.be/Ipww2Ouo8R8) · OH MY GIRL

### Non Non Biyori

- [Nana-iro Biyori](https://youtu.be/Oxr7lLsjH4g) · nano.RIPE

### Noragami

- [Goya no Machiawase](https://youtu.be/M8w716ZKYY0) · Hello Sleepwalkers
- [Heart Realize](https://youtu.be/K-HmPIFinBQ) · Tia
- [Hey Kids!!](https://youtu.be/IHaUGQVrBa8) · THE ORAL CIGARETTES
- [Nirvana](https://youtu.be/sUaoCdvwigk) · Tia

### Nyaruko: Crawling with Love!

- [Magamagashiku mo Sei Naru kana](https://youtu.be/RqaIxBrKVE4) · Ushiro kara Haiyori-tai
- [Taiyou Iwaku Moeyo Chaos](https://youtu.be/0y13j5JfKlQ) · Ushiro kara Haiyori-tai G
- [Zutto Be with you](https://youtu.be/Hcnv12tjKFM) · RAMM ni Haiyoru Nyaruko-san

## O

### O Maidens in Your Savage Season

- [Otome-domo yo.](https://youtu.be/WNDQ00V-Mow) · CHiCO with HoneyWorks
- [Yume Cinderella](https://youtu.be/q__NWw3cwRs) · Momo Asakura

### Odd Taxi

- [ODDTAXI](https://youtu.be/_pxsIRHq-M0) · Skirt to PUNPEE
- [Sugarless Kiss](https://youtu.be/f8I6M9jTZto) · Suzuko Mimori

### One Piece

- [ADVENTURE WORLD](https://youtu.be/wXKFKT_4R1Q) · Delicatessen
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
- [Hard Knock Days](https://youtu.be/FJejh9KbbCg) · GENERATIONS from EXILE TRIBE
- [Hikari e](https://youtu.be/XrQe_A1yQF8) · The Babystars
- [How You Remind Me](https://youtu.be/iIsjRvyC0HU) · AVRIL LAVIGNE
- [I'm invincible](https://youtu.be/XTDjp4YdS1o) · Ado
- [Jungle P](https://youtu.be/mFo75lNnMAM) · 5050
- [Kaze no Yukue](https://youtu.be/3HuyRf6tV4E) · Ado
- [Kokoro no Chizu](https://youtu.be/ok9BwfYHwJU) · BOYSTYLE
- [Luminous](https://youtu.be/cPSl2nvj8wc) · AiNA THE END
- [Memories](https://youtu.be/4Vk0LItAhwI) · Maki Otsuki
- [New Genesis](https://youtu.be/ViOzYSYWCMM) · Ado
- [One day](https://youtu.be/-hd3xTneN2w) · THE ROOTLESS
- [OVER THE TOP](https://youtu.be/BuTz_PPMFj0) · Hiroshi Kitadani
- [PAINT](https://youtu.be/mkVyQpmDYG8) · I Don't Like Mondays.
- [PUNKS](https://youtu.be/fCwLp6PyolI) · CHAMELEON LIME WHOOPIEPIE
- [Raise](https://youtu.be/h_y6ajj4BuY) · Chilli Beans.
- [RUN! RUN! RUN!](https://youtu.be/2wVPyo_hnWw) · Maki Otsuki
- [Saikou Toutatsu-ten](https://youtu.be/WHKlMwYHb34) · SEKAI NO OWARI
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
- [We Go!](https://youtu.be/IgEuCx2hYso) · Hiroshi Kitadani

### One Punch Man

- [Chizu ga Nakute mo Modoru kara](https://youtu.be/wrX42MAlRIw) · Makoto Furukawa
- [Get No Satisfied !](https://youtu.be/kVkgXt4l9k4) · JAM Project feat.BABYMETAL
- [Hoshi yori Saki ni Mitsukete Ageru](https://youtu.be/7pd5YTER_tQ) · Hiroko Moriguchi
- [Kanashimi-tachi o Dakishimete](https://youtu.be/yIUnJScUGnI) · Hiroko Moriguchi
- [Seijaku no Apostle](https://youtu.be/LlLiJ72rnp4) · JAM Project
- [Soko ni Aru Akari](https://youtu.be/679BS3tONk0) · Makoto Furukawa
- [THE HERO!!](https://youtu.be/wp_z_eLksQw) · JAM Project

### ONIMAI: I'm Now Your Sister!

- [Himegoto\*Crisisters](https://youtu.be/53MsnhKmTIc) · ONIMAI SISTERS
- [Identeitei Meltdown](https://youtu.be/SID2OofwYyM) · Enako feat. P-Maru-sama.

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

### Oreshura

- [W:Wonder tale](https://youtu.be/b6Gu-GHXouk) · Yukari Tamura

### ORESUKI Are You the Only One Who Loves Me?

- [Papapa](https://youtu.be/d54zeL3vFgM) · Shuka Saitou

### Oshi no Ko

- [Fatal](https://youtu.be/kE-NIGt-S3M) · GEMN
- [Idol](https://youtu.be/IzJ_ioBHrPU) · YOASOBI
- [Mephisto](https://youtu.be/dLlD-dZNACM) · Queen Bee

### \[Oshi no Ko\]

- [Burning](https://youtu.be/Wq6cNNulue4) · Hitsujibungaku
- [Serenade](https://youtu.be/WiYkBISlv0w) · natori
- [TEST ME](https://youtu.be/ePXjA2jXF9I) · CHANMINA

### Our Dating Story: The Experienced You and The Inexperienced Me

- [Aikotoba](https://youtu.be/voc11rGsSe0) · AliA
- [Love You Tender!](https://youtu.be/AvknN5nAMcM) · Maaya Uchida

### Our Last Crusade or the Rise of a New World

- [Against.](https://youtu.be/wdDL6IxOERk) · Kaori Ishihara
- [Koori no Torikago](https://youtu.be/g092KFkdZ5k) · Sora Amamiya

### Our Love Has Always Been 10 Centimeters Apart.

- [Non Fantasy](https://youtu.be/gkh3iVT3lKU) · LIP×LIP
- [Re:Hatsukoi no Ehon](https://youtu.be/NnvtqapOu6g) · HoneyWorks feat. Aki Toyosaki
- [Tokyo Winter Session](https://youtu.be/IR99DA8KEGU) · HoneyWorks feat. Hiroshi Kamiya, Haruka Tomatsu, Yuki Kaji, Kana Asumi, Kenichi Suzumura, Aki Toyosaki

### Ouran High School Host Club

- [Sakura Kiss](https://youtu.be/7wX_nUApNx4) · Chieko Kawabe
- [Shissou](https://youtu.be/fFe7SMLsZxQ) · LAST ALLIANCE

### Overgeared

- [Ray of Emotion](https://youtu.be/obP86ik2Y7A) · TAO
- [SATISFY](https://youtu.be/1bdkMOt8yoU) · Re:name

### Overlord

- [Clattanoia](https://youtu.be/opRwcvqXc7Y) · OxT
- [GO CRY GO](https://youtu.be/yaRhBBkeplE) · OxT
- [HOLLOW HUNGER](https://youtu.be/Tkkp3FhDVxQ) · OxT
- [HYDRA](https://youtu.be/qrvCAJbXc_o) · MYTH & ROID
- [L.L.L.](https://youtu.be/ZHy4sRaYQKI) · MYTH & ROID
- [No Man's Dawn](https://youtu.be/cHJSeMDTk7I) · Mayu Maeshima
- [Silent Solitude](https://youtu.be/KnZhuGMnhds) · OxT
- [VORACITY](https://youtu.be/UhazA6PvjHA) · MYTH & ROID
- [WHEELER-DEALER](https://youtu.be/ItS8ujfGp2U) · OxT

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

### Parallel World Pharmacy

- [Musou-teki Chronicle](https://youtu.be/0qc9Kprsx7M) · Kaori Ishihara

### Parasyte

- [IT'S THE RIGHT TIME](https://youtu.be/hktr9_sRIS0) · Daichi Miura
- [Let Me Hear](https://youtu.be/4dOw3TpoHtk) · Fear, and Loathing in Las Vegas

### Penguindrum

- [DEAR FUTURE](https://youtu.be/dydmLBQXtM0) · coaltar of the deepers feat. Yui Horie

### Persona 5 the Animation

- [Autonomy](https://youtu.be/LOXEWmJ4Js8) · Lyn
- [BREAK IN TO BREAK OUT](https://youtu.be/WHyXZQE7-bQ) · Lyn
- [Dark Sun...](https://youtu.be/D4qurAKMebM) · Lyn
- [INFINITY](https://youtu.be/slsePSVB0Fs) · Lyn

### Ping Pong The Animation

- [Ano Yoake Mae no Bokura ni Tsuite](https://youtu.be/hpKCDA0SH08) · Merengue
- [Tada Hitori](https://youtu.be/kboaffQRIic) · Bakudan Johnny

### Place to Place

- [Acchi de Kocchi de](https://youtu.be/ZAHeU_cZ0zE) · Acchi⇔Kocchi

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

### Plunderer

- [Kokou no Hikari Lonely dark](https://youtu.be/0zsPpTc9HeQ) · Miku Ito
- [Plunderer](https://youtu.be/cBazOlSSNlA) · Miku Ito

### Pokemon

- [1・2・3](https://youtu.be/L9sOpUAJvgI) · After the Rain
- [1・2・3 (Karaage Shimai)](https://youtu.be/0VZP4QOJ4Mw) · Karaage Shimai
- [1・2・3 (Nishikawa-kun to Kirisho)](https://youtu.be/XdjygZKYcPI) · Nishikawa-kun to Kirisho
- [Acacia (GOTCHA!)](https://youtu.be/4dnT-kKIO6Y) · BUMP OF CHICKEN
- [Alola!!](https://youtu.be/oBrgQkanQ5k) · Rica Matsumoto
- [Batsugun Type](https://youtu.be/QDB9jZzLGUA) · Pokemon Ongaku Club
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

### Princess Connect! Re:Dive

- [Connecting Happy!!](https://youtu.be/IiXdKjLKknA) · M・A・O, Miku Ito, Rika Tachibana
- [Lost Princess](https://youtu.be/JwaOXuWWyeE) · M・A・O, Miku Ito, Rika Tachibana
- [Soredemo Tomo ni Aruite Iku](https://youtu.be/0PX-AVa1wEs) · M・A・O, Miku Ito, Rika Tachibana

### Princess Principal

- [The Other Side of the Wall](https://youtu.be/72_Z-JCxacY) · Void\_Chords feat.MARU

### Problem Children Are Coming From Another World, Aren't They?

- [Black†White](https://youtu.be/49mn94gvJ5A) · Iori Nomizu

### Promare

- [Kakusei](https://youtu.be/7u052cW1e1Y) · Superfly
- [Koori ni Tojikomete](https://youtu.be/etTSoUEaTCc) · Superfly

### Pseudo Harem

- [Blouse](https://youtu.be/3UatQKxcVtA) · GOHOBI

### Psycho-Pass

- [abnormalize](https://youtu.be/4jzKaFI8W_s) · Ling tosite sigure
- [All Alone With You](https://youtu.be/E2M_I9BxgcU) · EGOIST
- [bullet](https://youtu.be/6uNc8GNqza4) · Cö shu Nie
- [Enigmatic Feeling](https://youtu.be/sJggzM90uBI) · Ling tosite sigure
- [Fallen](https://youtu.be/bDGvErgFdkw) · EGOIST
- [Namae no Nai Kaibutsu](https://youtu.be/oH25LwzUYTU) · EGOIST
- [Out of Control](https://youtu.be/rqsHvAq4R40) · Nothing's Carved In Stone
- [Q-vism](https://youtu.be/fXcvJM18LM4) · Who-ya Extended
- [Who What Who What](https://youtu.be/EgL-AlqUvkk) · Ling tosite sigure

### Puberty syndrome: Abnormal experiences during adolescence due to sensitivity and instability.

- [Fukashigi no Karte](https://youtu.be/YjrSkBjDVEw) · Atsumi Tanezaki
- [Kimi no Sei](https://youtu.be/KbT3JsJmd14) · the peggies

### Puella Magi Madoka Magica

- [Colorful](https://youtu.be/gcLZSyimDAg) · ClariS
- [Kimi no Gin no Niwa](https://youtu.be/1mix2ls0wE0) · Kalafina
- [Mata Ashita](https://youtu.be/62YJaw3wXe8) · Aoi Yuki
- [misterioso](https://youtu.be/7tNK3BGbd1k) · Kalafina

## R

### Radiant

- [Radiant](https://youtu.be/cMEexfyOwtQ) · Polkadot Stingray
- [Utopia](https://youtu.be/dkPE8EDBFAw) · 04 Limited Sazabys

### Ragna Crimson

- [Kannousei Liberation](https://youtu.be/HzZUIBmstoU) · saji
- [Rinkaku](https://youtu.be/YrtsSHad0f8) · Watashi Kobayashi
- [ROAR](https://youtu.be/Ndy6oMYokTY) · ulma sound junction
- [Sora ni Shime Yuu](https://youtu.be/zOgsJYEF5Cs) · Watashi Kobayashi

### Rainbow

- [A FAR-OFF DISTANCE](https://youtu.be/9H2QUcELuyw) · GALNERYUS
- [We're not alone](https://youtu.be/o57sPCm3JBw) · coldrain

### Ranking of Kings

- [BOY](https://youtu.be/EUF47UGmREU) · King Gnu
- [Flare](https://youtu.be/teOh3lKKU20) · milet
- [Hadaka no Yuusha](https://youtu.be/wWnak7V8hr0) · Vaundy
- [Oz.](https://youtu.be/rjJiMEx_4QA) · yama

### Ranma 1/2

- [Anta Nante.](https://youtu.be/k_ERtBrlSsQ) · riria.
- [Iinazukkyun](https://youtu.be/v7ok0O5AmkA) · ano

### Rascal Does Not Dream of a Sister Venturing Out

- [Muse ni Nacchau](https://youtu.be/tHmgcwuma_A) · Sweet Bullet
- [Otome Note](https://youtu.be/aFNGzwsseB4) · Sweet Bullet

### Rascal Does Not Dream of Santa Claus

- [Snowdrop](https://youtu.be/B479VdwkWmk) · Conton Candy
- [Suiheisen wa Boku no Furukizu](https://youtu.be/d3PyUcXxG6k) · Konomi Kohara

### Re:Creators

- [gravityWall](https://youtu.be/UmboauYnNYk) · SawanoHiroyuki\[nZk\]:Tielle & Gemie
- [NEWLOOK](https://youtu.be/DZU7lqxL1as) · Mashiro Ayano
- [Rubicon](https://youtu.be/RtBBFdQxGFU) · Sangatsu no Phantasia
- [shØut](https://youtu.be/PZjcussnmy4) · SawanoHiroyuki\[nZk\]:Tielle & Gemie

### Re:Monster

- [Into the Fire](https://youtu.be/24OtESIN76o) · CHANSUNG(2PM) & AK-69 feat.CHANGMIN(2AM)

### Re Zero

- [Believe in you](https://youtu.be/zVMdd9GCs9s) · nonoc
- [Ender Ember](https://youtu.be/qbK18D6DgA4) · MYTH & ROID feat. TK (Ling tosite sigure)
- [Long shot](https://youtu.be/kMagC2UvBAQ) · Mayu Maeshima
- [Memento](https://youtu.be/s1x5RmADjRQ) · nonoc
- [NOX LUX](https://youtu.be/3HVpe6GMC_0) · MYTH & ROID
- [Paradisus-Paradoxum](https://youtu.be/9amPGYrVxFA) · MYTH & ROID
- [Realize](https://youtu.be/67LVBH1dv5k) · Konomi Suzuki
- [Recollect](https://youtu.be/UnhtcRJVLlo) · Konomi Suzuki feat. Ashnikko
- [Redo](https://youtu.be/zDzCHBlNAAM) · Konomi Suzuki
- [Reweave](https://youtu.be/UFt2o1ekcME) · Konomi Suzuki
- [STRAIGHT BET](https://youtu.be/C5yc0FPP7po) · MYTH & ROID
- [STYX HELIX](https://youtu.be/nDBgoxSmcm0) · MYTH & ROID
- [theater D](https://youtu.be/BhC50WCgsjs) · MYTH & ROID
- [White White Snow](https://youtu.be/vIWKuW5Cgsk) · nonoc

### Real Girl

- [HiDE the BLUE](https://youtu.be/ylSH1B0qm1w) · BiSH

### Reborn!

- [88](https://youtu.be/CUj-Or54XDg) · LM.C
- [Ameato](https://youtu.be/zJJ4-qCjGWQ) · w-inds.
- [Aoi Yume](https://youtu.be/A6z7ySfr3Zw) · Tsubasa Mori
- [BOYS & GIRLS](https://youtu.be/HOdSHz9M-gU) · LM.C
- [CYCLE](https://youtu.be/SNf_FjP2K7Q) · CHERRYBLOSSOM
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
- [ONE NIGHT STAR](https://youtu.be/6ISHWLTzKQU) · the ARROWS
- [Sakura Rock](https://youtu.be/LIQ9HlgWCAQ) · CHERRYBLOSSOM
- [Smile for...](https://youtu.be/m8SFHkqTj_0) · Aya Ueto
- [STAND UP!](https://youtu.be/yKomC9va4rU) · Lead
- [Suberidai](https://youtu.be/wFCO7T-xb1w) · Tsubasa Mori
- [Yume no Manual](https://youtu.be/B8DQGQ1KSDM) · CHERRYBLOSSOM

### Record of Grancrest War

- [PLEDGE](https://youtu.be/JtRMmDoLA7c) · ASCA
- [Rin](https://youtu.be/wQVdvMxH22A) · ASCA
- [Shoudou](https://youtu.be/8WJrKigX-iI) · Mashiro Ayano
- [starry](https://youtu.be/a-RodOCDKXU) · Mashiro Ayano

### Record of Ragnarok

- [Fukahi](https://youtu.be/6MXkHnMlWk4) · SymaG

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

### Reincarnated as a Sword

- [more\<STRONGLY](https://youtu.be/ityCyrtAPck) · Maon Kurosaki
- [Tensei shitara Ken Deshita](https://youtu.be/Nt-ZYCuhKvo) · KISIDA KYODAN & THE AKEBOSI ROCKETS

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

- [Centimeter](https://youtu.be/e_1P-EX-mz8) · the peggies
- [Endroll](https://youtu.be/hCUmfCiFqig) · Amber's
- [Endroll (Ballad Version)](https://youtu.be/CgZeb1I6e4Y) · Amber's
- [FIRST DROP](https://youtu.be/KD0CpWSK5R0) · halca
- [Himitsu Koigokoro](https://youtu.be/n01B9lM7QV0) · CHiCO with HoneyWorks
- [Ienai](https://youtu.be/N5mtThfDp_Q) · MIMiNARI feat. asmi
- [Kokuhaku Bungee Jump](https://youtu.be/o1-6513uktk) · halca
- [Renai Milli Film](https://youtu.be/quP9xhJ774I) · halca

### Restaurant to Another World

- [Chiisana Hitotsubu](https://youtu.be/TH50vFg00kM) · Kiyono Yasuno
- [One In A Billion](https://youtu.be/G_g8fW99NTA) · Wake Up, May'n!

### Revolutionary Girl Utena

- [Rondo-revolution](https://youtu.be/Y_0VKKoj-A0) · Masami Okui

### Ride Your Wave

- [Brand New Story](https://youtu.be/1gOljUOn5Os) · GENERATIONS from EXILE TRIBE

### Road to Ninja: Naruto the Movie

- [Sore de wa, Mata Ashita](https://youtu.be/qCCV81vGAcs) · ASIAN KUNG-FU GENERATION

### Rokka: Braves of the Six Flowers

- [Black Swallowtail](https://youtu.be/FNtlAPi-y5I) · UROBOROS
- [Cry for the Truth](https://youtu.be/Cy6kzKgudAE) · MICHI
- [Dance in the Fake](https://youtu.be/5zDirMZuEvY) · Yoko Hikasa
- [Secret Sky](https://youtu.be/eRWy0HXN3wA) · MICHI

### Rosario + Vampire

- [COSMIC LOVE](https://youtu.be/s6n-_-4kG1s) · Nana Mizuki
- [Dancing in the velvet moon](https://youtu.be/sjEFk-eos0o) · Nana Mizuki
- [DISCOTHEQUE](https://youtu.be/pQ6oN4Auwdw) · Nana Mizuki
- [Trinity Cross](https://youtu.be/fU3kE_gnXUE) · Nana Mizuki

### Run with the Wind

- [Catch up, latency](https://youtu.be/xbJRLVgue8M) · UNISON SQUARE GARDEN
- [Kaze Tsuyoku, Kimi Atsuku.](https://youtu.be/wWs-acF53vA) · Q-MHz feat. Mitsuhiro Hidaka a.k.a. SKY-HI
- [Michi](https://youtu.be/SJdr0kCWqdo) · Taichi Mukai
- [Reset](https://youtu.be/EzNuykE1y80) · Taichi Mukai

### Rurouni Kenshin

- [1/2](https://youtu.be/IDPIe-b7NFM) · Makoto Kawamoto
- [1/3 no Junjou na Kanjou](https://youtu.be/tDs0W-wo8dI) · SIAM SHADE
- [HEART OF SWORD ~Yoake Mae~](https://youtu.be/OAousczRk0s) · T.M.Revolution
- [It's gonna rain!](https://youtu.be/0hyn4-o8_kM) · Bonnie Pink
- [Kimi ni Fureru dake de](https://youtu.be/61wLLiFVpCU) · CURIO
- [Namida wa Shitteiru](https://youtu.be/p-1dpwsmMZw) · Mayo Suzukaze
- [Sobakasu](https://youtu.be/0DBkXcDU270) · Judy and Mary
- [Tactics](https://youtu.be/4t_PYJolWIw) · THE YELLOW MONKEY
- [the Fourth Avenue Cafe](https://youtu.be/h7iFEiy7-u0) · L'Arc~en~Ciel

## S

### Sabikui Bisco

- [Houkou](https://youtu.be/_zFOUBY1jK8) · Natsuki Hanae
- [Kaze no Oto sae Kikoenai](https://youtu.be/TCtln32ZQXY) · JUNNA

### Saekano: How to Raise a Boring Girlfriend

- [Colorful.](https://youtu.be/klbXQsHkHkA) · Miku Sawai
- [Kimi-iro Signal](https://youtu.be/vut9tq6PzT0) · Luna Haruna
- [Sakura-iro Diary](https://youtu.be/gCh8l3l-OA8) · Moso Calibration
- [Seishun Prologue](https://youtu.be/W7to64mQcMk) · Moso Calibration
- [Stella Breeze](https://youtu.be/phSV6nVx8DA) · Luna Haruna

### Saga of Tanya the Evil

- [JINGO JUNGLE](https://youtu.be/w4saikdG9pQ) · MYTH & ROID
- [Remembrance](https://youtu.be/k-7tg5ek5Io) · MYTH & ROID
- [Why? RED induction](https://youtu.be/pqb4m84RsLE) · MYTH & ROID

### Sailor Moon

- [HEART MOVING](https://youtu.be/P1FkD9FEWuI) · Misae Takamatsu (Sakura Sakura)
- [Moonlight Densetsu](https://youtu.be/obfP1lxjcXY) · DALI
- [Princess Moon](https://youtu.be/-F3Lf0fdBBc) · Ushio Hashimoto feat. Apple Pie

### Sakamoto Days

- [Dandelion](https://youtu.be/Q5xuoiVvWUg) · go!go!vanillas
- [Futsuu](https://youtu.be/fvCxEfjZB0Y) · Conton Candy
- [Method](https://youtu.be/UEJsQAEPsmc) · Kroi
- [Somebody help us](https://youtu.be/f9oTHp0GIQE) · Vaundy

### Sakura Trick

- [Kiss(and)Love](https://youtu.be/92pavWBttD4) · SAKURA∗TRICK

### Samurai Champloo

- [Battlecry](https://youtu.be/pTrNdtFQbek) · Nujabes feat. Shing02
- [FLY](https://youtu.be/l42KfnI0pR8) · tsutchie feat.AZUMA RIKI \[SMALL CIRCLE OF FRIENDS\]
- [san francisco](https://youtu.be/crOy_92pmSo) · midicronica
- [Shiki no Uta](https://youtu.be/UQbcyOxqDFw) · MINMI
- [Who's Theme](https://youtu.be/2loY-oxBE64) · MINMI
- [YOU](https://youtu.be/_VpSJvoQrXc) · tsutchie feat.KAZAMI

### Sankarea

- [Above your hand](https://youtu.be/W-f95zdSw4U) · Annabel
- [Esoragoto](https://youtu.be/nlwoLN8ZdZM) · nano.RIPE

### Sasaki and Miyano

- [Mabataki](https://youtu.be/NTDmlBHCIxY) · Miracle Chimpanzee

### Say "I love you".

- [slow dance](https://youtu.be/YhZV6wmn1Dc) · Suneohair

### Sayonara Zetsubou Sensei

- [Gouin ni Mai Yeah~](https://youtu.be/jv9k2YHyGLw) · Zetsubou Shoujo-tachi
- [Hito toshite Jiku ga Bureteiru](https://youtu.be/K_ctPFhbRUo) · Kenji Ohtsuki to Zetsubou Shoujo-tachi
- [Zessei Bijin](https://youtu.be/U3PxQwPUlTI) · Zetsubou Shoujo-tachi

### School Days

- [Ai no Kakera](https://youtu.be/CY7Pgl_uzYo) · Miyuki Hashimoto
- [Namida no Riyuu](https://youtu.be/bdoSuxFxRT4) · Minami Kuribayashi

### School-Live!

- [F・Rie・N・D・Shi・Ta・I](https://youtu.be/iUiP1UuwHi0) · Gakuen Seikatsu-bu

### Science Fell in Love, So I Tried to Prove It

- [PARADOX](https://youtu.be/5NHrLGlKMnA) · Sora Amamiya
- [Turing Love](https://youtu.be/npSw6gt4PqI) · Akari Nanao feat. Sou

### Scum's Wish

- [Heikousen](https://youtu.be/XrnKERoTKAE) · Sayuri
- [Uso no Hibana](https://youtu.be/WRhDPIfdMMc) · 96neko

### Secrets of the Silent Witch

- [Feel](https://youtu.be/OaQjDNoQV2E) · Hitsujibungaku
- [mild days](https://youtu.be/Z9v1CMwUxRs) · Hitsujibungaku

### Seirei Gensouki: Spirit Chronicles

- [Auftakt](https://youtu.be/agf0646VYJM) · Aguri Onishi
- [Elder flower](https://youtu.be/s1zcMLByAyA) · Aguri Onishi
- [Harumachi Uta](https://youtu.be/Huf9Gwbxh5g) · Nanaka Suwa
- [New story](https://youtu.be/nWlu39yFfZ4) · Marika Kohno

### Seitokai Yakuindomo

- [Aoi Haru](https://youtu.be/lvsq0ck-3dY) · angela
- [Yamato Nadeshiko Education](https://youtu.be/PW_-JlF7ugQ) · Triple Booking

### Sentenced to Be a Hero

- [Kill the Noise](https://youtu.be/1hG6iebBjFM) · SPYAIR

### Seraph of the End: Battle in Nagoya

- [Orarion](https://youtu.be/nGqN5JUg14E) · yanaginagi
- [Two souls -toward the truth-](https://youtu.be/q1bOcZelrlY) · fripSide

### Seraph of the End: Vampire Reign

- [scaPEGoat](https://youtu.be/UM7cvoa5q0E) · SawanoHiroyuki\[nZk\]:Yosh
- [X.U.](https://youtu.be/3jXiv7C_PVE) · SawanoHiroyuki\[nZk\]:Gemie

### Serial Experiments Lain

- [DUVET](https://youtu.be/o7fgFaXKVa0) · BOA

### Servamp

- [Deal with](https://youtu.be/kZADmTBbTEk) · OLDCODEX
- [sunlight avenue](https://youtu.be/qOFt8OFOybc) · Takuma Terashima

### Shadows House

- [Nainai](https://youtu.be/vWx5QqR-Fqc) · ReoNa

### Shaman King

- [Adieu](https://youtu.be/odOKZcgM2qE) · Yui Horie
- [#Boku no Yubisaki](https://youtu.be/Mv4WEKEA8Jw) · Megumi Hayashibara
- [Courage Soul](https://youtu.be/6TKrguSn7pg) · Yoko Hikasa
- [Get up! Shout!](https://youtu.be/MEqgAMKBtZY) · Nana Mizuki
- [Hazuki](https://youtu.be/s8GilPhiScw) · saji
- [Osorezan Revoir](https://youtu.be/ZoeZ35YQdG8) · Megumi Hayashibara
- [Over Soul](https://youtu.be/G85XxnQyI0A) · Megumi Hayashibara
- [Soul salvation](https://youtu.be/N4smofVwRl8) · Megumi Hayashibara

### Shangri-La Frontier

- [Ace](https://youtu.be/-BGP4PG_aV8) · CHiCO
- [BROKEN GAMES](https://youtu.be/k6FdQMCiPME) · FZMZ
- [Danger Danger](https://youtu.be/rvFfHgNlj-I) · FZMZ feat. icy
- [Frontiers](https://youtu.be/8cAYlTjVdsQ) · Awich
- [Gajumaru ~Heaven in the Rain~](https://youtu.be/aNyz66cQbYY) · ReoNa
- [QUEEN](https://youtu.be/1r75nGkUA_A) · LiSA
- [realitYhurts.](https://youtu.be/oaZdwO4A6zE) · CVLTE

### Shield Hero

- [RISE](https://youtu.be/e1e__KhL_hI) · MADKID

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

### Shomin Sample

- [Ichizu Recipe](https://youtu.be/2sUU-sUVGv8) · Idol College
- [Twilight ni Kienaide](https://youtu.be/pG73Xg6dAxs) · Yumi Hara

### Shouwa Genroku Rakugo Shinjuu

- [Usurahi Shinjuu](https://youtu.be/0qymtn27PoM) · Megumi Hayashibara

### Silver Spoon

- [Hello Especially](https://youtu.be/tHsXq-itUsI) · SUKIMASWITCH
- [kiss you](https://youtu.be/H2cbmtLHtM0) · miwa

### Sing "Yesterday" For Me

- [Aoibashi](https://youtu.be/zHi6AeKaH2U) · Sayuri
- [Kago no Naka ni Tori](https://youtu.be/qos0DriiFKk) · yourness

### SK8 the Infinity

- [Infinity](https://youtu.be/qWfnM-8yyBc) · Yuuri
- [Paradise](https://youtu.be/2LaFx6KywVQ) · Rude-α

### Skeleton Knight in Another World

- [Aa, Waga Roman no Michi yo](https://youtu.be/MeZ6ECW4tWk) · PelleK
- [Bokura ga Oroka da Nante Dare ga Itta](https://youtu.be/xIzBdq1CcH0) · DIALOGUE+

### Skip and Loafer

- [Hanauta to Mawarimichi](https://youtu.be/UkTyewofboI) · Rikako Aida
- [Mellow](https://youtu.be/4edSa-OFjGU) · Keina Suda

### Slam Dunk

- [Dai Zero Kan](https://youtu.be/-eUYBNIntTI) · 10-FEET

### Sleepy Princess in the Demon Castle

- [Gimmme!](https://youtu.be/Yul78MVocq8) · ORESAMA

### Smoking Behind the Supermarket with You

- [Fiction](https://youtu.be/T5yEypWLMM8) · imase
- [Ichijiku Kemuri](https://youtu.be/lPHThxD3pP0) · Zutto Mayonaka de Ii no ni.
- [Kuzuri Nen](https://youtu.be/UGjdBR5-9t0) · Zutto Mayonaka de Ii no ni.
- [NIGHT DANCER](https://youtu.be/0t0HtFYjcU8) · imase

### So I Can't Play H

- [Reason why XXX](https://youtu.be/T7XC9jFl-Fk) · Sayaka Sasaki

### So I'm a Spider, So What?

- [Bursty Greedy Spider](https://youtu.be/6jqpBoNKz6Q) · Konomi Suzuki

### Solo Leveling

- [LEveL](https://youtu.be/MUQIQLsfGDY) · SawanoHiroyuki\[nZk\] TOMORROW X TOGETHER
- [ReawakeR](https://youtu.be/o4rpy5gaUJw) · LiSA feat. Felix
- [request](https://youtu.be/zUWp--XylNo) · krage
- [UN-APEX](https://youtu.be/ti6Mbd5Tx-0) · TK from Ling tosite sigure

### Somali and the Forest Spirit

- [Arigatou wa Kocchi no Kotoba](https://youtu.be/GQ6Btmz7SeA) · Naotaro Moriyama
- [Kokoro Somali](https://youtu.be/mS7F5deVVx0) · Inori Minase

### Sonny Boy

- [Shounen Shoujo](https://youtu.be/XU7f1Lo75zw) · Ging Nang BOYZ

### Soul Eater

- [Ai ga Hoshii yo](https://youtu.be/kJBZSnkEwJI) · Shion Tsuji
- [Ao no Kaori](https://youtu.be/sUXydhduCso) · Yui Makino
- [Bakusou Yume Uta](https://youtu.be/JaoduykWM_4) · Diggy-MO'
- [Counter Identity](https://youtu.be/wHMMzb_TYGk) · UNISON SQUARE GARDEN
- [I Wanna Be](https://youtu.be/dLB75cA_cRA) · STANCE PUNKS
- [Northern Lights](https://youtu.be/WxqUnRaVisw) · HOW MERRY MARRY
- [PAPERMOON](https://youtu.be/UCSUreTFd1s) · Tommy heavenly6
- [Style.](https://youtu.be/tqczZbO0uE8) · Kana Nishino

### Sound! Euphonium

- [DREAM SOLISTER](https://youtu.be/tnAmGvb_eUM) · TRUE
- [Soundscape](https://youtu.be/Vq-Fx1XcbLE) · TRUE
- [Tutti!](https://youtu.be/3Fv9q5uDEDE) · Kitauji Quartet
- [Vivace!](https://youtu.be/TsmnaZ3VZK0) · Kitauji Quartet

### Space☆Dandy

- [Viva Namida](https://youtu.be/Qv7e8MZRIEQ) · Yasuyuki Okamura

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

### SSSS.GRIDMAN

- [UNION](https://youtu.be/CUCh9TqLUso) · OxT
- [youthful beautiful](https://youtu.be/R9sCQhbjieI) · Maaya Uchida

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

### Strike the Blood

- [Fight 4 Real](https://youtu.be/bk6GlYshgmw) · ALTIMA
- [signal](https://youtu.be/WNg3mK0-tN0) · Kanon Wakeshima
- [Strike the Blood](https://youtu.be/P0fS2GyRaJQ) · KISIDA KYODAN & THE AKEBOSI ROCKETS

### Summer Time Rendering

- [Hoshi ga Oyogu](https://youtu.be/n-WBKL8wPuQ) · Macaroni Empitsu
- [Kaika](https://youtu.be/DwlLgthKlTE) · cadode
- [Natsuyume Noisy](https://youtu.be/symoNlVe_no) · Asaka
- [Shitsuren Song Takusan Kiite Naite Bakari no Watashi wa Mou.](https://youtu.be/8Uhfd5AzvX4) · riria.

### Summoned to Another World for a Second Time

- [Be ambitious!!!](https://youtu.be/JDqAzC2RvQI) · Maybe ME

### Suppose a Kid From the Last Dungeon Boonies Moved to a Starter Town

- [I'mpossible?](https://youtu.be/rx9uKIALHEs) · Luce Twinkle Wink☆
- [Tatoeba Sore wa Yuuki no Mahou](https://youtu.be/ofcT8VdZxjU) · Haruka Yamazaki

### Suzume

- [Kanata Haruka](https://youtu.be/y6YwiNFuTtw) · RADWIMPS
- [Kenka o Yamete](https://youtu.be/s88b_BG88Gc) · Naoko Kawai
- [Rouge no Dengon](https://youtu.be/F9lYzWkz8Zs) · Yumi Arai
- [Suzume](https://youtu.be/9LW9DpmhrPE) · RADWIMPS feat. Toaka
- [SWEET MEMORIES (Re-Mix Version)](https://youtu.be/O5QpdAfNlCw) · Seiko Matsuda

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
- [I will...](https://youtu.be/66ExbVl6LV0) · Eir Aoi
- [IGNITE](https://youtu.be/XXV6oIory8s) · Eir Aoi
- [INNOCENCE](https://youtu.be/ELQL6P21ZFg) · Eir Aoi
- [Iris](https://youtu.be/mmeDg1gtj1Y) · Eir Aoi
- [longing](https://youtu.be/Eppci-N4UOs) · Sayaka Kanda
- [Niji no Kanata ni](https://youtu.be/GICwp59Hags) · ReoNa
- [Niji no Oto](https://youtu.be/us70EBXslAM) · Eir Aoi
- [No More Time Machine](https://youtu.be/LvKSkwk4DoA) · LiSA
- [Overfly](https://youtu.be/Wm85WWsyOo0) · Luna Haruna
- [RESISTER](https://youtu.be/_Zo87EDFGyw) · ASCA
- [Resolution](https://youtu.be/6sI4FQZfe0E) · Haruka Tomatsu
- [Ryuusei](https://youtu.be/TuFBgo-hnMI) · Eir Aoi
- [Separate Ways](https://youtu.be/5164DjFYf0k) · Haruka Tomatsu
- [Shirushi](https://youtu.be/M6_7CyDVdPM) · LiSA
- [smile for you](https://youtu.be/wFjPOOYTFnI) · Sayaka Kanda
- [Startear](https://youtu.be/apihZDgqkIQ) · Luna Haruna
- [To see the future](https://youtu.be/IqfDmoNDvDY) · Tomori Kusunoki
- [Ubiquitous dB](https://youtu.be/ozx4R6usDbw) · Sayaka Kanda
- [unlasting](https://youtu.be/z9N_5CcYAio) · LiSA
- [Yuke](https://youtu.be/r2t7T-i5COA) · LiSA
- [Yume Sekai](https://youtu.be/U7ETmpacZOE) · Haruka Tomatsu

## T

### Taboo Tattoo

- [Belief](https://youtu.be/E9lGm9hwZ38) · May'n

### Tada Never Falls In Love

- [Otomodachi Film](https://youtu.be/2eKcgyBLPqE) · Masayoshi Oishi

### Takopi's Original Sin

- [Glass no Sen](https://youtu.be/V2j5lOOn_PU) · Tele
- [Happy Lucky Chappy](https://youtu.be/zE17PudRSL8) · ano

### Takt Op.Destiny

- [SYMPHONIA](https://youtu.be/lt7ReVor5Es) · Mika Nakashima
- [Takt](https://youtu.be/f_uWREhJ2Vk) · ryo (supercell) feat. Mafumafu, gaku

### Talentless Nana

- [Bakemono to Yobarete](https://youtu.be/-NzNM5FmNDU) · Chiai Fujikawa
- [Broken Sky](https://youtu.be/6SCoDx0D46M) · Miyu Tomita

### Tales of Zestiria the X

- [calling](https://youtu.be/x9aw_p4nLPg) · fhána
- [Kaze no Uta](https://youtu.be/phjJEQp0678) · FLOW

### Tamako Love Story

- [Principle](https://youtu.be/RkeP25WRe00) · Aya Suzaki

### Teasing Master Takagi-san

- [Ai Uta](https://youtu.be/5LLu-WKm74I) · Rie Takahashi
- [AM11:00](https://youtu.be/YHDS1D-Xz7Y) · Rie Takahashi
- [Jitensha](https://youtu.be/qpPFZ9_DILw) · Rie Takahashi

### Terror in Resonance

- [Dare ka, Umi o.](https://youtu.be/uw25cRdZi_0) · Aimer
- [Trigger](https://youtu.be/oT33MXomUPs) · Yuuki Ozaki(from Galileo Galilei)

### Texhnolyze

- [Tsuki no Uta](https://youtu.be/4d_UMxlMV7k) · GACKT

### That Time I Got Reincarnated as a Slime

- [Another colony](https://youtu.be/PEEsHhrtN8o) · TRUE
- [Believer](https://youtu.be/yEVeiJLAcDA) · Rin Kurusu
- [Esoragoto](https://youtu.be/NQPdN4udyQY) · Eir Aoi
- [Hymnal](https://youtu.be/40dW3gN06l4) · Azusa Tadokoro
- [Katsubou](https://youtu.be/SubxSk7MxHU) · CiON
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
- [SPARKLES](https://youtu.be/sHo-J89nmAM) · STEREO DIVE FOUNDATION
- [STORYSEEKER](https://youtu.be/uN-9Iy_WntY) · STEREO DIVE FOUNDATION
- [Storyteller](https://youtu.be/eAYbS9G-FQU) · TRUE
- [TACTIC](https://youtu.be/26E9P78PVnY) · Daoko
- [Walk on your way](https://youtu.be/RHrLHckGkMA) · Eir Aoi

### The 100 Girlfriends Who Really, Really, Really, Really, REALLY Love You

- [Arigato, Daisuki ni Natte Kurete](https://youtu.be/5lHN-adhBrs) · Rentaro Family
- [Daidaidaidaidaisuki na Kimi e♡](https://youtu.be/fBm66d5YSvs) · Kaede Hondo, Miyu Tomita, Maria Naganawa, Asami Seto, Ayaka Asai
- [Kyou no Ending wa Watashi ga Kaitotta kara Suki ni Shite Ii wa yo ne♡](https://youtu.be/bt-crbAkn7g) · Sumire Uesaka
- [Sweet Sign](https://youtu.be/ZHdWwb2KQQw) · Nako Misaki
- [Unmei?](https://youtu.be/g07glt58MLQ) · Amane Shindo, Rie Takahashi, Lynn, Kanon Takao

### The 8th son? Are you kidding me?

- [Tsukiakari no Monologue](https://youtu.be/C27ZzBqlNAQ) · AKINO arai×AKINO from bless4

### The Ancient Magus' Bride

- [Here](https://youtu.be/2BMp7mOs450) · JUNNA
- [Tsuki no Mou Hanbun](https://youtu.be/PWavjarfaK8) · AIKI & AKINO from bless4
- [Wa -cycle-](https://youtu.be/SP-k9OeA2Ts) · Hana Itoki
- [You](https://youtu.be/34wQQnerT4c) · May'n

### The Angel Next Door Spoils Me Rotten

- [Gift](https://youtu.be/gdcP-s7zXio) · Masayoshi Oishi
- [Heavy Rotation](https://youtu.be/BjBIYXkOXQA) · Manaka Iwami & Haruka Shiraishi feat. Taito Ban, Taku Yashiro, Kensho Ono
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

### The Aristocrat's Otherworldly Adventure: Serving Gods Who Go Too Far

- [Nana-iro no Enogu de](https://youtu.be/SnL4s9jjbbs) · Nanaland
- [Preview](https://youtu.be/4aFDHcgdMyE) · Aya Uchida

### The Asterisk War

- [Brand-new World](https://youtu.be/ZXbw1_YEJj8) · Shiena Nishizawa
- [The Asterisk War](https://youtu.be/DHC0kUv6_6M) · Shiena Nishizawa
- [Waiting for the rain](https://youtu.be/vgAopceoMgk) · Maaya Sakamoto

### The Beginning After The End

- [KINGSBLOOD](https://youtu.be/7ar7GYFOMuo) · KALA
- [Mahiru no Tsuki](https://youtu.be/P7ylas76Fe8) · seiza

### The Boy and the Heron

- [Chikyuugi](https://youtu.be/zO-iApOlZHE) · Kenshi Yonezu

### The Brilliant Healer's New Life in the Shadows

- [Light Maker](https://youtu.be/ziS0jFIBQZA) · bokula.
- [Tsuki ni Negau](https://youtu.be/RDuHsE_PkaE) · sorato

### The Case Study of Vanitas

- [0 (zero)](https://youtu.be/zO51vOKcmWw) · LMYK
- [salvation](https://youtu.be/FIahEVlIseE) · MONONKVL
- [Sora to Utsuro](https://youtu.be/_058b3pqzjI) · Sasanomaly
- [Your Name](https://youtu.be/IewxynZA6Qo) · Little Glee Monster

### The Cat Returns

- [Kaze ni Naru](https://youtu.be/eQj3uvNP4Ew) · Ayano Tsuji

### The Dangers in My Heart

- [Boku wa...](https://youtu.be/ipiQ0lpayoo) · Atarayo
- [Koishiteru Jibun Sura Aiserunda](https://youtu.be/TXdKMcu8M5g) · Kohana Lam
- [Shayou](https://youtu.be/hcb_QNndmsc) · Yorushika
- [Suu Sentimental](https://youtu.be/-RWFLeeSOxY) · Kohana Lam

### The Day I Became a God

- [Goodbye Seven Seas](https://youtu.be/HpMLfcktBnE) · Jun Maeda×yanaginagi
- [Kimi to Iu Shinwa](https://youtu.be/fmv9HL0cUu4) · Jun Maeda×yanaginagi
- [Takaramono ni Natta Hi](https://youtu.be/-sLIAhftgHo) · Jun Maeda×yanaginagi

### The Demon Girl Next Door

- [Machikado Tangent](https://youtu.be/4koCpY4iYhI) · shami momo
- [Yoimachi Cantare](https://youtu.be/vTDSUOlLhwg) · Kouro Machikado

### The Demon Sword Master of Excalibur Academy

- [1000-nen Ai](https://youtu.be/2LCnCW4Br2Y) · Chiai Fujikawa

### The Detective Is Already Dead

- [Kodou](https://youtu.be/QRjD85OqL9g) · Kagura Nana
- [Koko de Ikiteru](https://youtu.be/nWwbeG58V6I) · mary×jon-YAKITORY

### The Devil is a Part-Timer!

- [Gekka](https://youtu.be/HdsGlIJIt58) · nano.RIPE
- [Mizukagami no Sekai](https://youtu.be/QMHsBaevDfM) · Marina Horiuchi
- [Star Chart](https://youtu.be/CYznTZaGMZo) · nano.RIPE
- [Tsumabiku Hitori](https://youtu.be/p_4S2ugrUAw) · nano.RIPE
- [WITH](https://youtu.be/Rvp_C_UKF2Y) · Minami Kuribayashi
- [ZERO!!](https://youtu.be/se4VTu6SK4E) · Minami Kuribayashi

### The Disappearance of Haruhi Suzumiya

- [Yasashii Boukyaku](https://youtu.be/57HsXTjPUko) · Minori Chihara

### The Disastrous Life of Saiki K.

- [Ψ desu I LIKE YOU](https://youtu.be/jGwi0JplgDk) · Dempagumi.inc
- [Ψ Hakkenden!](https://youtu.be/Dj7tbkVcahU) · Dempagumi.inc
- [Oteage Psychics](https://youtu.be/0N7UhOgrsvY) · Shiggy Jr.
- [Sai Ψ Sai Kouchou!](https://youtu.be/AG8IPniOqSY) · Dempagumi.inc

### The Dreaming Boy is A Realist

- [Paraglider](https://youtu.be/m8d4T8QKrDs) · Kaori Ishihara
- [#Yume wa Mijikashi Koiseyo Otome](https://youtu.be/XL0_Yl3waf0) · Akiho Suzumoto

### The Duke of Death and His Maid

- [Nocturne](https://youtu.be/jmFs-Xdkps8) · Ayumi Mano

### The Dungeon of Black Company

- [Shimi](https://youtu.be/m-l_dabftnA) · HOWL BE QUIET
- [World Is Mine](https://youtu.be/4b3MWBj6niY) · HUMBREADERS

### The Eden of Grisaia

- [Kimi o Sagashi ni](https://youtu.be/fkznkkm9TFI) · Yoshino Nanjo
- [Setsuna no Kajitsu](https://youtu.be/xLBavhRoWd0) · Maon Kurosaki
- [Tasogare no Starlight](https://youtu.be/C3jr3YbaEFE) · Yoshino Nanjo

### The Elusive Samurai

- [Kamakura STYLE](https://youtu.be/t0vHZMtFw8Q) · BotchiBoromaru

### The Eminence in Shadow

- [Darling in the Night](https://youtu.be/28LA40XBBJM) · Shichikage
- [Everything is Changing](https://youtu.be/8SYZODsEEwg) · Mayu Maeshima
- [grayscale dominator](https://youtu.be/Or2djDhg1jk) · OxT
- [HIGHEST](https://youtu.be/T9MLjIsfUOU) · OxT

### The Executioner and Her Way of Life

- [Paper Bouquet](https://youtu.be/A0aXWSCbik8) · Mili
- [Tomoshibi Serenade](https://youtu.be/1UP7iK9Zmf0) · ChouCho

### The Exiled Heavy Knight Knows How to Game the System

- [Awake](https://youtu.be/_IMGP2GzfYE) · SPYAIR
- [Contemporary Dance](https://youtu.be/9aQPAEo_iUI) · PompadollS
- [Rewrite the Answer](https://youtu.be/50C6XFeSIBg) · Tokoyami Towa

### The Faraway Paladin

- [Shirushibi](https://youtu.be/kOR-8Dyxd5s) · yanaginagi
- [The Sacred Torch](https://youtu.be/XXMsN7_7cuA) · H-el-ical//

### The Fragrant Flower Blooms With Dignity

- [Hare no Hi ni](https://youtu.be/CFZKYvBVTmQ) · Reira Ushio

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

### The Garden of Sinners

- [Kimi ga Hikari ni Kaete Iku](https://youtu.be/PrXClc6tIMM) · Kalafina
- [oblivious](https://youtu.be/UI8Iy7kmRxo) · Kalafina

### The Garden of Words

- [Rain](https://youtu.be/kKYoH7O1Kdg) · Motohiro Hata

### The Genius Prince's Guide to Raising a Nation Out of Debt

- [Hitori to Kimi to](https://youtu.be/ZSDnbvd7HsA) · Yoshino Nanjo
- [LEVEL](https://youtu.be/LbvsV5jp-RE) · yanaginagi×THE SIXTH LIE

### The Girl I Like Forgot Her Glasses

- [NAME](https://youtu.be/5-SBalhMAJA) · Tsuzuri

### The God of High School

- [Contradiction](https://youtu.be/YMYxb_7m6o4) · KSUKE feat. Tyler Carter
- [WIN](https://youtu.be/rSHbV5010kw) · CIX

### The Great Jahy Will Not Be Defeated!

- [Fightin★Pose](https://youtu.be/jGYshn4pCrk) · Yui Ogura
- [Petals](https://youtu.be/q5VmEP5-n4o) · Miho Okasaki
- [Seikatsu Konkyuu Dame Dinero](https://youtu.be/870vsPX2a5o) · Sumire Uesaka
- [Tsumari wa Itsumo Kujikenai!](https://youtu.be/D2PAGHD-qT8) · NEGI☆U

### The Greatest Demon Lord is Reborn as a Typical Nobody

- [Be My Friend!!!](https://youtu.be/d6xf9z8oh78) · Ayaka Ohashi
- [reincarnation](https://youtu.be/4EhGP8F2HVU) · ChouCho

### The Heroic Legend of Arslan

- [Boku no Kotoba de wa Nai Kore wa Boku-tachi no Kotoba](https://youtu.be/cv0PUmi36DE) · UVERworld
- [Lapis Lazuli](https://youtu.be/0MACMIRwtpM) · Eir Aoi
- [One Light](https://youtu.be/JQslllt_428) · Kalafina
- [Uzu to Uzu](https://youtu.be/0OmteKsPdak) · NICO Touches the Walls

### The Hidden Dungeon Only I Can Enter

- [Nemophila](https://youtu.be/btZuFGBE-0Q) · Coalamode.
- [Pyramid Daigyakuten](https://youtu.be/xjy5YkTkNHs) · Spira Spica

### The Ice Guy and His Cool Female Colleague

- [FROZEN MIDNIGHT](https://youtu.be/29DDvqC6OjI) · Takao Sakuma
- [Linaria](https://youtu.be/XWIWUWZmrcc) · Nowlu

### The Iceblade Sorcerer Shall Rule the World

- [Dystopia](https://youtu.be/MLoCLzjdQQo) · Sizuk feat. AYAME(from AliA)
- [Loud Hailer](https://youtu.be/TfORCxzVhUc) · Maaya Uchida

### The Irregular at Magic High School

- [grilletto](https://youtu.be/T7Y1xGI6ncs) · GARNiDELiA
- [Howling](https://youtu.be/XS8_e29Jjl8) · ASCA
- [Millenario](https://youtu.be/S6kCnQ88Go4) · ELISA
- [Mirror](https://youtu.be/djTwko5rWck) · Rei Yasuda
- [Rising Hope](https://youtu.be/wqmn8LewOew) · LiSA

### The Kawai Complex Guide to Manors and Hostel Behavior

- [Itsuka no, Ikutsuka no Kimi to no Sekai](https://youtu.be/MqBsLtindR0) · fhána

### The Kingdoms of Ruin

- [Kieru made](https://youtu.be/VvgMV8Ef8ag) · Hana Hope
- [Prayer](https://youtu.be/io4uwSu4WAE) · Who-ya Extended

### The Last: Naruto the Movie

- [Hoshi no Utsuwa](https://youtu.be/JPiQQ6Ks6p0) · SUKIMASWITCH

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

### The Numbers

- [Rin! Rin! Hi! Hi!](https://youtu.be/SC049QkHuKk) · Hashiguchikanaderiya hugs The Super Ball

### The Ossan Newbie Adventurer, Trained to Death by the Most Powerful Party, Became Invincible

- [Kouya ni Sake yo Boukensha-tachi](https://youtu.be/JQuF8WFs2JQ) · Akira Kushida
- [Sagashimono](https://youtu.be/dRhy-gSLqhM) · Chiai Fujikawa

### The Pet Girl of Sakurasou

- [DAYS of DASH](https://youtu.be/asSqfb7YP4Y) · Konomi Suzuki
- [Yume no Tsuzuki](https://youtu.be/NPc__cmzLL8) · Konomi Suzuki

### The Promised Neverland

- [Identity](https://youtu.be/LQgVtmsrQ_A) · Kiro Akiyama
- [Lamp](https://youtu.be/hDRUbjhQx4Y) · Cö shu Nie
- [Mahou](https://youtu.be/Nuhp848z-gE) · Myuk
- [Touch off](https://youtu.be/GA9Yw5t-Mto) · UVERworld
- [Zettai Zetsumei](https://youtu.be/P9SX0AMi3To) · Cö shu Nie

### The Quintessential Quintuplets

- [Gotoubun no Hanayome ~Arigatou no Hana~](https://youtu.be/kAUPUZmpsoU) · Nakano-ke no Itsutsugo
- [Gotoubun no Katachi](https://youtu.be/eWmyPgluj2U) · Nakano-ke no Itsutsugo
- [Gotoubun no Kimochi](https://youtu.be/SdkPlkxfwCU) · Nakano-ke no Itsutsugo
- [Gotoubun no Kiseki](https://youtu.be/4FG7wK3jF1M) · Nakano-ke no Itsutsugo
- [Hatsukoi](https://youtu.be/CqGCdL6MxMA) · Nakano-ke no Itsutsugo
- [Love☆Vacation](https://youtu.be/3UYdNRydqBI) · Ayana Taketatsu
- [Sign](https://youtu.be/BbPoxe_KLg0) · Aya Uchida

### The Ramparts of Ice

- [Sakasama](https://youtu.be/5Z2vGB9s0mI) · Polkadot Stingray
- [Toumei](https://youtu.be/jJiHrLUfBX0) · Novelbright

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

### The Saint's Magic Power is Omnipotent

- [Blessing](https://youtu.be/KTNxFlvhNMM) · Aira Yuuki
- [Page for Tomorrow](https://youtu.be/eVwTRSgA--w) · NOW ON AIR

### The Seven Deadly Sins

- [7-seven-](https://youtu.be/bV-PMKWtPGs) · FLOW×GRANRODEO
- [Ame ga Furu kara Niji ga Deru](https://youtu.be/hHNnGXD0hrg) · Sky Peace
- [Beautiful](https://youtu.be/huNL3rLqK7A) · Anly
- [Chikai](https://youtu.be/66kNrHdIiyY) · Sora Amamiya
- [CLASSIC](https://youtu.be/6LFA5xVJ1eA) · MUCC
- [delete](https://youtu.be/Kn2BQZGQo_s) · SID
- [Eien no Aria](https://youtu.be/6DRbEb_nT3I) · Sora Amamiya
- [Good day](https://youtu.be/_CcG-Fz9zV0) · Kana Adachi
- [Hikari Are](https://youtu.be/SccW5znsH1Y) · Akihito Okano
- [Howling](https://youtu.be/tEG3MXhgvAo) · FLOW×GRANRODEO
- [Iroasenai Hitomi](https://youtu.be/aTDG7-HeQCQ) · Alisa Takigawa
- [NAMELY](https://youtu.be/n15AM2q3ZIM) · UVERworld
- [Netsujou no Spectrum](https://youtu.be/cU22947XIYo) · Ikimonogakari
- [Regeneration](https://youtu.be/L1UGpsQ1_6U) · Sora Amamiya
- [ROB THE FRONTIER](https://youtu.be/Xr_1oJruGUE) · UVERworld
- [Season](https://youtu.be/ML1Fbejl1SM) · Alisa Takigawa
- [Seven Deadly Sins](https://youtu.be/mAENQIa-MtM) · MAN WITH A MISSION
- [Sora Tobira](https://youtu.be/u9gi9gkAYRE) · Nogizaka46
- [time](https://youtu.be/mCfYrlc_OcY) · SawanoHiroyuki\[nZk\]:ReoNa

### The Slime Diaries

- [Brand new diary](https://youtu.be/se_a6DbibJc) · Akane Kumada

### The Stranger by the Shore

- [Zokkon](https://youtu.be/pNKZI2yJCqM) · MONO NO AWARE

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

### The Troubled Life of Miss Kotoura

- [Kibou no Hana](https://youtu.be/-7I__A9eE7g) · Haruka Chisuga
- [Sonna Koto Ura no Mata Urabanashi Desho?](https://youtu.be/SGRv-qAuvpY) · Megumi Nakajima
- [Tsurupeta](https://youtu.be/JPSar-EZjI8) · Hisako Kanemoto

### The Tunnel to Summer, the Exit of Goodbyes

- [Finale.](https://youtu.be/k9r74T2d5zc) · eill
- [Katappo - Acoustic Version](https://youtu.be/QjYrBbI3L7g) · eill
- [Pre-romance](https://youtu.be/6C_N8Q1KwRQ) · eill

### The Unwanted Undead Adventurer

- [IMMORTAL](https://youtu.be/5p9tpBzBdGM) · JUVENILE
- [Keep Your Fire Burning](https://youtu.be/eZYFOkeM0Rc) · Mao Abe

### The Water Magician

- [Blue Motion](https://youtu.be/kJ5p2LTw3Cc) · Meiyo Densetsu
- [Tayutau Mama ni](https://youtu.be/8aPy-O9wBcI) · Misaki

### The Way of the Househusband

- [Kiwami Meotokaidou](https://youtu.be/4TLFaQWcqH8) · Uchikubi Gokumon Doukoukai
- [Shufu no Michi](https://youtu.be/RzA4hqgdNUE) · Uchikubi Gokumon Doukoukai

### The Wind Rises

- [Hikoukigumo](https://youtu.be/24g3l_IJuIE) · Yumi Arai

### The Witch and the Beast

- [Hikari no Trill](https://youtu.be/LReyG5TYPX8) · Yoshino Nanjo
- [Soumonka](https://youtu.be/Kzcg0WHGpWU) · Sokoninaru

### The World God Only Knows

- [A Whole New World God Only Knows](https://youtu.be/W2qOxBlhS6U) · Oratorio The World God Only Knows
- [Ai no Yokan](https://youtu.be/QJHeYeZiqeg) · Kami nomi zo Shiri-tai
- [Hajimete Koi o Shita Kioku](https://youtu.be/t7jmZMz8bOU) · 2B PENCILS & Nao Toyama
- [Kizuna no Yukue](https://youtu.be/JuyT26Ap3sk) · Jupiter no Shimai
- [Koi no Shirushi](https://youtu.be/0esUbeigC6s) · Kami nomi zo Shiri-tai feat. Aoi Yuki
- [Koi no Shirushi](https://youtu.be/NpPj1ke9aLw) · Kami nomi zo Shiru Sekai

### The World Is Still Beautiful

- [BEAUTIFUL WORLD](https://youtu.be/IkBQ3Jg7lQU) · Joanna Koike

### The World's Finest Assassin Gets Reincarnated in a Different World as an Aristocrat

- [A Promise](https://youtu.be/9lNtItrLHtU) · Aira Yuuki
- [A Promise](https://youtu.be/ryAu_NxSgiM) · Reina Ueda
- [Dark seeks light](https://youtu.be/7z7kOb5kDEk) · Yui Ninomiya

### The Wrong Way to Use Healing Magic

- [Cure](https://youtu.be/MDqyLDqrDG8) · waterweed

### The Yakuza's Guide to Babysitting

- [Mirai no Hero-tachi e](https://youtu.be/HkWjFjaG1cY) · Syou Takeyaki

### This Art Club Has a Problem!

- [Koi Suru Zukei (cubic futurismo)](https://youtu.be/Cnzw6EuZeGs) · Sumire Uesaka
- [STARTING NOW!](https://youtu.be/ekZf-AwMiRk) · Nana Mizuki

### To Be Hero X

- [INERTIA](https://youtu.be/OPDJsHsNlFA) · SawanoHiroyuki\[nZk\]:Rei & SennaRin
- [KONTINUUM](https://youtu.be/Jr3rucXoTLw) · SennaRin

### To LOVE-Ru

- [forever we can make it!](https://youtu.be/9TrUxCSY-y4) · THYME
- [Foul Play ni Kurari](https://youtu.be/dTYHTvd4LPA) · Kanon Wakeshima
- [kiss no Yukue](https://youtu.be/_VEOjaNvQtI) · Anna (BON-BON BLANCO)

### To Your Eternity

- [PINK BLOOD](https://youtu.be/y9h6S5v4kQw) · Hikaru Utada

### Toilet-Bound Hanako-kun

- [No.7](https://youtu.be/f7lVJTyXh8A) · Jibaku Shounen Band
- [Tiny Light](https://youtu.be/YYX9SZfDF8o) · Akari Kito

### Tokyo Ghoul

- [asphyxia](https://youtu.be/Y4vZUSkshCg) · Cö shu Nie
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
- [Kizutsukedo, Aishiteru.](https://youtu.be/ojnhfDAdtPQ) · TUYU
- [Koko de Iki o Shite](https://youtu.be/HVaUJOiOQno) · eill
- [Say My Name](https://youtu.be/OLDSU7w1GRU) · HEY-SMITH
- [Tokyo Wonder.](https://youtu.be/a_oBqex4vRE) · Nakimushi
- [White Noise](https://youtu.be/kWkRqhRGzUo) · Official HIGE DANdism

### Tomodachi Game

- [Double Shuffle](https://youtu.be/G_XGWGA8hEo) · Nana Mizuki
- [Tomoshibi](https://youtu.be/cCra6edZaQw) · saji

### TONIKAWA: Over The Moon For You

- [Koi no Uta (feat. Tsukasa Yuzaki)](https://youtu.be/NQSeENqfskI) · Yunomi feat. Akari Kito
- [Setsuna no Chikai (feat. Tsukasa Yuzaki)](https://youtu.be/MKcJPHLLjCI) · Neko Hacker feat. Akari Kito
- [Tsuki to Hoshizora](https://youtu.be/4XdvI1z1ocU) · KanoeRana

### Toradora

- [Orange](https://youtu.be/s2bECQLBPdg) · Rie Kugimiya
- [Pre-Parade](https://youtu.be/ylPEBnmRRxQ) · Rie Kugimiya
- [Silky Heart](https://youtu.be/YhNtpHwLlWc) · Yui Horie

### Toradora!

- [Holy Night](https://youtu.be/bCih9L78dHE) · Rie Kugimiya & Eri Kitamura
- [Vanilla Salt](https://youtu.be/wBQPW6lxQZM) · Yui Horie

### Tougen Anki

- [ACTION](https://youtu.be/VdxlBAvl6Vo) · eill
- [Amidakuji](https://youtu.be/wiWeqEK1990) · Chogakusei
- [OVERNIGHT](https://youtu.be/aNNZmYc37kg) · THE ORAL CIGARETTES
- [What is justice?](https://youtu.be/vu2D3lzH7Y0) · BAND-MAID

### Tower of God

- [BELIEVE](https://youtu.be/V3U5N3wWUdM) · NiziU
- [RISE UP](https://youtu.be/lVXYY6hfCEo) · NiziU
- [SLUMP -Japanese ver.-](https://youtu.be/9Tb9gOl0fvU) · Stray Kids
- [TOP -Japanese ver.-](https://youtu.be/jKyrPBRLfCA) · Stray Kids

### Trapped in a Dating Sim: The World of Otome Games is Tough for Mobs

- [Silent Minority](https://youtu.be/kEA6aZFpHd4) · Kashitaro Ito

### Trigun

- [Kaze wa Mirai ni Fuku](https://youtu.be/ESxGy5ErOZQ) · AKIMA & NEOS
- [Seija no Koushin](https://youtu.be/BsXwTmd1CmQ) · Salyu×haruka nakamura
- [TOMBI](https://youtu.be/BHplf1Zl8GA) · Kvi Baba

### Trinity Seven

- [ReSTART "THE WORLD"](https://youtu.be/NjaOiGfAsx0) · TWINKle MAGIC
- [Seven Doors](https://youtu.be/a7FPdVNdhvs) · ZAQ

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

### Tsurezure Children

- [Aimai Moko](https://youtu.be/-8TZAXp0XdQ) · Inori Minase
- [Dear](https://youtu.be/i-ZAr1xA-jw) · Yui Ogura

### Twin Star Exorcists

- [15](https://youtu.be/Umc3umVqnEY) · GIRLFRIEND
- [Eyes](https://youtu.be/CKfu1_psXL0) · Hitomi Kaji
- [Hide&Seek](https://youtu.be/O4aD1KybA-M) · GIRLFRIEND
- [Hotarubi](https://youtu.be/z4J076hhD-0) · Wagakki Band
- [Kanadeai](https://youtu.be/NEQJdeacP18) · Itowokashi
- [Re:Call](https://youtu.be/enahAQ1Tx1M) · i☆Ris
- [sync](https://youtu.be/IuvUsXQ4d98) · lol
- [Yadoriboshi](https://youtu.be/aESnSSRKzwg) · Itowokashi

## U

### Uma Musume: Pretty Derby

- [Find My Only Way](https://youtu.be/eZ_cgC25ZVc) · Spica
- [Make debut!](https://youtu.be/aOfbMnp37xY) · Azumi Waki, Marika Kohno, Machico, Ayaka Ohashi, Chisa Kimura, Hitomi Ueda, Saori Onishi
- [Silent Star](https://youtu.be/FuKPzkNr0uY) · Marika Kohno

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

### Urusei Yatsura

- [Aiue](https://youtu.be/v4a9MsyL2bY) · MAISONdes feat. Minami, SAKURAmoti
- [I Wanna Muchuu](https://youtu.be/QCBIXV7cqgc) · MAISONdes feat. asmi, THREEE
- [Tokyo Shandy Rendezvous](https://youtu.be/ROnMerCyv_A) · MAISONdes feat. KAF, tsumiki

### Uzaki-chan Wants to Hang Out!

- [Kokoro Knock](https://youtu.be/drIA0LFcBvU) · YuNi
- [Nadamesukashi Negotiation](https://youtu.be/8TqbkDpqtD4) · Kano to Uzaki-chan

## V

### Vampire Knight

- [Futatsu no Kodou to Akai Tsumi](https://youtu.be/RAxZogA4KCw) · ON/OFF
- [still doll](https://youtu.be/o1wY3RTR9tQ) · Kanon Wakeshima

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

### Wandering Witch: The Journey of Elaina

- [Hai-iro no Saga](https://youtu.be/FBJHwIfj-Tg) · ChouCho

### Wataten!: An Angel Flew Down to Me

- [Happy Happy Friends](https://youtu.be/RQVUsWlq8yw) · Wataten☆5
- [Kimama na Tenshi-tachi](https://youtu.be/KE_eUJeyMzM) · Wataten☆5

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
- [Kokoro Showtime](https://youtu.be/37gy_08v9J8) · Amatsuki
- [Magical Babyrinth](https://youtu.be/RHMaIluGaX4) · DA PUMP
- [Nabe Bugyou](https://youtu.be/GkFqe3tZVpg) · Wednesday Campanella
- [No! No! Satisfaction!](https://youtu.be/xPxvEsXTJhQ) · DA PUMP

### Welcome to the Ballroom

- [10% roll, 10% romance](https://youtu.be/1xOCDG3Xou4) · UNISON SQUARE GARDEN
- [Invisible Sensation](https://youtu.be/7VLFarT7GQY) · UNISON SQUARE GARDEN
- [Maybe the next waltz](https://youtu.be/UeNQEu0F75Y) · Mikako Komatsu
- [Swing heart direction](https://youtu.be/e5f2QzRod48) · Mikako Komatsu

### Welcome to the NHK

- [Modokashii Sekai no Ue de](https://youtu.be/rXc6PrKNc9w) · Yui Makino
- [Puzzle](https://youtu.be/Vn2AGYiLrXY) · ROUND TABLE featuring Nino

### When They Cry

- [Higurashi no Naku Koro ni](https://youtu.be/HHE7ZbsZOwc) · Eiko Shimamiya
- [Naraku no Hana](https://youtu.be/3Ak5en4eHgw) · Eiko Shimamiya

### White Album 2

- [After All ~Tsuzuru Omoi~ '13](https://youtu.be/mu6z92flci0) · Rena Uehara
- [closing '13](https://youtu.be/aZTC9-Qfjv0) · Rena Uehara
- [Sayonara no Koto](https://youtu.be/CvtfcqvOvPI) · Rena Uehara
- [Todokanai Koi '13](https://youtu.be/SNlkg9k-Tw0) · Rena Uehara
- [Twinkle Snow '13](https://youtu.be/qG74e8MaiCY) · Akari Tsuda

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

### Wolf Children

- [Okaa-san no Uta](https://youtu.be/Yn62y_grvPc) · Ann Sally

### Wolf Girl & Black Prince

- [LOVE GOOD TIME](https://youtu.be/zFRx4wXMYTw) · SpecialThanks
- [Ookami Heart](https://youtu.be/4cHM_Ytaf6E) · ORESAMA

### Wonder Egg Priority

- [Life is Cider](https://youtu.be/6hfwIGE2j8w) · Anemoneria
- [Sudachi no Uta](https://youtu.be/ckXtZrTzJbM) · Anemoneria

### Words Bubble Up Like Soda Pop

- [Cider no You ni Kotoba ga Wakiagaru](https://youtu.be/LcTWBnFMsCk) · never young beach
- [YAMAZAKURA](https://youtu.be/iZGleXXX1pI) · Taeko Ohnuki

### World's End Harem

- [ENDiNG MiRAGE](https://youtu.be/wEumCPdSQHk) · EXiNA
- [JUST DO IT](https://youtu.be/-ZmSP121BhI) · H-el-ical//

### World Trigger

- [Ashita no Hikari](https://youtu.be/vvDpqxq4x9w) · AAA
- [Dream Trigger](https://youtu.be/jbftD_c_47M) · Pile
- [GIRIGIRI](https://youtu.be/_EwOAYSxgOE) · Sonar Pocket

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

### xxxHOLiC

- [19-sai](https://youtu.be/qOTYspCTdm4) · Shikao Suga
- [Kagerou](https://youtu.be/nRbT-6yaxnE) · BUCK-TICK
- [Reason](https://youtu.be/J0Qw8kLdgEU) · Fonogenico

## Y

### Ya Boy Kongming!

- [Chiki Chiki Bang Bang](https://youtu.be/_UCl8krLzF4) · QUEENDOM
- [Kibun Joujou↑↑](https://youtu.be/9g7SPRkoZAA) · 96neko, Ryotaro Okiayu, Shouya Chiba, Lezel

### Yamada's First Time: B Gata H Kei

- [Hadashi no Princess](https://youtu.be/gxEPfZ8Zot0) · Yukari Tamura
- [Oshiete A to Z](https://youtu.be/lU0ZkrqIHhM) · Yukari Tamura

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

### Yu-Gi-Oh!

- [Ano Hi no Gogo](https://youtu.be/p_0l1l6SsSM) · Masami Okui
- [Genki no Shower](https://youtu.be/Qg8eaJUVD38) · Aki Maeda
- [OVERLAP](https://youtu.be/bk239XQ6MJQ) · Kimeru
- [Rakuen](https://youtu.be/pdiun8klAck) · CAVE
- [Shuffle](https://youtu.be/Zh332VFYZjg) · Masami Okui
- [voice](https://youtu.be/nNWpq5QlYyo) · CLOUD

### Yu Yu Hakusho

- [Daydream Generation](https://youtu.be/N-zNTXdysjI) · Matsuko Mawatari
- [Hohoemi no Bakudan](https://youtu.be/9ZbVCs3EJUA) · Matsuko Mawatari
- [Homework ga Owaranai](https://youtu.be/HN9D12yUX_k) · Matsuko Mawatari
- [Sayonara bye bye](https://youtu.be/aE4OcHfaAFY) · Matsuko Mawatari
- [Taiyou ga Mata Kagayaku Toki](https://youtu.be/rH9MJlv1a_U) · Hiro Takahashi
- [Unbalance na Kiss o Shite](https://youtu.be/uGvCm_S5fgE) · Hiro Takahashi

### Yuri!!! on Ice

- [Duet 'Hanarezu ni Soba ni Ite'](https://youtu.be/YYdVKgAUjBk) · Kazuma Kudou & Rinko Matsubara
- [History Maker](https://youtu.be/G1m6An4GZcA) · DEAN FUJIOKA
- [You Only Live Once](https://youtu.be/eC8llBsZYzQ) · YURI!!! on ICE feat. w.hatano

### YuruYuri Season 1

- [My Pace de Ikimashou](https://youtu.be/P4QKFP_Zss8) · Nanamori Chu☆Goraku-bu

### Yuuna and the Haunted Hot Springs

- [Momo-iro Typhoon](https://youtu.be/oNLpWzuFm10) · Luna Haruna

## Z

### Zenshu

- [Tada, Kimi no Mama de](https://youtu.be/xI4gNPWjVlM) · Sou
- [Zen](https://youtu.be/XHuBR4nAjrE) · BAND-MAID

### Zoku Owarimonogatari

- [azure](https://youtu.be/w8DRVTse9xE) · TrySail

### Zom 100

- [Happiness of the Dead](https://youtu.be/oJv6r9gLH78) · Shiyui
- [Song of the Dead](https://youtu.be/yrx5dtJ-oa4) · KANA-BOON

### Zombie Land Saga

- [Adabana Necromancy](https://youtu.be/0Nlb4lGRhH4) · FranChouChou
- [Hikari e](https://youtu.be/jTzbSU2btmU) · FranChouChou
- [Kaze no Tsuyoi Hi wa Kirai ka? FranChouChou cover](https://youtu.be/7kKfhzL-HV4) · FranChouChou
- [Mezame RETURNER (Electric Returner)](https://youtu.be/5juinZSj7Ys) · FranChouChou
- [Oikaze Travelers](https://youtu.be/EMV3URec_FA) · FranChouChou
- [REVENGE](https://youtu.be/NeHHd3Pjd2w) · FranChouChou
- [Taiga yo Tomo ni Naite Kure](https://youtu.be/tYSDYQxu630) · FranChouChou
- [Yume o Te ni, Modoreru Basho mo Nai Hibi o](https://youtu.be/8Alp-waM9_U) · FranChouChou

## Other

### Songs without an anime

- [COLORs](https://youtu.be/O4DaFgWgyw8) · SawanoHiroyuki\[nZk\], Motohiro Hata
