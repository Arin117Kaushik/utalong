# Utalong

**Sing along to anime and Japanese songs, even if you can't read Japanese.**

The lyrics are written in English letters (romaji) and light up word by word while the song plays.

[See the full song list](#songs)

## Install (Windows, one time)

1. Install [Python](https://www.python.org/downloads/). On the first screen, tick **Add python.exe to PATH**.
2. On this page, click the green **Code** button, then **Download ZIP**. Unzip it somewhere you will keep it.
3. Double-click **`setup.cmd`** inside the folder. If Windows warns you, click **More info**, then **Run anyway**.

Your browser opens after a minute or two and you can start singing. The rest of the songs keep arriving until the black window says **Done**. The full list takes a few hours. You can sing while it runs, and if you close the window, `setup.cmd` carries on where it stopped.

## Every day after that

Double-click the **Utalong** icon on your desktop, or go to [localhost:8585](http://localhost:8585). Nothing else to run.

## What you can do

- **Like songs** with the heart, and play just your **Liked** list.
- **Practise** a hard part: slow the song down and loop one line.
- **Browse by anime** by clicking its name.
- Find what you played under **Recent**.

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
## All 2771 songs, A to Z

Click a letter to open it. Each song title links to YouTube.

<details><summary><b>0-9</b> (24)</summary>

| Song | Artist | Anime |
|---|---|---|
| [0 (zero)](https://youtu.be/zO51vOKcmWw) | LMYK | Vanitas no Karte |
| [01](https://youtu.be/-yGI2uFaacY) | Queen Bee | Undead Unluck |
| [1](https://youtu.be/PB4VaN_qV3Q) | MOB CHOIR | Mob Psycho 100 |
| [1 Milli Symphony](https://youtu.be/98MMkUTOPk0) | Machico | Kono Subarashii Sekai ni Shukufuku o!: Kurenai Densetsu |
| [1/2](https://youtu.be/IDPIe-b7NFM) | Makoto Kawamoto | Rurouni Kenshin: Meiji Kenkaku Romantan |
| [1・2・3](https://youtu.be/L9sOpUAJvgI) | After the Rain | Pokemon |
| [1・2・3 (Karaage Shimai)](https://youtu.be/0VZP4QOJ4Mw) | Karaage Shimai | Pokemon |
| [1・2・3 (Nishikawa-kun to Kirisho)](https://youtu.be/XdjygZKYcPI) | Nishikawa-kun to Kirisho | Pokemon |
| [1/3 no Junjou na Kanjou](https://youtu.be/tDs0W-wo8dI) | SIAM SHADE | Rurouni Kenshin: Meiji Kenkaku Romantan |
| [10% roll, 10% romance](https://youtu.be/1xOCDG3Xou4) | UNISON SQUARE GARDEN | Ballroom e Youkoso |
| [1000-nen Ai](https://youtu.be/2LCnCW4Br2Y) | Chiai Fujikawa | Seiken Gakuin no Maken Tsukai |
| [10:15 SATURDAY NIGHT (REMASTERED 2020)](https://youtu.be/9saQnQQApVM) | THE CURE | Cyberpunk: Edgerunners 2 |
| [15](https://youtu.be/Umc3umVqnEY) | GIRLFRIEND | Sousei no Onmyouji |
| [17-sai](https://youtu.be/M3Y9GxRxjFM) | Haruka to Miyuki | Irozuku Sekai no Ashita kara. |
| [19-sai](https://youtu.be/qOTYspCTdm4) | Shikao Suga | xxxHOLiC |
| [1st Love Story](https://youtu.be/L2tDJ6bWRUA) | Luce Twinkle Wink☆ | Netoge no Yome wa Onnanoko ja Nai to Omotta? |
| [3-pun 29-byou](https://youtu.be/MKJw-rweh2o) | Hitorie | 86 Eighty-Six |
| [6 o Naderu](https://youtu.be/TamCCKrCLxE) | Momosumomosu | Kikansha no Mahou wa Tokubetsu desu |
| [7 DAYS](https://youtu.be/YRN0JXKYRqw) | Rainy. | Meitantei Conan |
| [7-seven-](https://youtu.be/bV-PMKWtPGs) | FLOW×GRANRODEO | Nanatsu no Taizai |
| [70cm Shihou no Madobe](https://youtu.be/pNH1FOtsVzg) | ROTTENGRAFFTY | Dragon Ball Super |
| [88](https://youtu.be/CUj-Or54XDg) | LM.C | Katekyou Hitman Reborn! |
| [99](https://youtu.be/aFPGhSkx7eA) | MOB CHOIR | Mob Psycho 100 |
| [99.9](https://youtu.be/Ip7H4dXrfMM) | MOB CHOIR feat. sajou no hana | Mob Psycho 100 |

</details>

<details><summary><b>A</b> (177)</summary>

| Song | Artist | Anime |
|---|---|---|
| [A FAR-OFF DISTANCE](https://youtu.be/9H2QUcELuyw) | GALNERYUS | Rainbow: Nisha Rokubou no Shichinin |
| [a little pain](https://youtu.be/xW0qn2Ez_FE) | OLIVIA | Nana |
| [A Promise](https://youtu.be/9lNtItrLHtU) | Aira Yuuki | Sekai Saikou no Ansatsusha, Isekai Kizoku ni Tensei Suru |
| [A Promise](https://youtu.be/ryAu_NxSgiM) | Reina Ueda | Sekai Saikou no Ansatsusha, Isekai Kizoku ni Tensei Suru |
| [A Tender Moon Tempo](https://youtu.be/fZkze8cKHgI) | Kairi Yagi | Vivy: Fluorite Eye's Song |
| [A Walk](https://youtu.be/5wXESYD7Ih0) | Gakuto Kajiwara | Black Clover |
| [A Whole New World God Only Knows](https://youtu.be/W2qOxBlhS6U) | Oratorio The World God Only Knows | Kami nomi zo Shiru Sekai II |
| [A/Z](https://youtu.be/-fxAQDRdmzc) | SawanoHiroyuki\[nZk\]:mizuki | Aldnoah.Zero |
| [Aa, Waga Roman no Michi yo](https://youtu.be/MeZ6ECW4tWk) | PelleK | Gaikotsu Kishi-sama, Tadaima Isekai e Odekake-chuu |
| [abnormalize](https://youtu.be/4jzKaFI8W_s) | Ling tosite sigure | Psycho-Pass |
| [Above your hand](https://youtu.be/W-f95zdSw4U) | Annabel | Sankarea |
| [Abracada-Boo](https://youtu.be/r_iK0Fw66kw) | Kaori Ishihara | Kinsou no Vermeil: Gakeppuchi Majutsushi wa Saikyou no Yakusai to Mahou Sekai o Tsukisusumu |
| [Absolute Soul](https://youtu.be/Mdl-iQA0fLc) | Konomi Suzuki | Absolute Duo |
| [Abyss](https://youtu.be/Ge4YBT2H8Vk) | YUNGBLUD | Kaiju No. 8 |
| [Acacia (GOTCHA!)](https://youtu.be/4dnT-kKIO6Y) | BUMP OF CHICKEN | Pokemon |
| [Acchi de Kocchi de](https://youtu.be/ZAHeU_cZ0zE) | Acchi⇔Kocchi | Acchi Kocchi |
| [Acchi Muite](https://youtu.be/NjdfjjvY_yM) | Swimy | Gintama° |
| [Ace](https://youtu.be/-BGP4PG_aV8) | CHiCO | Shangri-La Frontier: Kusoge Hunter, Kamige ni Idoman to su |
| [ACTION](https://youtu.be/VdxlBAvl6Vo) | eill | Tougen Anki |
| [Actor](https://youtu.be/4g7MXfMWKwY) | Lilas Ikuta | Spy × Family |
| [ad meliora](https://youtu.be/dqGdFZwGetQ) | THE CHARM PARK | Fruits Basket 2nd Season |
| [Adabana Necromancy](https://youtu.be/0Nlb4lGRhH4) | FranChouChou | Zombie Land Saga |
| [ADAMAS](https://youtu.be/UljR2IQAVfw) | LiSA | Sword Art Online |
| [Adieu](https://youtu.be/odOKZcgM2qE) | Yui Horie | Shaman King |
| [adrenaline!!!](https://youtu.be/0W9HntqsMBI) | TrySail | Eromanga Sensei |
| [ADVENTURE WORLD](https://youtu.be/wXKFKT_4R1Q) | Delicatessen | One Piece |
| [After All ~Tsuzuru Omoi~ '13](https://youtu.be/mu6z92flci0) | Rena Uehara | White Album 2 |
| [After Dark](https://youtu.be/RWwrk9PMB28) | ASIAN KUNG-FU GENERATION | Bleach |
| [Again](https://youtu.be/-T1m089pABo) | Beverly | Fruits Basket |
| [Again](https://youtu.be/0NJCpJZ19n8) | YUI | Fullmetal Alchemist Brotherhood |
| [against all gods](https://youtu.be/oLvE3VBSv-g) | m-flo | Black Clover |
| [Against.](https://youtu.be/wdDL6IxOERk) | Kaori Ishihara | Kimi to Boku no Saigo no Senjou, Arui wa Sekai ga Hajimaru Seisen |
| [Ah Yeah!!](https://youtu.be/LE8hCXstJf8) | Sukima Switch | Haikyu |
| [AHAREN HEART](https://youtu.be/fj9YdJdaacM) | Inori Minase | Aharen-san wa Hakarenai |
| [Ai ga Hoshii yo](https://youtu.be/kJBZSnkEwJI) | Shion Tsuji | Soul Eater |
| [Ai no FIRE](https://youtu.be/zI-6Tr5R6p4) | Leon Niihama | Meitantei Conan |
| [Ai no Kakera](https://youtu.be/CY7Pgl_uzYo) | Miyuki Hashimoto | School Days |
| [Ai no Sei de Nemurenai](https://youtu.be/GulAx414wDU) | Aki Misato | Hagure Yuusha no Aesthetica |
| [Ai no Yokan](https://youtu.be/QJHeYeZiqeg) | Kami nomi zo Shiri-tai | Kami nomi zo Shiru Sekai II |
| [Ai o Oshiete Kureta Kimi e](https://youtu.be/_quw1aVFKgc) | Qaijff | Inuyashiki Last Hero |
| [Ai o Utae](https://youtu.be/KIgnD4gstY8) | Luna Haruna | Monogatari Series Second Season |
| [Ai Uta](https://youtu.be/5LLu-WKm74I) | Rie Takahashi | Karakai Jouzu no Takagi-san |
| [Ai wa Kusuri](https://youtu.be/_saK61jNPtE) | wacci | Kusuriya no Hitorigoto |
| [Aikotoba](https://youtu.be/FmHA5_d2NjU) | AiNA THE END | Kusuriya no Hitorigoto |
| [Aikotoba](https://youtu.be/voc11rGsSe0) | AliA | Keikenzumi na Kimi to, Keiken Zero na Ore ga, Otsukiai Suru Hanashi. |
| [Aim](https://youtu.be/xcsJO4Jxw7g) | Kujira Yumemi feat. Shachi Tsumugi (from Kiminone) | Nanatsu no Maken ga Shihai Suru |
| [Aimai Moko](https://youtu.be/-8TZAXp0XdQ) | Inori Minase | Tsuredure Children |
| [Aitakatta](https://youtu.be/LdL8yFy3ZY4) | AKB48 | Hikaru ga Shinda Natsu |
| [Aiue](https://youtu.be/v4a9MsyL2bY) | MAISONdes feat. Minami, SAKURAmoti | Urusei Yatsura |
| [AIYOU](https://youtu.be/9WN3htZzDF4) | Eve | Kusuriya no Hitorigoto |
| [AIZO](https://youtu.be/wQiz17AKhjM) | King Gnu | Jujutsu Kaisen |
| [Aka no Seijaku](https://youtu.be/YYzGU8YfDeU) | Yoko Ishida | Shakugan no Shana |
| [Akari](https://youtu.be/RUSBABcGf2c) | Soushi Sakiyama | Jujutsu Kaisen |
| [Akashi](https://youtu.be/GJym_9eHa2M) | Annabel | Katanagatari |
| [Akatsuki](https://youtu.be/KyuSarQvt5U) | Akiko Shikata | Akatsuki no Yona |
| [Akatsuki no Hana](https://youtu.be/zqpNJ_ShWso) | Cyntia | Akatsuki no Yona |
| [Akatsuki no Requiem](https://youtu.be/KFETh_4GbcM) | Linked Horizon | Shingeki no Kyojin Season 3 |
| [Akatsuki no Salaryman](https://youtu.be/GHlAYOpEDcM) | Yoshiki Fukuyama | Fantasy Bishoujo Juniku Ojisan to |
| [Akeboshi](https://youtu.be/_DaMJN8IqcA) | LiSA | Demon Slayer |
| [Akogare no Butoukai](https://youtu.be/XoGtwLHUOdM) | Sora Amamiya & Haruki Ishiya | Kokoro ga Sakebitagatterun Da. |
| [Aku no Tenshi to Seigi no Akuma](https://youtu.be/EM9NzRYZOMQ) | THE COLLECTORS | Dragon Ball Super |
| [Akuma no Ko](https://youtu.be/tdzsOODJiX8) | Ai Higuchi | Attack on Titan |
| [Alchemilla](https://youtu.be/32aNdz5UAxU) | Regal Lily | 86 Eighty-Six |
| [AlegriA](https://youtu.be/yl1Lg5RrCx0) | D-selections | Kakegurui×× |
| [Alicemagic](https://youtu.be/oxqOPWFuCuA) | Rita | Little Busters! |
| [aLIEz](https://youtu.be/dNGiRuLABgI) | SawanoHiroyuki\[nZk\]:mizuki | Aldnoah.Zero |
| [ALIVE](https://youtu.be/2h-rVO85XBg) | ClariS | Lycoris Recoil |
| [Alive](https://youtu.be/qx0jpELS3g8) | Mashiro Ayano | Darwin's Game |
| [ALIVE](https://youtu.be/8OOEDENv3Ms) | RAICO | Naruto |
| [All Alone With You](https://youtu.be/E2M_I9BxgcU) | EGOIST | Psycho-Pass |
| [all the way](https://youtu.be/ZjvQ6Vj_wuw) | Mikuni Shimokawa | Kino no Tabi: The Beautiful World |
| [Alola!!](https://youtu.be/oBrgQkanQ5k) | Rica Matsumoto | Pokemon |
| [ALONES](https://youtu.be/LCF4xwg4Yoo) | Aqua Timez | Bleach |
| [ALPHA](https://youtu.be/_15JlY6iOhc) | STEREO DIVE FOUNDATION | Yuukoku no Moriarty |
| [Alright!!!](https://youtu.be/234SJr_w76Y) | FLOW | Katainaka no Ossan, Kensei ni Naru |
| [Altern-ate-](https://youtu.be/bRP2cd9zgX0) | H-el-ical// | Gleipnir |
| [Alumina](https://youtu.be/iwh_CyQrWNo) | Nightmare | Death Note |
| [Always](https://youtu.be/GBMuovsHDi8) | Alisa Takigawa | Domestic na Kanojo |
| [Always and Forever](https://youtu.be/EoEla49hMu0) | SERRA | Kanojo ga Koushaku-tei ni Itta Riyuu |
| [AM11:00](https://youtu.be/YHDS1D-Xz7Y) | Rie Takahashi | Karakai Jouzu no Takagi-san |
| [Amadeus](https://youtu.be/TkWLbqlWf4E) | Kanako Ito | Steins;Gate 0 |
| [Amazing Dreams](https://youtu.be/U_1ogvMYcwA) | SWANKY DANK | Black Clover |
| [ambiguous](https://youtu.be/2oqeIu2G2fw) | GARNiDELiA | Kill la Kill |
| [AMBITION](https://youtu.be/jxAhY6SKcMw) | Anna Suzuki | Ore wa Subete o "Parry" Suru: Gyaku Kanchigai no Sekai Saikyou wa Boukensha ni Naritai |
| [Ambivalent](https://youtu.be/lnI-C4EH5_k) | Uru | Kusuriya no Hitorigoto |
| [Ambivalentidea](https://youtu.be/DIydb7TB0Ps) | yanaginagi | Jormungand |
| [Ame ga Furu kara Niji ga Deru](https://youtu.be/hHNnGXD0hrg) | Sky Peace | Nanatsu no Taizai: Imashime no Fukkatsu |
| [Ame Nochi Hare](https://youtu.be/zNVXW7TWeCc) | Rita | Little Busters! |
| [Ame to Taieki to Nioi](https://youtu.be/HrkFQAQyFGc) | Mili | Gleipnir |
| [Ameato](https://youtu.be/zJJ4-qCjGWQ) | w-inds. | Katekyou Hitman Reborn! |
| [Amidakuji](https://youtu.be/wiWeqEK1990) | Chogakusei | Tougen Anki |
| [Amy](https://youtu.be/MOLFCblvaGM) | Minori Chihara | Violet Evergarden Gaiden: Eien to Jidou Shuki Ningyou |
| [Ana](https://youtu.be/mf1ECJeQrDo) | Lia | Clannad |
| [Anagura](https://youtu.be/M5IAh7xdZ_U) | Kuroneko Chelsea | Gintama' |
| [anamnesis](https://youtu.be/LsiDcpPScI4) | Annabel | Another |
| [Anata ga Ita Mori](https://youtu.be/GAse-KEf-Bg) | Jyukai | Fate/stay night |
| [Anata ga Koko ni Iru Riyuu](https://youtu.be/4DZ_NmRXfqY) | Rie fu | D.Gray-man |
| [Anata MAGIC](https://youtu.be/YLK0DQWOYsA) | monobright | Gintama |
| [Anata no Aishita Sekai](https://youtu.be/KiPPvGndvL4) | Yoshino Nanjo | Grisaia no Kajitsu |
| [Anata no Eranda Kono Toki o](https://youtu.be/EoU0ouqzFwI) | Kanako Ito | Steins;Gate: Fuka Ryouiki no Déjà vu |
| [Anata no Soba ni.](https://youtu.be/m-ZAYFjSKWw) | riria. | Watashi no Shiawase na Kekkon |
| [Anata shika Mienai](https://youtu.be/ti1XCHMeVPM) | Hiromi Konno | Amagami SS |
| [Anata wa Kaibutsu](https://youtu.be/6ubj7zYcvOk) | TOOBOE | Hikaru ga Shinda Natsu |
| [...and Rescue Me](https://youtu.be/W1HjxMl8iMk) | Rainy. | Meitantei Conan |
| [Andante](https://youtu.be/knuEhrS6Otg) | ClariS | Ookami to Koushinryou: Merchant Meets the Wise Wolf |
| [Andante ni Koi o Shite!](https://youtu.be/sA9klAAcwfs) | angela | Otome Game no Hametsu Flag shika Nai Akuyaku Reijou ni Tensei Shiteshimatta... X |
| [ANGELUS](https://youtu.be/h6-XLhX9S0c) | Hitomi Shimatani | InuYasha |
| [ANIMA](https://youtu.be/5OxPxamlP00) | ReoNa | Sword Art Online: Alicization - War of Underworld |
| [Anima Rossa](https://youtu.be/vubziCLEMWo) | Porno Graffitti | Bleach |
| [ANNIVERSARY](https://youtu.be/IuBQFPl0PtM) | SID | Magi: The Kingdom of Magic |
| [Annoying! Sunsun Week!](https://youtu.be/G5LaznEd4gU) | Tomori Kusunoki, Saori Hayami, Reina Aoyama, Aoi Koga | Senpai ga Uzai Kouhai no Hanashi |
| [Ano Hi no Gogo](https://youtu.be/p_0l1l6SsSM) | Masami Okui | Yu☆Gi☆Oh! Duel Monsters |
| [Ano Hi no Mama no Bokura](https://youtu.be/rrENJjCwIGU) | Sora Amamiya, Rie Takahashi, Ai Kayano | Kono Subarashii Sekai ni Shukufuku o! 3 |
| [Ano Yoake Mae no Bokura ni Tsuite](https://youtu.be/hpKCDA0SH08) | Merengue | Ping Pong The Animation |
| [Another Birthday](https://youtu.be/tqdOdSjABZw) | Shunichi Toki | Loop 7-kaime no Akuyaku Reijou wa, Moto Tekikoku de Jiyuu Kimama na Hanayome Seikatsu o Mankitsu Suru |
| [Another colony](https://youtu.be/PEEsHhrtN8o) | TRUE | Tensei shitara Slime Datta Ken |
| [Another Heaven](https://youtu.be/Pvt4zgNmz80) | Kanako Ito | Steins;Gate |
| [Another World](https://youtu.be/reazSSj6Hu4) | AOP | Isekai wa Smartphone to Tomo ni. |
| [Answer](https://youtu.be/l8G6Hirforo) | BUMP OF CHICKEN | 3-gatsu no Lion |
| [Answer](https://youtu.be/r72Newn63Tk) | KAF | Black Clover |
| [ANSWER](https://youtu.be/eHdWwEGaEw0) | Mayu Maeshima | Kyuukyoku Shinka Shita Full Dive RPG ga Genjitsu Yori mo Kusoge Dattara |
| [Answer](https://youtu.be/25dqzZuPrys) | No Sleeves | Beelzebub |
| [Answers](https://youtu.be/p8aZ4hUdUmE) | mol-74 | Boruto: Naruto Next Generations |
| [Anta Nante.](https://youtu.be/k_ERtBrlSsQ) | riria. | Ranma 1/2 |
| [Anti world](https://youtu.be/ZYgNbQj6OzI) | Kanako Takatsuki | 100-man no Inochi no Ue ni Ore wa Tatteiru |
| [Antinomy](https://youtu.be/vIXnzeYcJC0) | amazarashi | NieR:Automata Ver1.1a |
| [Antoinette Blue](https://youtu.be/ySpmK3XWZPw) | Nana Kitade | D.Gray-man |
| [Anytime Anywhere](https://youtu.be/OqQAFmkrzew) | milet | Frieren |
| [Ao 100-shoku](https://youtu.be/CXYpPaCHzbM) | Miku Ito | Komi-san wa, Comyushou desu. |
| [Ao no Genseki](https://youtu.be/2lmWxML7Nig) | EverdreaM | Boushoku no Berserk |
| [Ao no Kaori](https://youtu.be/sUXydhduCso) | Yui Makino | Soul Eater |
| [Ao no Lullaby](https://youtu.be/PG99C5R0m_8) | Kuroneko Chelsea | Naruto Shippuuden |
| [青のすみか](https://youtu.be/65xX7zyr-fA) | Tatsuya Kitani | Jujutsu Kaisen |
| [Ao no Waltz](https://youtu.be/_0esc9Pab5k) | Eve | Josee to Tora to Sakana-tachi |
| [Ao to Kirameki](https://youtu.be/T7lOP8v1ZCc) | Spira Spica | Sono Bisque Doll wa Koi o Suru |
| [Aoi Haru](https://youtu.be/lvsq0ck-3dY) | angela | Seitokai Yakuindomo |
| [Aoi Honoo](https://youtu.be/0L7KVMr2aQg) | Itowokashi | Black Clover |
| [Aoi Shiori](https://youtu.be/rhQBXoaTLx0) | Galileo Galilei | Anohana |
| [Aoi Tori](https://youtu.be/YOS1Et-SLMg) | fumika | Bleach |
| [Aoi Yume](https://youtu.be/A6z7ySfr3Zw) | Tsubasa Mori | Katekyou Hitman Reborn! |
| [Aoibashi](https://youtu.be/zHi6AeKaH2U) | Sayuri | Yesterday o Utatte |
| [Aoki Tsuki Michite](https://youtu.be/miG6XXbR1A4) | AKIRA | Kuroshitsuji: Book of Circus |
| [Aozora](https://youtu.be/ADsBRGtQz-Q) | May'n | Btooom! |
| [Aozora no Namida](https://youtu.be/mNAwUyjzYsM) | Hitomi Takahashi | Blood+ |
| [Aozora no Rhapsody](https://youtu.be/A2qfQD-P0Ew) | fhána | Kobayashi-san Chi no Maid Dragon |
| [Aporia](https://youtu.be/FoAEEFH-zPs) | Yorushika | Chi.: Chikyuu no Undou ni Tsuite |
| [Aqua Terrarium](https://youtu.be/TKHU6EQoWO0) | yanaginagi | Nagi no Asukara |
| [Arigato, Daisuki ni Natte Kurete](https://youtu.be/5lHN-adhBrs) | Rentaro Family | Kimi no Koto ga Daidaidaidaidaisuki na 100-nin no Kanojo |
| [Arigatou wa Kocchi no Kotoba](https://youtu.be/GQ6Btmz7SeA) | Naotaro Moriyama | Somali to Mori no Kamisama |
| [around the world](https://youtu.be/zLq2J9T3Xqo) | move | Initial D |
| [Asa ANSWER](https://youtu.be/AlGK3DiQ24w) | PENGIN | Gintama |
| [Asa ga Kuru](https://youtu.be/GeoCsDOLxp8) | Aimer | Demon Slayer |
| [Asayake no Starmine](https://youtu.be/LpBHdbLiBKs) | Asami Imai | Plastic Memories |
| [ASH](https://youtu.be/GhSf0HQ-XvA) | LiSA | Fate/Apocrypha |
| [Ashiato](https://youtu.be/za4bPHPdmlE) | the peggies | Boku no Hero Academia |
| [Ashita mo Mata](https://youtu.be/biqBX_j03ro) | halca | Otaku ni Koi wa Muzukashii |
| [Ashita no Hikari](https://youtu.be/vvDpqxq4x9w) | AAA | World Trigger |
| [Ashita no Kimi sae Ireba Ii.](https://youtu.be/fMzaRsR6OwM) | ChouCho | Imouto sae Ireba Ii. |
| [Ashita o Narase](https://youtu.be/COhKiPzij78) | SHISHIDO KAVKA | Fairy Tail |
| [Ask DNA](https://youtu.be/h7rReolU_UI) | Seatbelts featuring Raj Ramayya | Cowboy Bebop: Tengoku no Tobira |
| [asphyxia](https://youtu.be/Y4vZUSkshCg) | Cö shu Nie | Tokyo Ghoul |
| [Asterisk](https://youtu.be/46DtSMqE3e8) | ORANGE RANGE | Bleach |
| [Asu e no Tobira](https://youtu.be/xSz0Y7xXCj4) | I WiSH | ReLIFE |
| [Asu wa Kuru kara](https://youtu.be/TDwOM3HCLSU) | Tohoshinki | One Piece |
| [Asymmetry](https://youtu.be/mansyiYWPR4) | Yui Horie | K: Return of Kings |
| [Atashi ga Tonari ni Iru Uchi ni](https://youtu.be/22T4Ij8FyAw) | Chiai Fujikawa | Tate no Yuusha no Nariagari |
| [Atria](https://youtu.be/fw6blHWyAUo) | Fo'xTails | Shokugeki no Souma: San no Sara |
| [Auftakt](https://youtu.be/agf0646VYJM) | Aguri Onishi | Seirei Gensouki 2 |
| [Autonomy](https://youtu.be/LOXEWmJ4Js8) | Lyn | Persona 5 the Animation |
| [Avid](https://youtu.be/0s93gfmrD9I) | SawanoHiroyuki\[nZk\] mizuki | 86 Eighty-Six |
| [Awake](https://youtu.be/_IMGP2GzfYE) | SPYAIR | Tsuihou sareta Tensei Juukishi wa Game Chishiki de Musou Suru |
| [Ayafuwa Asterisk](https://youtu.be/bgljf35jvUA) | DIALOGUE+ | Jaku-Chara Tomozaki-kun |
| [Ayafuwa Asterisk (for Aoi Hinami)](https://youtu.be/FbUH9f0YlMI) | Hisako Kanemoto | Jaku-Chara Tomozaki-kun |
| [Ayafuwa Asterisk (for Minami Nanami)](https://youtu.be/dg9Fvn267v0) | Ikumi Hasegawa | Jaku-Chara Tomozaki-kun |
| [Ayano no Koufuku Riron](https://youtu.be/QGuw1-9umgY) | Jin ft. Aki Okui | Mekakucity Actors |
| [Azalea](https://youtu.be/RrHQViFGwd0) | nano.RIPE | Citrus |
| [azure](https://youtu.be/w8DRVTse9xE) | TrySail | Zoku Owarimonogatari |

</details>

<details><summary><b>B</b> (145)</summary>

| Song | Artist | Anime |
|---|---|---|
| [B Chiku Sentai SOX](https://youtu.be/UmlQD_F8u8E) | SOX | Shimoneta to Iu Gainen ga Sonzai Shinai Taikutsu na Sekai |
| [Baby Baby Love](https://youtu.be/jMZop51ytAg) | Haruka Tomatsu | Motto To LOVE-Ru |
| [Baby It's You](https://youtu.be/aaXy-LRpsS4) | JUNE | Bleach |
| [Baby Sweet Berry Love](https://youtu.be/mnjxW-k5vxE) | Yui Ogura | Hentai Ouji to Warawanai Neko. |
| [Baby U!](https://youtu.be/6AoigC9aIJ0) | MBLAQ | Beelzebub |
| [Bacchikoi!!!](https://youtu.be/gq7cgD0VU2Q) | DEV PARADE | Naruto Shippuuden |
| [back shot](https://youtu.be/6e7VipWSoQc) | Masanori Otoda | Yomi no Tsugai |
| [Backlight](https://youtu.be/vHfAjfKVMew) | Ado | One Piece |
| [BAD END](https://youtu.be/V6UR-XxeuGs) | Shouta Aoi | Otome Game no Hametsu Flag shika Nai Akuyaku Reijou ni Tensei Shiteshimatta... |
| [Bad Reputation](https://youtu.be/RKf6K7O0Hrk) | AVRIL LAVIGNE | One Piece Film: Z |
| [Bakemono to Yobarete](https://youtu.be/-NzNM5FmNDU) | Chiai Fujikawa | Munou na Nana |
| [BAKU](https://youtu.be/AmiE43L0ssA) | Ikimonogakari | Boruto: Naruto Next Generations |
| [Bakuchi Dancer](https://youtu.be/Mzhmjq9VwJU) | DOES | Gintama |
| [Bakusou Yume Uta](https://youtu.be/JaoduykWM_4) | Diggy-MO' | Soul Eater |
| [Balance Doll](https://youtu.be/Q2xsHg4FXPA) | Prague | Gintama' |
| [Ban](https://youtu.be/hqSsFYO4WGA) | karanoah | Gachiakuta |
| [Baton](https://youtu.be/dB-cLiYsRwY) | Manatsu Murakami | Akebi-chan no Sailor Fuku |
| [Baton Road](https://youtu.be/YXvwh0kHjLA) | KANA-BOON | Boruto |
| [Batsugun Type](https://youtu.be/QDB9jZzLGUA) | Pokemon Ongaku Club | Pokemon |
| [Battlecry](https://youtu.be/pTrNdtFQbek) | Nujabes feat. Shing02 | Samurai Champloo |
| [Be a flower](https://youtu.be/voAu0YRWUNE) | Ryokuoushoku Shakai | Apothecary Diaries |
| [Be ambitious!!!](https://youtu.be/JDqAzC2RvQI) | Maybe ME | Isekai Shoukan wa Nidome desu |
| [Be My Friend!!!](https://youtu.be/d6xf9z8oh78) | Ayaka Ohashi | Shijou Saikyou no Daimaou, Murabito A ni Tensei Suru |
| [Be Starters!](https://youtu.be/955FLiGKdj0) | Eri Kitamura | Mayo Chiki! |
| [be your girl](https://youtu.be/0b1Oqbyq2_Q) | Chieko Kawabe | Elfen Lied |
| [BEASTFUL](https://youtu.be/Y2ybjPeibNQ) | GRANRODEO | Baki |
| [Beautiful](https://youtu.be/huNL3rLqK7A) | Anly | Nanatsu no Taizai: Imashime no Fukkatsu |
| [BEAUTIFUL](https://youtu.be/fdqO5QakMHE) | TREASURE | Black Clover |
| [Beautiful Colors](https://youtu.be/DbxnRL9-UpI) | ONEREPUBLIC | Kaijuu 8-gou |
| [Beautiful Days](https://youtu.be/TiBq9onTh2I) | OKAMOTO'S | Gintama° |
| [Beautiful Dreamer](https://youtu.be/EuhrRUxlB2A) | Ezoshika Gourmet Club | Tsuki ga Michibiku Isekai Douchuu |
| [Beautiful Soldier](https://youtu.be/nIWslzMR7MU) | Minami | Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e |
| [Beautiful World](https://youtu.be/N2tSDKngeoY) | Hikaru Utada | Evangelion |
| [BEAUTIFUL WORLD](https://youtu.be/IkBQ3Jg7lQU) | Joanna Koike | Soredemo Sekai wa Utsukushii |
| [Beautiful World (Da Capo Version)](https://youtu.be/fVsDtG1y_Qs) | Hikaru Utada | Shin Evangelion Gekijouban :\|\| |
| [BEFORE DAWN](https://youtu.be/kSsxTn_uVvY) | AI-SACHI | One Piece |
| [behind](https://youtu.be/V7KjRf78zQQ) | Karin Isobe, Yuna Yoshino, Lynn | Just Because! |
| [being](https://youtu.be/uViwDAEtoWI) | KOTOKO | Shakugan no Shana |
| [Belief](https://youtu.be/E9lGm9hwZ38) | May'n | Taboo Tattoo |
| [Believe](https://youtu.be/WmkRJd2Lv0A) | Folder5 | One Piece |
| [believe](https://youtu.be/BeC2gos88CI) | Kalafina | Fate/stay night: Unlimited Blade Works |
| [BELIEVE](https://youtu.be/V3U5N3wWUdM) | NiziU | Kami no Tou: Ouji no Kikan |
| [Believe in Myself](https://youtu.be/x2i_fsR0Lb8) | EDGE of LIFE | Fairy Tail |
| [Believe in you](https://youtu.be/zVMdd9GCs9s) | nonoc | Re:Zero kara Hajimeru Isekai Seikatsu |
| [Believe in...](https://youtu.be/tWEw-gd_L1c) | Aira Yuuki | Violet Evergarden |
| [Believer](https://youtu.be/yEVeiJLAcDA) | Rin Kurusu | Tensei shitara Slime Datta Ken |
| [BELIEVERS](https://youtu.be/ankl_23ngWA) | ASH DA HERO | Tsue to Tsurugi no Wistoria Season 2 |
| [BELONG](https://youtu.be/B0umNw5HclA) | SawanoHiroyuki\[nZk\]:Yosh | Fate/strange Fake |
| [Best friends](https://youtu.be/qQDKgDJuNis) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead - Drifters of the Dead |
| [Bibouroku](https://youtu.be/JYQO9PP-zOI) | Lenny code fiction | Boruto: Naruto Next Generations |
| [Bird](https://youtu.be/r-VTaD1SvtA) | Yuya Matsushita | Kuroshitsuji II |
| [Biri-Biri](https://youtu.be/G7E-puFvS90) | YOASOBI | Pokemon |
| [Bite](https://youtu.be/kE9a0GWCcv0) | LEO Imai | Megalobox |
| [Bitter end](https://youtu.be/V8Lb8Fpomvk) | Who-ya Extended | Witch Watch |
| [black bullet](https://youtu.be/5q8PJ-ldGoo) | fripSide | Black Bullet |
| [Black Catcher](https://youtu.be/Mu8zGKcY_Ck) | VK Blanka | Black Clover |
| [Black Night Town](https://youtu.be/C1IW5rBLoys) | Akihisa Kondou | Naruto Shippuuden |
| [Black Rover](https://youtu.be/yIlBb1Jvjbk) | VK Blanka | Black Clover |
| [Black Swallowtail](https://youtu.be/FNtlAPi-y5I) | UROBOROS | Rokka no Yuusha |
| [Black to the dreamlight](https://youtu.be/_1iCxILA2G0) | EMPiRE | Black Clover |
| [Black†White](https://youtu.be/49mn94gvJ5A) | Iori Nomizu | Mondaiji-tachi ga Isekai kara Kuru-sou desu yo? |
| [BLESS YoUr NAME](https://youtu.be/7fRx1pqJYQk) | ChouCho | High School DxD BorN |
| [Blessing](https://youtu.be/KTNxFlvhNMM) | Aira Yuuki | Seijo no Maryoku wa Bannou desu |
| [Bling-Bang-Bang-Born](https://youtu.be/6gMBmZ28Xg4) | Creepy Nuts | Mashle |
| [bliss](https://youtu.be/xqAJprQyTRU) | milet | Sousou no Frieren |
| [Blizzard](https://youtu.be/gHWb9MBkMQo) | Daichi Miura | Dragon Ball Super: Broly |
| [Blood Circulator](https://youtu.be/psUh0fbszsw) | ASIAN KUNG-FU GENERATION | Naruto Shippuuden |
| [Blood teller](https://youtu.be/fA8rOJ0VA1s) | Faylan | Mirai Nikki |
| [BLOODY HOLIC](https://youtu.be/LFYpvsi3Mjg) | Yuuka Nanri | Blood Lad |
| [BLOODY STREAM](https://youtu.be/uz9NT98_ulk) | Coda | JoJo no Kimyou na Bouken |
| [Blouse](https://youtu.be/3UatQKxcVtA) | GOHOBI | Giji Harem |
| [Blow out](https://youtu.be/4x7tKIiXrvk) | Konomi Suzuki | Rokudenashi Majutsu Koushi to Akashic Records |
| [Blowing](https://youtu.be/ymktz6J19yQ) | NiL | Burn the Witch |
| [Blue](https://youtu.be/T6-rCHHgRDg) | Fujifabric | Ao Haru Ride |
| [BLUE](https://youtu.be/Xjzb_-26m2o) | Mai Yamane | Cowboy Bebop |
| [BLUE](https://youtu.be/fxxiWFpwIi0) | ViViD | Bleach |
| [Blue Bird](https://youtu.be/udNgJUiBCRg) | Ikimonogakari | Naruto Shippuden |
| [Blue Bird](https://youtu.be/gUvTkN58a7A) | Kobukuro | Bakuman. |
| [Blue Days](https://youtu.be/yfAKTBEIqAQ) | TRUE | Tensei Kizoku, Kantei Skill de Nariagaru |
| [Blue Diary](https://youtu.be/qvsag27DC_0) | Rinne | Aoashi |
| [Blue Motion](https://youtu.be/kJ5p2LTw3Cc) | Meiyo Densetsu | Mizu Zokusei no Mahoutsukai |
| [BLUE ROSE knows](https://youtu.be/Oog5FXXjHvc) | MindaRyn | Kami-tachi ni Hirowareta Otoko |
| [Blue Velvet](https://youtu.be/_J--9X34IxA) | Shizuka Kudo | Dragon Ball GT |
| [Boku no Best Friend e](https://youtu.be/Q9y6C30DSsw) | Hiromi Iwasaki | Pokemon |
| [Boku no Kotoba de wa Nai Kore wa Boku-tachi no Kotoba](https://youtu.be/cv0PUmi36DE) | UVERworld | Arslan Senki |
| [Boku no Sensou](https://youtu.be/7ASDxYz3KyE) | Shinsei Kamattechan | Attack on Titan |
| [#Boku no Yubisaki](https://youtu.be/Mv4WEKEA8Jw) | Megumi Hayashibara | Shaman King |
| [Boku wa Hashiri Tsuzukeru](https://youtu.be/Nvk6qS6vPC4) | MELOFLOAT | Boruto: Naruto Next Generations |
| [Boku wa...](https://youtu.be/ipiQ0lpayoo) | Atarayo | Boku no Kokoro no Yabai Yatsu |
| [Boku-tachi no Kisetsu](https://youtu.be/RTG3JPhPVg8) | DOES | Gintama |
| [Boku-tachi no Uta](https://youtu.be/MOwmAdfUWW8) | Tomohisa Sako | Zetsuen no Tempest |
| [Bokura](https://youtu.be/c_KqpgEqioc) | Luck Life | Bungo Stray Dogs: Dead Apple |
| [Bokura dake no Shudaika](https://youtu.be/s08iRoC_x_U) | Centimillimental | Eiga Given |
| [Bokura ga Oroka da Nante Dare ga Itta](https://youtu.be/xIzBdq1CcH0) | DIALOGUE+ | Gaikotsu Kishi-sama, Tadaima Isekai e Odekake-chuu |
| [Bokura wa Ima no Naka de](https://youtu.be/vQuP_HWH4Vg) | μ's | Love Live! School Idol Project |
| [Bon Appétit♡S](https://youtu.be/6nVXFuKkHoU) | Blend・A | Blend-S |
| [Bon Voyage](https://youtu.be/6l2xK4HqJBM) | Bon-Bon Blanco | One Piece |
| [Bon♡Kyuu♡Bon wa Kare no Mono♡](https://youtu.be/p1fIqaQp4uA) | Sumire Uesaka | Nande Koko ni Sensei ga!? |
| [Boogie Back](https://youtu.be/JznJhNm7uf8) | Miyu Inoue | Dragon Ball Super |
| [border](https://youtu.be/UcusLRuvEnA) | ClariS | Tsukimonogatari |
| [Borderland](https://youtu.be/xv-98ZNZbD0) | Mami Kawada | Jormungand |
| [Boujaku no Charisma](https://youtu.be/4KYaD6UdSgQ) | UNISON SQUARE GARDEN | Blue Lock vs. U-20 Japan |
| [Bouken Desho Desho?](https://youtu.be/4P6IiWT-muk) | Aya Hirano | Suzumiya Haruhi no Yuuutsu |
| [Bouken no VLOG](https://youtu.be/yfe5vbwhMlM) | CHiCO with HoneyWorks | Edens Zero |
| [Bourei-tachi yo Yabou no Hate ni Nemure](https://youtu.be/1UPccgfsM_0) | Faylan | Katanagatari |
| [BOY](https://youtu.be/EUF47UGmREU) | King Gnu | Ranking of Kings |
| [BOYS & GIRLS](https://youtu.be/HOdSHz9M-gU) | LM.C | Katekyou Hitman Reborn! |
| [Boys Be Ambitious!!](https://youtu.be/pIvpO4i0kbQ) | Hi-Fi CAMP | Fairy Tail |
| [BOYZ](https://youtu.be/LbV0P3q5e1E) | SixTONES | Wind Breaker Season 2 |
| [Brand new diary](https://youtu.be/se_a6DbibJc) | Akane Kumada | Tensura Nikki: Tensei shitara Slime Datta Ken |
| [Brand New Story](https://youtu.be/1gOljUOn5Os) | GENERATIONS from EXILE TRIBE | Kimi to, Nami ni Noretara |
| [BRAND NEW WORLD](https://youtu.be/_ULPAtFBkxc) | D-51 | One Piece |
| [Brand-new World](https://youtu.be/ZXbw1_YEJj8) | Shiena Nishizawa | Gakusen Toshi Asterisk |
| [Brand-New World](https://youtu.be/0EBbnSjCvoA) | V6 | InuYasha |
| [Brave Shine](https://youtu.be/hvVN2i6o4A4) | Aimer | Fate stay night UBW |
| [Brave Song](https://youtu.be/aMreXisyr3U) | Aoi Tada | Angel Beats |
| [Bravely You](https://youtu.be/oDdysk3bDdw) | Lia | Charlotte |
| [BRAVER](https://youtu.be/WHBFpKQVSOg) | ZAQ | Shokugeki no Souma: San no Sara |
| [Break a spell](https://youtu.be/WXj62ZGLH2I) | Mami Kawada | Tokyo Ravens |
| [Break Beat Bark!](https://youtu.be/LuVIdzfWF0o) | Sayaka Kanda | Gekijouban Sword Art Online: Ordinal Scale |
| [BREAK IN 2 THE NITE](https://youtu.be/wKnsyqWOZ1I) | move | Initial D |
| [BREAK IN TO BREAK OUT](https://youtu.be/WHyXZQE7-bQ) | Lyn | Persona 5 the Animation |
| [BREAK OUT](https://youtu.be/gRBMrT2Ob2k) | V6 | Fairy Tail |
| [Break through](https://youtu.be/417W6s7Hl3M) | GOING UNDER GROUND | Fairy Tail |
| [Break Together](https://youtu.be/ZYFQH4kmb8U) | Kankaku Piero | Eiga Black Clover: Mahou Tei no Ken |
| [BREAKING DAWN (Japanese Ver.) Produced by HYDE](https://youtu.be/UhEt6fw7cRU) | J-JUN | Noblesse |
| [Breath](https://youtu.be/0hw8OcRA7xQ) | Porno Graffitti | Pokemon |
| [Brightdown](https://youtu.be/avf3O7pywNA) | Nami Tamaki | D.Gray-man |
| [Bring Back](https://youtu.be/WPChKkUUlTk) | MADKID | Tate no Yuusha no Nariagari Season 2 |
| [BROKEN GAMES](https://youtu.be/k6FdQMCiPME) | FZMZ | Shangri-La Frontier: Kusoge Hunter, Kamige ni Idoman to su |
| [BROKEN IDENTITY](https://youtu.be/z1efpUGxCXg) | Minori Suzuki | Yuusha, Yamemasu |
| [Broken Sky](https://youtu.be/6SCoDx0D46M) | Miyu Tomita | Munou na Nana |
| [Broken Youth](https://youtu.be/m7EPuB7fv6M) | NICO Touches the Walls | Naruto Shippuuden |
| [Bubble feat. Uta](https://youtu.be/tkvm2up21vI) | Eve feat. riria. | Bubble |
| [bullet](https://youtu.be/6uNc8GNqza4) | Cö shu Nie | Psycho-Pass 3 |
| [Burning](https://youtu.be/Wq6cNNulue4) | Hitsujibungaku | "Oshi no Ko" |
| [Burst the Gravity](https://youtu.be/Qn8dJA3WM3M) | ALTIMA | Accel World |
| [Bursty Greedy Spider](https://youtu.be/6jqpBoNKz6Q) | Konomi Suzuki | Kumo desu ga, Nani ka? |
| [But No Love](https://youtu.be/6R5cG39yTU4) | Rainy. | Meitantei Conan |
| [Butterfly](https://youtu.be/QQ2ZfpqTAHw) | ON/OFF | Durarara!! |
| [Button](https://youtu.be/0iEqwPC_Lac) | PENGUIN RESEARCH | ReLIFE |
| [Button (Piano Version)](https://youtu.be/5t7E1UYs4VU) | PENGUIN RESEARCH | ReLIFE |
| [By My Side](https://youtu.be/3mKRHFe08g0) | Hemenway | Naruto Shippuuden |
| [Bye Bye YESTERDAY](https://youtu.be/woFU8DGg1UI) | 3-nen E-gumi Utatan | Ansatsu Kyoushitsu Final Season |
| [Byoumei Koi Wazurai](https://youtu.be/U-5zVOzDwag) | HoneyWorks feat. sana | Zutto Mae kara Suki Deshita. Kokuhaku Jikkou Iinkai |

</details>

<details><summary><b>C</b> (114)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Cafune](https://youtu.be/rXAh4YrfJa4) | Brian the Sun | 3-gatsu no Lion |
| [Cagayake! GIRLS](https://youtu.be/ua02dloykJ4) | Sakurakou K-On-bu | K-On! |
| [Calendula Requiem](https://youtu.be/uyqy2yPiIzU) | kanon×kanon | Shiki |
| [Call your name \<Gv\>](https://youtu.be/glCgRS8eGhs) | Gemie | Shingeki no Kyojin: Lost Girls |
| [calling](https://youtu.be/x9aw_p4nLPg) | fhána | Tales of Zestiria the X |
| [CALLING†](https://youtu.be/XxVEDkKkwJI) | Kaede Higuchi | Tensei shitara Dainana Ouji Datta node, Kimama ni Majutsu o Kiwamemasu 2nd Season |
| [Calling my Twilight](https://youtu.be/yVXwCfwIFsw) | Kanako Ito | Taimadou Gakuen 35 Shiken Shoutai |
| [Camellia no Hitomi](https://youtu.be/l5GHA-9Fkqs) | Aiko Nakano | Hidan no Aria |
| [Campanella Hibiku Sora de](https://youtu.be/tVNaDJLOLgI) | ARCANA PROJECT | Monster Musume no Oisha-san |
| [Can Do](https://youtu.be/IlH5TJBGYi4) | GRANRODEO | Kuroko's Basketball |
| [Can't you say](https://youtu.be/e17tfc1Zxh4) | Roys | Koi to Uso |
| [Canaria](https://youtu.be/1WOQ6ggJuAg) | ReoNa | Happy Sugar Life |
| [Candy Line](https://youtu.be/upmlpt3nXCs) | Hitomi Takahashi | Gintama |
| [Canvas](https://youtu.be/1vWfBh18FcY) | COOLON | Koukyoushihen Eureka Seven |
| [Carpe Diem](https://youtu.be/Ea2qXAGa_p0) | Liyuu | 100-man no Inochi no Ue ni Ore wa Tatteiru |
| [CASANOVA POSSE](https://youtu.be/AU-mW7oPA3c) | ALI | Dr. Stone: Science Future |
| [Cascade](https://youtu.be/yJSib9jmsok) | UNLIMITS | Naruto Shippuuden |
| [Caste Room](https://youtu.be/GPPhDkSDk-M) | ZAQ | Classroom of the Elite |
| [Catal Rhythm](https://youtu.be/_sDNhYV7dfQ) | OLDCODEX | Kuroko no Basuke |
| [Catch the Moment](https://youtu.be/GWysc_zFTIA) | LiSA | Sword Art Online |
| [Catch up, latency](https://youtu.be/xbJRLVgue8M) | UNISON SQUARE GARDEN | Kaze ga Tsuyoku Fuiteiru |
| [Catch You Catch Me](https://youtu.be/6gpcPYDkPdg) | GUMI | Cardcaptor Sakura |
| [Centimeter](https://youtu.be/e_1P-EX-mz8) | the peggies | Kanojo, Okarishimasu |
| [Central](https://youtu.be/ETyS1df4XZw) | Ami Sakaguchi | Boruto: Naruto Next Generations |
| [CHA-LA HEAD-CHA-LA](https://youtu.be/Mv7RNQtC2Ak) | Aya Hirano | Lucky☆Star |
| [CHA-LA HEAD-CHA-LA](https://youtu.be/XCFkrg9SxrY) | FLOW | Dragon Ball Z: Kami to Kami |
| [CHA-LA HEAD-CHA-LA](https://youtu.be/pYnLO7MVKno) | Hironobu Kageyama | Dragon Ball Z |
| [CHAIN](https://youtu.be/OYzhgqVAdeY) | ASCA | Darwin's Game |
| [CHA∞IN](https://youtu.be/mNoPUOGbJR0) | Maaya Uchida | Mato Seihei no Slave |
| [CHAINSAW BLOOD](https://youtu.be/wiJO_OgsyPE) | Vaundy | Chainsaw Man |
| [chAngE](https://youtu.be/nusYeKN4ByE) | miwa | Bleach |
| [Change The World](https://youtu.be/nDTkBxW5TAU) | MADKID | Yuusha Party o Tsuihou sareta Beast Tamer, Saikyoushu no Nekomimi Shoujo to Deau |
| [Change the World](https://youtu.be/GtrJMZfFN50) | V6 | Inuyasha |
| [CHANGEMAKER](https://youtu.be/D2-vj_ZVhbk) | Hinano | Kaiko sareta Ankoku Heishi (30-dai) no Slow na Second Life |
| [Changing point](https://youtu.be/vZqvvANuYoU) | i☆Ris | Mahou Shoujo Site |
| [Chao-han MUSIC](https://youtu.be/x5vKxWEQY2U) | Arukara | Dragon Ball Super |
| [Chaos ga Kiwamaru](https://youtu.be/ajyrFcteWMY) | UNISON SQUARE GARDEN | Blue Lock |
| [chase](https://youtu.be/eiHqkDoFFFU) | batta | JoJo no Kimyou na Bouken: Diamond wa Kudakenai |
| [Chase the world](https://youtu.be/OVE23IrbcFY) | May'n | Accel World |
| [CHE.R.RY](https://youtu.be/_blGJS3rWow) | YUI | ReLIFE |
| [Checkmate!?](https://youtu.be/o0iHkFlSWvM) | MICHI | Dagashi Kashi |
| [CheerS](https://youtu.be/rsC4optmKAo) | ClariS | Hataraku Saibou |
| [Chi](https://youtu.be/28Db6BM9mF0) | Iori Nomizu | Masou Gakuen H×H |
| [Chiisaki Mono](https://youtu.be/I2lwBfsfV5k) | Asuca Hayashi | Pokemon |
| [Chiisana Boukensha](https://youtu.be/jGZHSvhKuvo) | Sora Amamiya, Rie Takahashi, Ai Kayano | Kono Subarashii Sekai ni Shukufuku o! |
| [Chiisana Hibi](https://youtu.be/1DFjsOryJFw) | flumpool | Kakushigoto |
| [Chiisana Hitotsubu](https://youtu.be/TH50vFg00kM) | Kiyono Yasuno | Isekai Shokudou |
| [Chiisana Inori](https://youtu.be/cDM0Y5dNRtA) | Ritsuko Okazaki | Fruits Basket |
| [Chijou no Hoshi](https://youtu.be/swx4mPWWo3A) | Aya Endo | Lucky☆Star |
| [Chikai](https://youtu.be/66kNrHdIiyY) | Sora Amamiya | Nanatsu no Taizai: Imashime no Fukkatsu |
| [Chikaigoto~Sukoshi dake Mou Ichido~](https://youtu.be/RSBtGDlYcN4) | IKU | Toaru Majutsu no Index |
| [Chikatto Chika Chika♡](https://youtu.be/I7hhdMO1ta0) | Konomi Kohara | Kaguya-sama wa Kokurasetai: Tensai-tachi no Renai Zunousen |
| [Chiki Chiki Bang Bang](https://youtu.be/_UCl8krLzF4) | QUEENDOM | Paripi Koumei |
| [Chikyuugi](https://youtu.be/zO-iApOlZHE) | Kenshi Yonezu | Kimi-tachi wa Dou Ikiru ka |
| [Chime](https://youtu.be/oQ01PgAWhCI) | Ai Otsuka | Fruits Basket |
| [Chizu ga Nakute mo Modoru kara](https://youtu.be/wrX42MAlRIw) | Makoto Furukawa | One Punch Man |
| [CHOIR JAIL](https://youtu.be/lyDAsYdNtt0) | Konomi Suzuki | Tasogare Otome × Amnesia |
| [Chou Cream Funk](https://youtu.be/-BVqGATtafg) | Philosophy no Dance | Mashle |
| [Chouzetsu☆Dynamic!](https://youtu.be/YS1PnXDUvYo) | Kazuya Yoshii | Dragon Ball Super |
| [Chronos](https://youtu.be/eyRf1mR9kws) | STEREO DIVE FOUNDATION | Shokugeki no Souma: Shin no Sara |
| [Chu, Tayousei.](https://youtu.be/EXTXw2u5tMM) | ano | Chainsaw Man |
| [CHU-BURA](https://youtu.be/awk-ITJ6QpQ) | KELUN | Bleach |
| [Cider no You ni Kotoba ga Wakiagaru](https://youtu.be/LcTWBnFMsCk) | never young beach | Cider no You ni Kotoba ga Wakiagaru |
| [Cinderella](https://youtu.be/zFc3ClyNFhQ) | Cidergirl | Komi Can't Communicate |
| [Circle Game](https://youtu.be/RoSSbIdGFKk) | Galileo Galilei | Ano Hi Mita Hana no Namae o Boku-tachi wa Mada Shiranai. |
| [Circle of Friends](https://youtu.be/w_9SRYEORPk) | Yuki Kaji | K |
| [CLASSIC](https://youtu.be/6LFA5xVJ1eA) | MUCC | Nanatsu no Taizai: Seisen no Shirushi |
| [Clattanoia](https://youtu.be/opRwcvqXc7Y) | OxT | Overlord |
| [CLICK](https://youtu.be/7wkj5NCSzbU) | ClariS | Nisekoi |
| [Climber](https://youtu.be/j3xN-tJj-W8) | Galileo Galilei | Haikyuu!! Second Season |
| [Climber's High!](https://youtu.be/OjeX5FbVX0k) | Manami Numakura | Fuuka |
| [CLOSER](https://youtu.be/mguVfQmYPu0) | Joe Inoue | Naruto Shippuuden |
| [closing '13](https://youtu.be/aZTC9-Qfjv0) | Rena Uehara | White Album 2 |
| [CLOUD NINE](https://youtu.be/1NOxz99IQqM) | Seidou Koukou Yakyuu-bu | Diamond no Ace |
| [Cobalt](https://youtu.be/NWwDm5AUFFw) | MOB CHOIR | Mob Psycho 100 III |
| [Coco](https://youtu.be/Cpbxj3GLZgw) | Taiiku Okazaki, Beverly | Pokemon |
| [cold bullet blues](https://youtu.be/-MuiHCuM2x8) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [Cold Illusions](https://youtu.be/7e9FolUAF8Y) | Ryan Greaves | Tate no Yuusha no Nariagari |
| [color me dark](https://youtu.be/OCMlcuWk31Y) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [Colorful](https://youtu.be/gcLZSyimDAg) | ClariS | Gekijouban Mahou Shoujo Madoka★Magica Shinpen: Hangyaku no Monogatari |
| [Colorful Canvas](https://youtu.be/r8B2iPWtdUE) | Sumire Uesaka, Mikako Komatsu, Aina Suzuki, Shiori Izawa | Ijiranaide, Nagatoro-san |
| [Colorful.](https://youtu.be/klbXQsHkHkA) | Miku Sawai | Saenai Heroine no Sodatekata |
| [COLORS](https://youtu.be/GrIEGraOuSQ) | FLOW | Code Geass |
| [COLORs](https://youtu.be/O4DaFgWgyw8) | SawanoHiroyuki\[nZk\], Motohiro Hata |  |
| [Colors of the Heart](https://youtu.be/YommuhgToGA) | UVERworld | Blood+ |
| [Come](https://youtu.be/QlkBGDUsANo) | Namie Amuro | InuYasha |
| [Comedy](https://youtu.be/JyRmSOle6ps) | Gen Hoshino | Spy x Family |
| [Compass](https://youtu.be/KS-30J2mp7g) | Void\_Chords feat. MindaRyn | Arifureta Shokugyou de Sekai Saikyou Season 3 |
| [Complication](https://youtu.be/HkQ_mzbC_WY) | ROOKiEZ is PUNK'D | Durarara!! |
| [Connect](https://youtu.be/A8CbP6Pjqko) | ClariS | Madoka Magica |
| [Connecting Happy!!](https://youtu.be/IiXdKjLKknA) | M・A・O, Miku Ito, Rika Tachibana | Princess Connect! Re:Dive |
| [Contemporary Dance](https://youtu.be/9aQPAEo_iUI) | PompadollS | Tsuihou sareta Tensei Juukishi wa Game Chishiki de Musou Suru |
| [Contradiction](https://youtu.be/YMYxb_7m6o4) | KSUKE feat. Tyler Carter | The God of High School |
| [Contrast](https://youtu.be/v9Y79jXKMkk) | TOMOO | Ao no Hako |
| [CORE PRIDE](https://youtu.be/Avs-yTQ53cI) | UVERworld | Blue Exorcist |
| [COSMIC DARE (PRETTY WITH A PISTOL)](https://youtu.be/N7k2QuPmpQ8) | Seatbelts featuring Reynada Hill | Cowboy Bebop: Tengoku no Tobira |
| [COSMIC LOVE](https://youtu.be/s6n-_-4kG1s) | Nana Mizuki | Rosario to Vampire |
| [Counter Identity](https://youtu.be/wHMMzb_TYGk) | UNISON SQUARE GARDEN | Soul Eater |
| [courage](https://youtu.be/AuwxFEXhALU) | Haruka Tomatsu | Sword Art Online II |
| [Courage Soul](https://youtu.be/6TKrguSn7pg) | Yoko Hikasa | Shaman King |
| [Crack-Crack-Crackle](https://youtu.be/Pti1AYOJI-g) | CLASS:y | Undead Girl Murder Farce |
| [CRAZY FOR YOU](https://youtu.be/fWVhcojPqQI) | Shion Wakayama | Make Heroine ga Oosugiru! |
| [Crazy Noisy Bizarre Town](https://youtu.be/qlaRFRA4qFU) | THE DU | JoJo no Kimyou na Bouken: Diamond wa Kudakenai |
| [Crazy Noisy Bizarre Town ~EDM arrange Ver.~](https://youtu.be/IzkMFVg0ymY) | THE DU | JoJo no Kimyou na Bouken: Diamond wa Kudakenai |
| [crossing field](https://youtu.be/F9GXgPHeKfA) | LiSA | Sword Art Online |
| [Crossing Road](https://youtu.be/tdsl57qreHg) | Mai Fuchigami | Shokugeki no Souma: Gou no Sara |
| [Cry Baby](https://youtu.be/tty54CzXZDg) | Official HIGE DANdism | Tokyo Revengers |
| [Cry for the Truth](https://youtu.be/Cy6kzKgudAE) | MICHI | Rokka no Yuusha |
| [CRY NO MORE](https://youtu.be/xgq4OIFWB3A) | Mika Nakashima | Blood+ |
| [Cry out](https://youtu.be/br4noHvgOek) | Team.Nekokan \[Neko\] featuring. atsuko | Kokoro Connect |
| [Cultivate](https://youtu.be/L1DQFIBVDYk) | (K)NoW\_NAME:NIKIIE | Hai to Gensou no Grimgar |
| [Cure](https://youtu.be/MDqyLDqrDG8) | waterweed | Chiyu Mahou no Machigatta Tsukaikata |
| [Curtain Call](https://youtu.be/m-Fhzepy7L8) | Yuuri | Boku no Hero Academia |
| [CYCLE](https://youtu.be/SNf_FjP2K7Q) | CHERRYBLOSSOM | Katekyou Hitman Reborn! |

</details>

<details><summary><b>D</b> (132)</summary>

| Song | Artist | Anime |
|---|---|---|
| [D-tecnoLife](https://youtu.be/0Ob_NVJ09Mw) | UVERworld | Bleach |
| [D.D.D.D.](https://youtu.be/g3-hGo3s-X4) | (K)NoW\_NAME:NIKIIE | Dorohedoro |
| [Dadada](https://youtu.be/cfo7ZYzyhms) | Group Tamashii | Beelzebub |
| [DADDY! DADDY! DO!](https://youtu.be/1zwaZkOXXqw) | Masayuki Suzuki | Love is War |
| [Dai Zero Kan](https://youtu.be/-eUYBNIntTI) | 10-FEET | Slam Dunk |
| [Daidai](https://youtu.be/yz1motH-_bU) | Chatmonchy | Bleach |
| [Daidaidaidaidaisuki na Kimi e♡](https://youtu.be/fBm66d5YSvs) | Kaede Hondo, Miyu Tomita, Maria Naganawa, Asami Seto, Ayaka Asai | Kimi no Koto ga Daidaidaidaidaisuki na 100-nin no Kanojo |
| [Daijoubu (Movie edit)](https://youtu.be/VcQIpQB4Fiw) | RADWIMPS | Tenki no Ko |
| [Daisuki nano ni](https://youtu.be/xztiGUd755w) | Kylee | Zetsuen no Tempest |
| [Daisuki.](https://youtu.be/MblzsKM3IG4) | Ayaka Ohashi | Kawaikereba Hentai demo Suki ni Natte Kuremasu ka? |
| [Daisy](https://youtu.be/P56L11l_7H0) | STEREO DIVE FOUNDATION | Kyoukai no Kanata |
| [Dakara, Hitori ja Nai](https://youtu.be/qDxbghUTZAE) | Little Glee Monster | Boku no Hero Academia |
| [Dame Dame da](https://youtu.be/Bzhe2jSaFEA) | Shiori Tomita | Naruto Shippuuden |
| [Dame wa Dame](https://youtu.be/zXM8RipLjMg) | Minori Suzuki | Tejina Senpai |
| [Dance in the Fake](https://youtu.be/5zDirMZuEvY) | Yoko Hikasa | Rokka no Yuusha |
| [Dance In The Game](https://youtu.be/21nTcgoCI-k) | ZAQ | Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 2nd Season |
| [Dancing in the velvet moon](https://youtu.be/sjEFk-eos0o) | Nana Mizuki | Rosario to Vampire |
| [Dandelion](https://youtu.be/Q5xuoiVvWUg) | go!go!vanillas | Sakamoto Days |
| [Danger Danger](https://youtu.be/rvFfHgNlj-I) | FZMZ feat. icy | Shangri-La Frontier: Kusoge Hunter, Kamige ni Idoman to su |
| [Dango Daikazoku](https://youtu.be/NweUS90PRLQ) | Chata | Clannad |
| [DARAKENA](https://youtu.be/j8X8apevy68) | Iori Nomizu | Hitsugi no Chaika |
| [Dare ka, Umi o.](https://youtu.be/uw25cRdZi_0) | Aimer | Zankyou no Terror |
| [Dare mo Kare mo Doko mo Nani mo Shiranai](https://youtu.be/Joceu42ZycA) | ASOBI Doumei | Tengoku Daimakyou |
| [Dare mo Kare mo Doko mo Nani mo Shiranai (#08 Special Arrange)](https://youtu.be/KawW9QIEHaE) | ASOBI Doumei | Tengoku Daimakyou |
| [Dare ni mo Narenai Watashi dakara](https://youtu.be/dJottC7FmYc) | TOGENASHI TOGEARI | Girls Band Cry |
| [Darekare Scramble](https://youtu.be/ptVkA4Arg-M) | halca | Engage Kiss |
| [Dark Crow](https://youtu.be/1iBZB-IFaO8) | MAN WITH A MISSION | Vinland Saga |
| [Dark seeks light](https://youtu.be/7z7kOb5kDEk) | Yui Ninomiya | Sekai Saikou no Ansatsusha, Isekai Kizoku ni Tensei Suru |
| [DARK SHAME](https://youtu.be/m9Cy-wp_VkE) | GRANRODEO | Code:Breaker |
| [Dark Sun...](https://youtu.be/D4qurAKMebM) | Lyn | Persona 5 the Animation |
| [Dark Will Fall](https://youtu.be/0cC8eG7bNHs) | Bonobo feat. Jacob Lusk | Lazarus |
| [Darling in the Night](https://youtu.be/28LA40XBBJM) | Shichikage | Kage no Jitsuryokusha ni Naritakute! 2nd Season |
| [Date A Live](https://youtu.be/Vz_BqxcdHMM) | sweet ARMS | Date A Live |
| [Daten](https://youtu.be/SpgK_2j-h0I) | Creepy Nuts | Call of the Night |
| [Datte Atashi no Hero](https://youtu.be/8A0hgdWuRnI) | LiSA | My Hero Academia |
| [Day of Bright Sunshine](https://youtu.be/kixy1HCZ6yU) | Yuki Nakashima | Shikkakumon no Saikyou Kenja |
| [Day to Story](https://youtu.be/AG5GlsyNkaw) | Kaori Sadohara | Date A Live II |
| [Daybreak's Bell](https://youtu.be/y4B9GNs_Vyg) | L'Arc-en-Ciel | Mobile Suit Gundam 00 |
| [DAY×DAY](https://youtu.be/RzgLJ1jgL1k) | BLUE ENCOUNT | Gintama° |
| [Daydream Believer](https://youtu.be/zGlAyzdR-Is) | FLOW×ORANGE RANGE | Code Geass: Hangyaku no Lelouch R2 |
| [Daydream café](https://youtu.be/aJl65W8fGfc) | Petit Rabbit's | Gochuumon wa Usagi desu ka? |
| [Daydream Generation](https://youtu.be/N-zNTXdysjI) | Matsuko Mawatari | Yuu☆Yuu☆Hakusho |
| [Daylight](https://youtu.be/qJlW_q_beLY) | MindaRyn | Arifureta Shokugyou de Sekai Saikyou 2nd Season |
| [DAYS](https://youtu.be/hQp_69UgtXQ) | FLOW | Koukyoushihen Eureka Seven |
| [days](https://youtu.be/rju7DACS6Sc) | Jin ft. Lia | Mekakucity Actors |
| [DAYS of DASH](https://youtu.be/asSqfb7YP4Y) | Konomi Suzuki | Sakura-sou no Pet na Kanojo |
| [daze](https://youtu.be/3iWMuek4zf4) | Jin ft. MARiA from GARNiDELiA | Mekakucity Actors |
| [de messiah](https://youtu.be/XmcuzOA0lic) | Nao Toyama | Yuusha, Yamemasu |
| [DEAD OR LIE](https://youtu.be/7g_P09dgv34) | Maon Kurosaki feat. TRUSTRICK | Danganronpa 3: The End of Kibougamine Gakuen - Mirai-hen |
| [Deadly Drive](https://youtu.be/cztmrHtRWkY) | GRANRODEO | Bungo Stray Dogs: Dead Apple |
| [Deal with](https://youtu.be/kZADmTBbTEk) | OLDCODEX | Servamp |
| [Deal with the devil](https://youtu.be/pJ-MywdW98o) | Tia | Kakegurui |
| [Dear](https://youtu.be/i-ZAr1xA-jw) | Yui Ogura | Tsuredure Children |
| [Dear Doze Days](https://youtu.be/q9jyaGsj2GE) | Akari Kito | Kaiko sareta Ankoku Heishi (30-dai) no Slow na Second Life |
| [Dear friends](https://youtu.be/hUAmkigXSeI) | TRIPLANE | One Piece |
| [DEAR FUTURE](https://youtu.be/dydmLBQXtM0) | coaltar of the deepers feat. Yui Horie | Mawaru Penguindrum |
| [Dear Love](https://youtu.be/Lps4BaoJrcY) | REMEDIOS | Ano Hi Mita Hana no Namae o Boku-tachi wa Mada Shiranai. |
| [dear my distance](https://youtu.be/XkHdcYLf2hg) | Akari Kito | Choujin Koukousei-tachi wa Isekai demo Yoyuu de Ikinuku Youdesu! |
| [Dear my Soleil](https://youtu.be/9BK-eCenmHg) | Hina Tachibana | Danjo no Yuujou wa Seiritsu Suru? (Iya, Shinai!!) |
| [Dear sunrise](https://youtu.be/CbC6mcx8mwc) | Maki Otsuki | One Piece |
| [Dear Teardrop](https://youtu.be/W5JeaUkUbO4) | Mia REGINA | Citrus |
| [Dearest](https://youtu.be/i4eAW3-tpWg) | Ayumi Hamasaki | InuYasha |
| [DEAREST DROP](https://youtu.be/GIoSqMf6atw) | Azusa Tadokoro | Shuumatsu Nani Shitemasu ka? Isogashii desu ka? Sukutte Moratte Ii desu ka? |
| [DeCIDE](https://youtu.be/Hu2zZcBONF0) | SUMMONERS 2+ | Isekai Maou to Shoukan Shoujo no Dorei Majutsu |
| [Deep down](https://youtu.be/qNdCfYKHHDc) | Aimer | Chainsaw Man |
| [Deja Vu](https://youtu.be/qrhb3mlzhfI) | Dave Rodgers | Initial D |
| [Dekoboko](https://youtu.be/L_Bkf00dmCA) | Kiyoe Yoshioka | Kakkou no Iinazuke |
| [delete](https://youtu.be/rwjBtNlTKa8) | Sayaka Kanda | Gekijouban Sword Art Online: Ordinal Scale |
| [delete](https://youtu.be/Kn2BQZGQo_s) | SID | Nanatsu no Taizai: Kamigami no Gekirin |
| [Deneb to Spica](https://youtu.be/PIi9Usn4-s8) | DIALOGUE+ | Mamahaha no Tsurego ga Motokano Datta |
| [Denshin Tamashii](https://youtu.be/RgI7WMcproA) | Game Jikkyousha Wakuwaku Band | Boruto: Naruto Next Generations |
| [departure!](https://youtu.be/3SqhXiimlrg) | Masatoshi Ono | Hunter x Hunter |
| [Departures](https://youtu.be/29Nk3dnMUCA) | EGOIST | Guilty Crown |
| [Désir](https://youtu.be/G3p5vN-Hsj4) | GARNiDELiA | Fate/Apocrypha |
| [Desire](https://youtu.be/4k918MibuSs) | PELICAN FANCLUB | Enen no Shouboutai: Ni no Shou |
| [Destiny](https://youtu.be/j8OlDiUTvsg) | Ellie Goulding | Clevatess: Majuu no Ou to Akago to Shikabane no Yuusha |
| [DESTINY](https://youtu.be/XGqT9OgWOTo) | NEGOTO | Gintama° |
| [Destiny~Zutto Mae kara Kimi ga Suki Deshita~](https://youtu.be/LmYTKq78d9A) | HoneyWorks meets YURiCa/Hanatan | Zutto Mae kara Suki Deshita. Kokuhaku Jikkou Iinkai |
| [Ψ desu I LIKE YOU](https://youtu.be/jGwi0JplgDk) | Dempagumi.inc | Saiki Kusuo no Psi-nan |
| [Detarame na Minus to Plus ni Okeru Blend-kou](https://youtu.be/fq-PH0vPZxo) | Blend・A | Blend-S |
| [Devi-kyuu](https://youtu.be/pJc-5upQymU) | Yu Serizawa | Mairimashita! Iruma-kun |
| [Diamond no Jundo ~Yui Ballade~](https://youtu.be/vgxQHeDv1bg) | Nao Toyama | Yahari Ore no Seishun Love Come wa Machigatteiru. Kan |
| [DICE](https://youtu.be/VlyL370LYT8) | FLOW | Code Geass: Hangyaku no Lelouch |
| [Different](https://youtu.be/yJIQKRywEY8) | BAND-MAID | Log Horizon: Entaku Houkai |
| [Diggin'](https://youtu.be/T_HtkiWystI) | Seatbelts featuring Steve Conte | Cowboy Bebop: Tengoku no Tobira |
| [Dilemma](https://youtu.be/LPH8Ts3MpYc) | ecosystem | Gintama' |
| [DISCOTHEQUE](https://youtu.be/pQ6oN4Auwdw) | Nana Mizuki | Rosario to Vampire Capu2 |
| [disillusion](https://youtu.be/FoAtSdLv5bU) | Sachi Tainaka | Fate/stay night |
| [distance](https://youtu.be/l-PeSNvZi0E) | LONG SHOT PARTY | Naruto Shippuden |
| [Distant Dreamer](https://youtu.be/iMTbmmbn05w) | Duffy | JoJo no Kimyou na Bouken: Stone Ocean |
| [Distortion!!](https://youtu.be/5RSHNMkKGLs) | kessoku band | Bocchi the Rock |
| [Dive in the Sky](https://youtu.be/nC6BX5niR5I) | Mikio Sakai | Planetes |
| [DIVE TO WORLD](https://youtu.be/x1oRZGnIcOg) | CHERRYBLOSSOM | Katekyou Hitman Reborn! |
| [Diver](https://youtu.be/ujwDY1nzYE0) | KANA-BOON | Boruto: Naruto the Movie |
| [Diver](https://youtu.be/nuxZTnJE_OE) | NICO Touches the Walls | Naruto Shippuden |
| [divine intervention](https://youtu.be/KScsa0oZgNY) | fhána | Witch Craft Works |
| [DOGLAND](https://youtu.be/IsjSfB3Wmwg) | PEOPLE 1 | Chainsaw Man |
| [Dokidoki no Kaze](https://youtu.be/A134wt7SXm8) | Rie Murakawa | Watashi ga Motete Dousunda |
| [Dokimeki Diary](https://youtu.be/XEn8c4G6JXk) | asmi | Pokemon |
| [Don't let me down](https://youtu.be/ckquRX5AbYw) | Mariya Nishiuchi | Fairy Tail |
| [Don't say "lazy"](https://youtu.be/5CSNv9MNEC4) | Sakurakou K-On-bu | K-On! |
| [Don't think. Feel !!!](https://youtu.be/Jj40LOZyFRo) | Idoling!!! | Fairy Tail |
| [Donna Hoshizora yori mo, Donna Omoide yori mo (Piano Version)](https://youtu.be/lgjXvzk3wCU) | Aira Yuuki | Imouto sae Ireba Ii. |
| [Donna Toki mo Zutto](https://youtu.be/7vpKl4bnwYs) | Emi Nitta | Love Live! School Idol Project |
| [Donna Toki mo Zutto](https://youtu.be/vZFdQXEdYu8) | Riho Iida | Love Live! School Idol Project |
| [Donna Toki mo Zutto](https://youtu.be/D6lyncNV5jM) | Yoshino Nanjo, Aina Kusuda, Sora Tokui | Love Live! School Idol Project |
| [Donna Toki mo Zutto](https://youtu.be/rNA1tbBkqto) | μ's | Love Live! School Idol Project |
| [Donten](https://youtu.be/_aSqhkzHtpE) | DOES | Gintama |
| [Doraemon no Uta](https://youtu.be/yMdsvk5QURE) | Aya Hirano, Emiri Katou, Kaori Fukuhara, Aya Endo | Lucky☆Star |
| [DoriDori](https://youtu.be/53IKYbbIgOs) | Shoko Nakagawa | Pokemon |
| [Dororo](https://youtu.be/Rb5k1cptjoA) | ASIAN KUNG-FU GENERATION | Dororo |
| [Double Shuffle](https://youtu.be/G_XGWGA8hEo) | Nana Mizuki | Tomodachi Game |
| [Doukashiteru](https://youtu.be/tjDxFC3h7YM) | WurtS | Dandadan |
| [Doukyuusei](https://youtu.be/cw6G7Y-3sKQ) | Kotaro Oshio with Yuuki Ozaki (from Galileo Galilei) | Doukyuusei |
| [DOWN BY LAW](https://youtu.be/QHHCb_EEqgw) | THE RAMPAGE from EXILE TRIBE | Fairy Tail: Final Season |
| [Dragon Soul](https://youtu.be/bdU0J4_TCLQ) | Takayoshi Tanimoto (Dragon Soul) | Dragon Ball Kai |
| [Dramatic ja Nakute mo](https://youtu.be/lGiezUKlxrI) | Kana Hanazawa | Kubo-san wa Mob o Yurusanai |
| [Drawing days](https://youtu.be/JJpnHIBF_pg) | SPLAY | Katekyou Hitman Reborn! |
| [Dream on](https://youtu.be/7EeVFOklIBk) | Mamoru Miyano | Uramichi Onii-san |
| [DREAM SOLISTER](https://youtu.be/tnAmGvb_eUM) | TRUE | Hibike! Euphonium |
| [Dream Trigger](https://youtu.be/jbftD_c_47M) | Pile | World Trigger |
| [DREAMIN' ON](https://youtu.be/UQXaQzRoKsY) | Da-iCE | One Piece |
| [DreamRiser](https://youtu.be/qnMXrDLxdUw) | ChouCho | Girls und Panzer |
| [Dreams](https://youtu.be/b6CVXxpSl84) | HIGH and MIGHTY COLOR | Darker than Black: Kuro no Keiyakusha |
| [Dreamy Journey](https://youtu.be/v_RIQoQe3vw) | the peggies | Boruto: Naruto Next Generations |
| [Dried Up Youthful Fame](https://youtu.be/hFBQfMFaTvQ) | OLDCODEX | Free! Eternal Summer |
| [Driver's High](https://youtu.be/sTi-9tFG-6g) | L'Arc-en-Ciel | Great Teacher Onizuka |
| [Drown](https://youtu.be/WzfOm6jpQvs) | milet | Vinland Saga |
| [dual existence](https://youtu.be/ArbCx03b-c0) | fripSide | Toaru Kagaku no Railgun T |
| [Duet 'Hanarezu ni Soba ni Ite'](https://youtu.be/YYdVKgAUjBk) | Kazuma Kudou & Rinko Matsubara | Yuri!!! on Ice |
| [DUVET](https://youtu.be/o7fgFaXKVa0) | BOA | Serial Experiments Lain |
| [Dystopia](https://youtu.be/MLoCLzjdQQo) | Sizuk feat. AYAME(from AliA) | Hyouken no Majutsushi ga Sekai o Suberu |

</details>

<details><summary><b>E</b> (64)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Easy Breezy](https://youtu.be/PriNj4gtwBs) | chelmico | Eizouken ni wa Te o Dasu na! |
| [EASY GO](https://youtu.be/UCIsZ4zS9Ck) | Kazuki Kato | Katekyou Hitman Reborn! |
| [EASY LOVE](https://youtu.be/6I_CAJsIJD8) | Sumire Uesaka | Ijiranaide, Nagatoro-san |
| [ebb and flow](https://youtu.be/F1Ee5VxoApI) | Ray | Nagi no Asukara |
| [Echo again](https://youtu.be/ZP4utqTMjrM) | SPLAY | Katekyou Hitman Reborn! |
| [echoes](https://youtu.be/tAWVwZBl8Pk) | universe | Bleach |
| [Eclipse](https://youtu.be/I5PssALeFr8) | Shouta Aoi | Devils' Line |
| [Eden](https://youtu.be/1Iu8Ifi-Wxk) | Aqua Timez | Magi: The Kingdom of Magic |
| [Eden](https://youtu.be/-KXua6d6PFE) | MONKEY MAJIK | Fruits Basket 2nd Season |
| [Eden through the rough](https://youtu.be/VgNxgchzV0A) | Takanori Nishikawa | Edens Zero |
| [Eden's Song](https://youtu.be/uFPrDWexOT4) | Hana | Grisaia no Kajitsu |
| [Egao](https://youtu.be/8eTdXQnITo8) | Ikimonogakari | Pokemon |
| [Egao no Mahou](https://youtu.be/MAlYO3kydRQ) | MAGIC PARTY | Fairy Tail |
| [Eien Labyrinth](https://youtu.be/xwBP6fRzcaA) | Aoi Yuki | Boku no Kanojo ga Majimesugiru Sho-bitch na Ken |
| [Eien ni Hikare (Everlasting Shine)](https://youtu.be/EE63e2RJlpc) | TOMORROW X TOGETHER | Black Clover |
| [Eien no Aria](https://youtu.be/6DRbEb_nT3I) | Sora Amamiya | Nanatsu no Taizai: Funnu no Shinpan |
| [Eiyuu Unmei no Uta](https://youtu.be/XZa9bPs9UYs) | EGOIST | Fate/Apocrypha |
| [Elder flower](https://youtu.be/s1zcMLByAyA) | Aguri Onishi | Seirei Gensouki |
| [Elemental World](https://youtu.be/qNB894jidmM) | ChouCho | Masamune-kun no Revenge |
| [Elementario de Aimashou!](https://youtu.be/UuwrxuwuHBY) | BRILLIANT4 | Amagi Brilliant Park |
| [Ember](https://youtu.be/2bA7jZjSl04) | haju:harmonics | Vinland Saga Season 2 |
| [Emblem](https://youtu.be/0VVIfT7saY8) | nano.RIPE | Shokugeki no Souma: Shin no Sara |
| [Embrace Blade](https://youtu.be/4OvraNSURdE) | Afilia Saga | Taimadou Gakuen 35 Shiken Shoutai |
| [Empathy](https://youtu.be/2Yo5sMvyRIo) | ASIAN KUNG-FU GENERATION | Boku no Hero Academia The Movie: World Heroes' Mission |
| [ENAMEL](https://youtu.be/jD_J9W9c-50) | SID | Kuroshitsuji: Book of Circus |
| [ENDER](https://youtu.be/mRWhv2NHEGA) | GENIC | Ansatsu Kyoushitsu Final Season |
| [Ender Ember](https://youtu.be/qbK18D6DgA4) | MYTH & ROID feat. TK (Ling tosite sigure) | Re:Zero kara Hajimeru Isekai Seikatsu |
| [ENDiNG MiRAGE](https://youtu.be/wEumCPdSQHk) | EXiNA | Shuumatsu no Harem |
| [Endless](https://youtu.be/3U1tgcfb47U) | Alisa | Carole & Tuesday |
| [Endless Embrace](https://youtu.be/01L4CFQdrWA) | MYTH & ROID | Made in Abyss: Retsujitsu no Ougonkyou |
| [Endless Harmony](https://youtu.be/d6phBfKgyes) | Beverly | Fairy Tail: Final Season |
| [Endroll](https://youtu.be/hCUmfCiFqig) | Amber's | Kanojo, Okarishimasu |
| [Endroll](https://youtu.be/wlmc9CWL-Lw) | Yoh Kamiyama | Bleach: Sennen Kessen-hen |
| [Endroll (Ballad Version)](https://youtu.be/CgZeb1I6e4Y) | Amber's | Kanojo, Okarishimasu |
| [Enigmatic Feeling](https://youtu.be/sJggzM90uBI) | Ling tosite sigure | Psycho-Pass 2 |
| [Ensemble for Polaris](https://youtu.be/rweQmBxc2lc) | Licca & Noa | Vivy: Fluorite Eye's Song |
| [Enter Enter MISSION!](https://youtu.be/y3XtKIuOSf8) | Ankou Team | Girls und Panzer |
| [Ephemera o Atsumete](https://youtu.be/bltgm6ZSgzo) | Minori Suzuki | Honzuki no Gekokujou: Shisho ni Naru Tame ni wa Shudan o Erandeiraremasen |
| [escalate](https://youtu.be/hcz6NXqc3AA) | Aimer | NieR:Automata Ver1.1a |
| [Esoa](https://youtu.be/zIsZuKW2SkQ) | Momosumomosu | Maou Gakuin no Futekigousha II |
| [Esoa (Ballad ver.)](https://youtu.be/mPjXv28PWew) | Momosumomosu | Maou Gakuin no Futekigousha II |
| [Esoragoto](https://youtu.be/NQPdN4udyQY) | Eir Aoi | Tensei shitara Slime Datta Ken Dai 4 Ki |
| [Esoragoto](https://youtu.be/nlwoLN8ZdZM) | nano.RIPE | Sankarea |
| [eternal reality](https://youtu.be/MVIR22baorw) | fripSide | Toaru Kagaku no Railgun S |
| [Etoile](https://youtu.be/Ipww2Ouo8R8) | OH MY GIRL | Noblesse |
| [Euterpe](https://youtu.be/dvXRX5RJiIo) | EGOIST | Guilty Crown |
| [Ever be my love](https://youtu.be/WhrTtLhED9U) | Tamaru Yamada | Shuumatsu Nani Shitemasu ka? Isogashii desu ka? Sukutte Moratte Ii desu ka? |
| [EVER BLUE](https://youtu.be/nhf3yFffHso) | STYLE FIVE | Free! |
| [EVERBLUE](https://youtu.be/VGWAkXfG0Mk) | Omoinotake | Blue Period |
| [Evergreen](https://youtu.be/Uto8MU8l2kA) | sajou no hana | Dungeon ni Deai o Motomeru no wa Machigatteiru Darou ka III |
| [Every Heart -Minna no Kimochi-](https://youtu.be/K5hMzC-ST6A) | BoA | InuYasha |
| [EVERYBODY! EVERYBODY!](https://youtu.be/O7q7YIQBVnE) | Yu Serizawa with DJ KOO & MOTSU | Isekai Maou to Shoukan Shoujo no Dorei Majutsu Ω |
| [Everyday sunshine line!](https://youtu.be/KqN0DnGGhBA) | Natsuko Aso | Ichiban Ushiro no Daimaou |
| [Everything is Changing](https://youtu.be/8SYZODsEEwg) | Mayu Maeshima | Kage no Jitsuryokusha ni Naritakute! 2nd Season |
| [Evidence](https://youtu.be/J7jdaPPlBRs) | Daisy×Daisy | Fairy Tail |
| [EVOLUTiON:](https://youtu.be/ERzgKAu0Muo) | Yoshino Nanjo | Shinka no Mi: Shiranai Uchi ni Kachigumi Jinsei |
| [Exceed](https://youtu.be/KpUYrduOFfY) | Miyuu | Fairy Tail: Final Season |
| [Exist](https://youtu.be/UvnI1Sk5w2w) | MOB CHOIR | Mob Psycho 100 III |
| [Exist](https://youtu.be/8A-vW5VJuLc) | nano | Btooom! |
| [EXIT](https://youtu.be/ZSAlvcIa-dA) | REVALCY | Durarara!!×2 Ten |
| [Expect](https://youtu.be/2nsz9IsmpbE) | PAGE | Gintama' |
| [Extra Magic Hour](https://youtu.be/H8LZko3oZpo) | AKINO with bless4 | Amagi Brilliant Park |
| [Extra Revolution](https://youtu.be/o0BwUBTMPBY) | ZAQ | Yuusha ni Narenakatta Ore wa Shibushibu Shuushoku o Ketsui Shimashita. |
| [Eyes](https://youtu.be/CKfu1_psXL0) | Hitomi Kaji | Sousei no Onmyouji |

</details>

<details><summary><b>F</b> (102)</summary>

| Song | Artist | Anime |
|---|---|---|
| [F・Rie・N・D・Shi・Ta・I](https://youtu.be/iUiP1UuwHi0) | Gakuen Seikatsu-bu | Gakkou Gurashi! |
| ["FA"NTASY to!](https://youtu.be/AZdtm9bfLw0) | Luce Twinkle Wink☆ | Fantasy Bishoujo Juniku Ojisan to |
| [Face2](https://youtu.be/PDiGcWh5lOE) | Lozareena | Code Geass: Hangyaku no Lelouch R2 |
| [Fair wind](https://youtu.be/QiqVPtRXRWY) | Lynn | Fuuka |
| [Fairy Tale](https://youtu.be/zrb5Gr3QxKw) | Sangatsu no Phantasia | Demi-chan wa Kataritai |
| [FAITH](https://youtu.be/U33FEwx6cPc) | MADKID | Tate no Yuusha no Nariagari |
| [FAITH](https://youtu.be/Oyetfa_C-p4) | Ruppina | One Piece |
| [fake town baby](https://youtu.be/o8fVF-k7ipo) | UNISON SQUARE GARDEN | Kekkai Sensen & Beyond |
| [FAKEit](https://youtu.be/Urcnqat6P0s) | SawanoHiroyuki\[nZk\]:Laco | Fate/strange Fake |
| [fakey merry game](https://youtu.be/3oBuC0jSOQM) | SMILE PRINCESS | Liar Liar |
| [Fallen](https://youtu.be/bDGvErgFdkw) | EGOIST | Psycho-Pass 2 |
| [Fallen Angel](https://youtu.be/hH91cwQnVMk) | Mitsunori Ikeda feat. Aimee B | Panty & Stocking with Garterbelt |
| [FALLING DOWN](https://youtu.be/yipLbVPL8Wg) | OASIS | Higashi no Eden |
| [Falling Through Starlight](https://youtu.be/ItwAG-HjxRg) | Asami Seto | Tate no Yuusha no Nariagari |
| [fam!](https://youtu.be/eNLIUc1AWzo) | CHiCO | Yozakura-san Chi no Daisakusen |
| [Familia](https://youtu.be/npA-ihX3IQw) | D-51 | Katekyou Hitman Reborn! |
| [Fanfare](https://youtu.be/CMoer5cIGpM) | BRADIO | Jidou Hanbaiki ni Umarekawatta Ore wa Meikyuu o Samayou |
| [Fanfare](https://youtu.be/wH4LMevqy3s) | sumika | Kimi no Suizou o Tabetai |
| [fantastic dreamer](https://youtu.be/hsfVmpGdxoE) | Machico | Konosuba |
| [Fantastic future](https://youtu.be/PkGFDvRIiyU) | Yukari Tamura | Hentai Ouji to Warawanai Neko. |
| [FANTASTIC ILLUSION](https://youtu.be/iKo5bZjlz1c) | i☆Ris | Tejina Senpai |
| [Fatal](https://youtu.be/kE-NIGt-S3M) | GEMN | Oshi no Ko |
| [Fatima](https://youtu.be/hgFPAJNuVhM) | Kanako Ito | Steins;Gate 0 |
| [Feed A](https://youtu.be/l9csuIWfZYE) | OLDCODEX | God Eater |
| [FEED THE FIRE](https://youtu.be/JJdClQz7m1Y) | coldrain | Ousama Game The Animation |
| [Feel](https://youtu.be/OaQjDNoQV2E) | Hitsujibungaku | Silent Witch: Chinmoku no Majo no Kakushigoto |
| [feel my soul](https://youtu.be/7vEp8UPHdnE) | Momoka Terasawa | Make Heroine ga Oosugiru! |
| [Feel the winds](https://youtu.be/upRt9_dvixQ) | Hizuki Yui | Isekai Nonbiri Nouka |
| [Fiction](https://youtu.be/T5yEypWLMM8) | imase | Super no Ura de Yani Suu Futari |
| [Fiction](https://youtu.be/XyuLpZAywH0) | sumika | Otaku ni Koi wa Muzukashii |
| [Fiesta](https://youtu.be/hqE2fOyHYl8) | +Plus | Fairy Tail |
| [Fight 4 Real](https://youtu.be/bk6GlYshgmw) | ALTIMA | Strike the Blood |
| [Fight on!](https://youtu.be/-_PO5ADQwxw) | Luce Twinkle Wink☆ | Gamers! |
| [Fight Song](https://youtu.be/Pm_q0ACjP_k) | Eve | Chainsaw Man |
| [Fight!!](https://youtu.be/Di16Zre17FM) | ClariS | Hataraku Saibou!! |
| [Fighter](https://youtu.be/4C0Zt5T8zoc) | BUMP OF CHICKEN | 3-gatsu no Lion |
| [Fighting Gold](https://youtu.be/ub3EI4xw48c) | Coda | JoJo no Kimyou na Bouken: Ougon no Kaze |
| [Fightin★Pose](https://youtu.be/jGYshn4pCrk) | Yui Ogura | Jahy-sama wa Kujikenai! |
| [filament](https://youtu.be/btW2OBx8_dY) | Yousei Teikoku | Mirai Nikki |
| [final phase](https://youtu.be/JaF6iB20bhk) | fripSide | Toaru Kagaku no Railgun T |
| [FINAL VICTORY](https://youtu.be/ah1Ui9XBvXc) | Seidou Koukou Yakyuu-bu | Diamond no Ace |
| [Finale.](https://youtu.be/k9r74T2d5zc) | eill | Natsu e no Tunnel, Sayonara no Deguchi |
| [Finally](https://youtu.be/RfGHSp4oViI) | Kana Hanazawa | Tensei Kizoku, Kantei Skill de Nariagaru |
| [Find My Only Way](https://youtu.be/eZ_cgC25ZVc) | Spica | Uma Musume: Pretty Derby |
| [find the wind](https://youtu.be/C3cvqZNWB9w) | ZAQ | Flip Flappers |
| [Fire and Fear](https://youtu.be/eq6ACXnCLoQ) | PENGUIN RESEARCH | Tsue to Tsurugi no Wistoria |
| [Fireworks](https://youtu.be/m7VCa9jA-64) | FlowBack | Boruto: Naruto Next Generations |
| [Fireworks](https://youtu.be/uZfw8EaWv5c) | MindaRyn | Kanojo ga Koushaku-tei ni Itta Riyuu |
| [first death](https://youtu.be/KrN3r5Jnih0) | TK from Ling tosite sigure | Chainsaw Man |
| [FIRST DROP](https://youtu.be/KD0CpWSK5R0) | halca | Kanojo, Okarishimasu |
| [fish](https://youtu.be/A5OO09ZANHc) | The Kaleidoscope | One Piece |
| [Fixer](https://youtu.be/bzOezJFqC0E) | Yui Ninomiya | Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 3rd Season |
| [Flag o Tatero](https://youtu.be/3-ORq9okvKk) | YUKI | 3-gatsu no Lion |
| [FLAME](https://youtu.be/HQHSUTTcprk) | DISH// | Naruto Shippuuden |
| [Flare](https://youtu.be/teOh3lKKU20) | milet | Ousama Ranking |
| [FLARE](https://youtu.be/lmZI7dfJKjE) | Void\_Chords feat. LIO | Arifureta Shokugyou de Sekai Saikyou |
| [FLASHBACK SYNDROME](https://youtu.be/dwU0uoHw5Wg) | ALI | Witch Watch |
| [Flower Ring](https://youtu.be/0Fk7ca1eSvc) | Shino Shimoji & Aya Suzaki | Isekai Nonbiri Nouka |
| [Flowers](https://youtu.be/_hc1g7chGfk) | ASIAN KUNG-FU GENERATION | Boku no Hero Academia The Movie: World Heroes' Mission |
| [FLY](https://youtu.be/l42KfnI0pR8) | tsutchie feat.AZUMA RIKI \[SMALL CIRCLE OF FRIENDS\] | Samurai Champloo |
| [Fly Away](https://youtu.be/aMEnBJ4iolk) | Asami Izawa | Koukyoushihen Eureka Seven |
| [Fly High!!](https://youtu.be/weGtT2hxFvg) | BURNOUT SYNDROMES | Haikyu |
| [Flyers](https://youtu.be/N4OW0x6oWE4) | BRADIO | Death Parade |
| [For Fruits Basket](https://youtu.be/1A4atRcKSO0) | Ritsuko Okazaki | Fruits Basket |
| [For You](https://youtu.be/AD1-R7PxYx8) | AZU | Naruto Shippuuden |
| [Forever Dreaming](https://youtu.be/e7a6o2L6rMw) | Czecho No Republic | Dragon Ball Super |
| [Forever Friends](https://youtu.be/kph4V--WCBY) | DAOKO | Uchiage Hanabi, Shita kara Miru ka? Yoko kara Miru ka? |
| [FOREVER LOST](https://youtu.be/HE5ld2PCWvw) | MYTH & ROID | Made in Abyss: Fukaki Tamashii no Reimei |
| [forever we can make it!](https://youtu.be/9TrUxCSY-y4) | THYME | To LOVE-Ru |
| [forget-me-not](https://youtu.be/0HMoPzj1BeM) | ReoNa | Sword Art Online: Alicization |
| [Foul Play ni Kurari](https://youtu.be/dTYHTvd4LPA) | Kanon Wakeshima | To LOVE-Ru Darkness |
| [found & lost](https://youtu.be/QTr_FEtGWl8) | Survive Said The Prophet | Banana Fish |
| [four](https://youtu.be/_FqYK2Tu0H0) | FAKY | Black Clover |
| [Free Will](https://youtu.be/D6QslGO9XKs) | Ruppina | One Piece |
| [FREEDOM](https://youtu.be/nqbsRqWdj94) | BLUE ENCOUNT | Banana Fish |
| [FREEDOM](https://youtu.be/Fyo2qYenkRU) | HOME MADE Kazoku | Naruto Shippuuden |
| [FREEZE ME UP](https://youtu.be/xbzntTpMzPM) | SiM | Black Torch |
| [friend](https://youtu.be/OUO57Px_MI4) | Idoling!!! | Katekyou Hitman Reborn! |
| [From](https://youtu.be/ysotRCoM5Tk) | TRUE | Shuumatsu Nani Shitemasu ka? Isogashii desu ka? Sukutte Moratte Ii desu ka? |
| [from the edge](https://youtu.be/-cRcMiLDDOs) | FictionJunction feat. LiSA | Demon Slayer |
| [Frontiers](https://youtu.be/8cAYlTjVdsQ) | Awich | Shangri-La Frontier: Kusoge Hunter, Kamige ni Idoman to su |
| [Frozen](https://youtu.be/reULINXBGHg) | TRUE | Tsue to Tsurugi no Wistoria |
| [FROZEN MIDNIGHT](https://youtu.be/29DDvqC6OjI) | Takao Sakuma | Koori Zokusei Danshi to Cool na Douryou Joshi |
| [FRUITS CANDY](https://youtu.be/WnfJZuxZH7w) | Megumi Kojima | Cardcaptor Sakura |
| [ft.](https://youtu.be/HxtMh-MpRog) | FUNKIST | Fairy Tail |
| [Fukahi](https://youtu.be/6MXkHnMlWk4) | SymaG | Shuumatsu no Walküre |
| [Fukai Mori](https://youtu.be/7seg5bDSG9M) | Do As Infinity | Inuyasha |
| [Fukashigi no Karte](https://youtu.be/YjrSkBjDVEw) | Atsumi Tanezaki | Seishun Buta Yarou wa Bunny Girl Senpai no Yume o Minai |
| [Fukisokusei Entropy](https://youtu.be/MlHEEcIUofY) | Ayane | Higurashi no Naku Koro ni Gou |
| [Fun! Fun! Fun!](https://youtu.be/PH-Wd6BsRsY) | Leon Niihama | Meitantei Conan |
| [Funny Sunny Day (Japanese Version)](https://youtu.be/R7OV698AU0U) | SxOxU | Katekyou Hitman Reborn! |
| [fuss fuzz](https://youtu.be/vswNH4dvjxY) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [Futari Pinocchio](https://youtu.be/QfZauOizeR4) | harmoe | Mamahaha no Tsurego ga Motokano Datta |
| [Futatsu no Kodou to Akai Tsumi](https://youtu.be/RAxZogA4KCw) | ON/OFF | Vampire Knight |
| [Futsuu](https://youtu.be/fvCxEfjZB0Y) | Conton Candy | Sakamoto Days |
| [FUTURE FISH](https://youtu.be/tjSxz8U8_R8) | STYLE FIVE | Free! Eternal Summer |
| [futuristic imagination](https://youtu.be/OYmkMP75P_A) | school food punishment | Higashi no Eden |
| [Fuusen Gum](https://youtu.be/bIWYc8clheM) | Captain Straydum | Gintama |
| [Fuwa Fuwa Time](https://youtu.be/I0xRbWqIohQ) | Ho-Kago Tea Time | Eiga K-On! |
| [Fuyu Biyori](https://youtu.be/lXOLSJqEc5Y) | Eri Sasaki | Yuru Camp△ |
| [Fuyu no Hanashi](https://youtu.be/AYT7OtS4p74) | Centimillimental | Given |
| [Fuzaketenai ze](https://youtu.be/b0LaC4hRT8I) | Necry Talkie | Kanojo mo Kanojo |

</details>

<details><summary><b>G</b> (92)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Gajumaru ~Heaven in the Rain~](https://youtu.be/aNyz66cQbYY) | ReoNa | Shangri-La Frontier: Kusoge Hunter, Kamige ni Idoman to su |
| [GAL-tic LOVE](https://youtu.be/sFWjoYYhdGs) | Erabareshi | Hajimete no Gal |
| [Galaxy Anthem](https://youtu.be/nbSwgEWkM6w) | Kairi Yagi | Vivy: Fluorite Eye's Song |
| [Gallop](https://youtu.be/xmAiig7feZs) | pe'zmoku | Bleach |
| [Gamushara](https://youtu.be/0WbMeslXYvY) | CHiCO with HoneyWorks | Boruto: Naruto Next Generations |
| [Gamushara](https://youtu.be/WXOTbm3MtO0) | Miyuna | Black Clover |
| [Gao Gao All Stars](https://youtu.be/pJilp0QZ7KI) | Little Glee Monster | Pokemon |
| [GATE II~Sekai o Koete~](https://youtu.be/zvx76J2x3DM) | KISIDA KYODAN & THE AKEBOSI ROCKETS | Gate: Jieitai Kanochi nite, Kaku Tatakaeri |
| [GATE OF STEINER](https://youtu.be/G9YX0pO9qfM) | Eri Sasaki | Steins;Gate 0 |
| [GATE~Sore wa Akatsuki no You ni~](https://youtu.be/JX5vgvcQLQk) | KISIDA KYODAN & THE AKEBOSI ROCKETS | Gate: Jieitai Kanochi nite, Kaku Tatakaeri |
| [Gedou Sanka](https://youtu.be/XOW5U4SYA4M) | FantasticYouth | Arifureta Shokugyou de Sekai Saikyou 2nd Season |
| [Gekidou](https://youtu.be/T0IXwc-ibs0) | UVERworld | D.Gray-man |
| [Gekijouron](https://youtu.be/8mihBGuIH3k) | ZAQ | High School DxD New |
| [Gekka](https://youtu.be/HdsGlIJIt58) | nano.RIPE | Hataraku Maou-sama! |
| [Gekka Reijin](https://youtu.be/89qhaf-gzv0) | BUCK-TICK | Shiki |
| [Genjitsu to Iu Na no Kaibutsu to Tatakau Mono-tachi](https://youtu.be/30FIIDh1Gog) | Yuu Takahashi | Bakuman. |
| [Genjou Destruction](https://youtu.be/I8mKdGUI_eo) | SPYAIR | Gintama |
| [Genki no Shower](https://youtu.be/Qg8eaJUVD38) | Aki Maeda | Yu☆Gi☆Oh! Duel Monsters |
| [GET BACK](https://youtu.be/sWU2TJ1IJ9A) | FLOW | Kikansha no Mahou wa Tokubetsu desu |
| [GET BACK](https://youtu.be/S-i8NrZ-9J0) | Yuzu | Pokemon |
| [Get No Satisfied !](https://youtu.be/kVkgXt4l9k4) | JAM Project feat.BABYMETAL | One Punch Man |
| [Get up! Shout!](https://youtu.be/MEqgAMKBtZY) | Nana Mizuki | Shaman King |
| [GET9](https://youtu.be/V4XN_C3bXd8) | jillmax | Koukaku Kidoutai: Stand Alone Complex |
| [Getta Banban](https://youtu.be/W9SIGeMYLSA) | Tomohisa Sako | Pokemon |
| [Gift](https://youtu.be/gdcP-s7zXio) | Masayoshi Oishi | Otonari no Tenshi-sama ni Itsunomanika Dame Ningen ni Sareteita Ken |
| [Gimmme!](https://youtu.be/Yul78MVocq8) | ORESAMA | Maou-jou de Oyasumi |
| [Gin no Kisei](https://youtu.be/EKiNTg-M9XE) | Soraru | Goblin Slayer |
| [Gin-iro no Sora](https://youtu.be/3FIL4aRi6FE) | redballoon | Gintama |
| [Ginsen no Kaze](https://youtu.be/TTyoX8Eqt28) | Konomi Suzuki | Madan no Ou to Vanadis |
| [GIRI GIRI](https://youtu.be/40xWiV58kXs) | Masayuki Suzuki | Love is War |
| [GIRIGIRI](https://youtu.be/_EwOAYSxgOE) | Sonar Pocket | World Trigger |
| [Girigiri Ride it out](https://youtu.be/79OFoRsI4gw) | FANTASTICS from EXILE TRIBE | Mairimashita! Iruma-kun |
| [girls,dance,staircase](https://youtu.be/x5u-SjGMqrE) | Yutaka Ono | Liz to Aoi Tori |
| [give it back](https://youtu.be/VqO8n82hOck) | Cö shu Nie | Jujutsu Kaisen |
| [give me ♡ me](https://youtu.be/2MtlTonFh6M) | Shouta Aoi | Otome Game no Hametsu Flag shika Nai Akuyaku Reijou ni Tensei Shiteshimatta... X |
| [Give Me Secret](https://youtu.be/HQEKCrsscgs) | StylipS | High School DxD BorN |
| [Glass no Sen](https://youtu.be/V2j5lOOn_PU) | Tele | Takopii no Genzai |
| [Glitter](https://youtu.be/04hiGHax01g) | sumika | Kakkou no Iinazuke |
| [Glitter (Starving Trancer Remix)](https://youtu.be/RQM8DUObK3o) | Another Infinity feat. Mayumi Morinaga | Fairy Tail |
| [GLITTER DAYS](https://youtu.be/drz1AOAgucM) | Fo'xTails | Kuroko no Basuke |
| [Glorious days](https://youtu.be/x3TxQYjhzFg) | GRANRODEO | Gekijouban Kuroko no Basuke: Last Game |
| [Glorious Days](https://youtu.be/WEoZSH_gp20) | THREE LIGHTS DOWN KINGS | Gintama° |
| [Glorious World](https://youtu.be/OOSkTNHB6N8) | Shunichi Toki | Ningen Fushin no Boukensha-tachi ga Sekai o Sukuu You desu |
| [GLORY-Kimi ga Iru kara-](https://youtu.be/B9wYJG3TIy8) | Takako Uehara | One Piece |
| [GO CRY GO](https://youtu.be/yaRhBBkeplE) | OxT | Overlord II |
| [Go EXCEED!!](https://youtu.be/Pf1rqYWhUB4) | Tom-H@ck featuring Masayoshi Oishi | Diamond no Ace |
| [GO!!!](https://youtu.be/5etD8mRAsio) | FLOW | Naruto |
| [Gohan da yo! Dadadadan!!](https://youtu.be/laL8E-Tfh2g) | Surachans△ | Tensei Kenja no Isekai Life: Daini no Shokugyou o Ete, Sekai Saikyou ni Narimashita |
| [GOLD](https://youtu.be/VJ3467eecno) | FLOW | Boruto: Naruto Next Generations |
| [Golden Time](https://youtu.be/vDsuWQIGw2M) | Fujifabric | Boruto: Naruto Next Generations |
| [Golden Time](https://youtu.be/sJuwHqm0xoc) | Yui Horie | Golden Time |
| [Gomen ne, Ii Ko ja Irarenai.](https://youtu.be/7VAoZXwDSpw) | Miku Sawai | Kill la Kill |
| [Gomen ne, Watashi.](https://youtu.be/GoNE6dqBJf8) | Shiho Nanba | Fairy Tail |
| [Good Bye, Good Luck](https://youtu.be/cGNRGqYT4Vo) | TOTALFAT | Naruto |
| [Good day](https://youtu.be/_CcG-Fz9zV0) | Kana Adachi | Nanatsu no Taizai: Kamigami no Gekirin |
| [Good Morning \[New\] World!](https://youtu.be/_wX54QAvqH8) | BURNOUT SYNDROMES | Dr. Stone: Ryuusui |
| [Good Morning World!](https://youtu.be/Z1pnDW8Wraw) | BURNOUT SYNDROMES | Dr. Stone |
| [Goodbye Seven Seas](https://youtu.be/HpMLfcktBnE) | Jun Maeda×yanaginagi | Kamisama ni Natta Hi |
| [Gospel Of The Throttle Kyouhon REMIX ver.](https://youtu.be/vdeMuSLbE7s) | Minutes Til Midnight | Drifters |
| [Gotoubun no Hanayome ~Arigatou no Hana~](https://youtu.be/kAUPUZmpsoU) | Nakano-ke no Itsutsugo | Eiga Gotoubun no Hanayome |
| [Gotoubun no Katachi](https://youtu.be/eWmyPgluj2U) | Nakano-ke no Itsutsugo | Gotoubun no Hanayome ∬ |
| [Gotoubun no Kimochi](https://youtu.be/SdkPlkxfwCU) | Nakano-ke no Itsutsugo | Gotoubun no Hanayome |
| [Gotoubun no Kiseki](https://youtu.be/4FG7wK3jF1M) | Nakano-ke no Itsutsugo | Eiga Gotoubun no Hanayome |
| [Gouin ni Mai Yeah~](https://youtu.be/jv9k2YHyGLw) | Zetsubou Shoujo-tachi | Sayonara Zetsubou Sensei |
| [Goya no Machiawase](https://youtu.be/M8w716ZKYY0) | Hello Sleepwalkers | Noragami |
| [gr8 story](https://youtu.be/HPo_GlChgyI) | SuG | Katekyou Hitman Reborn! |
| [Gradation](https://youtu.be/x1QqL7A44FM) | KANA-BOON feat. Yuuho Kitazawa | Yamada-kun to Lv999 no Koi o Suru |
| [Grand Blue](https://youtu.be/yGqhuP4SMaE) | Shonan no Kaze | Grand Blue |
| [Grand Escape](https://youtu.be/saDmN2f3HI0) | RADWIMPS | Weathering With You |
| [Grand Escape (Movie edit)](https://youtu.be/WwyDpKXG83A) | RADWIMPS feat. Toko Miura | Tenki no Ko |
| [Grandeur](https://youtu.be/pVEuPALKpCQ) | Snow Man | Black Clover |
| [Gravitation](https://youtu.be/vbayKbtyp1A) | Maon Kurosaki | Toaru Majutsu no Index III |
| [gravityWall](https://youtu.be/UmboauYnNYk) | SawanoHiroyuki\[nZk\]:Tielle & Gemie | Re:Creators |
| [Gray](https://youtu.be/utjiq0hs7EU) | sajou no hana | Mob Psycho 100 II |
| [grayscale dominator](https://youtu.be/Or2djDhg1jk) | OxT | Kage no Jitsuryokusha ni Naritakute! 2nd Season |
| [Great Days](https://youtu.be/UztXN2rKQNc) | Karen Aoki・Daisuke Hasegawa | JoJo no Kimyou na Bouken: Diamond wa Kudakenai |
| [great escape](https://youtu.be/mWIaFbHG44s) | cinema staff | Shingeki no Kyojin |
| [Greatest Strength](https://youtu.be/fyRaPGJJLwc) | Toft Willingham, Chez, Jessica Gelinas | Gekijouban Jujutsu Kaisen 0 |
| [grilletto](https://youtu.be/T7Y1xGI6ncs) | GARNiDELiA | Mahouka Koukou no Rettousei |
| [Grip!](https://youtu.be/dlTTMAQsSh4) | Every Little Thing | InuYasha |
| [Groooovy](https://youtu.be/dmYz-6FqKPo) | I Don't Like Mondays. | Black Torch |
| [Groovy!](https://youtu.be/mOgGGSMVvTA) | Kohmi Hirose | Cardcaptor Sakura |
| [Growing](https://youtu.be/lFQAI3hYiu0) | Nao Toyama | Yuusha, Yamemasu |
| [Growing Up](https://youtu.be/iqFSRy8Dhms) | Machico | Kono Subarashii Sekai ni Shukufuku o! 3 |
| [Gudafuwa Everyday](https://youtu.be/rOmdJf5wJpc) | Aoi Yuki | Slime Taoshite 300-nen, Shiranai Uchi ni Level Max ni Nattemashita |
| [Guess Who Is Back](https://youtu.be/OZrh6U4CyCw) | Kumi Koda | Black Clover |
| [Guide](https://youtu.be/GIbfdW6brVA) | Saori Hayami | Dungeon ni Deai o Motomeru no wa Machigatteiru Darou ka IV |
| [Guitar, Loneliness and Blue Planet](https://youtu.be/SDk1RA4g8CA) | kessoku band | Bocchi the Rock |
| [Guren](https://youtu.be/ZMWnvpacY9w) | DOES | Naruto Shippuuden |
| [Guren no Yumiya](https://youtu.be/2B6nj38AdD0) | Linked Horizon | Attack on Titan |
| [Gurenge](https://youtu.be/TqyfmFaZlqw) | LiSA | Demon Slayer |
| [Gyakuten Geki](https://youtu.be/hNOl2Hqylns) | Tsukuyomi | Isekai de Cheat Skill o Te ni Shita Ore wa, Genjitsu Sekai o mo Musou Suru: Level Up wa Jinsei o Kaeta |

</details>

<details><summary><b>H</b> (194)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Hachimitsu](https://youtu.be/li_YNf4Y48Y) | Shikao Suga | Isekai de Cheat Skill o Te ni Shita Ore wa, Genjitsu Sekai o mo Musou Suru: Level Up wa Jinsei o Kaeta |
| [Hacking to the Gate](https://youtu.be/3TADlbgAXHY) | Kanako Itou | Steins Gate |
| [Hadaka de Dotsukiai](https://youtu.be/znI3ld4OJco) | SEAMO feat. May'n | Grand Blue Season 2 |
| [Hadaka no Yuusha](https://youtu.be/wWnak7V8hr0) | Vaundy | Ranking of Kings |
| [Hadashi no Princess](https://youtu.be/gxEPfZ8Zot0) | Yukari Tamura | B-gata H-kei |
| [Hai-iro](https://youtu.be/St1t4VYxGpM) | Kana Hanazawa | Dark Gathering |
| [Hai-iro no Saga](https://youtu.be/FBJHwIfj-Tg) | ChouCho | Majo no Tabitabi |
| [Hajimari no Setsuna](https://youtu.be/T9_Tzxe4VSs) | Roubai Gakuen Chuutoubu 1-nen 3-kumi | Akebi-chan no Sailor Fuku |
| [Hajimari no Shirushi](https://youtu.be/oBFBKfbkYs4) | Chima | Zero kara Hajimeru Mahou no Sho |
| [Hajimari no Sokudo](https://youtu.be/aylMQKwqZeo) | Sangatsu no Phantasia | Kiznaiver |
| [Hajimari no Sora](https://youtu.be/nk_4c5SQ2KA) | +Plus | Fairy Tail |
| [Hajimari no Uta](https://youtu.be/faE8KAVitlQ) | PUFFY | Pokemon |
| [Hajimatteiku Takamatteiku](https://youtu.be/EMRq5fnP0mk) | Sambomaster | Boruto: Naruto Next Generations |
| [Hajime no Uta](https://youtu.be/YyNzM7j2k8s) | DracoVirgo | Arifureta Shokugyou de Sekai Saikyou |
| [Hajimete Kimi to Shabetta](https://youtu.be/KGiK_44feDk) | Gagaga SP | Naruto |
| [Hajimete Koi o Shita Kioku](https://youtu.be/t7jmZMz8bOU) | 2B PENCILS & Nao Toyama | Kami nomi zo Shiru Sekai: Megami-hen |
| [Hajimete no Kakumei!](https://youtu.be/bEsSAAcKQBA) | DIALOGUE+ | Choujin Koukousei-tachi wa Isekai demo Yoyuu de Ikinuku Youdesu! |
| [Hajimete no SEASON](https://youtu.be/8OjsytZRtRQ) | Junjou no Afilia | Hajimete no Gal |
| [Ψ Hakkenden!](https://youtu.be/Dj7tbkVcahU) | Dempagumi.inc | Saiki Kusuo no Psi-nan |
| [Hakushu Kassai Utaawase](https://youtu.be/JqU5b8u4ctg) | supercell | Katanagatari |
| [Halo](https://youtu.be/ReDoSl4F9qA) | yama, BotchiBoromaru | Pokemon |
| [Hamduche](https://youtu.be/W-RE5fHkNs0) | Seatbelts featuring Hassan Bohmide | Cowboy Bebop: Tengoku no Tobira |
| [Hamidashimono](https://youtu.be/vmQIXFFPZhs) | Tomori Kusunoki | Maou Gakuin no Futekigousha |
| [Hana](https://youtu.be/nZ1hmwEi8Gg) | ORANGE RANGE | ReLIFE |
| [Hana ga Saku Michi](https://youtu.be/0BvsWrGBlC4) | THE CHARM PARK | Black Clover |
| [Hana ni Bourei](https://youtu.be/qaOPHnbaBdM) | Yorushika | Nakitai Watashi wa Neko o Kaburu |
| [Hana no Eda](https://youtu.be/480VLM1mQRE) | Kanon Takao | Uchi no Ko no Tame naraba, Ore wa Moshikashitara Maou mo Taoseru kamo Shirenai. |
| [Hana no Iro](https://youtu.be/aG1t-MvjUD4) | nano.RIPE | Hanasaku Iroha |
| [Hana no Tou](https://youtu.be/Rwzy6Qt8gq8) | Sayuri | Lycoris Recoil |
| [Hana no Uta](https://youtu.be/JR8F-Eov418) | Aimer | Fate/stay night: Heaven's Feel I. Presage Flower |
| [HANABI](https://youtu.be/BK4uMpc8Ljw) | Ikimonogakari | Bleach |
| [Hanarenai Kyori](https://youtu.be/heSr4QKtquk) | TrySail | Aharen-san wa Hakarenai |
| [Hanasaku Iroha](https://youtu.be/TZS-pLgW37Q) | clammbon | Hanasaku Iroha |
| [Hanauta to Mawarimichi](https://youtu.be/UkTyewofboI) | Rikako Aida | Skip to Loafer |
| [Hands Up to the Sky](https://youtu.be/LZgEbdhf3ME) | SawanoHiroyuki\[nZk\]:Laco | 86 Eighty-Six |
| [Haneikyuu-teki ni Aishite yo♡](https://youtu.be/tHkhzEcb_sU) | Yui Horie | Golden Time |
| [happily ever after](https://youtu.be/Kq_plVrBPx4) | Shoko Nakagawa | Tengen Toppa Gurren Lagann |
| [Happiness of the Dead](https://youtu.be/oJv6r9gLH78) | Shiyui | Zom 100: Zombie ni Naru made ni Shitai 100 no Koto |
| [happy endings](https://youtu.be/PPlHNzUah7E) | Kana Hanazawa | Zetsuen no Tempest |
| [Happy Happy Friends](https://youtu.be/RQVUsWlq8yw) | Wataten☆5 | Watashi ni Tenshi ga Maiorita! |
| [Happy Lucky Chappy](https://youtu.be/zE17PudRSL8) | ano | Takopii no Genzai |
| [Happy Together](https://youtu.be/zj-3skQJUAo) | Miya Kotuki | Vivy: Fluorite Eye's Song |
| [Happy-go-Journey](https://youtu.be/WA7B37B3m7U) | Yuma Uchida | Tondemo Skill de Isekai Hourou Meshi |
| [happypeople](https://youtu.be/ZeSxszzR8Bs) | Skoop On Somebody | Bleach |
| [Haramitsu Renge](https://youtu.be/wID62hsw74w) | ALI PROJECT | Rakudai Kishi no Cavalry |
| [Hard Knock Days](https://youtu.be/FJejh9KbbCg) | GENERATIONS from EXILE TRIBE | One Piece |
| [Hare Hare Yukai](https://youtu.be/C3S3YJW9-CA) | Aya Hirano, Minori Chihara, Yuuko Gotou | Suzumiya Haruhi no Yuuutsu |
| [Hare no Hi ni](https://youtu.be/CFZKYvBVTmQ) | Reira Ushio | Kaoru Hana wa Rin to Saku |
| [晴る](https://youtu.be/PXkHAlskFAM) | Yorushika | Frieren |
| [Harmonia](https://youtu.be/NbT8v2Ou69M) | kotringo | Kokoro ga Sakebitagatterun Da. |
| [Harmonia](https://youtu.be/uoU6MZ1LbRo) | RYTHEM | Naruto |
| [Haru ga Kite Bokura](https://youtu.be/ZD4S8d8dUUU) | UNISON SQUARE GARDEN | 3-gatsu no Lion |
| [Haru no Tonari](https://youtu.be/Nwyxx30JFe8) | Eri Sasaki | Yuru Camp△ Season 2 |
| [Haru Urara](https://youtu.be/3FKqAbb2X9c) | GENIC | Fruits Basket The Final |
| [Haru wa Yuku](https://youtu.be/aYhHGEcbRYU) | Aimer | Fate/stay night: Heaven's Feel III. Spring Song |
| [Haruka](https://youtu.be/abn4S9AMCOc) | LACCO TOWER | Dragon Ball Super |
| [Haruka](https://youtu.be/pw8F6enQ5p8) | Ryujin Kiyoshi | Dr. Stone: New World |
| [Haruka Kanata](https://youtu.be/wCqpacYI6b0) | ASIAN KUNG-FU GENERATION | Naruto |
| [Haruka Kanata](https://youtu.be/HRx1exukjB0) | UNLIMITS | Bleach |
| [Haruka Mirai](https://youtu.be/_d-8H-8LjcU) | Kankaku Piero | Black Clover |
| [HARUKAZE](https://youtu.be/XZ-3gnQXSEs) | SCANDAL | Bleach |
| [Harumachi Uta](https://youtu.be/Huf9Gwbxh5g) | Nanaka Suwa | Seirei Gensouki 2 |
| [Harumodoki](https://youtu.be/OqpVlp-efzM) | yanaginagi | Yahari Ore no Seishun Love Come wa Machigatteiru. Zoku |
| [Harvest](https://youtu.be/rUXu8rgqHKQ) | (K)NoW\_NAME:NIKIIE | Hai to Gensou no Grimgar |
| [Hashire! Mirai](https://youtu.be/BghTnzcat08) | GLAY | Diamond no Ace |
| [Hashitairo](https://youtu.be/-_kDNzfN9Xg) | rionos | Kujira no Kora wa Sajou ni Utau |
| [Hatsukoi](https://youtu.be/CqGCdL6MxMA) | Nakano-ke no Itsutsugo | Gotoubun no Hanayome ∬ |
| [Hatsukoi Winding Road](https://youtu.be/7ViBqnDwXrA) | Kayoko Tsumita, Risako Murai, Midori Tsukimiya | Date A Live |
| [Hatsunetsu](https://youtu.be/_z9tXWBsCbc) | tacica | Haikyuu!! Second Season |
| [Haze](https://youtu.be/UtB65_xIT0k) | Anna Suzuki | Sokushi Cheat ga Saikyou Sugite, Isekai no Yatsura ga Marude Aite ni Naranain desu ga. |
| [Hazuki](https://youtu.be/s8GilPhiScw) | saji | Shaman King |
| [Hazure](https://youtu.be/XI7AqZ7VMt8) | Chogakusei | Hazurewaku no "Joutai Ijou Skill" de Saikyou ni Natta Ore ga Subete o Juurin Suru made |
| [Hazy](https://youtu.be/XdczBzp9rDc) | Sphere | Hanasaku Iroha |
| [HEADHUNT](https://youtu.be/JxYmYwecKtQ) | OKAMOTO'S | Durarara!!×2 Shou |
| [Headphone Actor](https://youtu.be/nnyACg_WQLw) | Jin ft. LiSA | Mekakucity Actors |
| [HEART MOVING](https://youtu.be/P1FkD9FEWuI) | Misae Takamatsu (Sakura Sakura) | Bishoujo Senshi Sailor Moon |
| [heart notes](https://youtu.be/vWJ186EbWG8) | Airi Suzuki | Kaguya-sama wa Kokurasetai: First Kiss wa Owaranai |
| [HEART OF SWORD ~Yoake Mae~](https://youtu.be/OAousczRk0s) | T.M.Revolution | Rurouni Kenshin: Meiji Kenkaku Romantan |
| [Heart Realize](https://youtu.be/K-HmPIFinBQ) | Tia | Noragami |
| [Heart wa Oteage](https://youtu.be/xOoBNMEO0Kg) | Airi Suzuki | Kaguya-sama wa Kokurasetai: Ultra Romantic |
| [Heaven's falling down](https://youtu.be/EKYxjtNRekM) | sana (sajou no hana) | JoJo no Kimyou na Bouken: Stone Ocean |
| [heavenly blue](https://youtu.be/yPda5TYLE3o) | Kalafina | Aldnoah Zero |
| [Heavy Rotation](https://youtu.be/BjBIYXkOXQA) | Manaka Iwami & Haruka Shiraishi feat. Taito Ban, Taku Yashiro, Kensho Ono | Otonari no Tenshi-sama ni Itsunomanika Dame Ningen ni Sareteita Ken 2 |
| [Hebi](https://youtu.be/eZU8lpm6R6g) | Yorushika | Chi.: Chikyuu no Undou ni Tsuite |
| [Heikousen](https://youtu.be/XrnKERoTKAE) | Sayuri | Kuzu no Honkai |
| [Hello Especially](https://youtu.be/tHsXq-itUsI) | SUKIMASWITCH | Gin no Saji |
| [HELLO HELLO HELLO](https://youtu.be/ahdxxYEIhgg) | Eir Aoi | Kakkou no Iinazuke |
| [HELLO HORIZON](https://youtu.be/2TkELqVhqcM) | Inori Minase | Genjitsu Shugi Yuusha no Oukoku Saikenki |
| [Hello to Goodbye](https://youtu.be/YGe9R2cbCxw) | KUJIRAGI | Hitoribocchi no Isekai Kouryaku |
| [Hello!My World!!](https://youtu.be/ZOCsiSY2Ue4) | fhána | Knight's & Magic |
| [Hello, shooting-star](https://youtu.be/g2P_UX-R3PQ) | moumoon | Ansatsu Kyoushitsu |
| [Hello,world!](https://youtu.be/XPerYFKqk60) | BUMP OF CHICKEN | Kekkai Sensen |
| [Here](https://youtu.be/2BMp7mOs450) | JUNNA | Mahoutsukai no Yome |
| [Here](https://youtu.be/qU3dTM8q6BA) | Yuly | Boku no Hero Academia The Movie: Futari no Hero |
| [Here I Stand](https://youtu.be/Ej-yuZTWtSU) | TREASURE | Eiga Black Clover: Mahou Tei no Ken |
| [HERO A](https://youtu.be/sM3WYL8JVZ0) | Yuly | Boku no Hero Academia The Movie: Heroes: Rising |
| [HERO ~Kibou no Uta~](https://youtu.be/3y-BWmaLMsU) | FLOW | Dragon Ball Z: Kami to Kami |
| [Hero's Come Back!!](https://youtu.be/o2Dw_lf3JMg) | nobodyknows+ | Naruto Shippuden |
| [Heroes](https://youtu.be/_O10BS6Md5g) | Brian the Sun | My Hero Academia |
| [HEROES](https://youtu.be/2VMu-PYdjtE) | Takanori Nishikawa | Katainaka no Ossan, Kensei ni Naru |
| [Herz](https://youtu.be/Fs3dfM--5DE) | Homecomings | Kimi wa Houkago Insomnia |
| [Hey Kids!!](https://youtu.be/IHaUGQVrBa8) | THE ORAL CIGARETTES | Noragami |
| [Hey! Say!](https://youtu.be/vYYhBqxsxv0) | Hey! Say! 7 | Lovely★Complex |
| [Hey!!!](https://youtu.be/3BWqkmWjXrc) | FLOW | Beelzebub |
| [Hidamari no Saido](https://youtu.be/av63OvhtmJ4) | konoco | Benriya Saitou-san, Isekai ni Iku |
| [HIDE AND SEEK](https://youtu.be/5TG_4h29VIg) | i-dle | Otaku ni Yasashii Gal wa Inai!? |
| [HiDE the BLUE](https://youtu.be/ylSH1B0qm1w) | BiSH | 3D Kanojo Real Girl |
| [Hide&Seek](https://youtu.be/O4aD1KybA-M) | GIRLFRIEND | Sousei no Onmyouji |
| [High High High](https://youtu.be/lKUqq2BBH_w) | Kasarinchu | Usagi Drop |
| [High Leap](https://youtu.be/JlobBntwK68) | nano.RIPE | Hanasaku Iroha |
| [Higher Ground](https://youtu.be/7-RV9FIbDp0) | sumika | Boku no Hero Academia The Movie: Heroes: Rising |
| [HIGHEST](https://youtu.be/T9MLjIsfUOU) | OxT | Kage no Jitsuryokusha ni Naritakute! |
| [HIGHSCHOOL OF THE DEAD](https://youtu.be/8_Lim5nmkXQ) | KISIDA KYODAN & THE AKEBOSI ROCKETS | Gakuen Mokushiroku: Highschool of the Dead |
| [Higurashi no Naku Koro ni](https://youtu.be/HHE7ZbsZOwc) | Eiko Shimamiya | Higurashi no Naku Koro ni |
| [Hikare Inochi](https://youtu.be/AgCfuE_IfrI) | Kitri | Komi-san wa, Comyushou desu. |
| [Hikari](https://youtu.be/ENcABC0bdes) | Hak Nakamura | Tongari Boushi no Atelier |
| [Hikari](https://youtu.be/Y1jNl8UYg8o) | Jyukai | Fate/stay night |
| [HIKARI](https://youtu.be/aUKppCxhQYc) | ViViD | Magi: The Kingdom of Magic |
| [Hikari Are](https://youtu.be/SccW5znsH1Y) | Akihito Okano | Nanatsu no Taizai: Funnu no Shinpan |
| [Hikari Are](https://youtu.be/7kswqhf385o) | BURNOUT SYNDROMES | Haikyu |
| [Hikari e](https://youtu.be/jTzbSU2btmU) | FranChouChou | Zombie Land Saga |
| [Hikari e](https://youtu.be/XrQe_A1yQF8) | The Babystars | One Piece |
| [Hikari no Ato](https://youtu.be/0izDjaaBa-A) | Gen Hoshino | Gekijouban Spy × Family: Code: White |
| [Hikari no Hahen](https://youtu.be/GZHvNd4k2YY) | Yuu Takahashi | Orange |
| [Hikari no Trill](https://youtu.be/LReyG5TYPX8) | Yoshino Nanjo | Majo to Yajuu |
| [Hikari no Uta](https://youtu.be/GHXOutwjqyw) | Yuiko Ohara | Mushoku Tensei III: Isekai Ittara Honki Dasu |
| [Hikari, Hikari](https://youtu.be/FxMA3bLm8rk) | Yuuka Aisaka | Net-juu no Susume |
| [Hikaru Nara](https://youtu.be/c6rCRy6SrtU) | Goose house | Your Lie in April |
| [Hikoukigumo](https://youtu.be/24g3l_IJuIE) | Yumi Arai | Kaze Tachinu |
| [Himegoto\*Crisisters](https://youtu.be/53MsnhKmTIc) | ONIMAI SISTERS | Onii-chan wa Oshimai! |
| [HimiCHU★Puri Love Magic](https://youtu.be/ivysihtbEqY) | Star★Shiμ'ne!!! | Jitsu wa Ore, Saikyou Deshita? |
| [Himitsu](https://youtu.be/Vawlw-k7Xy8) | sumika | Kimi no Suizou o Tabetai |
| [Himitsu Kichi](https://youtu.be/ZD1N7Nl9MHE) | Kozue Takada | Koukyoushihen Eureka Seven |
| [Himitsu Koigokoro](https://youtu.be/n01B9lM7QV0) | CHiCO with HoneyWorks | Kanojo, Okarishimasu |
| [Himitsu o Choudai](https://youtu.be/HjXNi1oaSbM) | ARSMAGNA | Jitsu wa Watashi wa |
| [Hira yori Rai ya, Sarari ya Takaki](https://youtu.be/SmozH2HbNI8) | Tei | Shinjiteita Nakama-tachi ni Dungeon Okuchi de Korosarekaketa ga Gift "Mugen Gacha" de Level 9999 no Nakama-tachi o Te ni Irete Moto Party Member to Sekai ni Fukushuu & "Zamaa!" Shimasu! |
| [Hiryuu no Kishi](https://youtu.be/xm5yiCZbuwA) | TRUE | Saijaku Muhai no Bahamut |
| [History Maker](https://youtu.be/G1m6An4GZcA) | DEAN FUJIOKA | Yuri!!! on Ice |
| [Hitamuki](https://youtu.be/CO3TkDBCMMs) | SUPER BEAVER | Boku no Hero Academia |
| [Hito Shibai](https://youtu.be/Tk52aQGd2yQ) | Mai Fuchigami | Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 2nd Season |
| [Hito toshite Jiku ga Bureteiru](https://youtu.be/K_ctPFhbRUo) | Kenji Ohtsuki to Zetsubou Shoujo-tachi | Sayonara Zetsubou Sensei |
| [Hitohira no Hanabira](https://youtu.be/GXHJDBl3vrQ) | Stereopony | Bleach |
| [Hitomi no Tsubasa](https://youtu.be/Ci7BQB72Clc) | access | Code Geass: Hangyaku no Lelouch |
| [Hitori ja Nai](https://youtu.be/-8G8nIcMuKg) | DEEN | Dragon Ball GT |
| [Hitori no Yoru](https://youtu.be/QejLRv5dGZ4) | Porno Graffitti | Great Teacher Onizuka |
| [Hitori to Kimi to](https://youtu.be/ZSDnbvd7HsA) | Yoshino Nanjo | Tensai Ouji no Akaji Kokka Saisei Jutsu |
| [Hitorigoto](https://youtu.be/pert73f8PEc) | ClariS | Eromanga Sensei |
| [Hitorigoto](https://youtu.be/3q1u9GAdb8E) | Omoinotake | Kusuriya no Hitorigoto |
| [Hiyoku no Hane](https://youtu.be/Q3GrcwZqZNU) | eufonius | Yosuga no Sora |
| [Hohoemi no Bakudan](https://youtu.be/9ZbVCs3EJUA) | Matsuko Mawatari | Yu Yu Hakusho |
| [Hold Me Now](https://youtu.be/sUs8KcN4ow0) | Nai Br.XX&Celeina Ann | Carole & Tuesday |
| [HOLLOW HUNGER](https://youtu.be/Tkkp3FhDVxQ) | OxT | Overlord IV |
| [Hollow Men](https://youtu.be/6SOFFJD_7RY) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [Hollow Veil](https://youtu.be/54DSOYmbZ_o) | nonoc | Isekai Quartet |
| [Hologram](https://youtu.be/o71vyLnNtBo) | NICO Touches the Walls | Fullmetal Alchemist Brotherhood |
| [Holy Night](https://youtu.be/bCih9L78dHE) | Rie Kugimiya & Eri Kitamura | Toradora! |
| [HOLY SHINE](https://youtu.be/OOzxSQv2MDc) | Daisy×Daisy | Fairy Tail |
| [HOME](https://youtu.be/xJtQmCoko_s) | Asako Toki | Fruits Basket 2nd Season |
| [Home Sweet Home](https://youtu.be/DneQXbE1zZs) | Miyu Tomita, Sayaka Kikuchi, Natsumi Murakami, Minami Takahashi | Sentouin, Hakenshimasu! |
| [Homework ga Owaranai](https://youtu.be/HN9D12yUX_k) | Matsuko Mawatari | Yuu☆Yuu☆Hakusho |
| [Homura](https://youtu.be/NinLIDs9qmU) | LiSA | Demon Slayer |
| [HON-NO](https://youtu.be/vJVEbU5zwoM) | EMPiRE | Tenkuu Shinpan |
| [Honey](https://youtu.be/8mfopTeGSJU) | chihiro | Cardcaptor Sakura |
| [HONEY](https://youtu.be/9S3aqvWKETM) | L'Arc~en~Ciel | ReLIFE |
| [Honey Jet Coaster](https://youtu.be/kSV-Er6Uwos) | nasuo☆ | Kawaii dake ja Nai Shikimori-san |
| [Hoshi ga Furu Yume](https://youtu.be/iIpkOs1ZA6I) | Eir Aoi | Fate/Grand Order: Zettai Majuu Sensen Babylonia |
| [Hoshi ga Oyogu](https://youtu.be/n-WBKL8wPuQ) | Macaroni Empitsu | Summertime Render |
| [Hoshi no Kanaderu Uta](https://youtu.be/9UQYYjiYKPI) | Kana Hanazawa & Megumi Han | Steins;Gate 0 |
| [Hoshi no Utsuwa](https://youtu.be/JPiQQ6Ks6p0) | SUKIMASWITCH | The Last: Naruto the Movie |
| [Hoshi yori Saki ni Mitsukete Ageru](https://youtu.be/7pd5YTER_tQ) | Hiroko Moriguchi | One Punch Man |
| [Hoshikuzu no Ring](https://youtu.be/rlER1udgji4) | Asami Imai | Corpse Party: Tortured Souls - Bougyakusareta Tamashii no Jukyou |
| [HOT LIMIT](https://youtu.be/cjsfB0s-0bw) | T.M.Revolution | ReLIFE |
| [Hotaru no Hikari](https://youtu.be/7GMPeHFy2Dk) | Ikimonogakari | Naruto Shippuden |
| [Hotarubi](https://youtu.be/z4J076hhD-0) | Wagakki Band | Sousei no Onmyouji |
| [Hotarubi](https://youtu.be/kCyy4WTR1p8) | Yumi Hara | Corpse Party: Tortured Souls - Bougyakusareta Tamashii no Jukyou |
| [Houkago Distraction](https://youtu.be/ed-JHdQrqWQ) | Etsuko Yakushimaru | High Score Girl |
| [Houkago no Liberty](https://youtu.be/9rpezmYLxiw) | halca | Boku-tachi wa Benkyou ga Dekinai! |
| [Houki Boshi](https://youtu.be/rb0cTo_aVKA) | Younha | Bleach |
| [Houkou](https://youtu.be/_zFOUBY1jK8) | Natsuki Hanae | Sabikui Bisco |
| [Houseki no Spy](https://youtu.be/8qfs8nmQ9jg) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [HOW CLOSE YOU ARE](https://youtu.be/zZ4V2E1PF8Y) | Mamoru Miyano | Ajin |
| [How You Remind Me](https://youtu.be/iIsjRvyC0HU) | AVRIL LAVIGNE | One Piece Film: Z |
| [HOWLING](https://youtu.be/jJaW8NUdUUc) | abingdon boys school | Darker than Black: Kuro no Keiyakusha |
| [Howling](https://youtu.be/XS8_e29Jjl8) | ASCA | Mahouka Koukou no Rettousei: Raihousha-hen |
| [Howling](https://youtu.be/tEG3MXhgvAo) | FLOW×GRANRODEO | Nanatsu no Taizai: Imashime no Fukkatsu |
| [HUGs](https://youtu.be/qgDaO_gz4MI) | Paledusk | Gachiakuta |
| [Hunting for Your Dream](https://youtu.be/CyIoNt2m1Gw) | Galneryus | Hunter x Hunter |
| [Hyadain no Joujou Yuujou](https://youtu.be/1ESF1tw6T3k) | Hyadain | Nichijou |
| [Hyadain no Kakakata☆Kataomoi-C](https://youtu.be/pzpqMSaf13k) | Hyadain | Nichijou |
| [Hyakkaryoran](https://youtu.be/0KdiViqaK5E) | Lilas Ikuta | Apothecary Diaries |
| [HYDRA](https://youtu.be/qrvCAJbXc_o) | MYTH & ROID | Overlord II |
| [Hydrate](https://youtu.be/QCPFWAzUY3o) | sajou no hana | Dungeon ni Deai o Motomeru no wa Machigatteiru Darou ka V |
| [Hymnal](https://youtu.be/40dW3gN06l4) | Azusa Tadokoro | Tensei shitara Slime Datta Ken Dai 4 Ki |
| [Hyouri Ittai](https://youtu.be/tV8zhwgiL2A) | Yuzu | Hunter x Hunter |

</details>

<details><summary><b>I</b> (93)</summary>

| Song | Artist | Anime |
|---|---|---|
| [I](https://youtu.be/KxaM3RMTWI0) | BUMP OF CHICKEN | Boku no Hero Academia |
| [I am](https://youtu.be/ZW5KZV0ALIM) | hitomi | InuYasha |
| [I AM STANDING](https://youtu.be/VDPX5qB_WGs) | RUANN | 3-gatsu no Lion |
| [I beg you](https://youtu.be/_aJgYCANh_o) | Aimer | Fate stay night Heaven's Feel |
| [I believe what you said](https://youtu.be/dNxDdQw91iE) | Asaka | Higurashi no Naku Koro ni Gou |
| [I Can Hear](https://youtu.be/xr_hJFmTDbE) | DISH// | Naruto Shippuuden |
| [I do](https://youtu.be/YskAjKsA7GA) | Ilaria Graziano | Koukaku Kidoutai: Stand Alone Complex |
| [i Love](https://youtu.be/nmoeHYxTExQ) | azusa | Amagami SS |
| [I Really Want to Stay at Your House](https://youtu.be/Rbgw_rduQpM) | Rosa Walton | Cyberpunk Edgerunners |
| [I Scream Chocolatl](https://youtu.be/GyP5UzKCjYg) | Team.Nekokan \[Neko\] featuring. Lia | Kokoro Connect |
| [I swear](https://youtu.be/g9biTrDIHNs) | sweet ARMS | Date A Live III |
| [I Wanna Be](https://youtu.be/dLB75cA_cRA) | STANCE PUNKS | Soul Eater |
| [I Wanna Muchuu](https://youtu.be/QCBIXV7cqgc) | MAISONdes feat. asmi, THREEE | Urusei Yatsura |
| [I Want You](https://youtu.be/iClxcje3uJw) | Savage Garden | JoJo no Kimyou na Bouken: Diamond wa Kudakenai |
| [I Will](https://youtu.be/vxokhP6NmqI) | Sowelu | Hagane no Renkinjutsushi |
| [I will...](https://youtu.be/66ExbVl6LV0) | Eir Aoi | Sword Art Online: Alicization - War of Underworld |
| [I Wish](https://youtu.be/Lc_8WnHEtYM) | Milky Bunny | Fairy Tail |
| [I wish](https://youtu.be/J-UEe9KsFxg) | Rin Kurusu | Kaminaki Sekai no Kamisama Katsudou |
| [I'm a Believer](https://youtu.be/qE2QLW_Z5uM) | SPYAIR | Haikyu |
| [I'm invincible](https://youtu.be/XTDjp4YdS1o) | Ado | One Piece |
| [I'm with you](https://youtu.be/DlUjdm92jdI) | Kanon Takao | Uchi no Ko no Tame naraba, Ore wa Moshikashitara Maou mo Taoseru kamo Shirenai. |
| [I'mpossible?](https://youtu.be/rx9uKIALHEs) | Luce Twinkle Wink☆ | Tatoeba Last Dungeon Mae no Mura no Shounen ga Joban no Machi de Kurasu You na Monogatari |
| [I, Ai, Ai](https://youtu.be/zKsiLU0JHxU) | ghostnote | Gintama |
| [I-BULL](https://youtu.be/pvXTPiRjw5w) | jo0ji | Bleach: Sennen Kessen-hen |
| [Ice Cream Syndrome](https://youtu.be/0EwwybXUl4U) | Sukima Switch | Pokemon |
| [Ichiban no Takaramono](https://youtu.be/HUp7l2Xji0c) | karuta | Angel Beats! |
| [Ichiban no Takaramono](https://youtu.be/XQWWS8f6X9I) | LiSA | Angel Beats! |
| [Ichijiku Kemuri](https://youtu.be/lPHThxD3pP0) | Zutto Mayonaka de Ii no ni. | Super no Ura de Yani Suu Futari |
| [Ichirin no Hana](https://youtu.be/_oqGqdJueXM) | HIGH and MIGHTY COLOR | Bleach |
| [Ichiru](https://youtu.be/r5DeWy_TxXs) | Yuiko Ohara | Mushoku Tensei III: Isekai Ittara Honki Dasu |
| [Ichizu](https://youtu.be/iwiP3P0Upnk) | King Gnu | Jujutsu Kaisen |
| [Ichizu Recipe](https://youtu.be/2sUU-sUVGv8) | Idol College | Ore ga Ojou-sama Gakkou ni "Shomin Sample" toshite Gets♥Sareta Ken |
| [ID](https://youtu.be/CGOJ_atAmjs) | CIDERGIRL | Enen no Shouboutai: Ni no Shou |
| [ideal white](https://youtu.be/woKb_TbTrEo) | Mashiro Ayano | Fate stay night UBW |
| [Identeitei Meltdown](https://youtu.be/SID2OofwYyM) | Enako feat. P-Maru-sama. | Onii-chan wa Oshimai! |
| [Identity](https://youtu.be/LQgVtmsrQ_A) | Kiro Akiyama | Yakusoku no Neverland |
| [Identity](https://youtu.be/srhni4w2TbI) | Mikio Sakai | Rakudai Kishi no Cavalry |
| [Idol](https://youtu.be/IzJ_ioBHrPU) | YOASOBI | Oshi no Ko |
| [Ienai](https://youtu.be/N5mtThfDp_Q) | MIMiNARI feat. asmi | Kanojo, Okarishimasu |
| [Ienai Ienai](https://youtu.be/0yEgEAIf59M) | Hilcrhyme | Jitsu wa Watashi wa |
| [Ignis](https://youtu.be/90FjEhSwHUg) | Takanori Nishikawa | Enen no Shouboutai: San no Shou |
| [IGNITE](https://youtu.be/XXV6oIory8s) | Eir Aoi | Sword Art Online |
| [Iinazukkyun](https://youtu.be/v7ok0O5AmkA) | ano | Ranma 1/2 |
| [Iki o Suu Koko de Suu Ikiteku](https://youtu.be/d_pRzQkCf70) | Yui Nishio | Shin no Nakama ja Nai to Yuusha no Party o Oidasareta node, Henkyou de Slow Life Suru Koto ni Shimashita |
| [Ima Koko](https://youtu.be/BjMDzQ3yQQY) | Nao Toyama | Tsuki ga Kirei |
| [Ima made Nando mo](https://youtu.be/UdnjEeE75GQ) | The Mass Missile | Naruto |
| [Ima, Hanashitai Dare ka ga Iru](https://youtu.be/PDX6svC2QNs) | Nogizaka46 | Kokoro ga Sakebitagatterun Da. |
| [Imagination](https://youtu.be/fg8xDzOWllQ) | SPYAIR | Haikyu |
| [IMMORTAL](https://youtu.be/5p9tpBzBdGM) | JUVENILE | Nozomanu Fushi no Boukensha |
| [IN MY LIFE](https://youtu.be/ii_ZbZV5T9o) | AZU | Gintama |
| [In My World](https://youtu.be/j-5F1QjPAkI) | ROOKiEZ is PUNK'D | Blue Exorcist |
| [In The Back Room](https://youtu.be/vD2fD_J4yho) | syudou | Chainsaw Man |
| [INERTIA](https://youtu.be/OPDJsHsNlFA) | SawanoHiroyuki\[nZk\]:Rei & SennaRin | To Be Hero X |
| [Inferior](https://youtu.be/60edyxugjCA) | Shiyui | Saigo ni Hitotsu dake Onegai Shite mo Yoroshii Deshou ka |
| [インフェルノ](https://youtu.be/wNjvuRZtQeI) | Mrs. GREEN APPLE | Fire Force |
| [INFINITY](https://youtu.be/slsePSVB0Fs) | Lyn | Persona 5 the Animation |
| [Infinity](https://youtu.be/qWfnM-8yyBc) | Yuuri | SK∞ |
| [Infinity karat](https://youtu.be/rWlhF5LL-xY) | Nanami Urara | Ansatsu Kyoushitsu Final Season |
| [Inner Light](https://youtu.be/OBvnS39pC0A) | Shocking Lemon | Hajime no Ippo |
| [Inner Urge](https://youtu.be/dqugcH3xV2c) | Sumire Uesaka | Shimoneta to Iu Gainen ga Sonzai Shinai Taikutsu na Sekai |
| [INNOCENCE](https://youtu.be/ELQL6P21ZFg) | Eir Aoi | Sword Art Online |
| [Innocence](https://youtu.be/B2oNWLaj9Ss) | NoisyCell | Barakamon |
| [innocent arrogance](https://youtu.be/Z83mEbMJ_zk) | BiSH | Tengoku Daimakyou |
| [Innocent Sorrow](https://youtu.be/DlnPFmbu7W4) | abingdon boys school | D.Gray-man |
| [Inori, Owareba](https://youtu.be/23rHevTW288) | Mika Nakashima | Mushoku Tensei III: Isekai Ittara Honki Dasu |
| [Intaglio](https://youtu.be/iALRv9llObs) | Kana Hanazawa | Dark Gathering |
| [Into the Fire](https://youtu.be/24OtESIN76o) | CHANSUNG(2PM) & AK-69 feat.CHANGMIN(2AM) | Re:Monster |
| [Invisible Sensation](https://youtu.be/7VLFarT7GQY) | UNISON SQUARE GARDEN | Ballroom e Youkoso |
| [Iolite](https://youtu.be/l96CCKCktOU) | Eve | Pokemon |
| [Iolite](https://youtu.be/MIjnwp82la4) | Inori Minase | Dead Mount Death Play |
| [Ippun Ichibyou Kimi to Boku no](https://youtu.be/Acjr179P5U8) | HoneyWorks meets Sphere | Zutto Mae kara Suki Deshita. Kokuhaku Jikkou Iinkai |
| [Iris](https://youtu.be/mmeDg1gtj1Y) | Eir Aoi | Sword Art Online: Alicization |
| [IRIS OUT](https://youtu.be/Cb0JZhdmjtg) | Kenshi Yonezu | Chainsaw Man |
| [Iro Kousui](https://youtu.be/pIZ_tApNslQ) | Yoh Kamiyama | Horimiya |
| [Iroasenai Hitomi](https://youtu.be/aTDG7-HeQCQ) | Alisa Takigawa | Nanatsu no Taizai: Seisen no Shirushi |
| [irony](https://youtu.be/XfjOSXQm5Eo) | ClariS | Ore no Imouto ga Konnani Kawaii Wake ga Nai |
| [Is it real?](https://youtu.be/01R04DyqfzM) | Seatbelts featuring Scott Matthew | Cowboy Bebop: Tengoku no Tobira |
| [Is There Still Anything That Love Can Do](https://youtu.be/4YBNqNPjVM0) | RADWIMPS | Weathering With You |
| [Issei no Sei](https://youtu.be/oxbosHpFweQ) | Shuhei Kita | Natsume Yuujinchou |
| [Issen](https://youtu.be/INpItfN0hk0) | VESPERBELL | Ansatsusha de Aru Ore no Status ga Yuusha yori mo Akiraka ni Tsuyoi no da ga |
| [Isshou Nakako](https://youtu.be/r9CjsIxwY24) | sunsoogirl | Otaku ni Yasashii Gal wa Inai!? |
| [It's all in the game](https://youtu.be/y8vcoUFUp5g) | Qyoto | Boruto: Naruto Next Generations |
| [It's gonna rain!](https://youtu.be/0hyn4-o8_kM) | Bonnie Pink | Rurouni Kenshin: Meiji Kenkaku Romantan |
| [It's myself](https://youtu.be/5sQ2T8uF4QM) | shytaupe | Wind Breaker Season 2 |
| [IT'S THE RIGHT TIME](https://youtu.be/hktr9_sRIS0) | Daichi Miura | Kiseijuu: Sei no Kakuritsu |
| [Itazura na Kiss](https://youtu.be/EYfCHe8iTmc) | day after tomorrow | InuYasha |
| [Itsuka no, Ikutsuka no Kimi to no Sekai](https://youtu.be/MqBsLtindR0) | fhána | Bokura wa Minna Kawai-sou |
| [Itsuka Sekai ga Kawaru made](https://youtu.be/EXh08B47Ejo) | Riho Iida | Kishuku Gakkou no Juliet |
| [Itsumo Kono Basho de](https://youtu.be/cSoZK4TBuvs) | Ayane | Steins;Gate: Fuka Ryouiki no Déjà vu |
| [Itsumo no Soup](https://youtu.be/91TFFfdwTZs) | Peel the Apple | Jidou Hanbaiki ni Umarekawatta Ore wa Meikyuu o Samayou |
| [Itteki no Eikyou](https://youtu.be/UCVCyMOxdzM) | UVERworld | Ao no Exorcist: Kyoto Fujouou-hen |
| [Itterasshai](https://youtu.be/sgQWCZWuTAs) | Ai Higuchi | Shingeki no Kyojin: The Final Season - Kanketsu-hen |
| [Iya yo Iya yo mo Suki no Uchi!](https://youtu.be/7oqJ1VL4kS4) | Spira Spica | Tsuujou Kougeki ga Zentai Kougeki de Ni-kai Kougeki no Okaa-san wa Suki desu ka? |

</details>

<details><summary><b>J</b> (25)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Jaa ne, Mata ne.](https://youtu.be/nemEFeoSnd8) | riria. | Bubble |
| [JANE DOE](https://youtu.be/zuO2fClon98) | Kenshi Yonezu | Chainsaw Man |
| [Jari Boy Jari Girl](https://youtu.be/WpSuuJn_LDY) | Taiiku Okazaki | Pokemon |
| [Jekyll & Hyde](https://youtu.be/KaZkcxebysI) | EverdreaM | Boushoku no Berserk |
| [JINGO JUNGLE](https://youtu.be/w4saikdG9pQ) | MYTH & ROID | Youjo Senki |
| [Jinsei Easy?](https://youtu.be/0_ytFe0hVqI) | DIALOGUE+ | Jaku-Chara Tomozaki-kun |
| [Jinsei wa Senjou da](https://youtu.be/DS671o0L5Jg) | Kalen Anzai | Black Clover |
| [Jiriki Hongan Revolution](https://youtu.be/SA-OZkzkWhQ) | 3-nen E-gumi Utatan | Ansatsu Kyoushitsu |
| [Jitensha](https://youtu.be/2mgh1OYtUns) | OreSkaBand | Naruto Shippuuden |
| [Jitensha](https://youtu.be/qpPFZ9_DILw) | Rie Takahashi | Karakai Jouzu no Takagi-san |
| [Jiyuu no Tsubasa](https://youtu.be/W8UNLOOogU4) | Linked Horizon | Attack on Titan |
| [JoJo Sono Chi no Kioku ~end of THE WORLD~](https://youtu.be/tSLRBe_F9qU) | JO☆STARS~TOMMY,Coda,JIN~ | JoJo no Kimyou na Bouken: Stardust Crusaders |
| [JoJo ~Sono Chi no Sadame~](https://youtu.be/_N_Uqd7JBcM) | Hiroaki TOMMY Tominaga | JoJo no Kimyou na Bouken |
| [Joker ni Yoroshiku](https://youtu.be/Sc5qXjtugAc) | PENGUIN RESEARCH | Durarara!!×2 Ketsu |
| [JOURNEY](https://youtu.be/aRR75BEvFGI) | ZAQ | Eiga Chuunibyou demo Koi ga Shitai!: Take On Me |
| [Joushiki Hazure Human](https://youtu.be/Rp2eqpjACBY) | Kaori Maeda | Tsuki ga Michibiku Isekai Douchuu Dai Ni Maku |
| [Jouzai](https://youtu.be/B-8JVILnqf8) | TOOBOE | Chainsaw Man |
| [Judgement](https://youtu.be/97_7EoaIg0M) | ASH DA HERO | Blue Lock |
| [JUMPin' JUMP UP!!!!](https://youtu.be/2jbSgaMyruk) | fourfolium | New Game!! |
| [Jungle P](https://youtu.be/mFo75lNnMAM) | 5050 | One Piece |
| [Junketsu Paradox](https://youtu.be/2gIOG8sZQNg) | Nana Mizuki | Blood-C |
| [Junshin Always](https://youtu.be/DcunH3lcEiU) | Azusa Tadokoro | Musaigen no Phantom World |
| [Just Awake](https://youtu.be/5nv9mWy0prg) | Fear, and Loathing in Las Vegas | Hunter x Hunter |
| [JUST DO IT](https://youtu.be/-ZmSP121BhI) | H-el-ical// | Shuumatsu no Harem |
| [JUSTadICE](https://youtu.be/P9h4cuF2DSE) | Seiko Oomori | Black Clover |

</details>

<details><summary><b>K</b> (240)</summary>

| Song | Artist | Anime |
|---|---|---|
| [KABANERI OF THE IRON FORTRESS](https://youtu.be/Bkcouyoj9Sg) | EGOIST | Koutetsujou no Kabaneri |
| [Kachou Fuugetsu](https://youtu.be/a5d-ZFh_ptc) | Coalamode. | Boruto: Naruto Next Generations |
| [Kaen](https://youtu.be/kvXqmW-YmOU) | Queen Bee | Dororo |
| [Kagayaita](https://youtu.be/Hdc4bAGnCZ8) | Shigi | Gintama |
| [Kagayaku Sora no Shijima ni wa](https://youtu.be/Ui9YLBHq490) | Kalafina | Kuroshitsuji II |
| [Kage Kurabe no Uta](https://youtu.be/fDcufjgMoSA) | Yuiko Ohara | Mushoku Tensei II: Isekai Ittara Honki Dasu |
| [Kagen no Tsuki](https://youtu.be/aosCAYON2QU) | Ryouta Komatsu×Charlie Kosei | Mononoke |
| [Kagerou](https://youtu.be/nRbT-6yaxnE) | BUCK-TICK | xxxHOLiC |
| [Kago no Naka ni Tori](https://youtu.be/qos0DriiFKk) | yourness | Yesterday o Utatte |
| [Kago no Naka no Bokura wa](https://youtu.be/JVR-x6gMegU) | AIKI from bless4 | Hoshiai no Sora |
| [Kaibutsu](https://youtu.be/k0g04t7ZeSw) | YOASOBI | Beastars |
| [Kaidoku Funou](https://youtu.be/koX7Bua4WZs) | Jinn | Code Geass |
| [Kaijuu](https://youtu.be/ukYEgbe2QPw) | Sakanaction | Chi.: Chikyuu no Undou ni Tsuite |
| [Kaika](https://youtu.be/DwlLgthKlTE) | cadode | Summertime Render |
| [Kaikai Kitan](https://youtu.be/isY3rtuSsK8) | Eve | Jujutsu Kaisen |
| [Kakatte Koi yo](https://youtu.be/hZ3qw308zew) | NakamuraEmi | Megalobox |
| [Kaketa Tsuki](https://youtu.be/OJnF2SgXKVo) | Shion Miyawaki | Ansatsu Kyoushitsu Final Season |
| [Kakumei Dochu](https://youtu.be/ntRVm85--b4) | AiNA THE END | Dandadan |
| [Kakusei](https://youtu.be/7u052cW1e1Y) | Superfly | Promare |
| [Kakusei Heroism ~THE HERO WITHOUT A "NAME"~](https://youtu.be/KvQ8Z3oG3vg) | An Cafe | Darker than Black: Kuro no Keiyakusha |
| [kaleidoscope](https://youtu.be/Fi58ZjcEN78) | Teary Planet | Benriya Saitou-san, Isekai ni Iku |
| [Kamado Tanjirou no Uta](https://youtu.be/EVoWz321A7M) | Go Shiina featuring Nami Nakagawa | Kimetsu no Yaiba |
| [Kamakura STYLE](https://youtu.be/t0vHZMtFw8Q) | BotchiBoromaru | Nige Jouzu no Wakagimi |
| [Kami-iro Awase](https://youtu.be/3uFTKd-G7Uc) | binaria | Danganronpa 3: The End of Kibougamine Gakuen - Zetsubou-hen |
| [Kami-kazari no Tenshi](https://youtu.be/Niaz-7aFN1g) | Megumi Nakajima | Honzuki no Gekokujou: Shisho ni Naru Tame ni wa Shudan o Erandeiraremasen |
| [Kamihitoe](https://youtu.be/iaW48kKjQx0) | Uru | Jigokuraku |
| [Kamisama Hajimemashita](https://youtu.be/CpDpUewAgpE) | Hanae | Kamisama Hajimemashita |
| [Kamisama no Iutoori](https://youtu.be/0_qh3Cs14ig) | Junji Ishiwatari & Yoshinori Sunahara + Etsuko Yakushimaru | Yojouhan Shinwa Taikei |
| [Kamisama no Kamisama](https://youtu.be/Vzr-X68fG1M) | Hanae | Kamisama Hajimemashita◎ |
| [Kamisama no Syndrome](https://youtu.be/Baly3XgFxJk) | Ayane | Higurashi no Naku Koro ni Gou |
| [Kanadeai](https://youtu.be/NEQJdeacP18) | Itowokashi | Sousei no Onmyouji |
| [Kanashii Ureshii](https://youtu.be/rZC05DWG0xY) | FREDERIC | Koi to Uso |
| [Kanashimi wo Yasashisa ni](https://youtu.be/rBnJ7KB9rPc) | little by little | Naruto |
| [Kanashimi-tachi o Dakishimete](https://youtu.be/yIUnJScUGnI) | Hiroko Moriguchi | One Punch Man |
| [Kanata Haruka](https://youtu.be/y6YwiNFuTtw) | RADWIMPS | Suzume no Tojimari |
| [Kandagawa](https://youtu.be/Ou_tjhVHksI) | Kosetsu Minami to Kaguya-hime | Gintama' |
| [Kannousei Liberation](https://youtu.be/HzZUIBmstoU) | saji | Ragna Crimson |
| [Kanousei](https://youtu.be/yKwxW7xF4hA) | Argonavis | Boku-tachi no Remake |
| [Kanousei Girl](https://youtu.be/mM1AOHQRAqY) | Chiaki Kuriyama | Gintama |
| [Kanpeki Gu~no ne](https://youtu.be/ao-TGl_sQ5k) | Watarirouka Hashiritai | Fairy Tail |
| [Kansha.](https://youtu.be/5hxMWTR-_gM) | RSP | Bleach |
| [Kara no Kokoro](https://youtu.be/B3GdBgj5m6s) | Anly | Naruto Shippuuden |
| [Karakara](https://youtu.be/IwHwv-lcxi4) | Kessoku Band | Bocchi the Rock! |
| [Karenai Hana](https://youtu.be/HKOy3b5ZSVQ) | Mikuni Shimokawa | Full Metal Panic! |
| [Kasanaru Kage](https://youtu.be/qJVutKJbE8o) | Hearts Grow | Gintama |
| [Kasuka de Tashika](https://youtu.be/24A8-pqJw_0) | DIALOGUE+ | Kubo-san wa Mob o Yurusanai |
| [Kasukana Hana](https://youtu.be/Mx4oZob-etg) | Tatsuya Kitani feat. BABYMETAL | Jigokuraku |
| [Kasumi no Mukou e](https://youtu.be/64E8PogFwuc) | Yuki Nakashima | Goblin Slayer II |
| [Katakoto no Koi](https://youtu.be/uVHo0MfA4Os) | Tomokazu Sugita & Rie Tanaka | Chobits |
| [Katana to Saya](https://youtu.be/7FcHytbXxAk) | ALI PROJECT | Katanagatari |
| [Kataomoi](https://youtu.be/jJk3TVCoasY) | Chara | Kimi ni Todoke |
| [Katappo - Acoustic Version](https://youtu.be/QjYrBbI3L7g) | eill | Natsu e no Tunnel, Sayonara no Deguchi |
| [Kataritsugu Koto](https://youtu.be/B9QkwZHVhW0) | Chitose Hajime | Blood+ |
| [katharsis](https://youtu.be/rF1LaYmCQw0) | TK from Ling tosite sigure | Tokyo Ghoul |
| [Katoniago](https://youtu.be/x7QuAAxWObw) | FLiP | Gintama |
| [Katsubou](https://youtu.be/SubxSk7MxHU) | CiON | Tensei shitara Slime Datta Ken Dai 4 Ki |
| [Kattou Tomorrow](https://youtu.be/OTBt7xG1opI) | Lezel | Nageki no Bourei wa Intai Shitai |
| [Kawaii Kaiwai](https://youtu.be/7ZOLkBqnQo4) | PiKi | Sono Bisque Doll wa Koi o Suru |
| [Kawaki o Ameku](https://youtu.be/gxp3R7l1iSk) | Minami | Domestic na Kanojo |
| [Kazanear](https://youtu.be/4W8ohqjVI9g) | Aimi | Genjitsu Shugi Yuusha no Oukoku Saikenki |
| [Kaze](https://youtu.be/bu2YH6eCfJ8) | Yamazaru | Naruto Shippuuden |
| [Kaze ga Fuku Machi](https://youtu.be/gfPR-gUNeag) | Luck Life | Bungo Stray Dogs |
| [Kaze ni Fukarete](https://youtu.be/KEwN-bdzsyA) | Haruka Fukuhara | Kaguya-sama wa Kokurasetai?: Tensai-tachi no Renai Zunousen |
| [Kaze ni Naru](https://youtu.be/eQj3uvNP4Ew) | Ayano Tsuji | Neko no Ongaeshi |
| [Kaze no Gotoku](https://youtu.be/84Dne1Cr5KA) | Joe Inoue | Gintama |
| [Kaze no Oto sae Kikoenai](https://youtu.be/TCtln32ZQXY) | JUNNA | Sabikui Bisco |
| [Kaze no Tsuyoi Hi wa Kirai ka? FranChouChou cover](https://youtu.be/7kKfhzL-HV4) | FranChouChou | Zombie Land Saga Revenge |
| [Kaze no Uta](https://youtu.be/phjJEQp0678) | FLOW | Tales of Zestiria the X |
| [Kaze no Yukue](https://youtu.be/3HuyRf6tV4E) | Ado | One Piece Film: Red |
| [Kaze to Issho ni](https://youtu.be/SDUEluI-jP4) | Sachiko Kobayashi | Pokemon |
| [Kaze Tsuyoku, Kimi Atsuku.](https://youtu.be/wWs-acF53vA) | Q-MHz feat. Mitsuhiro Hidaka a.k.a. SKY-HI | Kaze ga Tsuyoku Fuiteiru |
| [Kaze wa Mirai ni Fuku](https://youtu.be/ESxGy5ErOZQ) | AKIMA & NEOS | Trigun |
| [Kaze-tachi no Koe (Movie edit)](https://youtu.be/0HVbR8eP3k4) | RADWIMPS | Tenki no Ko |
| [Keep Your Fire Burning](https://youtu.be/eZYFOkeM0Rc) | Mao Abe | Nozomanu Fushi no Boukensha |
| [Kekka Orai](https://youtu.be/KYXRCjS-1Tk) | Kocchi no Kento | Vigilante: Boku no Hero Academia Illegals |
| [Kekkon Koushinkyoku](https://youtu.be/JTX72PxQBEM) | ASOBI Doumei | Yozakura-san Chi no Daisakusen |
| [Kemono Michi](https://youtu.be/5xhexxtlWaw) | Daisuke Ono | Kemono Jihen |
| [Kemuri to Blue](https://youtu.be/f9uN88mgqxo) | Necry Talkie | Yani Neko |
| [Kenka](https://youtu.be/HpplC_wd3e0) | Kujira Yumemi feat. Mimizuku & Fukurou | Nanatsu no Maken ga Shihai Suru |
| [Kenka o Yamete](https://youtu.be/s88b_BG88Gc) | Naoko Kawai | Suzume no Tojimari |
| [Kesenai Tsumi](https://youtu.be/8y6IglGWAjY) | Nana Kitade | Hagane no Renkinjutsushi |
| [Keshin no Juu](https://youtu.be/lCs_Qrjymdg) | Do As Infinity | Juuni Taisen |
| [Kessen Spirit](https://youtu.be/AyXwQ3bZZ7c) | CHiCO with HoneyWorks | Haikyuu!!: To the Top |
| [Ketsui no Uta](https://youtu.be/NvaiTxBEnh0) | Yuiko Ohara | Mushoku Tensei III: Isekai Ittara Honki Dasu |
| [Ki-iro Shingou](https://youtu.be/LiWJjZd4LIo) | Sora Tomonari | Ansatsu Kyoushitsu |
| [Kibou no Hana](https://youtu.be/-7I__A9eE7g) | Haruka Chisuga | Kotoura-san |
| [Kibun Joujou↑↑](https://youtu.be/9g7SPRkoZAA) | 96neko, Ryotaro Okiayu, Shouya Chiba, Lezel | Paripi Koumei |
| [KICK BACK](https://youtu.be/NMA_isZYsYQ) | Kenshi Yonezu | Chainsaw Man |
| [Kienai](https://youtu.be/4z0I3t64sas) | THE BINARY | Loop 7-kaime no Akuyaku Reijou wa, Moto Tekikoku de Jiyuu Kimama na Hanayome Seikatsu o Mankitsu Suru |
| [Kienai Riyuu](https://youtu.be/AzLSV2SD3cU) | WANIMA | Black Clover |
| [Kieru daydream](https://youtu.be/S4CuHHyLqN8) | Marina Kawano | Nekomonogatari (Kuro) |
| [Kieru made](https://youtu.be/VvgMV8Ef8ag) | Hana Hope | Hametsu no Oukoku |
| [Kill or Kiss](https://youtu.be/EKfE92OUDJw) | Yurina Hirate | Marriagetoxin |
| [Kill the Noise](https://youtu.be/1hG6iebBjFM) | SPYAIR | Yuusha-kei ni Shosu: Choubatsu Yuusha 9004-tai Keimu Kiroku |
| [Killer Bars](https://youtu.be/RuwMmqbbJZY) | Hilcrhyme | Sokushi Cheat ga Saikyou Sugite, Isekai no Yatsura ga Marude Aite ni Naranain desu ga. |
| [Kimama na Tenshi-tachi](https://youtu.be/KE_eUJeyMzM) | Wataten☆5 | Watashi ni Tenshi ga Maiorita! |
| [Kimi ga Emu Yuugure](https://youtu.be/chsjoDoZTzE) | Yoshino Nanjo | Tokyo Ravens |
| [Kimi ga Hikari ni Kaete Iku](https://youtu.be/PrXClc6tIMM) | Kalafina | Kara no Kyoukai |
| [Kimi ga Inai Natsu](https://youtu.be/i65uoTtwJWw) | DEEN | Meitantei Conan |
| [Kimi ga Iru kara](https://youtu.be/npE8RBnBsAk) | Mikuni Shimokawa | Fairy Tail |
| [Kimi ga Ita Shirushi](https://youtu.be/5QCpDlaOwRo) | halca | Boruto: Naruto Next Generations |
| [Kimi ga Kureta Mono](https://youtu.be/PXE9kXWxYAg) | Shizuka Kudo | Fairy Tail |
| [Kimi ja Nakya Dame Mitai](https://youtu.be/exYRNF0miVM) | Masayoshi Oishi | Gekkan Shoujo Nozaki-kun |
| [Kimi Monogatari](https://youtu.be/n5EiVGT3oQM) | little by little | Naruto Shippuuden |
| [Kimi ni Fureru dake de](https://youtu.be/61wLLiFVpCU) | CURIO | Rurouni Kenshin: Meiji Kenkaku Romantan |
| [Kimi ni Todoke...](https://youtu.be/eHDs4OjZpyo) | MAY'S | Kimi ni Todoke 2nd Season |
| [Kimi no Bouken](https://youtu.be/iHBT9615seg) | Taiiku Okazaki | Pokemon |
| [Kimi no Gin no Niwa](https://youtu.be/1mix2ls0wE0) | Kalafina | Gekijouban Mahou Shoujo Madoka★Magica Shinpen: Hangyaku no Monogatari |
| [Kimi no Ichiban ni...](https://youtu.be/bgHY0ia7ilU) | LINDBERG | Byousoku 5 Centimeter |
| [Kimi no Mama de](https://youtu.be/VeV-9HaTlIA) | azusa | Amagami SS |
| [Kimi no Mirai](https://youtu.be/dCt0KiPeuAc) | ROOT FIVE | Fairy Tail |
| [Kimi no Moji](https://youtu.be/aDBqNTpHYsM) | Anri Kumaki | Charlotte |
| [Kimi no Namae](https://youtu.be/c35CilEWqeM) | Chiai Fujikawa | Tate no Yuusha no Nariagari |
| [Kimi no Sei](https://youtu.be/KbT3JsJmd14) | the peggies | Seishun Buta Yarou wa Bunny Girl Senpai no Yume o Minai |
| [Kimi no Sei de Aishiteru](https://youtu.be/WOqPb2ZhhBI) | CHiCO with HoneyWorks | Aishiteru Game o Owarasetai |
| [Kimi no Shiranai Monogatari](https://youtu.be/0VpGoDp3FCE) | supercell | Bakemonogatari |
| [Kimi no Tonari](https://youtu.be/BYuU4kUOMFY) | halca | Otaku ni Koi wa Muzukashii |
| [Kimi no Tonari de](https://youtu.be/DXMKdtpYGwQ) | Akari Kito | Adachi to Shimamura |
| [Kimi no Uta](https://youtu.be/xoApNM6VU24) | abingdon boys school | Tokyo Magnitude 8.0 |
| [Kimi o Mamotte, Kimi o Aishite](https://youtu.be/PMSO0RUnkIw) | Sambomaster | Bleach |
| [Kimi o Nosete](https://youtu.be/Z6DZP3fwVmg) | Azumi Inoue | Tenkuu no Shiro Laputa |
| [Kimi o Sagashi ni](https://youtu.be/fkznkkm9TFI) | Yoshino Nanjo | Grisaia no Rakuen |
| [Kimi Rhythm](https://youtu.be/Q2qR1V33gM0) | Masaki Imai | Kokoro Connect |
| [Kimi to Iu Shinwa](https://youtu.be/fmv9HL0cUu4) | Jun Maeda×yanaginagi | Kamisama ni Natta Hi |
| [Kimi to Kare to Boku to Kanojo to](https://youtu.be/NsajLFU8NBw) | BREATHE | Fairy Tail |
| [Kimi to no Ashita](https://youtu.be/RctVv7_4hpM) | Sachi Tainaka | Fate/stay night |
| [Kimi to Taiyou ga Shinda Hi](https://youtu.be/YEFV6uDa_oI) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [Kimi wa Koibito](https://youtu.be/z-dms3ZsLwY) | Masayoshi Oishi | Otonari no Tenshi-sama ni Itsunomanika Dame Ningen ni Sareteita Ken 2 |
| [Kimi wa Tennenshoku](https://youtu.be/xv3q-np-AGg) | Eiichi Ohtaki | Kakushigoto |
| [Kimi yo Kedakaku Are](https://youtu.be/cHyCkGHG6Pw) | Shiyui | Kidou Senshi Gundam: Suisei no Majo |
| [Kimi-iro Signal](https://youtu.be/vut9tq6PzT0) | Luna Haruna | Saenai Heroine no Sodatekata |
| [Kimochi Signal](https://youtu.be/laAkC_n-7l4) | Sayuri Horishita | Kokoro Connect |
| [Kinema](https://youtu.be/2QGAHKuXqZI) | TRUE | Shuumatsu Nani Shitemasu ka? Isogashii desu ka? Sukutte Moratte Ii desu ka? |
| [KINGS](https://youtu.be/zP_UXwyZQpM) | angela | K |
| [KINGSBLOOD](https://youtu.be/7ar7GYFOMuo) | KALA | Saikyou no Ousama, Nidome no Jinsei wa Nani o Suru? |
| [Kioku no Hakobune](https://youtu.be/lEdyg0wUGOc) | Kashitaro Ito | Deca-Dence |
| [Kirakira no Hai](https://youtu.be/AIYCjZH4NpY) | Regal Lily | Dungeon Meshi |
| [Kirameki](https://youtu.be/8UJdn1k0JBg) | wacci | Your Lie in April |
| [Kirameku Hamabe](https://youtu.be/JRj8J9unIzc) | Yuiko Ohara | Houseki no Kuni |
| [Kirameku Namida wa Hoshi ni](https://youtu.be/V6G0Uek1Za0) | Sachi Tainaka | Fate/stay night |
| [Kirarirari](https://youtu.be/A6O0ot9D0Qo) | KANA-BOON | Boruto: Naruto Next Generations |
| [Kirikizu](https://youtu.be/XF4KCbWcoNY) | sajou no hana | Dungeon ni Deai o Motomeru no wa Machigatteiru Darou ka IV |
| [Kiseki](https://youtu.be/O404U7F7Ofk) | Luck Life | Bungo Stray Dogs |
| [Kiseki](https://youtu.be/vdWNziN20rQ) | Snowkel | Gintama |
| [Kiseki no Hana](https://youtu.be/UD79b3T5vsU) | Galla | Initial D |
| [Kisetsu wa Tsugitsugi Shindeiku](https://youtu.be/HPMwDxi9-e0) | amazarashi | Tokyo Ghoul √A |
| [Kiss Me](https://youtu.be/3FX-0Z9pdgw) | Nai Br.XX&Celeina Ann | Carole & Tuesday |
| [kiss no Yukue](https://youtu.be/_VEOjaNvQtI) | Anna (BON-BON BLANCO) | To LOVE-Ru |
| [KISS OF DEATH (Produced by HYDE)](https://youtu.be/N0ixzrZe--0) | Mika Nakashima | Darling in the FranXX |
| [kiss you](https://youtu.be/H2cbmtLHtM0) | miwa | Gin no Saji |
| [Kiss(and)Love](https://youtu.be/92pavWBttD4) | SAKURA∗TRICK | Sakura Trick |
| [Kitakaze](https://youtu.be/uEO_Qo1OaaY) | SIX LOUNGE | Boku no Hero Academia |
| [Kitto Seishun ga Kikoeru](https://youtu.be/Es4MxhHp6Oc) | Emi Nitta | Love Live! School Idol Project |
| [Kitto Seishun ga Kikoeru](https://youtu.be/FdybGFw6jCU) | Emi Nitta, Aya Uchida, Suzuko Mimori | Love Live! School Idol Project |
| [Kitto Seishun ga Kikoeru](https://youtu.be/ulKV-g-w9Xs) | Sora Tokui | Love Live! School Idol Project |
| [Kitto Seishun ga Kikoeru](https://youtu.be/qK36YQGHWUs) | μ's | Love Live! School Idol Project |
| [Kiwami Meotokaidou](https://youtu.be/4TLFaQWcqH8) | Uchikubi Gokumon Doukoukai | Gokushufudou |
| [Kizuato](https://youtu.be/lJkz39pDi0g) | Centimillimental | Given |
| [Kizuite Zombie-sama, Watashi wa Classmate desu](https://youtu.be/ac9CDsySNzI) | Rie Yamaguchi with manzo | Kore wa Zombie desu ka? |
| [KIZUNA](https://youtu.be/6KZ16Vf5_kU) | angela | K: Return of Kings |
| [Kizuna no Kiseki](https://youtu.be/0N3j1erm3-Y) | MAN WITH A MISSION x milet | Demon Slayer |
| [Kizuna no Yukue](https://youtu.be/JuyT26Ap3sk) | Jupiter no Shimai | Kami nomi zo Shiru Sekai: Megami-hen |
| [Kizutsukedo, Aishiteru.](https://youtu.be/ojnhfDAdtPQ) | TUYU | Tokyo Revengers |
| [Knew day](https://youtu.be/sO4DEqVzlD4) | (K)NoW\_NAME:Ayaka Tachibana | Hai to Gensou no Grimgar |
| [KNOW KNOW KNOW](https://youtu.be/k1Ey101ysL0) | DOES | Gintama° |
| [know me...](https://youtu.be/hC_j_fejk1U) | Kairi Yagi | Undead Unluck |
| [Kodou](https://youtu.be/QRjD85OqL9g) | Kagura Nana | Tantei wa Mou, Shindeiru. |
| [KOE](https://youtu.be/qUD-gBP5RX8) | ASCA | Fate/Apocrypha |
| [Koe](https://youtu.be/qd5KGyP5Xaw) | Every Little Thing | Pokemon |
| [Koe?](https://youtu.be/BDS4T-iqQfs) | Hatena | Dr. Stone: Stone Wars |
| [Kogarashi ni Dakarete](https://youtu.be/IHucXnIgPoY) | Aya Hirano | Lucky☆Star |
| [Koi Kogare](https://youtu.be/QRVCYznn3J4) | milet x MAN WITH A MISSION | Demon Slayer |
| [Koi no Beginner Nan desu (T\_T)](https://youtu.be/mUrXrmW8nhQ) | Rie Yamaguchi | Kore wa Zombie desu ka? of the Dead |
| [Koi no Minoru Densetsu](https://youtu.be/RbYUymfLmp0) | Minoru Shiraishi | Lucky☆Star |
| [Koi no prologue\*](https://youtu.be/FRAW41j8M9c) | Luce Twinkle Wink☆ | Gamers! |
| [Koi no Retronym](https://youtu.be/zHUB9XF9x_4) | mekakushe | Kowloon Generic Romance |
| [Koi no Shirushi](https://youtu.be/0esUbeigC6s) | Kami nomi zo Shiri-tai feat. Aoi Yuki | Kami nomi zo Shiru Sekai |
| [Koi no Uta (feat. Tsukasa Yuzaki)](https://youtu.be/NQSeENqfskI) | Yunomi feat. Akari Kito | Tonikaku Kawaii |
| [Koi no Yukue](https://youtu.be/koefb_pSStw) | Akari Akase | Sono Bisque Doll wa Koi o Suru |
| [Koi Suru Zukei (cubic futurismo)](https://youtu.be/Cnzw6EuZeGs) | Sumire Uesaka | Kono Bijutsu-bu ni wa Mondai ga Aru! |
| [Koi wa Aserazu](https://youtu.be/AtSAlQEZ3Kw) | Ryoko Shintani | Amagami SS |
| [Koi wa Mizu-iro](https://youtu.be/_47eO5_ljCc) | Yukana | Amagami SS |
| [Koi wa Sekai Teiri to Tomo ni](https://youtu.be/-G3OU2lQU-A) | DIALOGUE+ | Koi wa Sekai Seifuku no Ato de |
| [Koi wo Shita no wa](https://youtu.be/kh7rV6y1lZE) | aiko | A Silent Voice |
| [Koi-iro ni Sake](https://youtu.be/GLrqyzcW_dA) | CHiCO with HoneyWorks | Zutto Mae kara Suki Deshita. Kokuhaku Jikkou Iinkai |
| [Koi? de Ai? de Boukun desu!](https://youtu.be/I8tCjDu6Qp8) | Wake Up, Girls! | Renai Boukun |
| [Koishiteru Jibun Sura Aiserunda](https://youtu.be/TXdKMcu8M5g) | Kohana Lam | Boku no Kokoro no Yabai Yatsu |
| [Koko](https://youtu.be/RN0RNelYYxQ) | Tamurapan | Kyousougiga |
| [Koko de Iki o Shite](https://youtu.be/HVaUJOiOQno) | eill | Tokyo Revengers |
| [Koko de Ikiteru](https://youtu.be/nWwbeG58V6I) | mary×jon-YAKITORY | Tantei wa Mou, Shindeiru. |
| [Koko kara Saki wa Uta ni Naranai](https://youtu.be/YfSxTmBzz9k) | Poppin'Party | Boku-tachi no Remake |
| [Kokoro Knock](https://youtu.be/drIA0LFcBvU) | YuNi | Uzaki-chan wa Asobitai! |
| [Kokoro no Chizu](https://youtu.be/ok9BwfYHwJU) | BOYSTYLE | One Piece |
| [Kokoro no Kagi](https://youtu.be/qN4JCrLeAgs) | May J. | Fairy Tail |
| [Kokoro no Kara](https://youtu.be/K6NOa9zHjUc) | Team.Nekokan \[Neko\] featuring. Junca Amaoto | Kokoro Connect |
| [Kokoro no Namae](https://youtu.be/X2_nMo-3cfA) | ZAQ | Eiga Chuunibyou demo Koi ga Shitai!: Take On Me |
| [Kokoro Showtime](https://youtu.be/37gy_08v9J8) | Amatsuki | Mairimashita! Iruma-kun |
| [Kokoro Somali](https://youtu.be/mS7F5deVVx0) | Inori Minase | Somali to Mori no Kamisama |
| [Kokou no Hikari Lonely dark](https://youtu.be/0zsPpTc9HeQ) | Miku Ito | Plunderer |
| [Kokuhaku](https://youtu.be/1qng5pef8PA) | supercell | Guilty Crown |
| [Kokuhaku Bungee Jump](https://youtu.be/o1-6513uktk) | halca | Kanojo, Okarishimasu |
| [Kokuhaku Yokou Renshuu](https://youtu.be/UtfhijR_3oM) | HoneyWorks feat. Haruka Tomatsu | Zutto Mae kara Suki Deshita. Kokuhaku Jikkou Iinkai |
| [Konna Sekai, Shiritakunakatta.](https://youtu.be/q6j5Z9FmkSs) | Miku Sawai | Akame ga Kill! |
| [Kono Koe Karashite](https://youtu.be/ipWMESv3miA) | AISHA feat. CHEHON | Naruto Shippuuden |
| [Kono Sekai de](https://youtu.be/WQUg2u_Hxpg) | Leo Ieiri | Code Geass: Fukkatsu no Lelouch |
| [Kono Tate ni, Kakuremasu.](https://youtu.be/VseSvbvxHh0) | Junjou no Afilia | Itai no wa Iya nanode Bougyoryoku ni Kyokufuri Shitai to Omoimasu. 2 |
| [Kono Te de](https://youtu.be/l_Qzpw1ovWs) | Rin Akatsuki | Ao no Exorcist: Kyoto Fujouou-hen |
| [Kono Te Nobashite](https://youtu.be/XDLi5u4zs1Q) | Hi-Fi CAMP | Fairy Tail |
| [Kono Yubi Tomare](https://youtu.be/_gI_zC7_mlE) | JUNNA | Kakegurui×× |
| [Konse Daikakumei](https://youtu.be/KJIWZEZJxC8) | Yui Ninomiya | Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 3rd Season |
| [KONTINUUM](https://youtu.be/Jr3rucXoTLw) | SennaRin | To Be Hero X |
| [Koori ni Tojikomete](https://youtu.be/etTSoUEaTCc) | Superfly | Promare |
| [Koori no Torikago](https://youtu.be/g092KFkdZ5k) | Sora Amamiya | Kimi to Boku no Saigo no Senjou, Arui wa Sekai ga Hajimaru Seisen |
| [Kore ga Watashi no Ikiru Michi](https://youtu.be/8vXvbXvTs70) | PUFFY | ReLIFE |
| [Korogaru Iwa, Kimi ni Asa ga Furu](https://youtu.be/E5O0mCrUdAM) | Kessoku Band | Bocchi the Rock! |
| [Koshaberi Biyori](https://youtu.be/P7zFSRySTss) | FantasticYouth | Komi-san wa, Comyushou desu. |
| [Kotoba ni Sezutomo](https://youtu.be/3--cEm3Ueio) | SIX LOUNGE | Bleach: Sennen Kessen-hen |
| [Kotonoha](https://youtu.be/Dh6aOFyWta4) | Piko | Katanagatari |
| [Koufukuron](https://youtu.be/b1Pp5F4DQlY) | Yuu Miyashita | Platinum End |
| [Koukai no Uta](https://youtu.be/eM5-2_NoO7w) | Sayuri | Boku no Hero Academia |
| [Kouya ni Sake yo Boukensha-tachi](https://youtu.be/JQuF8WFs2JQ) | Akira Kushida | Shinmai Ossan Boukensha, Saikyou Party ni Shinu Hodo Kitaerarete Muteki ni Naru |
| [Kuchizuke](https://youtu.be/Dqtm2DrcKWg) | BUCK-TICK | Shiki |
| [Kujaku](https://youtu.be/9TeqoL2TuoA) | Kei Sugawara | Yomi no Tsugai |
| [Kumo o Nuke Kazashimo e Watashi dake](https://youtu.be/YImYMQpNjqc) | Yorushika | Kusuriya no Hitorigoto |
| [Kura Kura](https://youtu.be/gh87sZtbYTA) | Ado | Spy x Family |
| [Kuroi Namida](https://youtu.be/JH2ypl5ath0) | ANNA TSUCHIYA inspi' NANA(BLACK STONES) | Nana |
| [Kusushiki](https://youtu.be/0Po9x1n0aQE) | Mrs. GREEN APPLE | Kusuriya no Hitorigoto |
| [Kuusou Mesorogiwi](https://youtu.be/kHmMKh8FJlI) | Yousei Teikoku | Mirai Nikki |
| [Kuzuri Nen](https://youtu.be/UGjdBR5-9t0) | Zutto Mayonaka de Ii no ni. | Super no Ura de Yani Suu Futari |
| [Kyokyo Jitsujitsu](https://youtu.be/hV5RhRMHqQI) | nano.RIPE | Shokugeki no Souma: San no Sara |
| [Kyori-kan](https://youtu.be/UzHLKeQHYm8) | HaKoniwalily | Aharen-san wa Hakarenai |
| [Kyou mo Sakura Mau Akatsuki ni](https://youtu.be/m-KB7WUVAKc) | CHiCO with HoneyWorks | Gintama |
| [Kyou no Ending wa Watashi ga Kaitotta kara Suki ni Shite Ii wa yo ne♡](https://youtu.be/bt-crbAkn7g) | Sumire Uesaka | Kimi no Koto ga Daidaidaidaidaisuki na 100-nin no Kanojo |
| [Kyou no Hi wa Sayounara](https://youtu.be/COw1pRQrTOo) | Megumi Hayashibara with Special Kids | Evangelion Shin Gekijouban: Ha |
| [Kyoukaisen](https://youtu.be/Sdy5fSHz6t4) | amazarashi | 86 Eighty-Six |
| [Kyoukan Sarenakute mo Ii ja Nai](https://youtu.be/fpMY3qVNgMM) | Rie Takahashi | Akuyaku Reijou nanode Last Boss o Katte Mimashita |
| [Kyouki Chinden](https://youtu.be/qvx9BnAR3tM) | Yousei Teikoku | Mirai Nikki Redial |
| [Kyoumen no Nami](https://youtu.be/swi8YKz0fsE) | YURiKA | Houseki no Kuni |
| [Kyunrious](https://youtu.be/mlODY0uwO50) | Kaede Higuchi | Tensei shitara Dainana Ouji Datta node, Kimama ni Majutsu o Kiwamemasu |
| [Kyuukyoku Unbalance!](https://youtu.be/6izatLNDE8s) | Junjou no Afilia | Itai no wa Iya nanode Bougyoryoku ni Kyokufuri Shitai to Omoimasu. |

</details>

<details><summary><b>L</b> (95)</summary>

| Song | Artist | Anime |
|---|---|---|
| [L.L.L.](https://youtu.be/ZHy4sRaYQKI) | MYTH & ROID | Overlord |
| [LA LA LA LOVE SONG](https://youtu.be/6sGWb1A8Um4) | Toshinobu Kubota with Naomi Campbell | ReLIFE |
| [Lacrimosa](https://youtu.be/1E9OJfKyVZc) | Kalafina | Kuroshitsuji |
| [Ladder](https://youtu.be/yJmKeQDCb7s) | Anonymouz | Boruto: Naruto Next Generations |
| [LAGRIMA](https://youtu.be/VUecmKC_rcM) | ONEPIXCEL | Dragon Ball Super |
| [Laika](https://youtu.be/XKbVn9YQ7eY) | Bird Bear Hare and Fish | Boruto: Naruto Next Generations |
| [Lamp](https://youtu.be/hDRUbjhQx4Y) | Cö shu Nie | Yakusoku no Neverland |
| [Landscape](https://youtu.be/PJVGN7hGMts) | SOLIDEMO | Fairy Tail |
| [Lantana](https://youtu.be/7xQ7sy5WfTI) | OLDCODEX | Kuroko no Basuke |
| [Lapis Lazuli](https://youtu.be/0MACMIRwtpM) | Eir Aoi | Arslan Senki |
| [Lapse](https://youtu.be/ZmWgEnQ_Lnc) | Homecomings | Kimi wa Houkago Insomnia |
| [Last Chapter](https://youtu.be/-KgXyZGQ1Ho) | nano.RIPE | Shokugeki no Souma: Gou no Sara |
| [last cross](https://youtu.be/-vQAJ3CiLaY) | Masami Mitsuoka | Katekyou Hitman Reborn! |
| [LAST DANCE](https://youtu.be/KFP8pn1ElTU) | Mamoru Miyano | Kyokou Suiri |
| [LAST GAME](https://youtu.be/Z1MqhNxX4SI) | Zwei | Steins;Gate 0 |
| [Last Look](https://youtu.be/2DDflkI6GbQ) | Keina Suda | Ansatsu Kyoushitsu |
| [Last Moment](https://youtu.be/pyiOWNMfIMw) | SPYAIR | Bleach |
| [Last Piece](https://youtu.be/kzIhh1MeLGw) | Kirari | Great Teacher Onizuka |
| [Last Promise](https://youtu.be/v7IVypdqrKo) | Erii Yamazaki | Date A Live III |
| [Last Straw](https://youtu.be/AeqhqGZDBdk) | Kuhaku Gokko | Platinum End |
| [Last Theater](https://youtu.be/IXTTvRSvB_0) | NoisyCell | Death Parade |
| [LAY YOUR HANDS ON ME](https://youtu.be/RjbF7vEeNOM) | BOOM BOOM SATELLITES | Kiznaiver |
| [LAYon-theLINE](https://youtu.be/SNaF5yKqx9w) | D-selections | Kakegurui |
| [Lazarus](https://youtu.be/7tiAktyaYoI) | The Boo Radleys | Lazarus |
| [Le zoo](https://youtu.be/vYALB4Awz0M) | YURiKA | Beastars |
| [Leap of faith](https://youtu.be/I4R8jWToFKY) | fripSide | Shikkakumon no Saikyou Kenja |
| [LEO](https://youtu.be/mJwsbGpYYcA) | tacica | Haikyuu!! |
| [LET IT OUT](https://youtu.be/D1Cx8Zr3tfg) | Miho Fukuhara | Hagane no Renkinjutsushi: Brotherhood |
| [Let me battle](https://youtu.be/zkT97TqVNXw) | 9Lana | Pokemon |
| [Let me battle (feat. Tug, Wakabayashi, Myomyo)](https://youtu.be/zHrwEhD0IUI) | 9Lana | Pokemon |
| [Let Me Be With You](https://youtu.be/dWmFeYA9Nj4) | ROUND TABLE featuring Nino | Chobits |
| [Let Me Hear](https://youtu.be/4dOw3TpoHtk) | Fear, and Loathing in Las Vegas | Parasyte |
| [LET YOU DOWN](https://youtu.be/yBuHEV44s3Y) | DAWID PODSIADŁO | Cyberpunk: Edgerunners |
| [LET'S GO OUT](https://youtu.be/mLVh8T-aqxI) | AMOYAMO | Gintama' |
| [LET'S JUST CRASH](https://youtu.be/lrO1TomWQTw) | Mori Calliope | Gachiakuta |
| [LEveL](https://youtu.be/MUQIQLsfGDY) | SawanoHiroyuki\[nZk\] TOMORROW X TOGETHER | Solo Leveling |
| [LEVEL](https://youtu.be/LbvsV5jp-RE) | yanaginagi×THE SIXTH LIE | Tensai Ouji no Akaji Kokka Saisei Jutsu |
| [LEVEL5 -judgelight-](https://youtu.be/GFXHBKwhDHY) | fripSide | Toaru Kagaku no Railgun |
| [Liar Mask](https://youtu.be/hEvLtFnbF7c) | Rika Mayama | Akame ga Kill |
| [Liar Veil](https://youtu.be/NkGlcA58DAY) | ZAQ | Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 4th Season: 2-nensei-hen 1-gakki |
| [LIES GOES ON](https://youtu.be/7MzHx-ZP-9Y) | May'n | Liar Liar |
| [LIFE](https://youtu.be/1Uz2H1NSYFg) | Rude-α | Dr. Stone |
| [LIFE](https://youtu.be/YtwjioLbw9M) | YUI | Bleach |
| [Life is Cider](https://youtu.be/6hfwIGE2j8w) | Anemoneria | Wonder Egg Priority |
| [Life is Like a Boat](https://youtu.be/6B67YpRsmtw) | Rie Fu | Bleach |
| [Light Infection](https://youtu.be/2qbE3cFRxTw) | Prague | Gintama |
| [Light Maker](https://youtu.be/ziS0jFIBQZA) | bokula. | Isshun de Chiryou shiteita no ni Yakutatazu to Tsuihou sareta Tensai Chiyushi, Yami Healer toshite Tanoshiku Ikiru |
| [LIGHTS](https://youtu.be/RHedg3bQRG4) | Aimi | Genjitsu Shugi Yuusha no Oukoku Saikenki |
| [Like Flames](https://youtu.be/qpHdgXETruI) | MindaRyn | Tensei shitara Slime Datta Ken |
| [Like Gravity](https://youtu.be/5r3qMfB3PWw) | BONNIE PINK | Ansatsusha de Aru Ore no Status ga Yuusha yori mo Akiraka ni Tsuyoi no da ga |
| [LilaS](https://youtu.be/C1OfbbI849o) | SawanoHiroyuki\[nZk\]:Honoka Takahashi | 86 Eighty-Six |
| [Lily](https://youtu.be/d6MZlLplP7M) | Luck Life | Bungo Stray Dogs |
| [Lime Tree](https://youtu.be/57yl64OU8lE) | nano.RIPE | Saijaku Muhai no Bahamut |
| [Limitless Dreams](https://youtu.be/eyCEThDcE_I) | Ayumi Miyazaki・Takayoshi Tanimoto | Digimon Adventure |
| [Linaria](https://youtu.be/c1X30bFSV9A) | MaRuRi to Ryuga | Koi to Yobu ni wa Kimochi Warui |
| [Linaria](https://youtu.be/XWIWUWZmrcc) | Nowlu | Koori Zokusei Danshi to Cool na Douryou Joshi |
| [Line](https://youtu.be/_joNo4A-8oU) | Sukima Switch | Naruto Shippuden |
| [Link](https://youtu.be/lDhnWLpp0vw) | Nene Hieda | Saikyou Onmyouji no Isekai Tenseiki |
| [LISTEN TO THE STEREO!!](https://youtu.be/n09u19l805k) | GOING UNDER GROUND | Katekyou Hitman Reborn! |
| [lithium flower](https://youtu.be/Wolcpa9s6NU) | Scott Matthew | Koukaku Kidoutai: Stand Alone Complex |
| [Little Busters! ~TV animation ver.~](https://youtu.be/c5ukjjxeG_w) | Rita | Little Busters! |
| [Little Soldier](https://youtu.be/b5Sid4VeTNM) | Azusa Tadokoro | Tensei shitara Slime Datta Ken |
| [Little World](https://youtu.be/O90CPgt7nMA) | PompadollS | Aishiteru Game o Owarasetai |
| [Lonely Go!](https://youtu.be/p1NuDU62xUU) | Brian the Sun | Boruto: Naruto Next Generations |
| [Long Hope Philia (TV Limited)](https://youtu.be/1C7diIYRVMk) | Masaki Suda | Boku no Hero Academia |
| [Long Kiss Good Bye](https://youtu.be/GfBy4Uqb4JA) | HALCALI | Naruto Shippuuden |
| [Long shot](https://youtu.be/kMagC2UvBAQ) | Mayu Maeshima | Re:Zero kara Hajimeru Isekai Seikatsu |
| [longing](https://youtu.be/Eppci-N4UOs) | Sayaka Kanda | Gekijouban Sword Art Online: Ordinal Scale |
| [∞ Loop](https://youtu.be/f3bGT1Cfn0g) | heidi. | Kaichou wa Maid-sama! |
| [Loop-the-Loop](https://youtu.be/tigBV96COxU) | KOTOKO | Motto To LOVE-Ru |
| [Lost Game (Movie ver.)](https://youtu.be/aM2NapLTKbI) | Nulbarich | Hello World |
| [Lost in Paradise](https://youtu.be/4qqeafI9kXM) | ALI feat. AKLO | Jujutsu Kaisen |
| [Lost Paradise](https://youtu.be/J8etU6o_Gho) | Pile | Ousama Game The Animation |
| [Lost Princess](https://youtu.be/JwaOXuWWyeE) | M・A・O, Miku Ito, Rika Tachibana | Princess Connect! Re:Dive |
| [Loud Hailer](https://youtu.be/TfORCxzVhUc) | Maaya Uchida | Hyouken no Majutsushi ga Sekai o Suberu |
| [Love Call](https://youtu.be/FPmqfaS1fT0) | Shiyui | Undead Unluck |
| [LOVE CRAZY](https://youtu.be/yT2KQB_3xiA) | Sumire Uesaka | Ijiranaide, Nagatoro-san 2nd Attack |
| [Love Dramatic](https://youtu.be/BC4zaaiXNMI) | Masayuki Suzuki | Love is War |
| [LOVE GOOD TIME](https://youtu.be/zFRx4wXMYTw) | SpecialThanks | Ookami Shoujo to Kuro Ouji |
| [Love is Show](https://youtu.be/fs2wya5w4Zo) | Masayuki Suzuki feat. Reni Takagi | Kaguya-sama wa Kokurasetai: First Kiss wa Owaranai |
| [LOVE or HATE?](https://youtu.be/l5CIDinQFcw) | Mayu Maeshima | Akuyaku Reijou Level 99: Watashi wa Ura-Boss desu ga Maou de wa Arimasen |
| [Love or Respect](https://youtu.be/PJlNrmt9AEU) | Arisa Date & Kent Itou | Otaku ni Koi wa Muzukashii |
| [Love with You](https://youtu.be/rbHjHaEWR_k) | fripSide | Kishuku Gakkou no Juliet |
| [Love You Tender!](https://youtu.be/AvknN5nAMcM) | Maaya Uchida | Keikenzumi na Kimi to, Keiken Zero na Ore ga, Otsukiai Suru Hanashi. |
| [LOVE&MOON](https://youtu.be/ogoNafgZ93k) | Marika Kohno | Yuusha Party o Tsuihou sareta Beast Tamer, Saikyoushu no Nekomimi Shoujo to Deau |
| [Love? Reason why!!](https://youtu.be/FzVFranh3R0) | Konomi Suzuki | Renai Flops |
| [Lovers](https://youtu.be/vvN8jr-CGiE) | 7!! | Naruto Shippuden |
| [Love☆Vacation](https://youtu.be/3UYdNRydqBI) | Ayana Taketatsu | Eiga Gotoubun no Hanayome |
| [Lucky Ending](https://youtu.be/lCU2VffZVms) | VK Blanka | Fruits Basket |
| [LUCY](https://youtu.be/YkS9di-ZXQo) | ANNA TSUCHIYA inspi' NANA(BLACK STONES) | Nana |
| [lull ~Earth color of a calm~](https://youtu.be/0_WEoEyRvaY) | Ray | Nagi no Asukara |
| [lull ~Soshite Bokura wa~](https://youtu.be/GQgXPByTaIA) | Ray | Nagi no Asukara |
| [lulu.](https://youtu.be/_fqWx6sy9K4) | Mrs. GREEN APPLE | Sousou no Frieren |
| [Luminous](https://youtu.be/cPSl2nvj8wc) | AiNA THE END | One Piece |
| [Lyra](https://youtu.be/9vXXQpohTo0) | Zwei | Steins;Gate 0 |

</details>

<details><summary><b>M</b> (149)</summary>

| Song | Artist | Anime |
|---|---|---|
| [M/elody](https://youtu.be/OgV11829dbc) | Shion Tsuji | Tokyo Magnitude 8.0 |
| [Ma・Ka・Se・Te Tonight](https://youtu.be/mXiKMUXtf3U) | Iori Nomizu | Kore wa Zombie desu ka? |
| [Mabataki](https://youtu.be/NTDmlBHCIxY) | Miracle Chimpanzee | Sasaki to Miyano |
| [Mabuta no Ura](https://youtu.be/yF-58z4pROw) | sajou no hana | Mob Psycho 100 II |
| [Machikado Tangent](https://youtu.be/4koCpY4iYhI) | shami momo | Machikado Mazoku |
| [Mad Surfer](https://youtu.be/JJuVtIQ2CKs) | Kenichi Asai | Bleach |
| [Magamagashiku mo Sei Naru kana](https://youtu.be/RqaIxBrKVE4) | Ushiro kara Haiyori-tai | Haiyore! Nyaruko-san |
| [Magia](https://youtu.be/_Gixyv8n-58) | Kalafina | Madoka Magica |
| [Magical Babyrinth](https://youtu.be/RHMaIluGaX4) | DA PUMP | Mairimashita! Iruma-kun |
| [Magic∞world](https://youtu.be/tl9PcFq_zhw) | Maon Kurosaki | Toaru Majutsu no Index II |
| [Mahiru no Tsuki](https://youtu.be/P7ylas76Fe8) | seiza | Saikyou no Ousama, Nidome no Jinsei wa Nani o Suru? |
| [Mahou](https://youtu.be/Nuhp848z-gE) | Myuk | Yakusoku no Neverland |
| [Mahou wa Spice](https://youtu.be/8Eo3Kktjb3E) | Aooo | Witch Watch |
| [Maigo Inu to Ame no Beat](https://youtu.be/12sLLzvrkEQ) | ASIAN KUNG-FU GENERATION | Yojouhan Shinwa Taikei |
| [Maigo Inu to Ame no Beat](https://youtu.be/IJT-Jkza5fk) | Scenarioart | Yojouhan Shinwa Taikei |
| [Make debut!](https://youtu.be/aOfbMnp37xY) | Azumi Waki, Marika Kohno, Machico, Ayaka Ohashi, Chisa Kimura, Hitomi Ueda, Saori Onishi | Uma Musume: Pretty Derby |
| [Make Me Feel Better](https://youtu.be/FE9dmGKoDw0) | MindaRyn | Gekijouban Tensei shitara Slime Datta Ken: Guren no Kizuna-hen |
| [Make my story](https://youtu.be/4GHKBYPC9AI) | Lenny code fiction | My Hero Academia |
| [Makeinu-tachi no Requiem](https://youtu.be/VXRT9ZdBB9A) | Hakuryuu | Gyakkyou Burai Kaiji |
| [Makoto Period](https://youtu.be/y_bD48Pcc-0) | Aika Kobayashi | Koroshi Ai |
| [Mamoritai Mono](https://youtu.be/v7FApIxb4Y8) | Yuiko Ohara | Mushoku Tensei II: Isekai Ittara Honki Dasu |
| [Mamorubeki Mono](https://youtu.be/aczr0bLdIJU) | Sowelu | Pokemon |
| [Manten](https://youtu.be/VYNvIQrtSsU) | Kalafina | Fate/Zero |
| [Many Stories-epilogue-](https://youtu.be/q3RqX-LIWgI) | Chica | Beastars |
| [Maou](https://youtu.be/mfMc1nAIVfc) | BURNOUT SYNDROMES×Nao Toyama | Maou Gakuin no Futekigousha II |
| [Marble](https://youtu.be/cZJPv6y4oUI) | YURiKA | Beastars |
| [Marching March](https://youtu.be/Nd5eJlBIOjs) | HALCALI | Pokemon |
| [Marutsuke](https://youtu.be/ZzOuunm6Vow) | Given | Given |
| [MASAYUME CHASING](https://youtu.be/K2ucNVlMeUk) | BoA | Fairy Tail |
| [Mashi Mashi](https://youtu.be/MxYdEpvMdmk) | NICO Touches the Walls | Haikyuu!!: Karasuno Koukou vs Shiratorizawa Gakuen Koukou |
| [MASK](https://youtu.be/9akaGyO9dwY) | Aqua Timez | Bleach |
| [Masshiro](https://youtu.be/f8aL4Nq7CIE) | Sumire Morohoshi | Honzuki no Gekokujou: Shisho ni Naru Tame ni wa Shudan o Erandeiraremasen |
| [masterpiece](https://youtu.be/tDWfOp4RwjU) | Mami Kawada | Toaru Majutsu no Index |
| [Mata Ashita](https://youtu.be/62YJaw3wXe8) | Aoi Yuki | Mahou Shoujo Madoka★Magica |
| [Mata Kimi ni Aeru Hi](https://youtu.be/Zv_mbG2IedY) | Shion Miyawaki | Ansatsu Kyoushitsu Final Season |
| [Mata ne](https://youtu.be/76w4ksiGgCA) | HUMBREADERS | Boruto: Naruto Next Generations |
| [Mata ne](https://youtu.be/GB5NIucpg4U) | saya | Sora yori mo Tooi Basho |
| [Matataku Hoshi no Shita de](https://youtu.be/F09UPz-I5og) | Porno Graffitti | Magi: The Labyrinth of Magic |
| [Matryoshka](https://youtu.be/snbDIq9wDQc) | NICO Touches the Walls | C: The Money of Soul and Possibility - Control |
| [Maybe](https://youtu.be/AWBWs6C3hMM) | Brian the Sun | Amaama to Inazuma |
| [Maybe I](https://youtu.be/d8lWn7Z4xLc) | Seven Billion Dots | Boruto: Naruto Next Generations |
| [Maybe the next waltz](https://youtu.be/UeNQEu0F75Y) | Mikako Komatsu | Ballroom e Youkoso |
| [MAYDAY](https://youtu.be/-MRaEwgpmEo) | coldrain | Fire Force |
| [Mayonaka no Orchestra](https://youtu.be/XH2izKVM0hY) | Aqua Timez | Naruto Shippuuden |
| [Maze](https://youtu.be/v-pVf1EM8WQ) | savage genius feat. Tomoe Ohmi | Pandora Hearts |
| [Mebuki no Uta](https://youtu.be/ARKWdKzLCvA) | Yuiko Ohara | Mushoku Tensei III: Isekai Ittara Honki Dasu |
| [Mega V (Volt)](https://youtu.be/JnGM0wrB5ps) | Yusuke | Pokemon |
| [Megane o Hazushite](https://youtu.be/EMVOdIYcbFU) | noa | Seihantai na Kimi to Boku |
| [Megumi no Ame](https://youtu.be/kFEN7uCd5to) | yanaginagi | Yahari Ore no Seishun Love Come wa Machigatteiru. Kan |
| [Meguru Mono](https://youtu.be/jYDLbuxWIu0) | Takuma Terashima | Tensei shitara Slime Datta Ken |
| [Meimoku no Kanata](https://youtu.be/Omj0DUoWSEg) | yanaginagi | Berserk |
| [Melissa](https://youtu.be/aPWqr60gycI) | Porno Graffitti | Fullmetal Alchemist |
| [Mellow](https://youtu.be/4edSa-OFjGU) | Keina Suda | Skip and Loafer |
| [Memento](https://youtu.be/s1x5RmADjRQ) | nonoc | Re:Zero kara Hajimeru Isekai Seikatsu |
| [Memo Sepia](https://youtu.be/YmAteKHBeA0) | sajou no hana | Mob Psycho 100 II |
| [MEMORIA](https://youtu.be/DnADRbDAZBI) | Eir Aoi | Fate/Zero |
| [Memories](https://youtu.be/gvSeQBCf0cY) | GRANRODEO | Kuroko no Basuke |
| [Memories](https://youtu.be/4Vk0LItAhwI) | Maki Otsuki | One Piece |
| [Memories of days gone by](https://youtu.be/idU0_bmL3F4) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [Mephisto](https://youtu.be/dLlD-dZNACM) | Queen Bee | Oshi no Ko |
| [Merry-Go-Round](https://youtu.be/eVbufROUlTA) | MAN WITH A MISSION | Boku no Hero Academia |
| [Metamorphosis](https://youtu.be/lzd8oYciib8) | iScream | Arifureta Shokugyou de Sekai Saikyou Season 3 |
| [Meteor](https://youtu.be/cPeFTzYx1Do) | Nako Misaki | Tensei shitara Dainana Ouji Datta node, Kimama ni Majutsu o Kiwamemasu 2nd Season |
| [Method](https://youtu.be/UEJsQAEPsmc) | Kroi | Sakamoto Days |
| [Mezame RETURNER (Electric Returner)](https://youtu.be/5juinZSj7Ys) | FranChouChou | Zombie Land Saga |
| [Mezamero! Yasei](https://youtu.be/urRWj16KwWs) | MATCHY with QUESTION? | Naruto Shippuuden |
| [Mezase Pokemon Master -with my friends-](https://youtu.be/7j9s5-JkRO8) | Rica Matsumoto | Pokemon |
| [Michi](https://youtu.be/SJdr0kCWqdo) | Taichi Mukai | Kaze ga Tsuyoku Fuiteiru |
| [Michi ~to you all](https://youtu.be/PPUdFkkyVlw) | aluto | Naruto Shippuuden |
| [Michishirube](https://youtu.be/VnIWMxnr7WU) | Minori Chihara | Violet Evergarden |
| [Midnight Dancer](https://youtu.be/lLnvW3aP7r4) | Toshiki Masuda | Koroshi Ai |
| [miele paradiso](https://youtu.be/7SyN5_YAnl0) | Iori Nomizu | Masou Gakuen H×H |
| [Might⁺U](https://youtu.be/P3HvdBkJQxI) | Makayla Phillips | Boku no Hero Academia The Movie: Heroes: Rising |
| [Mikansei na Hikari-tachi](https://youtu.be/7gdYkR_Z7-s) | Haruka Fukuhara | Boruto: Naruto Next Generations |
| [mild days](https://youtu.be/Z9v1CMwUxRs) | Hitsujibungaku | Silent Witch: Chinmoku no Majo no Kakushigoto |
| [Millenario](https://youtu.be/S6kCnQ88Go4) | ELISA | Mahouka Koukou no Rettousei |
| [Mimei no Kimi to Hakumei no Mahou](https://youtu.be/B0b3VF8jt3A) | yanaginagi | Irozuku Sekai no Ashita kara. |
| [MIND CONDUCTOR](https://youtu.be/Ak-Q1MBEeKg) | YURiKA | Little Witch Academia |
| [Minna no Peace](https://youtu.be/lN7-Z0PQO28) | Afromania | Tengen Toppa Gurren Lagann |
| [Minna Onaji](https://youtu.be/CDTEc5jfYss) | JYOCHO | Shin no Nakama ja Nai to Yuusha no Party o Oidasareta node, Henkyou de Slow Life Suru Koto ni Shimashita |
| [Minor Piece](https://youtu.be/0AvP-lNzV8o) | ZAQ | Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 3rd Season |
| [Miracle soup](https://youtu.be/3DE_PN_pGZI) | MindaRyn | Tensei shitara Slime Datta Ken |
| [Mirage](https://youtu.be/jH5bSmaXwzE) | Creepy Nuts | Yofukashi no Uta Season 2 |
| [Mirai](https://youtu.be/CDltCz41WiA) | Kobukuro | Orange |
| [Mirai Connection](https://youtu.be/HlG8PNu1ttI) | ReaL | Pokemon |
| [Mirai no Hero-tachi e](https://youtu.be/HkWjFjaG1cY) | Syou Takeyaki | Kumichou Musume to Sewagakari |
| [Mirai no Hito e](https://youtu.be/kCR4Pz1j8tk) | TRUE | Gekijouban Violet Evergarden |
| [Mirai wa Bokura no Te no Naka](https://youtu.be/ru-r6ZZJzbg) | Kaiji with Red Bonchiris | Gyakkyou Burai Kaiji |
| [Miraikei Answer](https://youtu.be/WrlC6WbpjLg) | TRUSTRICK | Ore Monogatari!! |
| [Mirror](https://youtu.be/djTwko5rWck) | Rei Yasuda | Mahouka Koukou no Rettousei |
| [Misoji Misaki](https://youtu.be/4FZ3ff3jQ4Q) | Hiromi Konno | Lucky☆Star |
| [Mission! Ken・Kou・Dai・Ichi](https://youtu.be/GqCmiERw3Lw) | Kana Hanazawa, Tomoaki Maeno, Daisuke Ono, Kikuko Inoue | Hataraku Saibou |
| [misterioso](https://youtu.be/7tNK3BGbd1k) | Kalafina | Gekijouban Mahou Shoujo Madoka★Magica Shinpen: Hangyaku no Monogatari |
| [Mitsu no Yoake](https://youtu.be/6mj95GsaxaU) | Akino Arai | Ookami to Koushinryou II |
| [Mitsuba no Musubime](https://youtu.be/7bmu9TSIXNU) | yanaginagi | Nagi no Asukara |
| [Mixed Nuts](https://youtu.be/EZy_vHyFedw) | Official HIGE DANdism | Spy x Family |
| [Mizukagami no Sekai](https://youtu.be/QMHsBaevDfM) | Marina Horiuchi | Hataraku Maou-sama!! |
| [Modern Crusaders](https://youtu.be/F48mtaFOccg) | Enigma | JoJo no Kimyou na Bouken: Ougon no Kaze |
| [Modokashii Sekai no Ue de](https://youtu.be/rXc6PrKNc9w) | Yui Makino | NHK ni Youkoso! |
| [Moeagare](https://youtu.be/Wo5HQjRwVe0) | Kouhei Amasaki, Makoto Furukawa, Ai Kakuma, Takanori Ooyama, Ayaka Suwa | Kokoro ga Sakebitagatterun Da. |
| [Moeyo Giza Mimi Pichu!](https://youtu.be/jX7i3RQfDEU) | Shoko Nakagawa | Pokemon |
| [Momo-iro Typhoon](https://youtu.be/oNLpWzuFm10) | Luna Haruna | Yuragi-sou no Yuuna-san |
| [MONOCHROME](https://youtu.be/Ueawj0ST2jw) | suisoh | Bleach: Sennen Kessen-hen |
| [Mononoke in the Fiction](https://youtu.be/I3xLuSXNJT8) | Uso to Chameleon | Kyokou Suiri |
| [Monoqlo City](https://youtu.be/1n5kLqM8gz0) | ACE COLLECTION | Koi to Yobu ni wa Kimochi Warui |
| [MONSTER](https://youtu.be/ZLGJSArQDyI) | Eir Aoi | Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 4th Season: 2-nensei-hen 1-gakki |
| [MOON ON THE WATER](https://youtu.be/bnvWk0PUfYI) | Sowelu | BECK: Mongolian Chop Squad |
| [Moonlight Densetsu](https://youtu.be/obfP1lxjcXY) | DALI | Sailor Moon |
| [Moonlight Walk](https://youtu.be/Ie0-J4-CMk4) | Poppin'Party | Shinka no Mi: Shiranai Uchi ni Kachigumi Jinsei |
| [Moonwalk](https://youtu.be/chwkeZl5j04) | MONOBRIGHT | Gintama' |
| [MORE THAN LiKE](https://youtu.be/cOWgk37U_1A) | BiSH | Fairy Tail: Final Season |
| [more than words](https://youtu.be/-sZ3vZ0RiMk) | Hitsujibungaku | Jujutsu Kaisen |
| [more\<STRONGLY](https://youtu.be/ityCyrtAPck) | Maon Kurosaki | Tensei shitara Ken Deshita |
| [Mosaic Kakera](https://youtu.be/_tITiKEaclQ) | SunSet Swish | Code Geass: Hangyaku no Lelouch |
| [Moshimo](https://youtu.be/C8h7FhS_ZDA) | Daisuke | Naruto Shippuden |
| [MOTHER](https://youtu.be/PmFVz_dIIFc) | MUCC | Naruto Shippuuden |
| [Motherland](https://youtu.be/-juFhvsJTHM) | Crystal Kay | Hagane no Renkinjutsushi |
| [Motteke! Sailor Fuku](https://youtu.be/Gh_AMSkS6us) | Aya Hirano, Emiri Katou, Kaori Fukuhara, Aya Endo | Lucky☆Star |
| [MOVIN!!](https://youtu.be/ekv9JmJaeH8) | Takacha | Bleach |
| [Mr. Fixer](https://youtu.be/citH7jl6qmY) | Sou | Id: Invaded |
| [Mr. Raindrop](https://youtu.be/7E17eEfl77I) | amplified | Gintama |
| [Mu Shinpakusuu](https://youtu.be/2QVVO0LKWjo) | \[Alexandros\] | Aoashi |
| [Mubyuu no Hana](https://youtu.be/cfHQEmRPeNk) | Mia REGINA | Kawaikereba Hentai demo Suki ni Natte Kuremasu ka? |
| [Mugen](https://youtu.be/U4pM3yB9KtU) | MY FIRST STORY x HYDE | Demon Slayer |
| [Mujikaku no Tensai](https://youtu.be/a95nMYkvMGg) | Non Stop Rabbit | Tensei Kenja no Isekai Life: Daini no Shokugyou o Ete, Sekai Saikyou ni Narimashita |
| [Mukaikaze](https://youtu.be/sElC_Hu35_g) | YOHKO | Maoyuu Maou Yuusha |
| [MUKANJYO](https://youtu.be/jdb8fzY-oVA) | Survive Said The Prophet | Vinland Saga |
| [Muse ni Nacchau](https://youtu.be/tHmgcwuma_A) | Sweet Bullet | Seishun Buta Yarou wa Odekake Sister no Yume o Minai |
| [Mushoku Toumei](https://youtu.be/UdBMJVDnyX0) | Yutaro Yamashita | Code Geass: Hangyaku no Lelouch R2 |
| [Muteki](https://youtu.be/EWDIS_cU2qk) | Young Kee | Wind Breaker |
| [My ANSWER](https://youtu.be/oaLO9BwX4RE) | SEAMO | Naruto Shippuuden |
| [My Dearest](https://youtu.be/WmZQFfypvhg) | supercell | Guilty Crown |
| [My dream girls](https://youtu.be/sqfH-pkoPA0) | NACHERRY | Mahou Shoujo ni Akogarete |
| [My Factor](https://youtu.be/3gghdmhv6t8) | Kent Itou | Tsuki ga Michibiku Isekai Douchuu Dai Ni Maku |
| [MY GENERATION](https://youtu.be/MgJ9K7cPRKk) | THE WHO | Koe no Katachi |
| [My Hero](https://youtu.be/6bbMXyXms0c) | MAN WITH A MISSION | Inuyashiki Last Hero |
| [My Home Town](https://youtu.be/Bid4Eg0mo7U) | Sora Amamiya, Rie Takahashi, Ai Kayano | Kono Subarashii Sekai ni Shukufuku o!: Kurenai Densetsu |
| [My Nonfiction](https://youtu.be/kuEl3LL3CD0) | Makoto Furukawa & Konomi Kohara | Kaguya-sama wa Kokurasetai: Ultra Romantic |
| [My Pace](https://youtu.be/k_27-d1Tm1M) | SunSet Swish | Bleach |
| [My Pace de Ikimashou](https://youtu.be/P4QKFP_Zss8) | Nanamori Chu☆Goraku-bu | Yuru Yuri |
| [My Plan](https://youtu.be/WI952haDNJQ) | DURDN | Buddy Daddies |
| [My Secret](https://youtu.be/tOExDsDQm24) | Saaya Mizuno | Kaichou wa Maid-sama! |
| [My Song My Days](https://youtu.be/UUe6LK_Q-wM) | SOLIDEMO with Sakura men | Black Clover |
| [My Soul, Your Beats!](https://youtu.be/al6Z7Z_fN-k) | Lia | Angel Beats |
| [My Soul,Your Beats!](https://youtu.be/UDDC3FxQRy4) | LiSA | Angel Beats! |
| [My Treasure](https://youtu.be/QfRrvC7vLaU) | Minori Chihara | Date A Live II |
| [My will](https://youtu.be/NBfpKsOwk1c) | dream | InuYasha |
| [My World Down](https://youtu.be/QjLAuZDmtX0) | meister feat. Mark Gardener | BECK: Mongolian Chop Squad |
| [Mysterious Magic](https://youtu.be/muoh0HS1kd4) | Do As Infinity | Fairy Tail |

</details>

<details><summary><b>N</b> (94)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Nabe Bugyou](https://youtu.be/GkFqe3tZVpg) | Wednesday Campanella | Mairimashita! Iruma-kun |
| [Nadamesukashi Negotiation](https://youtu.be/8TqbkDpqtD4) | Kano to Uzaki-chan | Uzaki-chan wa Asobitai! |
| [Nagareboshi Kirari (Yuzu Version)](https://youtu.be/YFyKUQVEmfg) | Yuzu | Hunter x Hunter |
| [Nagareboshi Shooting Star](https://youtu.be/4bKeOjbXCaU) | HOME MADE KAZOKU | Naruto Shippuden |
| [Nageki no Tenshi](https://youtu.be/2ipO3y_SK90) | Kaori Nazuka | Amagami SS |
| [Nainai](https://youtu.be/vWx5QqR-Fqc) | ReoNa | Shadows House |
| [Naisho no Hanashi](https://youtu.be/qcIqeq83tO0) | ClariS | Nisemonogatari |
| [Nakama](https://youtu.be/pEgdgm0HhUs) | Good Coming | Gintama' |
| [Naked Dive](https://youtu.be/005gbsXmgvU) | SCREEN mode | Musaigen no Phantom World |
| [Nakushita Hibi ni Sayonara](https://youtu.be/fzhXjsrhuKs) | Suneohair | Sakamoto desu ga? |
| [Nakushita Kotoba](https://youtu.be/i6NPuCiFmWM) | No Regret Life | Naruto |
| [Namae no Nai Ao](https://youtu.be/pQpXtEptlwQ) | Kamisama, Boku wa Kizuite Shimatta | Eizouken ni wa Te o Dasu na! |
| [Namae no Nai Kaibutsu](https://youtu.be/oH25LwzUYTU) | EGOIST | Psycho-Pass |
| [Namae o Yobu yo](https://youtu.be/1gKrVT6z4Zk) | Luck Life | Bungo Stray Dogs |
| [Namaramenkoi Gal](https://youtu.be/LpS6SA74inQ) | Masayoshi Oishi | Dosanko Gal wa Namaramenkoi |
| [NAME](https://youtu.be/5-SBalhMAJA) | Tsuzuri | Suki na Ko ga Megane o Wasureta |
| [Name of Love](https://youtu.be/XV0R-5GxyyU) | cinema staff | Attack on Titan |
| [Nameless story](https://youtu.be/IufY4E3cuB0) | Takuma Terashima | That Time I Got Reincarnated as a Slime |
| [NAMELY](https://youtu.be/n15AM2q3ZIM) | UVERworld | Nanatsu no Taizai: Funnu no Shinpan |
| [Namida no Riyuu](https://youtu.be/bdoSuxFxRT4) | Minami Kuribayashi | School Days |
| [Namida wa Shitteiru](https://youtu.be/p-1dpwsmMZw) | Mayo Suzukaze | Rurouni Kenshin: Meiji Kenkaku Romantan |
| [Namikaze Satellite](https://youtu.be/nnAI30uSmb8) | Snowkel | Naruto |
| [Nana-iro Biyori](https://youtu.be/Oxr7lLsjH4g) | nano.RIPE | Non Non Biyori |
| [Nana-iro no Enogu de](https://youtu.be/SnL4s9jjbbs) | Nanaland | Tensei Kizoku no Isekai Boukenroku: Jichou o Shiranai Kamigami no Shito |
| [Nanairo Symphony](https://youtu.be/7mMx2vgRHrA) | Coalamode. | Your Lie in April |
| [Nanairo☆Namida](https://youtu.be/k4pTvIhgP2o) | Tomato n' Pine | Beelzebub |
| [Nandemonaiya](https://youtu.be/n89SKAymNfA) | RADWIMPS | Your Name |
| [Nandemonaiya (movie edit)](https://youtu.be/xAj3Ru5sOBI) | RADWIMPS | Kimi no Na wa. |
| [Nani ga Warui](https://youtu.be/BVvcQ4ge8Ow) | Kessoku Band | Bocchi the Rock! |
| [Naraku no Hana](https://youtu.be/3Ak5en4eHgw) | Eiko Shimamiya | Higurashi no Naku Koro ni Kai |
| [Natsu no Hana](https://youtu.be/9tmcOccV4KI) | JUJU | Mononoke |
| [Natsu Yuuzora](https://youtu.be/mjmxrKoUq_g) | Kousuke Atari | Natsume Yuujinchou |
| [Natsumatsuri](https://youtu.be/K3cb3SLBdsM) | Whiteberry | ReLIFE |
| [Natsumeku Sakamichi](https://youtu.be/9KPfMTJ1yuc) | Daisuke | Pokemon |
| [Natsuyume Noisy](https://youtu.be/symoNlVe_no) | Asaka | Summertime Render |
| [Naughty Love](https://youtu.be/ne56W3ql4b0) | Megami-ryousei | Megami-ryou no Ryoubo-kun |
| [NAVIGATOR](https://youtu.be/-oIJTSh-cm0) | SixTONES | Fugou Keiji Balance: Unlimited |
| [Nekojarashi](https://youtu.be/x-37TLZcqbQ) | 7co | Seihantai na Kimi to Boku |
| [Nemophila](https://youtu.be/btZuFGBE-0Q) | Coalamode. | Ore dake Haireru Kakushi Dungeon |
| [Nemure](https://youtu.be/5A6CClKu7QQ) | Creepy Nuts | Yofukashi no Uta Season 2 |
| [Nemureru Honnou](https://youtu.be/xhSgrAEqd8k) | YURiKA | Beastars |
| [Nero](https://youtu.be/wjlIt2r8T6Y) | Sou | Dead Mount Death Play |
| [Nete mo Samete mo](https://youtu.be/1I97KBnFNmk) | Polkadot Stingray | Pokemon |
| [Netsujou no Spectrum](https://youtu.be/cU22947XIYo) | Ikimonogakari | The Seven Deadly Sins |
| [Never Change](https://youtu.be/5XFBRikGwqw) | SHUN feat.Lyu:Lyu | Naruto Shippuuden |
| [Never ever](https://youtu.be/_S5oxzbpq0g) | TOKYO GIRLS' STYLE | Fairy Tail |
| [Never Fear](https://youtu.be/MsKNLPqNO-4) | Mao Abe | Ningen Fushin no Boukensha-tachi ga Sekai o Sukuu You desu |
| [NEVER SAY NEVER](https://youtu.be/Ay_XJu2-dus) | THREE LIGHTS DOWN KINGS | Durarara!!×2 Shou |
| [NEVER-END TALE](https://youtu.be/dhOw6itGVk4) | Tatsuyuki Kobayashi & Konomi Suzuki | Fairy Tail |
| [NEW](https://youtu.be/z9MJyGS-g_4) | Haruka Tojo | Maou-sama, Retry! |
| [New Genesis](https://youtu.be/ViOzYSYWCMM) | Ado | One Piece |
| [New Page](https://youtu.be/uy32xz1cr8Y) | INTERSECTION | Black Clover |
| [New story](https://youtu.be/nWlu39yFfZ4) | Marika Kohno | Seirei Gensouki |
| [New Stranger](https://youtu.be/iUu6aFQmpnQ) | sora tob sakana | High Score Girl |
| [NEWLOOK](https://youtu.be/DZU7lqxL1as) | Mashiro Ayano | Re:Creators |
| [newsong](https://youtu.be/R9gz7uxEL4Q) | tacica | Naruto Shippuuden |
| [Nichiyoubi no Himitsu](https://youtu.be/SWrmMYTeDGo) | HoneyWorks meets CHiCO & sana | Zutto Mae kara Suki Deshita. Kokuhaku Jikkou Iinkai |
| [NIGHT DANCER](https://youtu.be/0t0HtFYjcU8) | imase | Super no Ura de Yani Suu Futari |
| [Night SURFING](https://youtu.be/cTZ_cWgSRjY) | (K)NoW\_NAME:Ayaka Tachibana | Dorohedoro |
| [Niji](https://youtu.be/zPtyAzve2Dc) | Shinku Horou | Naruto Shippuuden |
| [Niji ga Kakaru made no Hanashi](https://youtu.be/eM7tcHKy0t0) | Yui Horie | Senpai ga Uzai Kouhai no Hanashi |
| [Niji no Kanata ni](https://youtu.be/GICwp59Hags) | ReoNa | Sword Art Online: Alicization |
| [Niji no Oto](https://youtu.be/us70EBXslAM) | Eir Aoi | Sword Art Online: Extra Edition |
| [Niji no Sora](https://youtu.be/xBu_neI52NU) | FLOW | Naruto Shippuuden |
| [ninelie](https://youtu.be/tGfnuK8EWsE) | Aimer with chelly (EGOIST) | Koutetsujou no Kabaneri |
| [Ningyo Hime](https://youtu.be/qgsq850GzbI) | Rie Tanaka | Chobits |
| [Nirvana](https://youtu.be/x2i6DxmnR-c) | MUCC | Inu × Boku SS |
| [Nirvana](https://youtu.be/sUaoCdvwigk) | Tia | Noragami Aragoto |
| [Nisen-nen... Moshiku wa... Niman-nen Go no Kimi e...](https://youtu.be/Dl2mFdZN6M0) | Linked Horizon | Shingeki no Kyojin: The Final Season - Kanketsu-hen |
| [Niwaka Ame ni mo Makezu](https://youtu.be/WvW5NoMB0tE) | NICO Touches the Walls | Naruto Shippuuden |
| [No Boy No Cry](https://youtu.be/Ssw44LPpEmE) | STANCE PUNKS | Naruto |
| [No buts!](https://youtu.be/6HoJMAxu6t4) | Mami Kawada | Toaru Majutsu no Index II |
| [No Continue](https://youtu.be/p6oCpRbpozg) | Akari Kito | Deatte 5-byou de Battle |
| [No Man's Dawn](https://youtu.be/cHJSeMDTk7I) | Mayu Maeshima | Overlord IV |
| [no man's world](https://youtu.be/85lz1dqGKOA) | otoha | Dr. Stone: Science Future |
| [No More Time Machine](https://youtu.be/LvKSkwk4DoA) | LiSA | Sword Art Online II |
| [No pain, No game](https://youtu.be/H--aFiuOV4g) | nano | Btooom! |
| [No! No! Satisfaction!](https://youtu.be/xPxvEsXTJhQ) | DA PUMP | Mairimashita! Iruma-kun |
| [NO-LIMIT](https://youtu.be/Fs98ox_yQD4) | Osaka☆Syunkasyuto | Fairy Tail: Final Season |
| [No.1](https://youtu.be/rC6wtnFDygQ) | DISH// | My Hero Academia |
| [No.6](https://youtu.be/u0xYNBJDuA0) | Miku Ito | Sentouin, Hakenshimasu! |
| [No.7](https://youtu.be/f7lVJTyXh8A) | Jibaku Shounen Band | Jibaku Shounen Hanako-kun |
| [Nobody](https://youtu.be/OvGYSfMJf40) | OneRepublic | Kaiju No. 8 |
| [Nocturne](https://youtu.be/jmFs-Xdkps8) | Ayumi Mano | Shinigami Bocchan to Kuro Maid |
| [Nomic](https://youtu.be/xV6ANNcW8a0) | ACCAMER | Akuyaku Reijou nanode Last Boss o Katte Mimashita |
| [Non Fantasy](https://youtu.be/gkh3iVT3lKU) | LIP×LIP | Itsudatte Bokura no Koi wa 10 cm Datta. |
| [Northern Lights](https://youtu.be/WxqUnRaVisw) | HOW MERRY MARRY | Soul Eater |
| [Nostalgic Rainfall](https://youtu.be/9hECSMmjfzA) | CHiCO with HoneyWorks | Koi wa Ameagari no You ni |
| [Not Afraid](https://youtu.be/RH3qySD0pjM) | Alisa | Carole & Tuesday |
| [Nounai](https://youtu.be/Ab7pXQBm7w4) | Lenny code fiction | Enen no Shouboutai |
| [Now Loading!!!!](https://youtu.be/GcxGo0XXMgA) | fourfolium | New Game! |
| [NOX LUX](https://youtu.be/3HVpe6GMC_0) | MYTH & ROID | Re:Zero kara Hajimeru Isekai Seikatsu |
| [Number One - Bankai](https://youtu.be/7JEjQG4-tpU) | Shiro SAGISU featuring Hazel Fernandes | Bleach: Sennen Kessen-hen |
| [Numbness like a ginger](https://youtu.be/MPARAPubd9g) | UNISON SQUARE GARDEN | Blue Lock |

</details>

<details><summary><b>O</b> (65)</summary>

| Song | Artist | Anime |
|---|---|---|
| [O2](https://youtu.be/ZFCjEazt7S8) | ORANGE RANGE | Code Geass |
| [oath sign](https://youtu.be/mUDhgvxYXGc) | LiSA | Fate Zero |
| [oblivious](https://youtu.be/UI8Iy7kmRxo) | Kalafina | The Garden of Sinners |
| [Odd Future](https://youtu.be/dOVWGxU5YsU) | UVERworld | My Hero Academia |
| [ODD NUMBER](https://youtu.be/w7GgAvVy6-M) | Yoshino | Hitoribocchi no Isekai Kouryaku |
| [ODDTAXI](https://youtu.be/_pxsIRHq-M0) | Skirt to PUNPEE | Odd Taxi |
| [Odore! Kyuukyoku Tetsugaku](https://youtu.be/myWZc16YDfU) | Sumire Uesaka | Aho-Girl |
| [Oh,Love&Peace!](https://youtu.be/JC9utUW3S-s) | μ's | Love Live! School Idol Project |
| [Oikaze Travelers](https://youtu.be/EMV3URec_FA) | FranChouChou | Zombie Land Saga Revenge |
| [Okaa-san no Uta](https://youtu.be/Yn62y_grvPc) | Ann Sally | Ookami Kodomo no Ame to Yuki |
| [Omae Dattanda](https://youtu.be/CcmG4pTE1Wo) | Kishidan | Naruto Shippuuden |
| [OMEGA](https://youtu.be/Ifw2ccAFTvM) | STEREO DIVE FOUNDATION | Yuukoku no Moriarty |
| [Omoide Shiritori](https://youtu.be/iUHA-G_1rC8) | DIALOGUE+ | Hige o Soru. Soshite Joshikousei o Hirou. |
| [Omokage Warp](https://youtu.be/byfzJFossuo) | nano.RIPE | Hanasaku Iroha |
| [On the Frontline](https://youtu.be/HOiG8xfhadI) | HITORIE | Mushoku Tensei II: Isekai Ittara Honki Dasu |
| [ONE](https://youtu.be/NM06YTTNbZI) | Crystal Kay | Pokemon |
| [One](https://youtu.be/XSDpRWg1xp4) | Snow Man | Blue Lock vs. U-20 Japan |
| [One Day](https://youtu.be/NoV8XEOjmTM) | SPYAIR | Haikyuu!!: To the Top |
| [One day](https://youtu.be/-hd3xTneN2w) | THE ROOTLESS | One Piece |
| [One In A Billion](https://youtu.be/G_g8fW99NTA) | Wake Up, May'n! | Isekai Shokudou |
| [One Last Kiss](https://youtu.be/GYeOVn0PhSk) | Hikaru Utada | Evangelion |
| [One Light](https://youtu.be/JQslllt_428) | Kalafina | Arslan Senki |
| [One more time, One more chance](https://youtu.be/GgDLuuiKVPs) | Masayoshi Yamazaki | Byousoku 5 Centimeter |
| [ONE NIGHT STAR](https://youtu.be/6ISHWLTzKQU) | the ARROWS | Katekyou Hitman Reborn! |
| [One Reason](https://youtu.be/n9XNZ6eS4-A) | DWB feat. fade | Deadman Wonderland |
| [One Room Sugar Life](https://youtu.be/6UGho1UN8J4) | Akari Nanao | Happy Sugar Life |
| [One Step Closer](https://youtu.be/IYpwAaI8IVk) | INTERSECTION | Fruits Basket |
| [only my railgun](https://youtu.be/RPqLIZw3M98) | fripSide | Toaru Kagaku no Railgun |
| [Only One Story](https://youtu.be/uNoR45UFooE) | ZEROBASEONE | Pokemon |
| [Only you ~Kimi to no Kizuna~](https://youtu.be/Uh1W-lKMwks) | Lc5 | Beelzebub |
| [Ookami Heart](https://youtu.be/4cHM_Ytaf6E) | ORESAMA | Ookami Shoujo to Kuro Ouji |
| [Orange](https://youtu.be/O48gok_FLCg) | 7!! | Your Lie in April |
| [Orange](https://youtu.be/1fqRTXU6x_8) | Lil'B | Bleach |
| [Orange](https://youtu.be/s2bECQLBPdg) | Rie Kugimiya | Toradora |
| [Orange](https://youtu.be/fXTrlx2oByk) | SPYAIR | Haikyu |
| [Orange (Acoustic Ver.)](https://youtu.be/l_k0hbfCIkU) | 7!! | Shigatsu wa Kimi no Uso |
| [Orarion](https://youtu.be/nGqN5JUg14E) | yanaginagi | Owari no Seraph: Nagoya Kessen-hen |
| [Ore no Wasuremono](https://youtu.be/7bd-dJ1fxTk) | Minoru Shiraishi | Lucky☆Star |
| [Original.](https://youtu.be/9SHa6SIMGfo) | TrySail | Demi-chan wa Kataritai |
| [orion](https://youtu.be/evsLwBbWrvk) | Kenshi Yonezu | 3-gatsu no Lion |
| [Os-Uchuujin](https://youtu.be/RbVHTZ6nBWk) | Erio o Kamattechan | Denpa Onna to Seishun Otoko |
| [Oshiete A to Z](https://youtu.be/lU0ZkrqIHhM) | Yukari Tamura | B-gata H-kei |
| [Osorezan Revoir](https://youtu.be/ZoeZ35YQdG8) | Megumi Hayashibara | Shaman King |
| [Oteage Psychics](https://youtu.be/0N7UhOgrsvY) | Shiggy Jr. | Saiki Kusuo no Psi-nan |
| [Other Side](https://youtu.be/15FKY0uXro0) | MIYAVI | Id: Invaded |
| [Otome no Route wa Hitotsu ja Nai!](https://youtu.be/zJreF6c_0qE) | angela | Otome Game no Hametsu Flag shika Nai Akuyaku Reijou ni Tensei Shiteshimatta... |
| [Otome Note](https://youtu.be/aFNGzwsseB4) | Sweet Bullet | Seishun Buta Yarou wa Odekake Sister no Yume o Minai |
| [Otome-domo yo.](https://youtu.be/WNDQ00V-Mow) | CHiCO with HoneyWorks | Araburu Kisetsu no Otome-domo yo. |
| [Otomodachi Film](https://youtu.be/2eKcgyBLPqE) | Masayoshi Oishi | Tada-kun wa Koi o Shinai |
| [オトノケ - Otonoke](https://youtu.be/W0dsUNS4RT8) | Creepy Nuts | Dandadan |
| [Ototoi Oide](https://youtu.be/cVu2MX6eDJE) | Hanae | Kamisama Hajimemashita◎ |
| [Ouchi ni Kaeritai](https://youtu.be/wQEmu8S1sDE) | Sora Amamiya, Rie Takahashi, Ai Kayano | Kono Subarashii Sekai ni Shukufuku o! 2 |
| [Out of Control](https://youtu.be/rqsHvAq4R40) | Nothing's Carved In Stone | Psycho-Pass |
| [~Outgrow~](https://youtu.be/4uyCrzv1I-M) | Gero | Tokyo Ravens |
| [OVER](https://youtu.be/L32etY24ros) | Little Glee Monster | Boruto: Naruto Next Generations |
| [OveR](https://youtu.be/K7MEVWku24A) | Miyu Tomita | Date A Live IV |
| [over and over](https://youtu.be/tmJibXSG4_U) | yanaginagi | Just Because! |
| [Over Soul](https://youtu.be/G85XxnQyI0A) | Megumi Hayashibara | Shaman King |
| [OVER THE TOP](https://youtu.be/BuTz_PPMFj0) | Hiroshi Kitadani | One Piece |
| [Overfly](https://youtu.be/Wm85WWsyOo0) | Luna Haruna | Sword Art Online |
| [OVERLAP](https://youtu.be/bk239XQ6MJQ) | Kimeru | Yu☆Gi☆Oh! Duel Monsters |
| [OVERNIGHT](https://youtu.be/aNNZmYc37kg) | THE ORAL CIGARETTES | Tougen Anki |
| [Owaranai Uta](https://youtu.be/F89kXoFxWTk) | Yuka Iguchi | Toaru Majutsu no Index III |
| [Owarinai Yume](https://youtu.be/eWK4PcaN62A) | Nanase Aikawa | InuYasha |
| [Oz.](https://youtu.be/rjJiMEx_4QA) | yama | Ousama Ranking |

</details>

<details><summary><b>P</b> (82)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Page for Tomorrow](https://youtu.be/eVwTRSgA--w) | NOW ON AIR | Seijo no Maryoku wa Bannou desu |
| [PAINT](https://youtu.be/mkVyQpmDYG8) | I Don't Like Mondays. | One Piece |
| [PAiNT it BLACK](https://youtu.be/GDktypsVf9Y) | BiSH | Black Clover |
| [PANTA RHEI](https://youtu.be/Zt1OGsPMtp8) | MYTH & ROID | Isekai Cheat Magician |
| [Papapa](https://youtu.be/d54zeL3vFgM) | Shuka Saitou | Ore o Suki nano wa Omae dake ka yo |
| [Papepipu♪ Papipepu♪ Papepipupo♪](https://youtu.be/B4bhJPyHgjk) | Nozomi Sasaki | Beelzebub |
| [Paper Bouquet](https://youtu.be/A0aXWSCbik8) | Mili | Shokei Shoujo no Virgin Road |
| [PAPERMOON](https://youtu.be/UCSUreTFd1s) | Tommy heavenly6 | Soul Eater |
| [Parade](https://youtu.be/T30prABNlVM) | CHABA | Naruto |
| [Paradigm](https://youtu.be/pYBTzbnYFcc) | eufonius | Kokoro Connect |
| [Paradise](https://youtu.be/8rsBvo0R_yQ) | Fujifabric | Dr. Stone |
| [Paradise](https://youtu.be/2LaFx6KywVQ) | Rude-α | SK∞ |
| [Paradisus-Paradoxum](https://youtu.be/9amPGYrVxFA) | MYTH & ROID | Re Zero |
| [PARADOX](https://youtu.be/5NHrLGlKMnA) | Sora Amamiya | Rikei ga Koi ni Ochita node Shoumei Shitemita. |
| [Paradox](https://youtu.be/oSgGnmh4sQo) | Survive Said The Prophet | Vinland Saga Season 2 |
| [Paraglider](https://youtu.be/m8d4T8QKrDs) | Kaori Ishihara | Yumemiru Danshi wa Genjitsushugisha |
| [Parallel Hearts](https://youtu.be/o3v3gIEWA68) | FictionJunction | Pandora Hearts |
| [Paranoid Android](https://youtu.be/DExBeFCx3mQ) | RADIOHEAD | Ergo Proxy |
| [Party!!](https://youtu.be/lB_dmG4DsgM) | Ryokuoushoku Shakai | Dungeon Meshi |
| [\*\*\* Passionate](https://youtu.be/o0opf_fMs_s) | Iori Nomizu | Kore wa Zombie desu ka? of the Dead |
| [Peace Sign](https://youtu.be/EJAEzPwcQPs) | Kenshi Yonezu | My Hero Academia |
| [PEACEKEEPER](https://youtu.be/X7M8WjlKBkE) | STEREO DIVE FOUNDATION | Tensei shitara Slime Datta Ken |
| [Perfect HERO](https://youtu.be/eZdnlkdidVw) | Tom-H@ck featuring Masayoshi Oishi | Diamond no Ace |
| [Perfect World](https://youtu.be/TBEIHpXa4Cc) | ROCKY CHACK | Ookami to Koushinryou II |
| [Perfect-area complete!](https://youtu.be/pdCm6dqLchg) | Natsuko Aso | Baka to Test to Shoukanjuu |
| [Period](https://youtu.be/5pygtYG9CL0) | CHEMISTRY | Fullmetal Alchemist Brotherhood |
| [Petals](https://youtu.be/q5VmEP5-n4o) | Miho Okasaki | Jahy-sama wa Kujikenai! |
| [Phantom Joke](https://youtu.be/TM2RHzXONCI) | UNISON SQUARE GARDEN | Fate/Grand Order: Zettai Majuu Sensen Babylonia |
| [PHOENIX](https://youtu.be/uLI89gp8bk0) | BURNOUT SYNDROMES | Haikyu |
| [PIECES OF A DREAM](https://youtu.be/HFPbBokCeMU) | CHEMISTRY | ReLIFE |
| [Pierce](https://youtu.be/enrhtQ0GHgw) | EMPiRE | Fairy Tail: Final Season |
| [Pikkaan!](https://youtu.be/KAGp6ZwbhtM) | Giga & TeddyLoid | Pokemon |
| [PINK BLOOD](https://youtu.be/y9h6S5v4kQw) | Hikaru Utada | Fumetsu no Anata e |
| [Pinky Hook](https://youtu.be/E_vA4suRt90) | Momo Asakura | Kanojo mo Kanojo |
| [Pinky Jones](https://youtu.be/0pmsvwgR_MA) | Momoiro Clover | Yosuga no Sora |
| [Pino to Amélie](https://youtu.be/5M4ltVrNdTI) | Huwie Ishizaki | Naruto Shippuuden |
| [Pinocchio](https://youtu.be/A88HgHitla4) | OreSkaBand | Naruto |
| [Place to Try](https://youtu.be/gxZjm6tdowU) | TOTALFAT | Naruto Shippuuden |
| [PLANETES](https://youtu.be/t297hoHD_Qg) | Hitomi | Planetes |
| [Plastic Smile](https://youtu.be/8VWqzFpnAGQ) | Kaori Ishihara | Hige o Soru. Soshite Joshikousei o Hirou. |
| [Platinum](https://youtu.be/AzPWGoHvJsM) | Maaya Sakamoto | Cardcaptor Sakura |
| [Play the world](https://youtu.be/x6v7Di4QkfU) | Rico Sasaki | Itai no wa Iya nanode Bougyoryoku ni Kyokufuri Shitai to Omoimasu. |
| [Please, please!](https://youtu.be/zGY0ldsYVqc) | Ayaka Ohashi | Masamune-kun no Revenge R |
| [Please, Take on me♡](https://youtu.be/8Z-P8o4D5yo) | ZAQ | Eiga Chuunibyou demo Koi ga Shitai!: Take On Me |
| [Pleasure](https://youtu.be/FnTrR-V47CQ) | WARPs UP | Fruits Basket The Final |
| [PLEDGE](https://youtu.be/JtRMmDoLA7c) | ASCA | Grancrest Senki |
| [Plunderer](https://youtu.be/cBazOlSSNlA) | Miku Ito | Plunderer |
| [Pocket ni Fantasy](https://youtu.be/wAC_J_EqIpE) | Sachi & Juri | Pokemon |
| [Pokémon Theme](https://youtu.be/JuYeHPFR3f0) | Jason Paige | Pokemon |
| [Poker Face](https://youtu.be/g71N5ViefSQ) | amyuri | Meitantei Conan |
| [Polaris](https://youtu.be/fMU6nclDzNs) | BLUE ENCOUNT | My Hero Academia |
| [Polaris](https://youtu.be/b8j8uCFdzHg) | HITORIE | Boruto: Naruto Next Generations |
| [Polly Jean](https://youtu.be/JN4aleFWctQ) | Nai Br.XX&Celeina Ann | Carole & Tuesday |
| [POP TEAM EPIC](https://youtu.be/TXT85RtQ6cU) | Sumire Uesaka | Poputepipikku |
| [Poppin Jump♪](https://youtu.be/iFb_bgCEUI4) | Chimame-tai | Gochuumon wa Usagi desu ka? |
| [POPPY PAPPY DAY](https://youtu.be/aedhWu5aNZ4) | Hiromi Igarashi & Rei Matsuzaki | Poputepipikku |
| [POPPY PAPPY DAY](https://youtu.be/f59lkmVNoPA) | Kenji Akabane & Shunsuke Takeuchi | Poputepipikku |
| [POPPY PAPPY DAY](https://youtu.be/bwwADh4cP50) | Toshiki Masuda & Wataru Hatano | Poputepipikku |
| [POPPY PAPPY DAY (Route66 Mix)](https://youtu.be/htE3IeG3ml8) | Yui Makino & Yui Watanabe | Poputepipikku |
| [Pose](https://youtu.be/5z_wSRnTT1E) | Taiiku Okazaki | Pokemon |
| [Post ni Koe wo Nageirete](https://youtu.be/gWR_xsOvv_s) | YUKI | Pokemon |
| [power of the dream](https://youtu.be/WeNfI9Giqk0) | lol | Fairy Tail: Final Season |
| [Pray](https://youtu.be/q6rj0VSGHwg) | Tommy heavenly6 | Gintama |
| [Prayer](https://youtu.be/io4uwSu4WAE) | Who-ya Extended | Hametsu no Oukoku |
| [Pre-Parade](https://youtu.be/ylPEBnmRRxQ) | Rie Kugimiya | Toradora |
| [Pre-romance](https://youtu.be/6C_N8Q1KwRQ) | eill | Natsu e no Tunnel, Sayonara no Deguchi |
| [Presence](https://youtu.be/GZMq2HPHoj4) | Superfly | Aoashi |
| [Preview](https://youtu.be/4aFDHcgdMyE) | Aya Uchida | Tensei Kizoku no Isekai Boukenroku: Jichou o Shiranai Kamigami no Shito |
| [Pride Kakumei](https://youtu.be/NLVVF2Op9Zc) | CHiCO with HoneyWorks | Gintama° |
| [Pride of Tomorrow](https://youtu.be/cFXFT4bs7KI) | JUNE | D.Gray-man |
| [Princess Moon](https://youtu.be/-F3Lf0fdBBc) | Ushio Hashimoto feat. Apple Pie | Bishoujo Senshi Sailor Moon |
| [Prism](https://youtu.be/FvdL0XQrlzk) | AmPm feat. Miyuna | Fruits Basket 2nd Season |
| [Prism Sympathy](https://youtu.be/UinfsTMOGW0) | StylipS | Fate/kaleid liner Prisma☆Illya |
| [Prologue](https://youtu.be/bT974CX2cOs) | JO1 | Boruto: Naruto Next Generations |
| [PROVANT](https://youtu.be/gGEO2mQXmto) | SawanoHiroyuki\[nZk\]:Jean-Ken Johnny & TAKUMA | Fate/strange Fake |
| [Prover](https://youtu.be/_5UcnQueFaE) | milet | Fate/Grand Order: Zettai Majuu Sensen Babylonia |
| [PSI-missing](https://youtu.be/2E9zyUKR9JI) | Mami Kawada | Toaru Majutsu no Index |
| [PUNKS](https://youtu.be/fCwLp6PyolI) | CHAMELEON LIME WHOOPIEPIE | One Piece |
| [Punky Funky Love](https://youtu.be/dGQQlnUs3xM) | GRANRODEO | Kuroko no Basuke |
| [Pure](https://youtu.be/tI9T0uGx4kI) | PAS TASTA feat. Eriko Hashimoto | Seihantai na Kimi to Boku |
| [Puzzle](https://youtu.be/Vn2AGYiLrXY) | ROUND TABLE featuring Nino | NHK ni Youkoso! |
| [Pyramid Daigyakuten](https://youtu.be/xjy5YkTkNHs) | Spira Spica | Ore dake Haireru Kakushi Dungeon |

</details>

<details><summary><b>Q</b> (4)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Q&A Recital!](https://youtu.be/hUx0dhWAj-U) | Haruka Tomatsu | Tonari no Kaibutsu-kun |
| [Q-vism](https://youtu.be/fXcvJM18LM4) | Who-ya Extended | Psycho-Pass 3 |
| [QUEEN](https://youtu.be/1r75nGkUA_A) | LiSA | Shangri-La Frontier: Kusoge Hunter, Kamige ni Idoman to su |
| [QUESTION](https://youtu.be/QM63PzQB7dM) | 3-nen E-gumi Utatan | Ansatsu Kyoushitsu Final Season |

</details>

<details><summary><b>R</b> (123)</summary>

| Song | Artist | Anime |
|---|---|---|
| [R.P.G. ~Rockin' Playing Game](https://youtu.be/RH-DLYzG2lo) | SuG | Fairy Tail |
| [Radiant](https://youtu.be/cMEexfyOwtQ) | Polkadot Stingray | Radiant |
| [Rage on](https://youtu.be/phnPPJe00nk) | OLDCODEX | Free! |
| [Rage your dream](https://youtu.be/ECwKc39xj5k) | m.o.v.e | Initial D |
| [Rain](https://youtu.be/kKYoH7O1Kdg) | Motohiro Hata | Kotonoha no Niwa |
| [Rain](https://youtu.be/ODk1GyYsDv4) | SID | Fullmetal Alchemist Brotherhood |
| [Rain or Shine](https://youtu.be/yDz-blw653I) | ELISA | 91 Days |
| [Rainy veil](https://youtu.be/2eWQcSgdLkg) | yanaginagi | Grisaia no Kajitsu |
| [Raion](https://youtu.be/4Fy6neJmX9s) | Jinn | Blood+ |
| [Raise](https://youtu.be/h_y6ajj4BuY) | Chilli Beans. | One Piece |
| [Raise](https://youtu.be/bYk6jmMkRaE) | Yui Ogura | Campione! Matsurowanu Kamigami to Kamigoroshi no Maou |
| [Raise your flag](https://youtu.be/h8MB492MXgE) | MAN WITH A MISSION | Kidou Senshi Gundam: Tekketsu no Orphans |
| [Raison d'être](https://youtu.be/T2H2nhPneJA) | Rie Tanaka | Chobits |
| [Rakuen](https://youtu.be/pdiun8klAck) | CAVE | Yu☆Gi☆Oh! Duel Monsters |
| [Rakuen no Kimi](https://youtu.be/mEejHML14HQ) | österreich | Tokyo Ghoul:re |
| [Rakuen no Tsubasa](https://youtu.be/qYRt3ntQnVs) | Maon Kurosaki | Grisaia no Kajitsu |
| [Rakugaki Page](https://youtu.be/KGZHMLtcQ1U) | Kankaku Piero | Black Clover |
| [Rally Go Round](https://youtu.be/n9e9AcM4fj0) | LiSA | Nisekoi: |
| [Ranbu no Melody](https://youtu.be/MSG4p7rMyn4) | SID | Bleach |
| [Rapture](https://youtu.be/M52Qi97h4kA) | Panorama Panama Town | Juuni Taisen |
| [Rasen -Acoustic Ver.-](https://youtu.be/CTdGQIeWQM0) | 9Lana | Bleach: Sennen Kessen-hen |
| [Ray of Emotion](https://youtu.be/obP86ik2Y7A) | TAO | Tempal: Item no Chikara |
| [RAY OF LIGHT](https://youtu.be/WAPxG8CFuO4) | Shoko Nakagawa | Hagane no Renkinjutsushi: Brotherhood |
| [Re Re](https://youtu.be/_v_Voe5KD1M) | ASIAN KUNG-FU GENERATION | Erased |
| [Re:Call](https://youtu.be/enahAQ1Tx1M) | i☆Ris | Sousei no Onmyouji |
| [Re:Hatsukoi no Ehon](https://youtu.be/NnvtqapOu6g) | HoneyWorks feat. Aki Toyosaki | Itsudatte Bokura no Koi wa 10 cm Datta. |
| [Re:member](https://youtu.be/0FRnEHwZroM) | FLOW | Naruto |
| [Re:pray](https://youtu.be/JGJSdgX1DtU) | Aimer | Bleach |
| [Ready](https://youtu.be/sV_5rLEcp_I) | UraShimaSakataSen | Akudama Drive |
| [Ready Go](https://youtu.be/zfJgkr6Kmeo) | ME:I | Pokemon |
| [Ready Steady Go](https://youtu.be/8gE7LxbxvZY) | L'Arc-en-Ciel | Fullmetal Alchemist |
| [Real Force](https://youtu.be/kVUDqLjq55c) | ELISA | Toaru Kagaku no Railgun |
| [REAL-EYES](https://youtu.be/Qbbx3iOvNVw) | Inori Minase | Genjitsu Shugi Yuusha no Oukoku Saikenki |
| [realitYhurts.](https://youtu.be/oaZdwO4A6zE) | CVLTE | Shangri-La Frontier: Kusoge Hunter, Kamige ni Idoman to su |
| [Realize](https://youtu.be/67LVBH1dv5k) | Konomi Suzuki | Re Zero |
| [REALOVE:REALIFE](https://youtu.be/jex2LJOMwOQ) | Sphere | Ichiban Ushiro no Daimaou |
| [Reason](https://youtu.be/J0Qw8kLdgEU) | Fonogenico | xxxHOLiC |
| [REASON](https://youtu.be/1eJ64vfCWdY) | Yuzu | Hunter x Hunter |
| [Reason Living](https://youtu.be/fi5FbYp_9wM) | SCREEN mode | Bungo Stray Dogs |
| [Reason why XXX](https://youtu.be/T7XC9jFl-Fk) | Sayaka Sasaki | Dakara Boku wa, H ga Dekinai. |
| [ReawakeR](https://youtu.be/o4rpy5gaUJw) | LiSA feat. Felix | Solo Leveling |
| [Reboot](https://youtu.be/2udAUagkcDs) | Airi Miyakawa | Meitantei Conan |
| [Recall THE END](https://youtu.be/2bAPoOT0kNI) | TRUSTRICK | Danganronpa 3: The End of Kibougamine Gakuen - Mirai-hen |
| [Recollect](https://youtu.be/UnhtcRJVLlo) | Konomi Suzuki feat. Ashnikko | Re:Zero kara Hajimeru Isekai Seikatsu |
| [RECONNECTION](https://youtu.be/BQKWbeoy5CY) | angela | Saikyou Onmyouji no Isekai Tenseiki |
| [RED](https://youtu.be/4-wbmzQUsZc) | Survive Said The Prophet | Banana Fish |
| [Red fraction](https://youtu.be/McVHrQVIhbA) | MELL | Black Lagoon |
| [Red Swan](https://youtu.be/oYQmw6axrdQ) | YOSHIKI feat. HYDE | Attack on Titan |
| [REDLINE DAY](https://youtu.be/1VG5rb96nXk) | James Shimoji feat.Rob Laufer | Redline |
| [Redo](https://youtu.be/zDzCHBlNAAM) | Konomi Suzuki | Re Zero |
| [Ref:rain](https://youtu.be/XF1Cblkt3Ic) | Aimer | Koi wa Ameagari no You ni |
| [Refrain Boy](https://youtu.be/GIwaPalu9dI) | ALL OFF | Mob Psycho 100 |
| [Regeneration](https://youtu.be/L1UGpsQ1_6U) | Sora Amamiya | Nanatsu no Taizai: Kamigami no Gekirin |
| [regret](https://youtu.be/Fks_AF-rPkU) | Mai Hoshimura | D.Gray-man |
| [Reimei](https://youtu.be/fJqjPyHKsZI) | Sayuri×MY FIRST STORY | Golden Kamuy |
| [Reimei](https://youtu.be/h6nOxxbTZUw) | TRUE | Tensei shitara Slime Datta Ken |
| [Reincarnate](https://youtu.be/eWYRcLLDDzY) | Takuma Terashima | Tensei shitara Slime Datta Ken |
| [reincarnation](https://youtu.be/4EhGP8F2HVU) | ChouCho | Shijou Saikyou no Daimaou, Murabito A ni Tensei Suru |
| [Remember](https://youtu.be/9x19_Pjgcvc) | Saori Hayami | Chou Kaguya-hime! |
| [Remembrance](https://youtu.be/k-7tg5ek5Io) | MYTH & ROID | Gekijouban Youjo Senki |
| [Renacer Serenade](https://youtu.be/0d2rhw8kZso) | Momoiro Clover Z | Tensei shitara Slime Datta Ken |
| [Renai Milli Film](https://youtu.be/quP9xhJ774I) | halca | Kanojo, Okarishimasu |
| [Renegade](https://youtu.be/mc5epckyC5k) | STEREO DIVE FOUNDATION | Gangsta. |
| [Replica](https://youtu.be/cYtGrOJQoMg) | mol-74 | Blue Period |
| [request](https://youtu.be/zUWp--XylNo) | krage | Solo Leveling |
| [Reset](https://youtu.be/EzNuykE1y80) | Taichi Mukai | Kaze ga Tsuyoku Fuiteiru |
| [RESISTER](https://youtu.be/_Zo87EDFGyw) | ASCA | Sword Art Online: Alicization |
| [Resolution](https://youtu.be/6sI4FQZfe0E) | Haruka Tomatsu | Sword Art Online: Alicization - War of Underworld |
| [Resolution](https://youtu.be/MWxh7943Bfk) | MADKID | Tate no Yuusha no Nariagari Season 4 |
| [RESOLVE](https://youtu.be/4636d06cZd0) | Azusa Tadokoro | Baki |
| [ReSTART "THE WORLD"](https://youtu.be/NjaOiGfAsx0) | TWINKle MAGIC | Trinity Seven |
| [Resuscitated Hope](https://youtu.be/afe7bEF9tdg) | Lisa Komine | Gosick |
| [Return to Destiny](https://youtu.be/QvBGmhVQ5vQ) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [reunion](https://youtu.be/w8Ej-XtdTe0) | ClariS | Ore no Imouto ga Konnani Kawaii Wake ga Nai. |
| [REVENGE](https://youtu.be/NeHHd3Pjd2w) | FranChouChou | Zombie Land Saga Revenge |
| [reversal](https://youtu.be/9DzkjO7JT9M) | Anna | Undead Girl Murder Farce |
| [Reversal](https://youtu.be/r3-qKiHHKrk) | syudou | Tsuki ga Michibiku Isekai Douchuu Dai Ni Maku |
| [Revive](https://youtu.be/MIpcIB9ZEJc) | UNIONE | Code Geass: Fukkatsu no Lelouch |
| [Reweave](https://youtu.be/UFt2o1ekcME) | Konomi Suzuki | Re:Zero kara Hajimeru Isekai Seikatsu |
| [Rewrite](https://youtu.be/G3_8jgVceBs) | ASIAN KUNG-FU GENERATION | Fullmetal Alchemist |
| [Rewrite the Answer](https://youtu.be/50C6XFeSIBg) | Tokoyami Towa | Tsuihou sareta Tensei Juukishi wa Game Chishiki de Musou Suru |
| [Ride on shooting star](https://youtu.be/9cC8Q8RAEso) | the pillows | FLCL |
| [Ride or Die](https://youtu.be/SDsEwhFrIjI) | Sky Peace | Boruto: Naruto Next Generations |
| [RiGHT NOW](https://youtu.be/vNgXWSPQwl4) | EMPiRE | Black Clover |
| [Rightfully](https://youtu.be/p9kRn52_nrc) | Mili | Goblin Slayer |
| [Rimfire](https://youtu.be/__s6eYUAVxU) | GRANRODEO | Kuroko's Basketball |
| [Rimless~Fuchinashi no Sekai~](https://youtu.be/TqoqUI8sdog) | IKU | Toaru Majutsu no Index |
| [Rin](https://youtu.be/wQVdvMxH22A) | ASCA | Grancrest Senki |
| [Rin! Rin! Hi! Hi!](https://youtu.be/SC049QkHuKk) | Hashiguchikanaderiya hugs The Super Ball | Nanbaka |
| [Ring of Fortune](https://youtu.be/D8CQULPsfhg) | Eri Sasaki | Plastic Memories |
| [ring your bell](https://youtu.be/KGYFyQengfA) | Kalafina | Fate/stay night: Unlimited Blade Works |
| [Ringo Biyori](https://youtu.be/hO5KQgFjIxI) | ROCKY CHACK | Ookami to Koushinryou |
| [Ringo to Kimi](https://youtu.be/nE3MW1sjwag) | Neriame | Ookami to Koushinryou: Merchant Meets the Wise Wolf |
| [Rinkaku](https://youtu.be/YrtsSHad0f8) | Watashi Kobayashi | Ragna Crimson |
| [RISE](https://youtu.be/e1e__KhL_hI) | MADKID | Shield Hero |
| [RISE UP](https://youtu.be/lVXYY6hfCEo) | NiziU | Kami no Tou: Ouji no Kikan |
| [Rising Hope](https://youtu.be/wqmn8LewOew) | LiSA | Mahouka Koukou no Rettousei |
| [Rising Rainbow](https://youtu.be/8XAXdlrKTRE) | Misokkasu | Shokugeki no Souma |
| [River](https://youtu.be/1fJQCPMd8pc) | Anonymouz | Vinland Saga |
| [ROAR](https://youtu.be/7LW1ngGD7DE) | Maon Kurosaki | Toaru Majutsu no Index III |
| [ROAR](https://youtu.be/Ndy6oMYokTY) | ulma sound junction | Ragna Crimson |
| [ROB THE FRONTIER](https://youtu.be/Xr_1oJruGUE) | UVERworld | Nanatsu no Taizai: Kamigami no Gekirin |
| [ROCKET](https://youtu.be/ilvQfDypzIU) | BURNOUT SYNDROMES | Dr. Stone: Science Future |
| [Rokutousei](https://youtu.be/7EqdN8jppSo) | ZARAME | Boku no Hero Academia |
| [Rokutousei no Yoru](https://youtu.be/pHsaIsUTHdc) | Aimer | No. 6 |
| [Rolling star](https://youtu.be/L1RG1YqWwuo) | YUI | Bleach |
| [Rolling Stone](https://youtu.be/7jV8RQh6Olc) | BREIMEN | Dr. Stone: Science Future |
| [Romantic Ageru yo](https://youtu.be/7p-jT0WjByQ) | Ushio Hashimoto | Dragon Ball |
| [Romantic Manifest](https://youtu.be/fUirg2OEjHY) | halca | Kaguya-sama wa Kokurasetai: First Kiss wa Owaranai |
| [Rondo-revolution](https://youtu.be/Y_0VKKoj-A0) | Masami Okui | Shoujo Kakumei Utena |
| [rose](https://youtu.be/k_MOplEpe1o) | ANNA inspi' NANA(BLACK STONES) | Nana |
| [Rose](https://youtu.be/7QJyx0yhRjM) | Anna Tsuchiya | Nana |
| [Rouge no Dengon](https://youtu.be/F9lYzWkz8Zs) | Yumi Arai | Suzume no Tojimari |
| [ROUGH DIAMONDS](https://youtu.be/FRDZdHupDvM) | SCREEN mode | Shokugeki no Souma: Ni no Sara |
| [Route BLUE](https://youtu.be/2Y-ZOHDbt8I) | Yuki Nakashima | Kawaii dake ja Nai Shikimori-san |
| [RPG](https://youtu.be/bwyFYXeF-AM) | School Food Punishment | C: The Money of Soul and Possibility - Control |
| [Rubicon](https://youtu.be/RtBBFdQxGFU) | Sangatsu no Phantasia | Re:Creators |
| [Ruler](https://youtu.be/uQEGKnAuWTA) | Mayu Maeshima | Clevatess: Majuu no Ou to Akago to Shikabane no Yuusha |
| [RUN! RUN! RUN!](https://youtu.be/2wVPyo_hnWw) | Maki Otsuki | One Piece |
| [RVR (Rising Volt Tacklers Rap)](https://youtu.be/BSMbppMh_ow) | Minori Suzuki, Yuka Terasaki | Pokemon |
| [Ryuusei](https://youtu.be/TuFBgo-hnMI) | Eir Aoi | Sword Art Online Alternative: Gun Gale Online |
| [Ryuusei](https://youtu.be/jBjxYNyipBs) | TiA | Naruto |
| [Ryuusei Chinkonka](https://youtu.be/9qv3Y4bbQno) | Konomi Suzuki | Madan no Ou to Vanadis |

</details>

<details><summary><b>S</b> (343)</summary>

| Song | Artist | Anime |
|---|---|---|
| [S.O.S.](https://youtu.be/FWK0U9eTY5c) | sweet ARMS | Date A Live IV |
| [S・M・L☆](https://youtu.be/V85Db8Yftyw) | Afilia Saga | Ore no Nounai Sentakushi ga, Gakuen Love Come o Zenryoku de Jama Shiteiru |
| [Sagashimono](https://youtu.be/dRhy-gSLqhM) | Chiai Fujikawa | Shinmai Ossan Boukensha, Saikyou Party ni Shinu Hodo Kitaerarete Muteki ni Naru |
| [Sai Ψ Sai Kouchou!](https://youtu.be/AG8IPniOqSY) | Dempagumi.inc | Saiki Kusuo no Psi-nan |
| [Saiaku na Hi demo Anata ga Suki.](https://youtu.be/o4mCG1PljD8) | Yu Serizawa | Isekai Maou to Shoukan Shoujo no Dorei Majutsu |
| [Saigo made II](https://youtu.be/0SOpTpBf4TY) | Aqua Timez | Gintama° |
| [Saigo no Kyojin](https://youtu.be/HR7GlUqQrK4) | Linked Horizon | Shingeki no Kyojin: The Final Season - Kanketsu-hen |
| [Saihate](https://youtu.be/RuNjp0jREOU) | Minori Suzuki | Kaizoku Oujo |
| [Saihate](https://youtu.be/kyiXc2UQ79A) | SennaRin | Bleach: Sennen Kessen-hen |
| [Saikai](https://youtu.be/4flRaFrBqFU) | Vaundy | Hikaru ga Shinda Natsu |
| [Saikou Toutatsu-ten](https://youtu.be/WHKlMwYHb34) | SEKAI NO OWARI | One Piece |
| [Sakamichi no Melody](https://youtu.be/rgxVV4Tk1l4) | YUKI | Sakamichi no Apollon |
| [Sakasama](https://youtu.be/5Z2vGB9s0mI) | Polkadot Stingray | Koori no Jouheki |
| [Sakasama Bridge](https://youtu.be/yplIq30AAwY) | Suneohair | Arakawa Under the Bridge |
| [Sakasama no Chou](https://youtu.be/OcSlkpVUGX0) | SNoW | Jigoku Shoujo |
| [Sakayume](https://youtu.be/2ywwkGZnqoY) | King Gnu | Jujutsu Kaisen |
| [sakura](https://youtu.be/7pbBLUW3zXw) | NIRGILIS | Koukyoushihen Eureka Seven |
| [Sakura Biyori](https://youtu.be/OooxmU5CA4g) | Mai Hoshimura | Bleach |
| [SAKURA BURST](https://youtu.be/rdryKml2YXI) | Cö shu Nie | Code Geass: Hangyaku no Lelouch |
| [Sakura Go Round](https://youtu.be/BNC193Sw9nk) | Shiritsu Ebisu Chugaku | Pokemon |
| [Sakura Kiss](https://youtu.be/7wX_nUApNx4) | Chieko Kawabe | Ouran Koukou Host Club |
| [Sakura Mitsutsuki](https://youtu.be/ozPtL1R6mZ8) | SPYAIR | Gintama |
| [Sakura Rock](https://youtu.be/LIQ9HlgWCAQ) | CHERRYBLOSSOM | Katekyou Hitman Reborn! |
| [SAKURA Skip](https://youtu.be/eUYPGRjpqhc) | fourfolium | New Game! |
| [Sakura-iro Diary](https://youtu.be/gCh8l3l-OA8) | Moso Calibration | Saenai Heroine no Sodatekata Flat |
| [Sakurabito](https://youtu.be/09BMZwW4o8M) | SunSet Swish | Bleach |
| [Sakuranbo no Minoru Koro](https://youtu.be/NK0lk0rpYwg) | Tokiko Kato | Kurenai no Buta |
| [Sakurane](https://youtu.be/XIBzlAQf2Y0) | Piko | Gintama |
| [Salvage](https://youtu.be/UzTTvSRi51Q) | Team.Nekokan \[Neko\] featuring. Rekka Katakiri | Kokoro Connect |
| [salvation](https://youtu.be/FIahEVlIseE) | MONONKVL | Vanitas no Karte |
| [Same Blue](https://youtu.be/hID1Wt1ByEQ) | Official HIGE DANdism | Ao no Hako |
| [Samurai Heart](https://youtu.be/w2pqTCaieFk) | SPYAIR | Gintama |
| [Samurai Heart (Some Like It Hot!!)](https://youtu.be/FXppROCqu94) | SPYAIR | Gintama' |
| [san francisco](https://youtu.be/crOy_92pmSo) | midicronica | Samurai Champloo |
| [sanagi](https://youtu.be/GCNw9tR1CK4) | POSSIBILITY | Gintama |
| [Sanpo](https://youtu.be/jjXuqRghFOc) | Azumi Inoue | Tonari no Totoro |
| [Saraba](https://youtu.be/AsVxRkqNbsw) | Macaroni Empitsu | Ao no Hako |
| [SATISFY](https://youtu.be/1bdkMOt8yoU) | Re:name | Tempal: Item no Chikara |
| [Saturday Night Question](https://youtu.be/6gkbi1X2lIc) | Megumi Nakajima | Net-juu no Susume |
| [Saudade](https://youtu.be/Fd4k4y93v1o) | Porno Graffitti | ReLIFE |
| [SAVE MY HEART](https://youtu.be/d6Fl-e15sOQ) | Iori Nomizu | Date A Live |
| [SAVE THE WORLD](https://youtu.be/CMfm4ahB4gw) | Iori Nomizu | Date A Live |
| [Say My Name](https://youtu.be/OLDSU7w1GRU) | HEY-SMITH | Tokyo Revengers |
| [Sayonara bye bye](https://youtu.be/aE4OcHfaAFY) | Matsuko Mawatari | Yuu☆Yuu☆Hakusho |
| [Sayonara Bystander](https://youtu.be/q10KWJaiNjs) | YUKI | 3-gatsu no Lion |
| [Sayonara Gokko](https://youtu.be/5obVmZO4VwQ) | amazarashi | Dororo |
| [Sayonara Memory](https://youtu.be/d1kR92gkbaY) | 7!! | Naruto Shippuuden |
| [Sayonara Moon Town](https://youtu.be/U7L281scnfg) | Scenarioart | Boruto: Naruto Next Generations |
| [Sayonara no Koto](https://youtu.be/CvtfcqvOvPI) | Rena Uehara | White Album 2 |
| [Sayonara no Sora](https://youtu.be/fAqpkRQHZ3A) | Qwai | Gintama |
| [Sayonara no Yukue](https://youtu.be/CNaTDWkJs9U) | Alisa Takigawa | Owarimonogatari |
| [Sayonara Sekai](https://youtu.be/1Nkisvh7L-g) | Kishidan | Naruto |
| [Sayonara, Subarashiki Sekai yo](https://youtu.be/XzLgyTuiAQA) | Mayu Maeshima | Isekai Shikkaku |
| [scaPEGoat](https://youtu.be/UM7cvoa5q0E) | SawanoHiroyuki\[nZk\]:Yosh | Owari no Seraph |
| [Scar](https://youtu.be/pfcxDFn2uhM) | Tatsuya Kitani | Bleach |
| [Scarborough Fair](https://youtu.be/dxqMJ4SGYCc) | Tamaru Yamada | Shuumatsu Nani Shitemasu ka? Isogashii desu ka? Sukutte Moratte Ii desu ka? |
| [Scarlet Ballet](https://youtu.be/nzqGDtOO_10) | May'n | Hidan no Aria |
| [SCARS](https://youtu.be/t3vbj8fJ92A) | Maon Kurosaki | Hellsing Ultimate |
| [Scenario](https://youtu.be/3wcJgXLsonM) | SABOTEN | Naruto |
| [Scream!](https://youtu.be/G3apSJbD7Ek) | P-Maru-sama. | Nageki no Bourei wa Intai Shitai |
| [Season](https://youtu.be/ML1Fbejl1SM) | Alisa Takigawa | Nanatsu no Taizai |
| [SEASON'S CALL](https://youtu.be/9CPxQvJONgc) | HYDE | Blood+ |
| [SECONDs FLY](https://youtu.be/n3JlZsFsutY) | (K)NoW\_NAME:NIKIIE | Dorohedoro |
| [secret base](https://youtu.be/B0GpxW8K0vY) | Ai Kayano | Anohana |
| [Secret Code](https://youtu.be/TWR9peNp5yc) | Konomi Suzuki | Spy Kyoushitsu |
| [Secret Operation](https://youtu.be/mSnBK7BDXFI) | fripSide feat. Yoshino Nanjo | Yozakura-san Chi no Daisakusen |
| [Secret Sky](https://youtu.be/eRWy0HXN3wA) | MICHI | Rokka no Yuusha |
| [See visionS](https://youtu.be/8wKMcSMxc7w) | Mami Kawada | Toaru Majutsu no Index II |
| [Seek Diamonds](https://youtu.be/rSj5O5biEXw) | Yoko Hikasa | Diamond no Ace |
| [SEIEN](https://youtu.be/ea6cW6WLhj0) | Lenny code fiction | Maou Gakuin no Futekigousha II |
| [Seija no Koushin](https://youtu.be/BsXwTmd1CmQ) | Salyu×haruka nakamura | Trigun Stampede |
| [Seijaku no Apostle](https://youtu.be/LlLiJ72rnp4) | JAM Project | One Punch Man |
| [Seijatachi](https://youtu.be/ZJgXyaENGwg) | People In The Box | Tokyo Ghoul |
| [Seikai Fuseikai](https://youtu.be/71-lNuY0Ua4) | CIVILIAN | Maou Gakuin no Futekigousha |
| [Seikai wa Iranai](https://youtu.be/q4OOOfD--kM) | Akari Nanao | Sentai Daishikkaku |
| [Seikatsu Konkyuu Dame Dinero](https://youtu.be/870vsPX2a5o) | Sumire Uesaka | Jahy-sama wa Kujikenai! |
| [Seishun Complex](https://youtu.be/7FDRQifEMUQ) | kessoku band | Bocchi the Rock |
| [Seishun Kyousoukyoku](https://youtu.be/B8TClXpFbC4) | Sambomaster | Naruto |
| [Seishun Prologue](https://youtu.be/W7to64mQcMk) | Moso Calibration | Saenai Heroine no Sodatekata Flat |
| [Seishun Satsubatsuron](https://youtu.be/39hgfYWuauw) | 3-nen E-gumi Utatan | Assassination Classroom |
| [Seize The Day](https://youtu.be/hJqGuLfglNw) | Asaka | Yuru Camp△ Season 2 |
| [Sekai no Himitsu](https://youtu.be/Hp4p98IeG8M) | Sayuri | Edens Zero |
| [Sekai no Tsuzuki](https://youtu.be/3ZJQ041XKig) | Ado | One Piece Film: Red |
| [Sekai Tsunagare](https://youtu.be/TmOOC5ZZiz8) | HoneyWorks | Pokemon |
| [Sekai wa Koi ni Ochiteiru](https://youtu.be/PwzmIDwbpc8) | CHiCO with HoneyWorks | Ao Haru Ride |
| [Senbon Sennyo no Hamari Uta](https://youtu.be/MGBp-PJYDdw) | Aki Hata | Katanagatari |
| [Senjou no Hana](https://youtu.be/qYpK36ZIEeU) | CHiCO with HoneyWorks | Saigo ni Hitotsu dake Onegai Shite mo Yoroshii Deshou ka |
| [Senka no Tomoshibi](https://youtu.be/ziFPWtLpWHc) | Yuko Suzuhana | Kidou Senshi Gundam: Tekketsu no Orphans |
| [Sense](https://youtu.be/ss11rU97V2I) | BAND-MAID | Platinum End |
| [Sentimental Crisis](https://youtu.be/l3e_ZSM68eQ) | halca | Kaguya-sama wa Kokurasetai: Tensai-tachi no Renai Zunousen |
| [Separate Ways](https://youtu.be/5164DjFYf0k) | Haruka Tomatsu | Sword Art Online II |
| [Serenade](https://youtu.be/WiYkBISlv0w) | natori | "Oshi no Ko" |
| [Serendipity](https://youtu.be/Q-nVG75XPN0) | ZAQ | Flip Flappers |
| [Setsuna no Ai](https://youtu.be/I7XP63-rZOY) | GRANRODEO | Bungo Stray Dogs |
| [Setsuna no Chikai (feat. Tsukasa Yuzaki)](https://youtu.be/MKcJPHLLjCI) | Neko Hacker feat. Akari Kito | Tonikaku Kawaii |
| [Setsuna no Kajitsu](https://youtu.be/xLBavhRoWd0) | Maon Kurosaki | Grisaia no Rakuen |
| [Seven Deadly Sins](https://youtu.be/mAENQIa-MtM) | MAN WITH A MISSION | The Seven Deadly Sins |
| [Seven Doors](https://youtu.be/a7FPdVNdhvs) | ZAQ | Trinity Seven |
| [sexy sexy,](https://youtu.be/9LfXBsKvCb8) | CASCADE | Gakkou no Kaidan |
| [Shadow is the Light](https://youtu.be/2-cNQurYZZs) | THE SIXTH LIE | Toaru Kagaku no Accelerator |
| [shadowgraph](https://youtu.be/CsgFaOyilNU) | MYTH & ROID | Boogiepop wa Warawanai |
| [SHAKARIKI!!](https://youtu.be/G8aZvodNQ6s) | Ayumi Miyazaki・Takayoshi Tanimoto | Digimon Adventure |
| [Shake na Baby](https://youtu.be/UPdJ1fkXrRM) | AKASAKI | Marriagetoxin |
| [Shanranran](https://youtu.be/m7mpydGGxJ8) | miwa feat.96neko | Flying Witch |
| [Share the light](https://youtu.be/oLCmyU-o3zw) | Run Girls, Run! | Assassins Pride |
| [Shayou](https://youtu.be/hcb_QNndmsc) | Yorushika | The Dangers in My Heart |
| [Shiawase](https://youtu.be/1R9tY4Hmq1Q) | Omoinotake | Horimiya: Piece |
| [Shiawase Neiro](https://youtu.be/-tlE9BbWxsE) | ORANGE RANGE | Code Geass: Hangyaku no Lelouch R2 |
| [Shiawase no Arika](https://youtu.be/Zc3p1DiaSzU) | LOCAL CONNECT | Ore Monogatari!! |
| [Shiawase no Recipe](https://youtu.be/A6ws54gDgk8) | Dai Hirai | Kusuriya no Hitorigoto |
| [Shika Senbei no Uta](https://youtu.be/a84RdRtUf8U) | Megumi Han & Saki Fujita | Shikanoko Nokonoko Koshitantan |
| [Shikaku Unmei](https://youtu.be/NWjfkLelnwY) | Sangatsu no Phantasia | Kakkou no Iinazuke |
| [Shiki no Uta](https://youtu.be/UQbcyOxqDFw) | MINMI | Samurai Champloo |
| [Shikisai](https://youtu.be/YqgculuTh2I) | Maaya Sakamoto | Fate/Grand Order: First Order |
| [Shikisai](https://youtu.be/n8F-E5f-cos) | yama | Spy × Family |
| [Shikou](https://youtu.be/7vPX8VfFzLI) | Saori Hayami | Dungeon ni Deai o Motomeru no wa Machigatteiru Darou ka IV |
| [Shimi](https://youtu.be/m-l_dabftnA) | HOWL BE QUIET | Meikyuu Black Company |
| [shine](https://youtu.be/v0JpJ7o47Y4) | MR. BIG | Hellsing |
| [Shingetsu](https://youtu.be/Vg7L_ldJT64) | Tomori Kusunoki | Maou Gakuin no Futekigousha II |
| [Shining ray](https://youtu.be/mXkCSuNGBso) | Janne Da Arc | One Piece |
| [Shinjitsu no Uta](https://youtu.be/QH8D8HvEG30) | Do As Infinity | InuYasha |
| [Shinkai](https://youtu.be/VR7XSvW_9gA) | Eve | Josee to Tora to Sakana-tachi |
| [Shinkokyuu](https://youtu.be/WRLLtdupOdY) | SUPER BEAVER | Naruto Shippuuden |
| [Shinsekai](https://youtu.be/xTPCeUe6SzU) | OKAMOTO'S | Hello World |
| [Shinsekai Koukyougaku](https://youtu.be/yScym5Nbj7c) | Sayonara Ponytail | Kill la Kill |
| [Shinu ka Ikiru ka](https://youtu.be/R48VvxBN78Q) | Yuki Chiba | Steel Ball Run: JoJo no Kimyou na Bouken |
| [SHINY DAYS](https://youtu.be/rFMo9PULMtk) | Asaka | Yuru Camp△ |
| [Shiny Ray](https://youtu.be/3SI8vKGZGsI) | YURiKA | Little Witch Academia |
| [SHINY SHINY](https://youtu.be/44F_pl-JUtg) | DWB feat. NIRGILIS | Deadman Wonderland |
| [Shinzou wo Sasageyo](https://youtu.be/8QPyFlJNmus) | Linked Horizon | Attack on Titan |
| [SHIORI](https://youtu.be/X_k9qpsDm34) | ClariS | Owarimonogatari |
| [Shirogane](https://youtu.be/_zSab_RnNDA) | LiSA | Demon Slayer |
| [Shirogarasu](https://youtu.be/6DgXTP6Y59I) | Nowlu | Shinjiteita Nakama-tachi ni Dungeon Okuchi de Korosarekaketa ga Gift "Mugen Gacha" de Level 9999 no Nakama-tachi o Te ni Irete Moto Party Member to Sekai ni Fukushuu & "Zamaa!" Shimasu! |
| [Shiroi Karasu](https://youtu.be/8fLtIKLuJg8) | Kenichi Suzumura | Code:Breaker |
| [Shiroku Yawaraka na Hana](https://youtu.be/sKI5Dho8ntk) | yanaginagi | Jormungand |
| [Shirube](https://youtu.be/8LyXln4P2aM) | Tokoyami Towa | Yuusha Party o Oidasareta Kiyou Binbou |
| [Shirushi](https://youtu.be/M6_7CyDVdPM) | LiSA | Sword Art Online II |
| [Shirushi](https://youtu.be/wWo7TuLSArU) | Luck Life | Bungo Stray Dogs |
| [shirushi](https://youtu.be/Gj7NYQb9njs) | Marina Kawano | Hanamonogatari |
| [Shirushibi](https://youtu.be/kOR-8Dyxd5s) | yanaginagi | Saihate no Paladin |
| [Shissou](https://youtu.be/fFe7SMLsZxQ) | LAST ALLIANCE | Ouran Koukou Host Club |
| [Shissou Ginga](https://youtu.be/4rWWpjLKxHE) | TEPPAN | Kyousougiga |
| [Shitsumon, Koi tte Nan Deshou ka?](https://youtu.be/aAWxfpOQrUM) | HoneyWorks feat. HaKoniwalily | Danjo no Yuujou wa Seiritsu Suru? (Iya, Shinai!!) |
| [Shitsuren Song Takusan Kiite Naite Bakari no Watashi wa Mou.](https://youtu.be/8Uhfd5AzvX4) | riria. | Summertime Render |
| [SHIVER](https://youtu.be/wqLVrqHvSJg) | Lucy Rose | Mushishi Zoku Shou |
| [SHIVER](https://youtu.be/jxOshe9ogm4) | the GazettE | Kuroshitsuji II |
| [Shizuku](https://youtu.be/dlodmmh4XIE) | Miwako Okuda | Great Teacher Onizuka |
| [SHOCK!](https://youtu.be/bpyXBAo-hM8) | Ayase | Buddy Daddies |
| [Shocking Blue](https://youtu.be/2e9KPOREsqE) | Miku Ito | Busou Shoujo Machiavellism |
| [Shouchi no Suke](https://youtu.be/bYghO6Pa1Cc) | Suitei Shoujo | One Piece |
| [Shoudou](https://youtu.be/8WJrKigX-iI) | Mashiro Ayano | Grancrest Senki |
| [Shougeki](https://youtu.be/Ccidm4djKaM) | Yuko Ando | Shingeki no Kyojin: The Final Season |
| [Shoujo S](https://youtu.be/7TRD1UZkXN0) | SCANDAL | Bleach |
| [Shoujo Traveler](https://youtu.be/anjq3VfKbuQ) | 9nine | Beelzebub |
| [Shoukei to Shikabane no Michi](https://youtu.be/czJHHta2vz8) | Linked Horizon | Shingeki no Kyojin Season 3 |
| [Shounen](https://youtu.be/oZUU-aJNpeA) | GRe4N BOYZ | Dungeon ni Deai o Motomeru no wa Machigatteiru Darou ka V |
| [Shounen Heart](https://youtu.be/jOdSIMnX57s) | HOME MADE Kazoku | Koukyoushihen Eureka Seven |
| [Shounen Shoujo](https://youtu.be/XU7f1Lo75zw) | Ging Nang BOYZ | Sonny Boy |
| [Shout Baby](https://youtu.be/YOnqT1xVTM0) | Ryokuoushoku Shakai | Boku no Hero Academia |
| [Show Window](https://youtu.be/qtWt6CrnrXk) | Taiiku Okazaki | Pokemon |
| [Shuffle](https://youtu.be/Zh332VFYZjg) | Masami Okui | Yu☆Gi☆Oh! Duel Monsters |
| [Shufu no Michi](https://youtu.be/RzA4hqgdNUE) | Uchikubi Gokumon Doukoukai | Gokushufudou |
| [Shukufuku](https://youtu.be/2eNEQ0cQtkI) | YOASOBI | Kidou Senshi Gundam: Suisei no Majo |
| [Shunkan Sentimental](https://youtu.be/2kXLZ9_GwIc) | SCANDAL | Hagane no Renkinjutsushi: Brotherhood |
| [Shunkashuutou](https://youtu.be/KFvVslApCPc) | sumika | Kimi no Suizou o Tabetai |
| [Shura](https://youtu.be/I1VTvbGgPPQ) | DOES | Gintama |
| [Shura Nikki](https://youtu.be/udaw0v8Xogc) | Kashitaro Ito | Isekai Shikkaku |
| [shØut](https://youtu.be/PZjcussnmy4) | SawanoHiroyuki\[nZk\]:Tielle & Gemie | Re:Creators |
| [Shutter Chance](https://youtu.be/N7XhYYqPkYI) | Meychan | 2.5-jigen no Ririsa |
| [Sign](https://youtu.be/fQrnYqcDDa0) | Aimer | Ookami to Koushinryou: Merchant Meets the Wise Wolf |
| [Sign](https://youtu.be/BbPoxe_KLg0) | Aya Uchida | Gotoubun no Hanayome |
| [Sign](https://youtu.be/csVeFCLhmAM) | FLOW | Naruto Shippuden |
| [sign](https://youtu.be/xhRZvniSS94) | Ray | Ano Natsu de Matteru |
| [signal](https://youtu.be/WNg3mK0-tN0) | Kanon Wakeshima | Strike the Blood |
| [SIGNAL](https://youtu.be/T-41IFG9Bus) | KELUN | Gintama |
| [Signal](https://youtu.be/Jb_ktYrMd2A) | TK from Ling tosite sigure | 91 Days |
| [Silent Minority](https://youtu.be/kEA6aZFpHd4) | Kashitaro Ito | Otome Game Sekai wa Mob ni Kibishii Sekai desu |
| [Silent Solitude](https://youtu.be/KnZhuGMnhds) | OxT | Overlord III |
| [Silent Star](https://youtu.be/FuKPzkNr0uY) | Marika Kohno | Uma Musume: Pretty Derby |
| [Silhouette](https://youtu.be/zqKrpw36xnU) | KANA-BOON | Naruto Shippuden |
| [Silky Heart](https://youtu.be/YhNtpHwLlWc) | Yui Horie | Toradora |
| [SILVER](https://youtu.be/gd90Ipw6HGw) | RIZE | Gintama. |
| [SIN](https://youtu.be/x9rvSA4dQr4) | MADKID | Tate no Yuusha no Nariagari Season 3 |
| [Sincerely](https://youtu.be/DeUa4ewSFiQ) | TRUE | Violet Evergarden |
| [Sing My Pleasure](https://youtu.be/JqN4_mufE2U) | Kairi Yagi | Vivy: Fluorite Eye's Song |
| [Sirius](https://youtu.be/sfPoZKmyBEw) | Eir Aoi | Kill la Kill |
| [Sissy Sky](https://youtu.be/VStv6VyW1CI) | Airi Miyakawa | Meitantei Conan |
| [sister's noise](https://youtu.be/KXTVKGsPXz8) | fripSide | Toaru Kagaku no Railgun S |
| [SKETCH](https://youtu.be/CpYZYjy8ELk) | Kiro Akiyama | Boku no Hero Academia |
| [Skins](https://youtu.be/d4RffG0G-Sk) | ASIAN KUNG-FU GENERATION | Dr. Stone: Science Future |
| [SKIP](https://youtu.be/SQyM73WOlpw) | Chata | Grisaia no Kajitsu |
| [sky & blue](https://youtu.be/nI8jRPQFrtQ) | GIRLFRIEND | Black Clover |
| [Sky chord ~Otona ni Naru Kimi e~](https://youtu.be/ZzE2GM63DWY) | Shion Tsuji | Bleach |
| [Skyclad no Kansokusha](https://youtu.be/k2LDC0sTsEQ) | Kanako Ito | Steins;Gate |
| [Skyreach](https://youtu.be/zLo27DtiP04) | Sora Amamiya | Akame ga Kill |
| [slash](https://youtu.be/L6kuyouYMHA) | yama | Gundam Witch from Mercury |
| [Sleep Walking Orchestra](https://youtu.be/xkBDHE1bpAU) | BUMP OF CHICKEN | Dungeon Meshi |
| [Slide Ride](https://youtu.be/SjeJ05MatOE) | Run Girls, Run! | Death March kara Hajimaru Isekai Kyousoukyoku |
| [slow dance](https://youtu.be/YhZV6wmn1Dc) | Suneohair | Suki tte Ii na yo. |
| [SLUMP -Japanese ver.-](https://youtu.be/9Tb9gOl0fvU) | Stray Kids | Kami no Tou |
| [smile for you](https://youtu.be/wFjPOOYTFnI) | Sayaka Kanda | Gekijouban Sword Art Online: Ordinal Scale |
| [Smile for...](https://youtu.be/m8SFHkqTj_0) | Aya Ueto | Katekyou Hitman Reborn! |
| [Snow Drop](https://youtu.be/crslA5StNHs) | nano.RIPE | Shokugeki no Souma: Ni no Sara |
| [Snow Fairy](https://youtu.be/L57WhDlai9s) | FUNKIST | Fairy Tail |
| [SNOW KISS](https://youtu.be/OTnYN_xvCeo) | NIRGILIS | D.Gray-man |
| [Snowdrop](https://youtu.be/B479VdwkWmk) | Conton Candy | Seishun Buta Yarou wa Santa Claus no Yume o Minai |
| [snowdrop](https://youtu.be/MCJe5IiCEto) | Luna Haruna × Marina Kawano | Monogatari Series Second Season |
| [snowspring](https://youtu.be/JKGwmoCl4Tc) | ChoQMay | Yubisaki to Renren |
| [Soba ni Iru kara](https://youtu.be/Sh3gfhC3yAA) | AMADORI | Naruto |
| [Sobakasu](https://youtu.be/0DBkXcDU270) | Judy and Mary | Rurouni Kenshin |
| [Soko ni Aru Akari](https://youtu.be/679BS3tONk0) | Makoto Furukawa | One Punch Man |
| [Somebody help us](https://youtu.be/f9oTHp0GIQE) | Vaundy | Sakamoto Days |
| [Song for...](https://youtu.be/AkBI4Y8jLbw) | ROOKiEZ is PUNK'D | Bleach |
| [Song of the Dead](https://youtu.be/yrx5dtJ-oa4) | KANA-BOON | Zom 100 |
| [Songbirds](https://youtu.be/1WmTJ4367N4) | Homecomings | Liz to Aoi Tori |
| [Sonna Kimi, Konna Boku](https://youtu.be/4KgZObdc4F4) | Thinking Dogs | Naruto Shippuuden |
| [Sonna Koto Ura no Mata Urabanashi Desho?](https://youtu.be/SGRv-qAuvpY) | Megumi Nakajima | Kotoura-san |
| [Sono Koe o Oboeteru](https://youtu.be/4PYI37KrmC4) | Marina Kawano | Monogatari Series Second Season |
| [Sono Mirai](https://youtu.be/J0txr8Qh04Q) | Jisoku 36km | One Piece |
| [Sora](https://youtu.be/wqzNMDt6BgI) | Every Little Thing | Pokemon |
| [Sora ni Shime Yuu](https://youtu.be/zOgsJYEF5Cs) | Watashi Kobayashi | Ragna Crimson |
| [Sora ni Utaeba](https://youtu.be/MUGYErw8QU0) | amazarashi | My Hero Academia |
| [Sora to Kimi no Message](https://youtu.be/sefCtCaXS0A) | ChouCho | Suisei no Gargantia |
| [Sora to Utsuro](https://youtu.be/_058b3pqzjI) | Sasanomaly | Vanitas no Karte |
| [Sora Tobira](https://youtu.be/u9gi9gkAYRE) | Nogizaka46 | Nanatsu no Taizai: Tenkuu no Torawarebito |
| [Sora wa Takaku Kaze wa Utau](https://youtu.be/jbpU7O-Xv98) | Luna Haruna | Fate/Zero |
| [Sorairo Days](https://youtu.be/svO1L1uIxjM) | Shoko Nakagawa | Gurren Lagann |
| [Sore de wa, Mata Ashita](https://youtu.be/qCCV81vGAcs) | ASIAN KUNG-FU GENERATION | Road to Ninja: Naruto the Movie |
| [Sore ga, Ai Deshou](https://youtu.be/_z3XnGWBkVA) | Aya Hirano | Lucky☆Star |
| [Sore wa Boku-tachi no Kiseki](https://youtu.be/V-FYLmExKXw) | μ's | Love Live! School Idol Project |
| [Sore wa Chiisana Hikari no Youna](https://youtu.be/5_pdEtZS08A) | Sayuri | Erased |
| [Soredemo Tomo ni Aruite Iku](https://youtu.be/0PX-AVa1wEs) | M・A・O, Miku Ito, Rika Tachibana | Princess Connect! Re:Dive |
| [Soshite Ima](https://youtu.be/JufjJ4fH6yE) | Asami Seto | Chihayafuru |
| [Sotto Tokete Yuku You ni](https://youtu.be/m2Czbacx9Uk) | Mamoru Miyano | Devils' Line |
| [Soul salvation](https://youtu.be/N4smofVwRl8) | Megumi Hayashibara | Shaman King |
| [SOULSOUP](https://youtu.be/7PIgSFJWM6s) | Official HIGE DANdism | Gekijouban Spy × Family: Code: White |
| [Soumonka](https://youtu.be/Kzcg0WHGpWU) | Sokoninaru | Majo to Yajuu |
| [Soundscape](https://youtu.be/Vq-Fx1XcbLE) | TRUE | Hibike! Euphonium 2 |
| [SOUVENIR](https://youtu.be/4DBnfKPbixs) | BUMP OF CHICKEN | Spy x Family |
| [SPARK-AGAIN](https://youtu.be/lTQDa_t6x4s) | Aimer | Fire Force |
| [Sparkle](https://youtu.be/MgNItWdfEIU) | RADWIMPS | Your Name |
| [SPARKLES](https://youtu.be/sHo-J89nmAM) | STEREO DIVE FOUNDATION | Gekijouban Tensei shitara Slime Datta Ken: Guren no Kizuna-hen |
| [Sparkling Daydream](https://youtu.be/vJ8txrytqA8) | ZAQ | Chu-2 Byou demo Koi ga Shitai! |
| [Speak of the Devil](https://youtu.be/gnKcGTVW-NA) | Survive Said The Prophet feat. Masato from coldrain | Enen no Shouboutai: San no Shou |
| [SPECIALZ](https://youtu.be/5RaU8K8sLTM) | King Gnu | Jujutsu Kaisen |
| [Speechless](https://youtu.be/7hSdYcHF4UU) | Yuma Uchida | Kono Oto Tomare! |
| [Speed](https://youtu.be/HBshEKFgO_w) | Analogfish | Naruto |
| [Speed](https://youtu.be/IYyjVCrjLVs) | yutori | Vigilante: Boku no Hero Academia Illegals |
| [Speed of flow](https://youtu.be/QOJQzzqlBNw) | THE RODEO CARBURETTOR | Gintama |
| [Spell](https://youtu.be/Tgq7oMqY2G8) | LAMA | No. 6 |
| [Spica](https://youtu.be/z5FzJTFMYzY) | Kaerinokai | Ansatsu Kyoushitsu Final Season |
| [Spice](https://youtu.be/kCv3LcmD8e0) | Tokyo Karan Koron | Shokugeki no Souma |
| [SPIN](https://youtu.be/0bsObTAGYqM) | Kroi | Steel Ball Run: JoJo no Kimyou na Bouken |
| [Spinning World](https://youtu.be/TT21SFa5JEI) | Diana Garnet | Naruto Shippuuden |
| [spiral](https://youtu.be/TLbwU1aNaNg) | DUSTZ | Blood-C |
| [spiral](https://youtu.be/dJth8oW7CAQ) | LONGMAN | Mushoku Tensei II: Isekai Ittara Honki Dasu |
| [Spirit Inspiration](https://youtu.be/iODWC4Qy2dc) | Nothing's Carved In Stone | Zetsuen no Tempest |
| [SPLASH FREE](https://youtu.be/JcBqTp0icE0) | STYLE FIVE | Free! |
| [Stairway Generation](https://youtu.be/u0JzW_Or9v0) | Base Ball Bear | Gintama |
| [Stand By Me](https://youtu.be/b-AKyMwdmoU) | ANNA TSUCHIYA inspi' NANA(BLACK STONES) | Nana |
| [STAND PROUD](https://youtu.be/83VIsPiAw3Y) | Jin Hashimoto | JoJo no Kimyou na Bouken: Stardust Crusaders |
| [STAND UP!](https://youtu.be/yKomC9va4rU) | Lead | Katekyou Hitman Reborn! |
| [Star Chart](https://youtu.be/CYznTZaGMZo) | nano.RIPE | Hataraku Maou-sama! |
| [Star Marker](https://youtu.be/BOKqpx_4xrA) | KANA-BOON | My Hero Academia |
| [star\*frost](https://youtu.be/5nh8-ZJL46Y) | nonoc | Kanata no Astra |
| [Starless Night](https://youtu.be/YVk3rZwWk9o) | OLIVIA inspi' REIRA(TRAPNEST) | Nana |
| [starlog](https://youtu.be/CGz2I_5ikI4) | ChouCho | Fate/kaleid liner Prisma☆Illya |
| [Starring Star](https://youtu.be/7Zq5zZRykHg) | KEYTALK | Dragon Ball Super |
| [StarRingChild](https://youtu.be/pzwkfKqBhhM) | Aimer | Gundam Unicorn |
| [starry](https://youtu.be/a-RodOCDKXU) | Mashiro Ayano | Grancrest Senki |
| [STARS](https://youtu.be/R5VIEuqJDI4) | w.o.d. | Bleach: Sennen Kessen-hen |
| [Start it right away](https://youtu.be/4udc1AYqLLA) | Hyadain | Kuroko no Basuke |
| [Startear](https://youtu.be/apihZDgqkIQ) | Luna Haruna | Sword Art Online II |
| [STARTING NOW!](https://youtu.be/ekZf-AwMiRk) | Nana Mizuki | Kono Bijutsu-bu ni wa Mondai ga Aru! |
| [Static](https://youtu.be/ha4-_8xrWhU) | Mili | Goblin Slayer: Goblin's Crown |
| [STAY BEAUTIFUL](https://youtu.be/7bjdQAGSRUI) | Diggy-MO' | Bleach |
| [STAY FREE](https://youtu.be/BpYuHZSs_Hs) | Machico | Kono Subarashii Sekai ni Bakuen o! |
| [STEAL!!](https://youtu.be/10hjFXnkgLo) | SPARK!!SOUND!!SHOW!! | Akudama Drive |
| [STEEL -Tekketsu no Kizuna-](https://youtu.be/gpoVQW2gEY0) | TRUE | Kidou Senshi Gundam: Tekketsu no Orphans |
| [Stella Breeze](https://youtu.be/phSV6nVx8DA) | Luna Haruna | Saenai Heroine no Sodatekata Flat |
| [STEP](https://youtu.be/Yqz_G25CjrE) | ClariS | Nisekoi |
| [STEP by STEP UP↑↑↑↑](https://youtu.be/yirNgfGns9w) | fourfolium | New Game!! |
| [Step for Joy](https://youtu.be/zt4Z-zOnRj8) | FRAM | Itai no wa Iya nanode Bougyoryoku ni Kyokufuri Shitai to Omoimasu. 2 |
| [Step Up LOVE](https://youtu.be/u0Mb_EBA5m4) | DAOKO×Yasuyuki Okamura | Kekkai Sensen & Beyond |
| [Steppin' out](https://youtu.be/QRPfKXGQ2N8) | FLOW | Durarara!!×2 Ketsu |
| [Steppin' Up Life!](https://youtu.be/rMTtJl77N2A) | Akari Kito | Kaminaki Sekai no Kamisama Katsudou |
| [Sticking Places](https://youtu.be/j015DuwlABc) | Sphere | Yuusha ni Narenakatta Ore wa Shibushibu Shuushoku o Ketsui Shimashita. |
| [still doll](https://youtu.be/o1wY3RTR9tQ) | Kanon Wakeshima | Vampire Knight |
| [STONE OCEAN](https://youtu.be/z6nbRXdDfN8) | ichigo from KISIDA KYODAN & THE AKEBOSI ROCKETS | JoJo no Kimyou na Bouken: Stone Ocean |
| [Stories](https://youtu.be/zoaM3TwgVE4) | Snow Man | Black Clover |
| [story](https://youtu.be/Z9eegL7nISw) | Mayu Maeshima | Isekai Ojisan |
| [STORYSEEKER](https://youtu.be/uN-9Iy_WntY) | STEREO DIVE FOUNDATION | Tensei shitara Slime Datta Ken |
| [Storyteller](https://youtu.be/eAYbS9G-FQU) | TRUE | Tensei shitara Slime Datta Ken |
| [STRAIGHT BET](https://youtu.be/C5yc0FPP7po) | MYTH & ROID | Re:Zero kara Hajimeru Isekai Seikatsu |
| [STRAIGHT JET](https://youtu.be/2oK45vJ3Jq4) | Minami Kuribayashi | IS: Infinite Stratos |
| [Strange Meat Pie](https://youtu.be/8nQVDro12Do) | (K)NoW\_NAME:Ayaka Tachibana | Dorohedoro |
| [Strawberry Rain](https://youtu.be/z3axRcdd6vw) | Iori Nomizu | Date A Live |
| [STRIKE BACK](https://youtu.be/843CY72yGBw) | BACK-ON | Fairy Tail |
| [Strike the Blood](https://youtu.be/P0fS2GyRaJQ) | KISIDA KYODAN & THE AKEBOSI ROCKETS | Strike the Blood |
| [Stuck on you](https://youtu.be/FBcPZieacUg) | Nowlu | Fuufu Ijou, Koibito Miman |
| [STUDY A GO!! GO!!](https://youtu.be/mKD5Ib_5XIA) | Golden Girls | Golden Boy |
| [STUDY×STUDY](https://youtu.be/8HmyWJXohv0) | StylipS | High School DxD |
| [Style.](https://youtu.be/tqczZbO0uE8) | Kana Nishino | Soul Eater |
| [STYX HELIX](https://youtu.be/nDBgoxSmcm0) | MYTH & ROID | Re Zero |
| [Suberidai](https://youtu.be/wFCO7T-xb1w) | Tsubasa Mori | Katekyou Hitman Reborn! |
| [Submarine Youth](https://youtu.be/0qtsQ1UeEEc) | reGretGirl | Class de 2-banme ni Kawaii Onnanoko to Tomodachi ni Natta |
| [Sudachi no Uta](https://youtu.be/ckXtZrTzJbM) | Anemoneria | Wonder Egg Priority |
| [Sugar Song to Bitter Step](https://youtu.be/mFNFmnYio90) | UNISON SQUARE GARDEN | Kekkai Sensen |
| [Sugarless Kiss](https://youtu.be/f8I6M9jTZto) | Suzuko Mimori | Odd Taxi |
| [Suiheisen wa Boku no Furukizu](https://youtu.be/d3PyUcXxG6k) | Konomi Kohara | Seishun Buta Yarou wa Santa Claus no Yume o Minai |
| [Suisou](https://youtu.be/07nFQYjAQGA) | Megumi Nakajima | Hoshiai no Sora |
| [Suisou no Buranko](https://youtu.be/A0gjrjJNC4A) | Kitri | Gimai Seikatsu |
| [Suki Kirai mo Oikoshite](https://youtu.be/RWHYNjAohqo) | Kaori Maeda | Class no Daikirai na Joshi to Kekkon Suru Koto ni Natta. |
| [Suki Kirai mo Oikoshite](https://youtu.be/XMGMK-tLxVc) | Nene Hieda | Class no Daikirai na Joshi to Kekkon Suru Koto ni Natta. |
| [Suki ni Natte wa Ikenai Riyuu](https://youtu.be/6seU01EPaBA) | Chiai Fujikawa | Tate no Yuusha no Nariagari Season 3 |
| [Suki no Skill](https://youtu.be/b7T2dAEuzIQ) | Wake Up, Girls! | Death March kara Hajimaru Isekai Kyousoukyoku |
| [Sukoshi Zutsu Sukoshi Zutsu](https://youtu.be/W3ONA67Faec) | SARD UNDERGROUND | Meitantei Conan |
| [sukuu](https://youtu.be/-Gl_0CqyUjU) | Nowlu | Yuusha Party o Oidasareta Kiyou Binbou |
| [Summertime Ghost](https://youtu.be/b09jzhg-lxE) | Wednesday Campanella | Kowloon Generic Romance |
| [Summertime Record](https://youtu.be/TAgyp_cyo9s) | Jin | Mekakucity Actors |
| [Sunao na Niji](https://youtu.be/GA0QgHGy184) | surface | Naruto Shippuuden |
| [sunlight avenue](https://youtu.be/qOFt8OFOybc) | Takuma Terashima | Servamp |
| [Sunsun Days](https://youtu.be/QLoyZcco8NQ) | Spira Spica | Sono Bisque Doll wa Koi o Suru |
| [Super Driver](https://youtu.be/BV-dtWAnp-M) | Aya Hirano | Suzumiya Haruhi no Yuuutsu |
| [Super Powers](https://youtu.be/TzKNadgUUyo) | V6 | One Piece |
| [SUPERNOVA](https://youtu.be/MqyzugjjNaY) | KANA-BOON | Dr. Stone: Science Future |
| [SURVIVE](https://youtu.be/YTS1sRg80tQ) | MindaRyn | Kanojo ga Koushaku-tei ni Itta Riyuu |
| [Survivor](https://youtu.be/f48dPf3jWsE) | BLUE ENCOUNT | Kidou Senshi Gundam: Tekketsu no Orphans |
| [Susume→Tomorrow](https://youtu.be/L1iGuhoSUjg) | Emi Nitta, Aya Uchida, Suzuko Mimori | Love Live! School Idol Project |
| [Suu Sentimental](https://youtu.be/-RWFLeeSOxY) | Kohana Lam | Boku no Kokoro no Yabai Yatsu |
| [Suzume](https://youtu.be/9LW9DpmhrPE) | RADWIMPS feat. Toaka | Suzume |
| [Swallows](https://youtu.be/wYFjUrTha_w) | Nowlu | Fuufu Ijou, Koibito Miman |
| [SWEET DROPS](https://youtu.be/lbrIMNtp4Ko) | PUFFY | Usagi Drop |
| [SWEET HURT](https://youtu.be/tkBpACQBIdI) | ReoNa | Happy Sugar Life |
| [SWEET MEMORIES (Re-Mix Version)](https://youtu.be/O5QpdAfNlCw) | Seiko Matsuda | Suzume no Tojimari |
| [Sweet Sign](https://youtu.be/ZHdWwb2KQQw) | Nako Misaki | Kimi no Koto ga Daidaidaidaidaisuki na 100-nin no Kanojo |
| [Sweet&Sweet CHERRY](https://youtu.be/_94nwPhPN9w) | Yui Horie | Golden Time |
| [Swing heart direction](https://youtu.be/e5f2QzRod48) | Mikako Komatsu | Ballroom e Youkoso |
| [SWITCH](https://youtu.be/QVSTtLkR7dE) | Minami | High School DxD Hero |
| [Symbol](https://youtu.be/y3xJbilbhR8) | Luck Life | Shokugeki no Souma: San no Sara |
| [Sympathy](https://youtu.be/3zf5O4QeYus) | Kitri | Komi-san wa, Comyushou desu. |
| [SYMPHONIA](https://youtu.be/lt7ReVor5Es) | Mika Nakashima | Takt Op.Destiny |
| [sync](https://youtu.be/IuvUsXQ4d98) | lol | Sousei no Onmyouji |

</details>

<details><summary><b>T</b> (185)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Ta ga Tame](https://youtu.be/IIK-jV2mzY0) | TK from Ling tosite sigure | Boku no Hero Academia |
| [Tabi no Tochuu](https://youtu.be/9ydC2pUQpNQ) | Natsumi Kiyoura | Ookami to Koushinryou |
| [Tabi no Yukue](https://youtu.be/PGB9L8TnvNE) | Hana Hope | Ookami to Koushinryou: Merchant Meets the Wise Wolf |
| [Tabidachi no Uta](https://youtu.be/RCi9n9UzNGs) | Ayumikurikamaki | Naruto Shippuuden |
| [Tabidatsu Kimi e](https://youtu.be/qqJPInlxyv0) | RSP | Bleach |
| [TACTIC](https://youtu.be/26E9P78PVnY) | Daoko | Tensei shitara Slime Datta Ken Dai 4 Ki |
| [Tactics](https://youtu.be/4t_PYJolWIw) | THE YELLOW MONKEY | Rurouni Kenshin: Meiji Kenkaku Romantan |
| [Tada Hitori](https://youtu.be/kboaffQRIic) | Bakudan Johnny | Ping Pong The Animation |
| [Tada Utsukushii Noroi](https://youtu.be/nNRue6R6ObE) | Hak Nakamura | Tongari Boushi no Atelier |
| [Tada, Kimi no Mama de](https://youtu.be/xI4gNPWjVlM) | Sou | Zenshuu. |
| [Tadaima to Okaeri](https://youtu.be/MWMjCF_FK84) | Taiiku Okazaki, Kaela Kimura | Pokemon |
| [TAIDADA](https://youtu.be/WVBDFqBom7Q) | ZUTOMAYO | Dandadan |
| [Taiga yo Tomo ni Naite Kure](https://youtu.be/tYSDYQxu630) | FranChouChou | Zombie Land Saga Revenge |
| [Taisetsu no Tsukurikata](https://youtu.be/MS4UYzd-a1I) | Nao Toyama & Kana Hanazawa | Nisekoi |
| [Taiyou ga Mata Kagayaku Toki](https://youtu.be/rH9MJlv1a_U) | Hiro Takahashi | Yuu☆Yuu☆Hakusho |
| [Taiyou ga Noboranai Sekai](https://youtu.be/rspzC40lGVk) | Aimer | Gekijouban Kimetsu no Yaiba: Mugenjou-hen Dai Isshou - Akaza Sairai |
| [Taiyou Iwaku Moeyo Chaos](https://youtu.be/0y13j5JfKlQ) | Ushiro kara Haiyori-tai G | Haiyore! Nyaruko-san |
| [Taiyou no Mannaka e](https://youtu.be/eKrUw96FqDk) | Bivattchee | Koukyoushihen Eureka Seven |
| [Taiyou wa Yoru mo Kagayaku](https://youtu.be/ucmohl1Cvk8) | WINO | Hunter x Hunter |
| [Takaramono ni Natta Hi](https://youtu.be/-sLIAhftgHo) | Jun Maeda×yanaginagi | Kamisama ni Natta Hi |
| [Take off](https://youtu.be/tgFS8YcK5XY) | 2PM | Ao no Exorcist |
| [Takt](https://youtu.be/f_uWREhJ2Vk) | ryo (supercell) feat. Mafumafu, gaku | Takt Op.Destiny |
| [Tane o Maku Hibi](https://youtu.be/p_u5icg4vts) | Kousuke Atari | Bleach |
| [Tasogare no Starlight](https://youtu.be/C3jr3YbaEFE) | Yoshino Nanjo | Grisaia no Rakuen |
| [Tatoeba Sore wa Yuuki no Mahou](https://youtu.be/ofcT8VdZxjU) | Haruka Yamazaki | Tatoeba Last Dungeon Mae no Mura no Shounen ga Joban no Machi de Kurasu You na Monogatari |
| [Tayutau Mama ni](https://youtu.be/8aPy-O9wBcI) | Misaki | Mizu Zokusei no Mahoutsukai |
| [Te wo Tsunagou](https://youtu.be/ZhHlp1OORHo) | Shiritsu Ebisu Chugaku | Pokemon |
| [Teenage Blue](https://youtu.be/PjuFk62s1N4) | Eve | Ao no Hako |
| [Teenage Dream](https://youtu.be/Pzk3e3EWBbA) | miwa | Boruto: Naruto Next Generations |
| [Tell me](https://youtu.be/Ge_YTVsefO8) | milet | Fate/Grand Order: Zettai Majuu Sensen Babylonia |
| [TELL ME WHY](https://youtu.be/UAszkm7I_Rg) | PENPALS | Kenpuu Denki Berserk |
| [TEMPEST](https://youtu.be/DyTPc6mBY9Y) | Kaori Ishihara | Maou-sama, Retry! |
| [Tenchi Gaeshi](https://youtu.be/hTXVU_lq6zc) | NICO Touches the Walls | Haikyu |
| [Tenjou Tenge](https://youtu.be/t24uffDO96M) | Miyuna | Black Clover |
| [Tenohira](https://youtu.be/IwxKUcUoMKI) | HERO | Fairy Tail |
| [Tensei shitara Ken Deshita](https://youtu.be/Nt-ZYCuhKvo) | KISIDA KYODAN & THE AKEBOSI ROCKETS | Tensei shitara Ken Deshita |
| [Tenshi to Akuma](https://youtu.be/Wnd2irlsY8s) | GRe4N BOYZ | One Piece |
| [Tenshi-tachi no Uta](https://youtu.be/33BHjJvXAa8) | fhána | Gimai Seikatsu |
| [Tentou](https://youtu.be/qT4SALs5KBU) | sajou no hana | Dungeon ni Deai o Motomeru no wa Machigatteiru Darou ka IV |
| [TEST ME](https://youtu.be/ePXjA2jXF9I) | CHANMINA | "Oshi no Ko" |
| [Tetsu no Ori](https://youtu.be/kMrYDrwM2K8) | GRANRODEO | Bungo Stray Dogs |
| [Thank You!!](https://youtu.be/43AwELcIZ-w) | HOME MADE KAZOKU | Bleach |
| [The 1](https://youtu.be/NefIygtTu-8) | muque | One Piece |
| [The Asterisk War](https://youtu.be/DHC0kUv6_6M) | Shiena Nishizawa | Gakusen Toshi Asterisk |
| [the Beautiful World](https://youtu.be/LXqzQpWxgWU) | Ai Maeda | Kino no Tabi: The Beautiful World |
| [The Blessing](https://youtu.be/7QrZUhiTK8s) | YOASOBI | Gundam Witch from Mercury |
| [The Bravery](https://youtu.be/wUcF-k65ers) | supercell | Magi: The Labyrinth of Magic |
| [The Day](https://youtu.be/N8wfYwSDTa4) | Porno Graffitti | My Hero Academia |
| [The Eternal Song](https://youtu.be/flEBW_9ahc0) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [The Everlasting Guilty Crown](https://youtu.be/-p0IjnBhG10) | EGOIST | Guilty Crown |
| [the Fourth Avenue Cafe](https://youtu.be/h7iFEiy7-u0) | L'Arc~en~Ciel | Rurouni Kenshin: Meiji Kenkaku Romantan |
| [The Girls Are Alright!](https://youtu.be/2VtepSkxrmE) | saya | Sora yori mo Tooi Basho |
| [The Gong of Knockout](https://youtu.be/uX5L3BwyY0w) | Fear, and Loathing in Las Vegas | Baki |
| [The Great Pretender](https://youtu.be/SnIW-oOwFJs) | Freddie Mercury | Great Pretender |
| [THE HERO!!](https://youtu.be/wp_z_eLksQw) | JAM Project | One Punch Man |
| [THE last pain](https://youtu.be/yVbUXCVl-GI) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [The LiBERTY](https://youtu.be/Wa7XhKLHv9w) | Fo'xTails | Handa-kun |
| [The Other self](https://youtu.be/KmlnV_FcYTo) | GRANRODEO | Kuroko's Basketball |
| [The Other Side of the Wall](https://youtu.be/72_Z-JCxacY) | Void\_Chords feat.MARU | Princess Principal |
| [The other story](https://youtu.be/ZtWtbl_ErKI) | DOBERMAN INFINITY | Arifureta Shokugyou de Sekai Saikyou Season 3 |
| [The Perfect World](https://youtu.be/MnG6KUfnhWk) | Marty Friedman feat. Jean-Ken Johnny, KenKen | B: The Beginning |
| [The place of hope](https://youtu.be/aOXEwkENxZU) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [THE REAL FOLK BLUES](https://youtu.be/CjUVTEExfBg) | Mai Yamane | Cowboy Bebop |
| [The Real You](https://youtu.be/EBTqkqPCtbs) | Toft Willingham | Gekijouban Jujutsu Kaisen 0 |
| [THE REVO](https://youtu.be/mIJUrQVjlj4) | Porno Graffitti | Boku no Hero Academia |
| [The Rock City Boy](https://youtu.be/xxE0blTkhxI) | JAMIL | Fairy Tail |
| [The Rumbling](https://youtu.be/qpHvj5pvvhg) | SiM | Attack on Titan |
| [The Sacred Torch](https://youtu.be/XXMsN7_7cuA) | H-el-ical// | Saihate no Paladin |
| [The Sore Feet Song](https://youtu.be/nDOEejaljYY) | Ally Kerr | Mushishi |
| [The Story of Us](https://youtu.be/eDpiKwdf-wQ) | milet | Sousou no Frieren |
| [The Tower](https://youtu.be/ND8_6NSkXCY) | Alisa | Carole & Tuesday |
| [the WORLD](https://youtu.be/b4vc629T4b8) | Nightmare | Death Note |
| [theater D](https://youtu.be/BhC50WCgsjs) | MYTH & ROID | Re:Zero kara Hajimeru Isekai Seikatsu |
| [Theater of Life](https://youtu.be/eb2u_6xC4FQ) | Konomi Suzuki | Deca-Dence |
| [THERE IS A REASON](https://youtu.be/1re05dQMhzw) | Konomi Suzuki | No Game No Life Zero |
| [The♡World's♡End](https://youtu.be/gYIWQN1rIeA) | Yui Horie | Golden Time |
| [This Fffire](https://youtu.be/Shr_pHoGr2M) | Franz Ferdinand | Cyberpunk Edgerunners |
| [This game](https://youtu.be/kJ04dMmimn8) | Konomi Suzuki | No Game No Life |
| [THIS ILLUSION](https://youtu.be/UqjqRMPwN-k) | LiSA | Fate/stay night: Unlimited Blade Works |
| [This is Yuusha, but Zannen!?](https://youtu.be/q4dpGr4HYY4) | Nobuhiko Okamoto | Uchi no Ko no Tame naraba, Ore wa Moshikashitara Maou mo Taoseru kamo Shirenai. |
| [This Love](https://youtu.be/ssLMMdXJh90) | Angela Aki | Blood+ |
| [This world is yours](https://youtu.be/aP1JK8H9fn4) | Plingmin | Gintama |
| [Through My Blood \<AM\>](https://youtu.be/ujTOCZUd-i0) | Aimer | Koutetsujou no Kabaneri |
| [time](https://youtu.be/mCfYrlc_OcY) | SawanoHiroyuki\[nZk\]:ReoNa | Nanatsu no Taizai: Funnu no Shinpan |
| [TIME LEFT](https://youtu.be/B_4g3-BxH0M) | ZUTOMAYO | Chainsaw Man |
| [Timing](https://youtu.be/T1SoRBJOj2Y) | BLACK BISCUITS | ReLIFE |
| [Tiny Light](https://youtu.be/YYX9SZfDF8o) | Akari Kito | Jibaku Shounen Hanako-kun |
| [Tip Taps Tip](https://youtu.be/Oj56vmi_GVo) | HALCALI | Koukyoushihen Eureka Seven |
| [TIT FOR TAT](https://youtu.be/_F-AIS-f5xQ) | MYTH & ROID | Shinchou Yuusha: Kono Yuusha ga Ore Tueee Kuse ni Shinchou Sugiru |
| [To be with U!](https://youtu.be/WgWRMCfNxro) | angela | K |
| [To see the future](https://youtu.be/IqfDmoNDvDY) | Tomori Kusunoki | Sword Art Online Alternative: Gun Gale Online |
| [to the beginning](https://youtu.be/2psgnTAVz0E) | Kalafina | Fate Zero |
| [Tobira no Mukou e](https://youtu.be/nkKl_PBFEqY) | YeLLOW Generation | Hagane no Renkinjutsushi |
| [Tobira o Akete](https://youtu.be/F816uhjqgvU) | ANZA | Cardcaptor Sakura |
| [Tobou yo](https://youtu.be/qoasWl0lpsQ) | yama | Yomi no Tsugai |
| [Tobu Toki](https://youtu.be/LVCwdZoUFQ8) | Vaundy | Yomi no Tsugai |
| [Todokanai Koi '13](https://youtu.be/SNlkg9k-Tw0) | Rena Uehara | White Album 2 |
| [Todome no Ichigeki](https://youtu.be/v_RADg2mgP0) | Vaundy feat. Cory Wong | Spy × Family |
| [Tokeidai no Kane](https://youtu.be/lzRumY3MtnQ) | eastern youth | Golden Kamuy |
| [Toki ni wa Mukashi no Hanashi o](https://youtu.be/xS8Ujzyia4A) | Tokiko Kato | Kurenai no Buta |
| [Toki o Kizamu Uta](https://youtu.be/-AYDR7S0SCE) | Lia | Clannad: After Story |
| [Toki Sude ni Hajimari o Kizamu](https://youtu.be/CDLi4TJhC7g) | Minami Kuribayashi | Katanagatari |
| [Tokihanate!](https://youtu.be/yDChK7w4II8) | Hashimero | Witch Watch |
| [Tokohana](https://youtu.be/Ae-PcPGvQNQ) | yanaginagi | Black Bullet |
| [Tokoshie](https://youtu.be/qRUFDxuwj90) | HYDE×MY FIRST STORY | Kimetsu no Yaiba: Hashira Geiko-hen |
| [Tokyo Shandy Rendezvous](https://youtu.be/ROnMerCyv_A) | MAISONdes feat. KAF, tsumiki | Urusei Yatsura |
| [Tokyo Shoe Shine Boy](https://youtu.be/O2Ecc-LMhQY) | Teruko Akatsuki | Akira |
| [Tokyo Winter Session](https://youtu.be/IR99DA8KEGU) | HoneyWorks feat. Hiroshi Kamiya, Haruka Tomatsu, Yuki Kaji, Kana Asumi, Kenichi Suzumura, Aki Toyosaki | Itsudatte Bokura no Koi wa 10 cm Datta. |
| [Tokyo Wonder.](https://youtu.be/a_oBqex4vRE) | Nakimushi | Tokyo Revengers |
| [Tokyo's Way!](https://youtu.be/41hazqYlo-0) | Shiritsu Ebisu Chuugaku | Mashle: Shinkakusha Kouho Senbatsu Shiken-hen |
| [Tomare!](https://youtu.be/3hguR2VK3Ks) | Aya Hirano, Minori Chihara, Yuuko Gotou | Suzumiya Haruhi no Yuuutsu |
| [TOMBI](https://youtu.be/BHplf1Zl8GA) | Kvi Baba | Trigun Stampede |
| [TOMORROW](https://youtu.be/Cqp-dB7GVI8) | Machico | Kono Subarashii Sekai ni Shukufuku o! 2 |
| [tomorrow](https://youtu.be/3O34JnA_C_4) | Mikuni Shimokawa | Full Metal Panic! |
| [Tomoshibi](https://youtu.be/kUD0v9wWpcw) | DUSTCELL | Gachiakuta |
| [Tomoshibi](https://youtu.be/cCra6edZaQw) | saji | Tomodachi Game |
| [Tomoshibi Serenade](https://youtu.be/1UP7iK9Zmf0) | ChouCho | Shokei Shoujo no Virgin Road |
| [Tonari Awase](https://youtu.be/o6eqqaVzjhU) | Chinatsu Matsumoto | Otonari ni Ginga |
| [Tonari no Totoro](https://youtu.be/FA9Ho0i1MiQ) | Azumi Inoue | Tonari no Totoro |
| [Tone](https://youtu.be/PDH5U8guOAU) | Shouta Aoi | Kono Oto Tomare! |
| [TONIGHT TONIGHT TONIGHT](https://youtu.be/UWHfqrAy410) | BEAT CRUSADERS | Bleach |
| [Tooi Nioi](https://youtu.be/WsNCNandECs) | YO-KING | Gintama |
| [TOP -Japanese ver.-](https://youtu.be/jKyrPBRLfCA) | Stray Kids | Kami no Tou |
| [Toppakou](https://youtu.be/ylaAXMpXh5g) | SUPER BEAVER | Haikyuu!!: To the Top |
| [TORCH](https://youtu.be/ZlRn71T9bDI) | Lia | Clannad: After Story |
| [Torch of Liberty](https://youtu.be/ZL2gAuU4Fmo) | KANA-BOON | Enen no Shouboutai: Ni no Shou |
| [Torches](https://youtu.be/_jTCDPWy0tw) | Aimer | Vinland Saga |
| [Tot Musica](https://youtu.be/je5zd1nFdyk) | Ado | One Piece Film: Red |
| [Touch off](https://youtu.be/GA9Yw5t-Mto) | UVERworld | The Promised Neverland |
| [Tougenkyou Alien](https://youtu.be/OXJF1SvYeck) | serial TV drama | Gintama' |
| [Toumei](https://youtu.be/jJiHrLUfBX0) | Novelbright | Koori no Jouheki |
| [Toumei Datta Sekai](https://youtu.be/cMFrkiC8A48) | Motohiro Hata | Naruto Shippuden |
| [Trace](https://youtu.be/zndGiDC2aTQ) | milet | Sousou no Frieren |
| [TRASH CANDY](https://youtu.be/bjAj08pK_M8) | GRANRODEO | Bungo Stray Dogs |
| [Trick Art](https://youtu.be/A1sNn3maOW0) | Ryujin Kiyoshi | Yamada-kun to Lv999 no Koi o Suru |
| [Trigger](https://youtu.be/oT33MXomUPs) | Yuuki Ozaki(from Galileo Galilei) | Zankyou no Terror |
| [Trinity Cross](https://youtu.be/fU3kE_gnXUE) | Nana Mizuki | Rosario to Vampire Capu2 |
| [Trouble Maker](https://youtu.be/U15kabhz9zE) | KANIKAPILA | Naruto Shippuuden |
| [True Blue Traveler](https://youtu.be/M9asnx95Zvc) | Minami Kuribayashi | IS: Infinite Stratos 2 |
| [TRUE FOOL LOVE](https://youtu.be/XNeOPXrjrno) | Liyuu | Fuufu Ijou, Koibito Miman |
| [TRUE STORY](https://youtu.be/HlIyd8UzSjs) | SCREEN mode | Bungo Stray Dogs |
| [Trust in you](https://youtu.be/-J53vFGqffA) | sweet ARMS | Date A Live II |
| [Trust Me](https://youtu.be/IogwAqWz7uA) | Yuya Matsushita | Durarara!! |
| [TRUTH](https://youtu.be/Fdjzl8hJg_s) | TWO-MIX | Meitantei Conan |
| [Tsubasa](https://youtu.be/s9u7oQ7aaV0) | Shion Wakayama | Mushoku Tensei II: Isekai Ittara Honki Dasu |
| [Tsubasa o Kudasai](https://youtu.be/PLAHsB7EJpA) | Megumi Hayashibara with Special Kids | Evangelion Shin Gekijouban: Ha |
| [Tsubomi](https://youtu.be/9kyiykgZp2Y) | Omoinotake | Boku no Hero Academia |
| [Tsugihagi no Tsubasa](https://youtu.be/H5rntYkEUZc) | Soraru | 2.5-jigen no Ririsa |
| [Tsuioku Merry-Go-Round](https://youtu.be/w4X8cYeakPM) | onelifecrew | Fairy Tail |
| [Tsuki ga Kirei](https://youtu.be/Yeyo54qc4Cg) | Nao Toyama | Tsuki ga Kirei |
| [Tsuki ni Negau](https://youtu.be/RDuHsE_PkaE) | sorato | Isshun de Chiryou shiteita no ni Yakutatazu to Tsuihou sareta Tensai Chiyushi, Yami Healer toshite Tanoshiku Ikiru |
| [Tsuki ni Ukabu Monogatari](https://youtu.be/SiP3e1bD4F4) | YURiKA | Beastars |
| [Tsuki no Fune](https://youtu.be/fTACwX3HyDo) | Atarayo | Ansatsu Kyoushitsu |
| [Tsuki no Mou Hanbun](https://youtu.be/PWavjarfaK8) | AIKI & AKINO from bless4 | Mahoutsukai no Yome |
| [Tsuki no Ookisa](https://youtu.be/C3dPPRHUuK0) | Nogizaka46 | Naruto Shippuuden |
| [Tsuki to Hoshizora](https://youtu.be/4XdvI1z1ocU) | KanoeRana | Tonikaku Kawaii |
| [Tsuki to Taiyou](https://youtu.be/r_xSBBkUtew) | shela | One Piece |
| [Tsuki to Watashi no Kakurenbo](https://youtu.be/ZpLQ082Njmg) | yutori | Witch Watch |
| [Tsukiakari](https://youtu.be/xdY-nijUawg) | Rie fu | Darker than Black: Kuro no Keiyakusha |
| [Tsukiakari](https://youtu.be/1PmGCW6AJBk) | Sora Amamiya | Akame ga Kill! |
| [Tsukiakari no Monologue](https://youtu.be/C27ZzBqlNAQ) | AKINO arai×AKINO from bless4 | Hachi-nan tte, Sore wa Nai Deshou! |
| [Tsukikage to Buranko](https://youtu.be/uVgT1yzaoOM) | nano.RIPE | Hanasaku Iroha |
| [Tsukiyo no Tact](https://youtu.be/0GzwToM0Wj0) | Sou | Saikyou Onmyouji no Isekai Tenseiki |
| [Tsumabiku Hitori](https://youtu.be/p_4S2ugrUAw) | nano.RIPE | Hataraku Maou-sama! |
| [Tsumari wa Itsumo Kujikenai!](https://youtu.be/D2PAGHD-qT8) | NEGI☆U | Jahy-sama wa Kujikenai! |
| [Tsumasaki](https://youtu.be/yfUh7irODkM) | OreSkaBand | Bleach |
| [Tsumetai Heya, Hitori](https://youtu.be/LC2o-QbiwUM) | Mikako Komatsu | K |
| [Tsumujikaze](https://youtu.be/yvpZ9tgoMiU) | Sumire Morohoshi | Honzuki no Gekokujou: Shisho ni Naru Tame ni wa Shudan o Erandeiraremasen |
| [Tsunagu Kizuna](https://youtu.be/NAGTD9S4XN4) | Team.Nekokan \[Neko\] featuring. Junca Amaoto | Yosuga no Sora |
| [Tsunagu Kizuna Tsutsumu Kodoku](https://youtu.be/L2wEPkBOj1Y) | StylipS | Fate/kaleid liner Prisma☆Illya |
| [Tsunaida Te](https://youtu.be/zagLwBWXH4s) | Lil'B | Hagane no Renkinjutsushi: Brotherhood |
| [Tsurupeta](https://youtu.be/JPSar-EZjI8) | Hisako Kanemoto | Kotoura-san |
| [Tsuyogari](https://youtu.be/NlyAcRVVKNs) | Shoko Nakagawa | Beelzebub |
| [Tsuyogari LOSER](https://youtu.be/n-LuTSD3Gkk) | ЯeaL | Boruto: Naruto Next Generations |
| [Tsuyogaru Girl](https://youtu.be/HZgpZCk_tbc) | BotchiBoromaru feat. Mossa (from Necry Talkie) | Make Heroine ga Oosugiru! |
| [Turing Love](https://youtu.be/npSw6gt4PqI) | Akari Nanao feat. Sou | Rikei ga Koi ni Ochita node Shoumei Shitemita. |
| [Tutti!](https://youtu.be/3Fv9q5uDEDE) | Kitauji Quartet | Hibike! Euphonium |
| [Tweedia](https://youtu.be/sF94kFAq0qU) | Rei Yasuda | Pokemon |
| [Twilight Fuzz](https://youtu.be/bgKRNWqqeoA) | THIS IS JAPAN | Boruto: Naruto Next Generations |
| [twilight little star](https://youtu.be/Va_9I-jXQ6Y) | ChouCho | Masamune-kun no Revenge R |
| [Twilight ni Kienaide](https://youtu.be/pG73Xg6dAxs) | Yumi Hara | Ore ga Ojou-sama Gakkou ni "Shomin Sample" toshite Gets♥Sareta Ken |
| [Twinkle Snow '13](https://youtu.be/qG74e8MaiCY) | Akari Tsuda | White Album 2 |
| [Twinkling star](https://youtu.be/aSt26XTBj0E) | Dropstars | Poputepipikku |
| [Two souls -toward the truth-](https://youtu.be/q1bOcZelrlY) | fripSide | Owari no Seraph: Nagoya Kessen-hen |
| [Type: Wild](https://youtu.be/GDj0v8HMmus) | Shoko Nakagawa | Pokemon |

</details>

<details><summary><b>U</b> (44)</summary>

| Song | Artist | Anime |
|---|---|---|
| [U](https://youtu.be/wyzpqC42bCk) | millennium parade × Kaho Nakamura | Ryuu to Sobakasu no Hime |
| [U can do it!](https://youtu.be/APJHNI5a0J8) | DOMINO | Naruto Shippuuden |
| [Ubiquitous dB](https://youtu.be/ozx4R6usDbw) | Sayaka Kanda | Gekijouban Sword Art Online: Ordinal Scale |
| [Uchiage Hanabi](https://youtu.be/KKP-mgYhjjY) | DAOKO x Kenshi Yonezu | Fireworks |
| [Uchiage Hanabi](https://youtu.be/yuTesDwv6uA) | DAOKO×Kenshi Yonezu | Uchiage Hanabi, Shita kara Miru ka? Yoko kara Miru ka? |
| [Uchuu no Kakehashi](https://youtu.be/8XprhliS7y0) | Kei Ogura | Ginga Eiyuu Densetsu |
| [Uchuu Tetsujin Kyoudain](https://youtu.be/W3hNlqg5804) | Aya Hirano | Lucky☆Star |
| [Ue o Muite Hakobou](https://youtu.be/-MVg4qotfl0) | POLYSICS with Junya Enoki & Yoko Hikasa | Hataraku Saibou Black |
| [Ultimate☆MAGIC](https://youtu.be/FhKLgStWMeI) | i☆Ris | Kenja no Mago |
| [Umi to Shinju](https://youtu.be/M1zeI98AYSk) | JUNNA | Kaizoku Oujo |
| [UN-APEX](https://youtu.be/ti6Mbd5Tx-0) | TK from Ling tosite sigure | Ore dake Level Up na Ken: Arise from the Shadow |
| [Unbalance na Kiss o Shite](https://youtu.be/uGvCm_S5fgE) | Hiro Takahashi | Yuu☆Yuu☆Hakusho |
| [Under Star](https://youtu.be/gKKki0QYP70) | SHOCKING LEMON | Hajime no Ippo |
| [Under The Honey Shine](https://youtu.be/Dis6u1qFzC8) | Maon Kurosaki | Gakuen Mokushiroku: Highschool of the Dead |
| [UNDER THE TREE](https://youtu.be/XODtqpgaox0) | SiM | Shingeki no Kyojin: The Final Season - Kanketsu-hen |
| [UNDERGROUND](https://youtu.be/MlNpe2FxJXw) | HIGH VOLTAGE | Tengen Toppa Gurren Lagann |
| [Underground River (opening version)](https://youtu.be/cMy0xkzbxfs) | Kevin Penkin ft.Raj Ramayya | Made in Abyss |
| [Unending Wish](https://youtu.be/16izXZuwaxA) | Void\_Chords feat. MindaRyn | Arifureta Shokugyou de Sekai Saikyou Season 3 |
| [→unfinished→](https://youtu.be/HR8TZn-xKk4) | KOTOKO | Accel World |
| [UNION](https://youtu.be/CUCh9TqLUso) | OxT | SSSS.GRIDMAN |
| [Unknown Vision](https://youtu.be/xANQxzTx4Os) | Akino Arai | Maoyuu Maou Yuusha |
| [unlasting](https://youtu.be/z9N_5CcYAio) | LiSA | Sword Art Online: Alicization - War of Underworld |
| [Unmei](https://youtu.be/sr64HLNkjCg) | sumika | Dungeon Meshi |
| [Unmei no Kimi](https://youtu.be/LjuJgrdh5eY) | Mega Shinnosuke | Seihantai na Kimi to Boku |
| [Unmei-chan](https://youtu.be/kovJb35kpvA) | Ikimonogakari | Yozakura-san Chi no Daisakusen |
| [Unmei?](https://youtu.be/g07glt58MLQ) | Amane Shindo, Rie Takahashi, Lynn, Kanon Takao | Kimi no Koto ga Daidaidaidaidaisuki na 100-nin no Kanojo |
| [unravel](https://youtu.be/C0ppulkmXPw) | TK from Ling tosite sigure | Tokyo Ghoul |
| [Update](https://youtu.be/xukS_dTfK1w) | miwa | Boku no Hero Academia |
| [Uragiri no Yuuyake](https://youtu.be/OTXYhpXezQ8) | THEATRE BROOK | Durarara |
| [Uragirimono no Requiem](https://youtu.be/x06wB8UDxMI) | Daisuke Hasegawa | JoJo no Kimyou na Bouken: Ougon no Kaze |
| [URL](https://youtu.be/24Qd89cT2U4) | Ami Sakaguchi | Horimiya: Piece |
| [Uso](https://youtu.be/8OZpBLAULNI) | SID | Fullmetal Alchemist Brotherhood |
| [Uso ja Nai](https://youtu.be/z5-WTtgT8eE) | Soushi Sakiyama | Boku no Hero Academia |
| [Uso no Hibana](https://youtu.be/WRhDPIfdMMc) | 96neko | Kuzu no Honkai |
| [Usotsuki](https://youtu.be/utpMm8qi4hg) | Yorushika | Nakitai Watashi wa Neko o Kaburu |
| [Usubeni](https://youtu.be/lgi2Nfr0UlM) | LACCO TOWER | Dragon Ball Super |
| [Usurahi Shinjuu](https://youtu.be/0qymtn27PoM) | Megumi Hayashibara | Shouwa Genroku Rakugo Shinjuu |
| [Utakata Hanabi](https://youtu.be/-JLHDmpgP8w) | supercell | Naruto Shippuuden |
| [Utopia](https://youtu.be/dkPE8EDBFAw) | 04 Limited Sazabys | Radiant |
| [Utopia](https://youtu.be/Z2oSQCQWNXs) | Keina Suda | Tsuki ga Michibiku Isekai Douchuu Dai Ni Maku |
| [Utopia Gaku Gairon](https://youtu.be/zYuz9umHgxA) | DIALOGUE+ | Lv2 kara Cheat datta Moto Yuusha Kouho no Mattari Isekai Life |
| [Utsukushiki Zankoku na Sekai](https://youtu.be/BbTR1i2UrqM) | Yoko Hikasa | Shingeki no Kyojin |
| [Uuuuus!](https://youtu.be/W0WHjrUtrsc) | Hiroshi Kitadani | One Piece |
| [Uzu to Uzu](https://youtu.be/0OmteKsPdak) | NICO Touches the Walls | Arslan Senki |

</details>

<details><summary><b>V</b> (22)</summary>

| Song | Artist | Anime |
|---|---|---|
| [V (Volt)](https://youtu.be/AE_35FPXZ-Q) | Yusuke | Pokemon |
| [V.I.P](https://youtu.be/ZKAxYKc_GeI) | SID | Magi |
| [Vanilla Salt](https://youtu.be/wBQPW6lxQZM) | Yui Horie | Toradora! |
| [veil](https://youtu.be/xj-4fxPo2JQ) | Keina Suda | Fire Force |
| [Velonica](https://youtu.be/TJmRY3IFJgA) | Aqua Timez | Bleach |
| [Vengeance](https://youtu.be/wMFUfVoYsI8) | coldrain | Ninja Kamui |
| [Venus to Jesus](https://youtu.be/jirLJ76W5mc) | Etsuko Yakushimaru | Arakawa Under the Bridge |
| [VERMILLION](https://youtu.be/yphVXeoGy8I) | Maon Kurosaki | Drifters |
| [Vidro Moyou](https://youtu.be/5WRJTe6avu4) | yanaginagi | Ano Natsu de Matteru |
| [Viewtiful Days!](https://youtu.be/DxpAhTR6_oo) | Azumi Waki | Slime Taoshite 300-nen, Shiranai Uchi ni Level Max ni Nattemashita |
| [Violet Snow](https://youtu.be/eEdNYXaBrsI) | Aira Yuuki | Violet Evergarden |
| [Virtue and Vice](https://youtu.be/PFpYAt_d6YM) | Fear, and Loathing in Las Vegas | Gokukoku no Brynhildr |
| [Vital](https://youtu.be/1UKVmfUWwL8) | Masaaki Endoh | Satsuriku no Tenshi |
| [Viva Namida](https://youtu.be/Qv7e8MZRIEQ) | Yasuyuki Okamura | Space☆Dandy |
| [Vivace!](https://youtu.be/TsmnaZ3VZK0) | Kitauji Quartet | Hibike! Euphonium 2 |
| [ViViD](https://youtu.be/AiiM5wpWmzk) | May'n | Blood Lad |
| [VIVID VICE](https://youtu.be/DEZd8I6QMIM) | Who-ya Extended | Jujutsu Kaisen |
| [voice](https://youtu.be/nNWpq5QlYyo) | CLOUD | Yu☆Gi☆Oh! Duel Monsters |
| [VOICE](https://youtu.be/cnYEO7irGOg) | ZAQ | Chu-2 Byou demo Koi ga Shitai! Ren |
| [Volt Tackle](https://youtu.be/qINKPKmJ59g) | DECO\*27 feat. Hatsune Miku | Pokemon |
| [VOLTAGE](https://youtu.be/P51M2a1biGE) | Anly | Boruto: Naruto Next Generations |
| [VORACITY](https://youtu.be/UhazA6PvjHA) | MYTH & ROID | Overlord |

</details>

<details><summary><b>W</b> (70)</summary>

| Song | Artist | Anime |
|---|---|---|
| [W:Wonder tale](https://youtu.be/b6Gu-GHXouk) | Yukari Tamura | Ore no Kanojo to Osananajimi ga Shuraba Sugiru |
| [Wa -cycle-](https://youtu.be/SP-k9OeA2Ts) | Hana Itoki | Mahoutsukai no Yome |
| [Waga Routashi Aku no Hana](https://youtu.be/52MyfphGa5M) | ALI PROJECT | Code Geass: Hangyaku no Lelouch R2 |
| [Wagamama](https://youtu.be/Oa-K8QYAFrg) | Alisa Takigawa | Domestic na Kanojo |
| [Wagamama MIRROR HEART](https://youtu.be/c0vSh5uV3Ao) | Ayaka Ohashi | Masamune-kun no Revenge |
| [Waiting for the rain](https://youtu.be/vgAopceoMgk) | Maaya Sakamoto | Gakusen Toshi Asterisk |
| [Waiting So Long](https://youtu.be/z9ZrOxkiCi4) | Silver Fins | Kenpuu Denki Berserk |
| [Wake up!](https://youtu.be/KfwhApeV5ZE) | AAA | One Piece |
| [WALK](https://youtu.be/tFUDwtZ_Mvg) | OLDCODEX | Kuroko no Basuke |
| [WALK](https://youtu.be/xZMFEcHg-08) | VK Blanka | Shikioriori |
| [Walk Like An Egyptian](https://youtu.be/2dRN1MH2rlU) | Bangles | JoJo no Kimyou na Bouken: Stardust Crusaders |
| [walk no Yakusoku](https://youtu.be/ZAe8aYi5v14) | nangi | Shiki |
| [Walk on your way](https://youtu.be/RHrLHckGkMA) | Eir Aoi | Tensei shitara Slime Datta Ken Dai 4 Ki |
| [Wasuregataki](https://youtu.be/NQ2DJeTRCoY) | Huwie Ishizaki | Dr. Stone: New World |
| [Wasurenai Tame ni](https://youtu.be/FF6znakfXLI) | yanaginagi | Black Bullet |
| [Watashi no Koe](https://youtu.be/Uex2SQVn3Gw) | Inori Minase | Kokoro ga Sakebitagatterun Da. |
| [Watashi no Na wa Blue](https://youtu.be/jSWt2fk_7CE) | Have a Nice Day! | Tenkuu Shinpan |
| [Watashi no Sekai](https://youtu.be/2sdaB1OYLIg) | Megumi Nakajima | Fuuka |
| [Watashi o Mitsukete.](https://youtu.be/8Q85Lg-ydKc) | savage genius | Pandora Hearts |
| [Watch me!](https://youtu.be/ttfLNUIYXH0) | YOASOBI | Witch Watch |
| [WATSON](https://youtu.be/2LDfCbKXJLE) | PETITE MELLER FEAT. OSLO GREEN | Cyberpunk: Edgerunners 2 |
| [WAVE](https://youtu.be/WiI0r0LctBE) | Vijandeux | Gintama |
| [Wayawayawaa!](https://youtu.be/jpU73Oyn3Ws) | Asaka | Dosanko Gal wa Namaramenkoi |
| [We Are!](https://youtu.be/2mXQ4rqzFSQ) | Hiroshi Kitadani | One Piece |
| [We Are!~7-nin no Mugiwara Kaizoku-danpen](https://youtu.be/MV5_CY3GucQ) | 7-nin no Mugiwara Kaizoku-dan | One Piece |
| [We Go!](https://youtu.be/IgEuCx2hYso) | Hiroshi Kitadani | One Piece |
| [We Gotta Fight](https://youtu.be/p3AQKWlhXaM) | XY | Gintama |
| [We Gotta Power](https://youtu.be/sUtmqZ634qY) | Hironobu Kageyama | Dragon Ball Z |
| [We're not alone](https://youtu.be/o57sPCm3JBw) | coldrain | Rainbow: Nisha Rokubou no Shichinin |
| [Welcome My Friend](https://youtu.be/AWxk7ZsB54c) | OKAMOTO'S | Fugou Keiji Balance: Unlimited |
| [What is justice?](https://youtu.be/vu2D3lzH7Y0) | BAND-MAID | Tougen Anki |
| [WHEELER-DEALER](https://youtu.be/ItS8ujfGp2U) | OxT | Gekijouban Overlord: Sei Oukoku-hen |
| [Where Do We Go?](https://youtu.be/FYEADME-S9k) | OKAMOTO'S | Dr. Stone: New World |
| [Wherever](https://youtu.be/H3AdtI3BN20) | Minori Suzuki | Kuro no Shoukanshi |
| [Wherever remix](https://youtu.be/fyRNGj4qLrU) | Minori Suzuki | Kuro no Shoukanshi |
| [White Noise](https://youtu.be/kWkRqhRGzUo) | Official HIGE DANdism | Tokyo Revengers |
| [White White Snow](https://youtu.be/vIWKuW5Cgsk) | nonoc | Re:Zero kara Hajimeru Isekai Seikatsu: Memory Snow |
| [White Wishes](https://youtu.be/lqlD-T04-GI) | 9nine | Tonari no Kaibutsu-kun |
| [whiz](https://youtu.be/xbT072qVq8A) | TrySail | Koyomimonogatari |
| [Who am I?](https://youtu.be/7ND6uJBCCcc) | (K)NoW\_NAME:Ayaka Tachibana & NIKIIE | Dorohedoro |
| [Who are you?](https://youtu.be/n-mmiS5UuNw) | PELICAN FANCLUB | Boruto: Naruto Next Generations |
| [Who What Who What](https://youtu.be/EgL-AlqUvkk) | Ling tosite sigure | Gekijouban Psycho-Pass |
| [Who's Theme](https://youtu.be/2loY-oxBE64) | MINMI | Samurai Champloo |
| [Why? RED induction](https://youtu.be/pqb4m84RsLE) | MYTH & ROID | Youjo Senki II |
| [Wild Side](https://youtu.be/u5heWZ9occg) | ALI | Beastars |
| [Will](https://youtu.be/Wwy3f3GZ_UA) | IVE | Pokemon |
| [WILL](https://youtu.be/kzFO0Vj4Uu4) | TRUE | Gekijouban Violet Evergarden |
| [will-ill](https://youtu.be/WkIpCKfOO8A) | TK from Ling tosite sigure | Code Geass: Hangyaku no Lelouch |
| [WIN](https://youtu.be/rSHbV5010kw) | CIX | The God of High School |
| [Wind](https://youtu.be/WqGOaOHu5uY) | Akeboshi | Naruto |
| [Winding Road](https://youtu.be/VbAal3Rp27Q) | MAN WITH A MISSION | Golden Kamuy |
| [WINNER](https://youtu.be/PZ_N9AKnebk) | Shugo Nakamura | Blue Lock |
| [Winter sleep](https://youtu.be/1OzJVlp-qO4) | OLIVIA inspi' REIRA(TRAPNEST) | Nana |
| [Wired Life](https://youtu.be/mLOjfP1BdVQ) | Meisa Kuroki | Ao no Exorcist |
| [Wish](https://youtu.be/9yckAlPbWPA) | OLIVIA inspi' REIRA(TRAPNEST) | Nana |
| [Wish](https://youtu.be/1U_Fsq-4GuM) | Sowelu | D.Gray-man |
| [Wish on](https://youtu.be/H4cChTyU75U) | LONGMAN | Boruto: Naruto Next Generations |
| [WITH](https://youtu.be/Rvp_C_UKF2Y) | Minami Kuribayashi | Hataraku Maou-sama!! |
| [With You / With Me](https://youtu.be/Xe84vFQPvjA) | 9nine | Magi: The Kingdom of Magic |
| [Within](https://youtu.be/urJ8Cntv8PQ) | Mili | Goblin Slayer |
| [Without Love](https://youtu.be/jIhBMFZAkgE) | LMYK | Vinland Saga Season 2 |
| [Wonderful Days](https://youtu.be/zJfox_oTQUM) | ONE☆DRAFT | Gintama |
| [Wonderful Life](https://youtu.be/4xhuNgd0Z2k) | Mikio Sakai | Planetes |
| [WONDERFUL WONDER](https://youtu.be/4TT5Soav8O0) | EDOGA-SULLIVAN | Midara na Ao-chan wa Benkyou ga Dekinai |
| [Wonderful Wonder World\*](https://youtu.be/L8poB0D_ExU) | Yun\*chi | Log Horizon |
| [Wonderland](https://youtu.be/cq_YvgOXohg) | FLiP | Gintama' |
| [WORLD END](https://youtu.be/g9MbO7FIJ6o) | FLOW | Code Geass |
| [World Is Mine](https://youtu.be/4b3MWBj6niY) | HUMBREADERS | Meikyuu Black Company |
| [World-Line](https://youtu.be/vRK8eVS-KDw) | Asami Imai | Steins;Gate 0 |
| [W●RK](https://youtu.be/I0Oa-4s9aZ8) | millennium parade × Ringo Sheena | Jigokuraku |

</details>

<details><summary><b>X</b> (2)</summary>

| Song | Artist | Anime |
|---|---|---|
| [X-encounter](https://youtu.be/mhGKpUGrfXg) | Maon Kurosaki | Tokyo Ravens |
| [X.U.](https://youtu.be/3jXiv7C_PVE) | SawanoHiroyuki\[nZk\]:Gemie | Owari no Seraph |

</details>

<details><summary><b>Y</b> (65)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Yadoriboshi](https://youtu.be/aESnSSRKzwg) | Itowokashi | Sousei no Onmyouji |
| [Yake Ochinai Tsubasa](https://youtu.be/2kBD6ZueXNo) | Aoi Tada | Charlotte |
| [Yako](https://youtu.be/0mIumii4S-4) | Yorushika | Nakitai Watashi wa Neko o Kaburu |
| [Yakusoku](https://youtu.be/QZZocDOcHMo) | Friends | Horimiya |
| [Yamato Nadeshiko Education](https://youtu.be/PW_-JlF7ugQ) | Triple Booking | Seitokai Yakuindomo |
| [YAMAZAKURA](https://youtu.be/iZGleXXX1pI) | Taeko Ohnuki | Cider no You ni Kotoba ga Wakiagaru |
| [Yamiyo](https://youtu.be/B33EUS0sEW4) | Eve | Dororo |
| [Yasashii Boukyaku](https://youtu.be/57HsXTjPUko) | Minori Chihara | Suzumiya Haruhi no Shoushitsu |
| [Yasashii Sekai](https://youtu.be/NQCuqq5SJ5k) | Azusa Tadokoro | Kami-tachi ni Hirowareta Otoko |
| [Yasashii Suisei](https://youtu.be/tVjvDBD80fo) | YOASOBI | Beastars |
| [Yasashisa ni Tsutsumareta Nara](https://youtu.be/2gAGzN4rjHY) | Yumi Arai | Majo no Takkyuubin |
| [Yasashisa no Namae](https://youtu.be/nB6MUavBNig) | Aina Suzuki | Monster Musume no Oisha-san |
| [Yasashisa no Riyuu](https://youtu.be/_fK8sE0Ifvo) | ChouCho | Hyouka |
| [Yeah! Break! Care! Break!](https://youtu.be/-ibZ3SaSIJ0) | Takayoshi Tanimoto (Dragon Soul) | Dragon Ball Kai |
| [Yellow Brick Road](https://youtu.be/ABL3daZyTgY) | ONE OR EIGHT | Black Clover |
| [Yellow Moon](https://youtu.be/9PG7r1hNWkE) | Akeboshi | Naruto |
| [YELL~Kagayaku Tame no Mono~](https://youtu.be/PNbqEGwaehE) | Sata Andagi | Fairy Tail |
| [Yesterday (Movie ver.)](https://youtu.be/xtFAmapbTbY) | Official HIGE DANdism | Hello World |
| [Yoake no Ryuuseigun](https://youtu.be/oWcxjN5RFdk) | SCANDAL | Pokemon |
| [Yoake no Uta](https://youtu.be/WmSgZLY8ZaI) | jo0ji | Jujutsu Kaisen: Shimetsu Kaiyuu - Zenpen |
| [Yoake Umare Kuru Shoujo](https://youtu.be/OpZ1m82hCn8) | Yoko Takahashi | Shakugan no Shana |
| [Yofukashi no Uta](https://youtu.be/zArhnXbh3Yc) | Creepy Nuts | Call of the Night |
| [Yoimachi Cantare](https://youtu.be/vTDSUOlLhwg) | Kouro Machikado | Machikado Mazoku |
| [Yokan](https://youtu.be/FyY0mzNdcgE) | heidi. | Kaichou wa Maid-sama! |
| [Yokubou o Sakebe!!!!](https://youtu.be/RbSW_joD1T4) | OKAMOTO'S | Naruto Shippuuden |
| [Yoru ga Akeru](https://youtu.be/_UE3NNYOAxs) | Given | Eiga Given |
| [Yoru ni Ukabu](https://youtu.be/hosk8IuLfDQ) | Hak Nakamura | Tongari Boushi no Atelier |
| [Yoru no Kuni](https://youtu.be/5HMA_VnZ1dk) | Annabel | Gangsta. |
| [Yoru wa Nemureru kai?](https://youtu.be/Ca6u6YMnyWw) | flumpool | Ajin |
| [You](https://youtu.be/34wQQnerT4c) | May'n | Mahoutsukai no Yome |
| [YOU](https://youtu.be/_VpSJvoQrXc) | tsutchie feat.KAZAMI | Samurai Champloo |
| [You are the only one](https://youtu.be/8QyioMu3jvg) | Kotono Mitsuishi | Evangelion Shin Gekijouban: Jo |
| [You Can't Run From Yourself](https://youtu.be/hcQ_p1lgxiA) | Aurora | Kaijuu 8-gou |
| [You Only Live Once](https://youtu.be/eC8llBsZYzQ) | YURI!!! on ICE feat. w.hatano | Yuri!!! on Ice |
| [Your Name](https://youtu.be/IewxynZA6Qo) | Little Glee Monster | Vanitas no Karte |
| [Your song\*](https://youtu.be/f7FOGh1r87Y) | Yun\*chi | Log Horizon |
| [YOUTHFUL](https://youtu.be/_uA6gdKjxw4) | 99RadioService | Chihayafuru |
| [youthful beautiful](https://youtu.be/R9sCQhbjieI) | Maaya Uchida | SSSS.GRIDMAN |
| [YOUTHFUL ~from Studio Yamato~](https://youtu.be/0ObVQcGUXP0) | 99RadioService | Chihayafuru |
| [Yubi Bouenkyou](https://youtu.be/REUPyFuZuJQ) | Nogizaka46 | Magi: The Labyrinth of Magic |
| [Yuke](https://youtu.be/r2t7T-i5COA) | LiSA | Gekijouban Sword Art Online: Progressive - Hoshi Naki Yoru no Aria |
| [Yuke! Yuke! Kawaguchi Hiroshi](https://youtu.be/DDg35UIDlto) | Tatsuo Kamon | Sora no Otoshimono |
| [Yuki Hanabi](https://youtu.be/KRajpEWjYuQ) | Saori Hayami | Fuuka |
| [Yuki no Hana](https://youtu.be/7wmC_xX_JJU) | Mika Nakashima | ReLIFE |
| [Yuki no Ne](https://youtu.be/2M5Vq57sUdU) | Novelbright | Yubisaki to Renren |
| [Yuki no Tsubasa](https://youtu.be/lDUP5dSc5PU) | redballoon | Gintama |
| [Yukitoki](https://youtu.be/rbgLbOssILo) | yanaginagi | Yahari Ore no Seishun Love Come wa Machigatteiru. |
| [Yume Cinderella](https://youtu.be/q__NWw3cwRs) | Momo Asakura | Araburu Kisetsu no Otome-domo yo. |
| [Yume de Sekai o Kaeru Nara](https://youtu.be/Qc_A7Qub9sU) | ARCANA PROJECT | Kaifuku Jutsushi no Yarinaoshi |
| [Yume no Ito](https://youtu.be/2Yh3NwfKyho) | Akari Kito | Mato Seihei no Slave |
| [Yume no Manual](https://youtu.be/B8DQGQ1KSDM) | CHERRYBLOSSOM | Katekyou Hitman Reborn! |
| [Yume no Tsuzuki](https://youtu.be/NPc__cmzLL8) | Konomi Suzuki | Sakura-sou no Pet na Kanojo |
| [Yume no Tsuzuki e](https://youtu.be/pTRtuYtUd_w) | surface | D.Gray-man |
| [Yume o Daite ~Hajimari no Crissroad~](https://youtu.be/0nsNcMTO5-I) | Rake | Naruto Shippuuden |
| [Yume o Te ni, Modoreru Basho mo Nai Hibi o](https://youtu.be/8Alp-waM9_U) | FranChouChou | Zombie Land Saga Revenge |
| [Yume Sekai](https://youtu.be/U7ETmpacZOE) | Haruka Tomatsu | Sword Art Online |
| [#Yume wa Mijikashi Koiseyo Otome](https://youtu.be/XL0_Yl3waf0) | Akiho Suzumoto | Yumemiru Danshi wa Genjitsushugisha |
| [Yume-iro Compass](https://youtu.be/PkbGvf3Qsb0) | fourfolium | New Game!! |
| [Yura Yura](https://youtu.be/et63MxFi6mU) | Hearts Grow | Naruto |
| [Yuu](https://youtu.be/kn-0CEAi-gg) | Yuzu | Pokemon |
| [Yuugure no Tori](https://youtu.be/akKQ3N6Lk2I) | Shinsei Kamattechan | Attack on Titan |
| [Yuukei Yesterday](https://youtu.be/FYDhRZZf0dk) | Jin ft. LiSA | Mekakucity Actors |
| [Yuukyou Seishunka](https://youtu.be/FtGL1UJ2PM8) | ALI PROJECT | Code Geass: Hangyaku no Lelouch |
| [Yuusha](https://youtu.be/M4-XU0a2hf0) | YOASOBI | Frieren |
| [Yuzurenai](https://youtu.be/dXXqj1wDME4) | Chiai Fujikawa | Tate no Yuusha no Nariagari Season 2 |

</details>

<details><summary><b>Z</b> (26)</summary>

| Song | Artist | Anime |
|---|---|---|
| [Zankoku na Tenshi no Thesis](https://youtu.be/xyVatKhd4s4) | Yoko Takahashi | Shinseiki Evangelion |
| [Zankoku na Yoru ni Kagayake](https://youtu.be/XMCxgVHD0Iw) | LiSA | Gekijouban Kimetsu no Yaiba: Mugenjou-hen Dai Isshou - Akaza Sairai |
| [Zankoku na Yume to Nemure](https://youtu.be/Q2MYkD4k4iA) | Minami Kuribayashi | Kaifuku Jutsushi no Yarinaoshi |
| [Zankyosanka](https://youtu.be/d6NPs3OQIAU) | Aimer | Demon Slayer |
| [Zattou, Bokura no Machi](https://youtu.be/MSmfAa_oSqE) | TOGENASHI TOGEARI | Girls Band Cry |
| [Zeitaku na Saji](https://youtu.be/KeJ4sIFqetU) | Van de Shop | Tondemo Skill de Isekai Hourou Meshi |
| [Zen](https://youtu.be/XHuBR4nAjrE) | BAND-MAID | Zenshuu. |
| [Zen Zen Zense movie ver.](https://youtu.be/Mw66DyjQxBI) | RADWIMPS | Kimi no Na wa. |
| [Zenryoku☆Summer!](https://youtu.be/IvpJ2A54rso) | angela | Aho-Girl |
| [Zenzen Tomodachi](https://youtu.be/Ioa3WSNf_sM) | Haruka Yamazaki | Mahou Shoujo Site |
| [Zenzenzense](https://youtu.be/qp0AktOIAag) | RADWIMPS | Your Name |
| [Zero Ichi Kiseki](https://youtu.be/XVg2w5wfpPs) | Yoshino Nanjo | Netoge no Yome wa Onnanoko ja Nai to Omotta? |
| [ZERO!!](https://youtu.be/se4VTu6SK4E) | Minami Kuribayashi | Hataraku Maou-sama! |
| [Zessei Bijin](https://youtu.be/U3PxQwPUlTI) | Zetsubou Shoujo-tachi | Sayonara Zetsubou Sensei |
| [Zetsu Zetsu](https://youtu.be/2GnMlUygF18) | Swimy | Naruto Shippuuden |
| [Zetsubou Billy](https://youtu.be/60XZkQJxsp8) | Maximum the Hormone | Death Note |
| [Zetsubousei: Hero Chiryouyaku](https://youtu.be/YHf18qwkZmI) | Suzumu feat. Soraru | Danganronpa Kibou no Gakuen to Zetsubou no Koukousei The Animation |
| [Zettai Reido](https://youtu.be/215H46OjbWs) | Natori | Wind Breaker |
| [Zettai Zetsumei](https://youtu.be/P9SX0AMi3To) | Cö shu Nie | Yakusoku no Neverland |
| [Zettai! Kimi Sengen♡](https://youtu.be/1q1Ql3FP_Ds) | Megami-ryousei+α | Megami-ryou no Ryoubo-kun |
| [Zokkon](https://youtu.be/pNKZI2yJCqM) | MONO NO AWARE | Umibe no Étranger |
| [Zutto 1-ban ni Shite ne](https://youtu.be/0GE7-r6iq4c) | Koresawa | Class de 2-banme ni Kawaii Onnanoko to Tomodachi ni Natta |
| [Zutto Be with you](https://youtu.be/Hcnv12tjKFM) | RAMM ni Haiyoru Nyaruko-san | Haiyore! Nyaruko-san |
| [Zzz](https://youtu.be/mqc144YUM4Q) | Sayaka Sasaki | Nichijou |
| [Zzz (Acapella version)](https://youtu.be/RHa7Xw_xMrM) | Sayaka Sasaki | Nichijou |
| [Zzz (Bossa Nova version)](https://youtu.be/F92x4YHEvWw) | Sayaka Sasaki | Nichijou |

</details>
