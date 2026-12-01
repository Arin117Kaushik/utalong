# Utalong

**Sing along to anime and Japanese songs, even if you can't read Japanese.**

The lyrics are written in English letters (romaji) and light up word by word while the song plays.

[See the full song list](#songs)

## Install (Windows, one time)

1. Install [Python](https://www.python.org/downloads/). On the first screen, tick **Add python.exe to PATH**.
2. On this page, click the green **Code** button, then **Download ZIP**. Unzip it somewhere you will keep it.
3. Double-click **`setup.cmd`** inside the folder. If Windows warns you, click **More info**, then **Run anyway**.

Your browser opens after a minute or two and you can start singing. The rest of the songs keep arriving until the black window says **Done**. The full list can take an hour or two, so leave the window open.

## Every day after that

Double-click the **Utalong** icon on your desktop, or go to [localhost:8585](http://localhost:8585). Nothing else to run.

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
| `F` | Full screen |

The **+** next to a song adds it to **My playlist**.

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

**Mac or Linux?** Run `pip install -r requirements.txt`, then `python build.py setup`, then `python serve.py`.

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
## All 126 songs, A to Z

Click a letter to open it. Each song title links to YouTube.

<details><summary><b>0-9</b> (2)</summary>

| Song | Artist | Anime |
|---|---|---|
| [1](https://youtu.be/PB4VaN_qV3Q) | MOB CHOIR | Mob Psycho 100 |
| [99](https://youtu.be/aFPGhSkx7eA) | MOB CHOIR | Mob Psycho 100 |

</details>

<details><summary><b>A</b> (10)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Abyss](https://youtu.be/Ge4YBT2H8Vk) | YUNGBLUD | Kaiju No. 8 |
| [ADAMAS](https://youtu.be/UljR2IQAVfw) | LiSA | Sword Art Online |
| [After Dark](https://youtu.be/RWwrk9PMB28) | ASIAN KUNG-FU GENERATION | Bleach |
| [Again](https://youtu.be/0NJCpJZ19n8) | YUI | Fullmetal Alchemist Brotherhood |
| [AIZO](https://youtu.be/wQiz17AKhjM) | King Gnu | Jujutsu Kaisen |
| [Akuma no Ko](https://youtu.be/tdzsOODJiX8) | Ai Higuchi | Attack on Titan |
| [Anytime Anywhere](https://youtu.be/OqQAFmkrzew) | milet | Frieren |
| [青のすみか](https://youtu.be/65xX7zyr-fA) | Tatsuya Kitani | Jujutsu Kaisen |
| [asphyxia](https://youtu.be/Y4vZUSkshCg) | Cö shu Nie | Tokyo Ghoul |
| [Avid](https://youtu.be/0s93gfmrD9I) | SawanoHiroyuki\[nZk\] mizuki | 86 Eighty-Six |

</details>

<details><summary><b>B</b> (5)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Backlight](https://youtu.be/vHfAjfKVMew) | Ado | One Piece |
| [Be a flower](https://youtu.be/voAu0YRWUNE) | Ryokuoushoku Shakai | Apothecary Diaries |
| [Bling-Bang-Bang-Born](https://youtu.be/6gMBmZ28Xg4) | Creepy Nuts | Mashle |
| [Blue Bird](https://youtu.be/udNgJUiBCRg) | Ikimonogakari | Naruto Shippuden |
| [Brave Shine](https://youtu.be/hvVN2i6o4A4) | Aimer | Fate stay night UBW |

</details>

<details><summary><b>C</b> (7)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Catch the Moment](https://youtu.be/GWysc_zFTIA) | LiSA | Sword Art Online |
| [CHA-LA HEAD-CHA-LA](https://youtu.be/pYnLO7MVKno) | Hironobu Kageyama | Dragon Ball Z |
| [CHAINSAW BLOOD](https://youtu.be/wiJO_OgsyPE) | Vaundy | Chainsaw Man |
| [Chaos ga Kiwamaru](https://youtu.be/ajyrFcteWMY) | UNISON SQUARE GARDEN | Blue Lock |
| [Cinderella](https://youtu.be/zFc3ClyNFhQ) | Cidergirl | Komi Can't Communicate |
| [Clattanoia](https://youtu.be/opRwcvqXc7Y) | OxT | Overlord |
| [COLORs](https://youtu.be/O4DaFgWgyw8) | SawanoHiroyuki\[nZk\], Motohiro Hata |  |

</details>

<details><summary><b>D</b> (7)</summary>

| Song | Artist | Anime |
|---|---|---|
| [D-tecnoLife](https://youtu.be/0Ob_NVJ09Mw) | UVERworld | Bleach |
| [DADDY! DADDY! DO!](https://youtu.be/1zwaZkOXXqw) | Masayuki Suzuki | Love is War |
| [Dai Zero Kan](https://youtu.be/-eUYBNIntTI) | 10-FEET | Slam Dunk |
| [Daten](https://youtu.be/SpgK_2j-h0I) | Creepy Nuts | Call of the Night |
| [departure!](https://youtu.be/3SqhXiimlrg) | Masatoshi Ono | Hunter x Hunter |
| [Diver](https://youtu.be/nuxZTnJE_OE) | NICO Touches the Walls | Naruto Shippuden |
| [Driver's High](https://youtu.be/sTi-9tFG-6g) | L'Arc-en-Ciel | Great Teacher Onizuka |

</details>

<details><summary><b>F</b> (2)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Fly High!!](https://youtu.be/weGtT2hxFvg) | BURNOUT SYNDROMES | Haikyu |
| [Fukai Mori](https://youtu.be/7seg5bDSG9M) | Do As Infinity | Inuyasha |

</details>

<details><summary><b>G</b> (4)</summary>

| Song | Artist | Anime |
|---|---|---|
| [GO!!!](https://youtu.be/5etD8mRAsio) | FLOW | Naruto |
| [Guitar, Loneliness and Blue Planet](https://youtu.be/SDk1RA4g8CA) | kessoku band | Bocchi the Rock |
| [Guren no Yumiya](https://youtu.be/2B6nj38AdD0) | Linked Horizon | Attack on Titan |
| [Gurenge](https://youtu.be/TqyfmFaZlqw) | LiSA | Demon Slayer |

</details>

<details><summary><b>H</b> (9)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Hadaka no Yuusha](https://youtu.be/wWnak7V8hr0) | Vaundy | Ranking of Kings |
| [晴る](https://youtu.be/PXkHAlskFAM) | Yorushika | Frieren |
| [Haruka Kanata](https://youtu.be/wCqpacYI6b0) | ASIAN KUNG-FU GENERATION | Naruto |
| [Haruka Mirai](https://youtu.be/_d-8H-8LjcU) | Kankaku Piero | Black Clover |
| [Hero's Come Back!!](https://youtu.be/o2Dw_lf3JMg) | nobodyknows+ | Naruto Shippuden |
| [Hey Kids!!](https://youtu.be/IHaUGQVrBa8) | THE ORAL CIGARETTES | Noragami |
| [Hologram](https://youtu.be/o71vyLnNtBo) | NICO Touches the Walls | Fullmetal Alchemist Brotherhood |
| [Homura](https://youtu.be/NinLIDs9qmU) | LiSA | Demon Slayer |
| [Hotaru no Hikari](https://youtu.be/7GMPeHFy2Dk) | Ikimonogakari | Naruto Shippuden |

</details>

<details><summary><b>I</b> (9)</summary>

| Song | Artist | Anime |
|---|---|---|
| [I Really Want to Stay at Your House](https://youtu.be/Rbgw_rduQpM) | Rosa Walton | Cyberpunk Edgerunners |
| [I'm invincible](https://youtu.be/XTDjp4YdS1o) | Ado | One Piece |
| [Ichizu](https://youtu.be/iwiP3P0Upnk) | King Gnu | Jujutsu Kaisen |
| [IGNITE](https://youtu.be/XXV6oIory8s) | Eir Aoi | Sword Art Online |
| [Imagination](https://youtu.be/fg8xDzOWllQ) | SPYAIR | Haikyu |
| [In My World](https://youtu.be/j-5F1QjPAkI) | ROOKiEZ is PUNK'D | Blue Exorcist |
| [インフェルノ](https://youtu.be/wNjvuRZtQeI) | Mrs. GREEN APPLE | Fire Force |
| [IRIS OUT](https://youtu.be/Cb0JZhdmjtg) | Kenshi Yonezu | Chainsaw Man |
| [Is There Still Anything That Love Can Do](https://youtu.be/4YBNqNPjVM0) | RADWIMPS | Weathering With You |

</details>

<details><summary><b>J</b> (3)</summary>

| Song | Artist | Anime |
|---|---|---|
| [JANE DOE](https://youtu.be/zuO2fClon98) | Kenshi Yonezu | Chainsaw Man |
| [Jiyuu no Tsubasa](https://youtu.be/W8UNLOOogU4) | Linked Horizon | Attack on Titan |
| [Just Awake](https://youtu.be/5nv9mWy0prg) | Fear, and Loathing in Las Vegas | Hunter x Hunter |

</details>

<details><summary><b>K</b> (4)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Kaibutsu](https://youtu.be/k0g04t7ZeSw) | YOASOBI | Beastars |
| [Kaikai Kitan](https://youtu.be/isY3rtuSsK8) | Eve | Jujutsu Kaisen |
| [Kakumei Dochu](https://youtu.be/ntRVm85--b4) | AiNA THE END | Dandadan |
| [KICK BACK](https://youtu.be/NMA_isZYsYQ) | Kenshi Yonezu | Chainsaw Man |

</details>

<details><summary><b>L</b> (2)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Lost in Paradise](https://youtu.be/4qqeafI9kXM) | ALI feat. AKLO | Jujutsu Kaisen |
| [Lovers](https://youtu.be/vvN8jr-CGiE) | 7!! | Naruto Shippuden |

</details>

<details><summary><b>M</b> (7)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Melissa](https://youtu.be/aPWqr60gycI) | Porno Graffitti | Fullmetal Alchemist |
| [Mephisto](https://youtu.be/dLlD-dZNACM) | Queen Bee | Oshi no Ko |
| [Mixed Nuts](https://youtu.be/EZy_vHyFedw) | Official HIGE DANdism | Spy x Family |
| [more than words](https://youtu.be/-sZ3vZ0RiMk) | Hitsujibungaku | Jujutsu Kaisen |
| [Mugen](https://youtu.be/U4pM3yB9KtU) | MY FIRST STORY x HYDE | Demon Slayer |
| [MUKANJYO](https://youtu.be/jdb8fzY-oVA) | Survive Said The Prophet | Vinland Saga |
| [My Dearest](https://youtu.be/WmZQFfypvhg) | supercell | Guilty Crown |

</details>

<details><summary><b>N</b> (5)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Namae no Nai Kaibutsu](https://youtu.be/oH25LwzUYTU) | EGOIST | Psycho-Pass |
| [Nandemonaiya](https://youtu.be/n89SKAymNfA) | RADWIMPS | Your Name |
| [Netsujou no Spectrum](https://youtu.be/cU22947XIYo) | Ikimonogakari | The Seven Deadly Sins |
| [New Genesis](https://youtu.be/ViOzYSYWCMM) | Ado | One Piece |
| [Nobody](https://youtu.be/OvGYSfMJf40) | OneRepublic | Kaiju No. 8 |

</details>

<details><summary><b>O</b> (6)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Odd Future](https://youtu.be/dOVWGxU5YsU) | UVERworld | My Hero Academia |
| [One Last Kiss](https://youtu.be/GYeOVn0PhSk) | Hikaru Utada | Evangelion |
| [Orange](https://youtu.be/O48gok_FLCg) | 7!! | Your Lie in April |
| [Orange](https://youtu.be/s2bECQLBPdg) | Rie Kugimiya | Toradora |
| [Orange](https://youtu.be/fXTrlx2oByk) | SPYAIR | Haikyu |
| [オトノケ - Otonoke](https://youtu.be/W0dsUNS4RT8) | Creepy Nuts | Dandadan |

</details>

<details><summary><b>P</b> (5)</summary>

| Song | Artist | Anime |
|---|---|---|
| [PAINT](https://youtu.be/mkVyQpmDYG8) | I Don't Like Mondays. | One Piece |
| [Paradisus-Paradoxum](https://youtu.be/9amPGYrVxFA) | MYTH & ROID | Re Zero |
| [Peace Sign](https://youtu.be/EJAEzPwcQPs) | Kenshi Yonezu | My Hero Academia |
| [PEACEKEEPER](https://youtu.be/X7M8WjlKBkE) | STEREO DIVE FOUNDATION |  |
| [Polaris](https://youtu.be/fMU6nclDzNs) | BLUE ENCOUNT | My Hero Academia |

</details>

<details><summary><b>R</b> (8)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Rain](https://youtu.be/ODk1GyYsDv4) | SID | Fullmetal Alchemist Brotherhood |
| [Ranbu no Melody](https://youtu.be/MSG4p7rMyn4) | SID | Bleach |
| [Re Re](https://youtu.be/_v_Voe5KD1M) | ASIAN KUNG-FU GENERATION | Erased |
| [ReawakeR](https://youtu.be/o4rpy5gaUJw) | LiSA feat. Felix | Solo Leveling |
| [Red Swan](https://youtu.be/oYQmw6axrdQ) | YOSHIKI feat. HYDE | Attack on Titan |
| [Rewrite](https://youtu.be/G3_8jgVceBs) | ASIAN KUNG-FU GENERATION | Fullmetal Alchemist |
| [Rightfully](https://youtu.be/p9kRn52_nrc) | Mili | Goblin Slayer |
| [RISE](https://youtu.be/e1e__KhL_hI) | MADKID | Shield Hero |

</details>

<details><summary><b>S</b> (15)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Sakayume](https://youtu.be/2ywwkGZnqoY) | King Gnu | Jujutsu Kaisen |
| [Sakura Mitsutsuki](https://youtu.be/ozPtL1R6mZ8) | SPYAIR | Gintama |
| [secret base](https://youtu.be/B0GpxW8K0vY) | Ai Kayano | Anohana |
| [Seishun Complex](https://youtu.be/7FDRQifEMUQ) | kessoku band | Bocchi the Rock |
| [Shayou](https://youtu.be/hcb_QNndmsc) | Yorushika | The Dangers in My Heart |
| [Shinzou wo Sasageyo](https://youtu.be/8QPyFlJNmus) | Linked Horizon | Attack on Titan |
| [Sign](https://youtu.be/csVeFCLhmAM) | FLOW | Naruto Shippuden |
| [Silhouette](https://youtu.be/zqKrpw36xnU) | KANA-BOON | Naruto Shippuden |
| [Song of the Dead](https://youtu.be/yrx5dtJ-oa4) | KANA-BOON | Zom 100 |
| [SOUVENIR](https://youtu.be/4DBnfKPbixs) | BUMP OF CHICKEN | Spy x Family |
| [SPARK-AGAIN](https://youtu.be/lTQDa_t6x4s) | Aimer | Fire Force |
| [SPECIALZ](https://youtu.be/5RaU8K8sLTM) | King Gnu | Jujutsu Kaisen |
| [STORYSEEKER](https://youtu.be/uN-9Iy_WntY) | STEREO DIVE FOUNDATION | Tensei shitara Slime Datta Ken |
| [STYX HELIX](https://youtu.be/nDBgoxSmcm0) | MYTH & ROID | Re Zero |
| [Suzume](https://youtu.be/9LW9DpmhrPE) | RADWIMPS feat. Toaka | Suzume |

</details>

<details><summary><b>T</b> (6)</summary>

| Song | Artist | Anime |
|---|---|---|
| [The Day](https://youtu.be/N8wfYwSDTa4) | Porno Graffitti | My Hero Academia |
| [The Rumbling](https://youtu.be/qpHvj5pvvhg) | SiM | Attack on Titan |
| [The Story of Us](https://youtu.be/eDpiKwdf-wQ) | milet |  |
| [the WORLD](https://youtu.be/b4vc629T4b8) | Nightmare | Death Note |
| [TIME LEFT](https://youtu.be/B_4g3-BxH0M) | ZUTOMAYO | Chainsaw Man |
| [Toumei Datta Sekai](https://youtu.be/cMFrkiC8A48) | Motohiro Hata | Naruto Shippuden |

</details>

<details><summary><b>U</b> (2)</summary>

| Song | Artist | Anime |
|---|---|---|
| [unravel](https://youtu.be/C0ppulkmXPw) | TK from Ling tosite sigure | Tokyo Ghoul |
| [Uso](https://youtu.be/8OZpBLAULNI) | SID | Fullmetal Alchemist Brotherhood |

</details>

<details><summary><b>V</b> (3)</summary>

| Song | Artist | Anime |
|---|---|---|
| [veil](https://youtu.be/xj-4fxPo2JQ) | Keina Suda | Fire Force |
| [VIVID VICE](https://youtu.be/DEZd8I6QMIM) | Who-ya Extended | Jujutsu Kaisen |
| [VORACITY](https://youtu.be/UhazA6PvjHA) | MYTH & ROID | Overlord |

</details>

<details><summary><b>W</b> (1)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Wind](https://youtu.be/WqGOaOHu5uY) | Akeboshi | Naruto |

</details>

<details><summary><b>Y</b> (2)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Yasashii Suisei](https://youtu.be/tVjvDBD80fo) | YOASOBI | Beastars |
| [Yofukashi no Uta](https://youtu.be/zArhnXbh3Yc) | Creepy Nuts | Call of the Night |

</details>

<details><summary><b>Z</b> (2)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Zankyosanka](https://youtu.be/d6NPs3OQIAU) | Aimer | Demon Slayer |
| [Zenzenzense](https://youtu.be/qp0AktOIAag) | RADWIMPS | Your Name |

</details>
