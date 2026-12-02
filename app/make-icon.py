"""Draws the app icon: the beamed note of the lyric pauses, white on the player's dark background."""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

RES = Path(__file__).parent / "android/app/src/main/res"
BG = (11, 11, 13)

def note(size, pad):
    """The note on a transparent square. pad = share of the square kept empty on each side."""
    big = 2048
    k = big * (1 - 2 * pad) / 48
    ox = oy = big * pad
    P = lambda x, y: (ox + x * k, oy + y * k)
    layer = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.polygon([P(16, 12.95), P(42, 6.88), P(42, 14.28), P(16, 20.35)], fill="white")
    d.rectangle([*P(16, 14), *P(19.4, 34)], fill="white")
    d.rectangle([*P(38.6, 10), *P(42, 28)], fill="white")
    for cx, cy in ((12.4, 35.6), (35, 29.6)):
        e = Image.new("RGBA", (big, big), (0, 0, 0, 0))
        ImageDraw.Draw(e).ellipse([*P(cx - 6.6, cy - 5), *P(cx + 6.6, cy + 5)], fill="white")
        layer.alpha_composite(e.rotate(24, center=P(cx, cy), resample=Image.BICUBIC))
    return layer.resize((size, size), Image.LANCZOS)

def full(size, round_=False):
    img = Image.new("RGBA", (size, size), BG + (255,))
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse([size * .2, size * .2, size * .8, size * .8], fill=(150, 120, 255, 70))
    img.alpha_composite(glow.filter(ImageFilter.GaussianBlur(size * .12)))
    img.alpha_composite(note(size, .2))
    if round_:
        m = Image.new("L", (size, size), 0); ImageDraw.Draw(m).ellipse([0, 0, size - 1, size - 1], fill=255)
        img.putalpha(m)
    return img

for dpi, base in {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}.items():
    d = RES / f"mipmap-{dpi}"
    full(base).save(d / "ic_launcher.png")
    full(base, True).save(d / "ic_launcher_round.png")
    fg = base * 108 // 48
    note(fg, .27).save(d / "ic_launcher_foreground.png")  # adaptive icons crop to the centre two thirds
(RES / "values").mkdir(exist_ok=True)
(RES / "values/ic_launcher_background.xml").write_text('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0B0B0D</color>\n</resources>\n')
full(512).save(Path(__file__).parent / "icon-preview.png")
print("icons written")
