#!/usr/bin/env python3
"""Colour pictograms (Kırmızı, Mavi…) in the outlined style: a paint blob with
a thick dark-brown outline, a flat fill and one highlight. No Figma needed.

    python3 scripts/make-color-pictos.py
Writes public/pictos/v2/<stem>.png (256×256, transparent).
"""
import os
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'pictos', 'v2')
OUTLINE = (58, 36, 32, 255)  # #3A2420
COLOURS = {
    'kirmizi': (229, 57, 53), 'mavi': (47, 128, 237), 'yesil': (43, 182, 115), 'sari': (255, 200, 61),
    'turuncu': (255, 138, 31), 'mor': (142, 91, 216), 'pembe': (255, 123, 176), 'siyah': (43, 43, 48),
    'beyaz': (255, 255, 255), 'kahverengi': (139, 90, 43),
}
S = 4  # supersampling


def blob(draw, grow, fill):
    """A round paint blob with three drips; `grow` widens it (for the outline)."""
    def circle(cx, cy, r):
        draw.ellipse([(cx - r - grow) * S, (cy - r - grow) * S, (cx + r + grow) * S, (cy + r + grow) * S], fill=fill)
    def pill(x, y0, y1, w):
        draw.rounded_rectangle([(x - w / 2 - grow) * S, (y0 - grow) * S, (x + w / 2 + grow) * S, (y1 + grow) * S], radius=(w / 2 + grow) * S, fill=fill)
    circle(128, 112, 84)
    pill(86, 150, 214, 26)
    pill(132, 150, 232, 30)
    pill(176, 150, 200, 22)
    circle(70, 92, 30)
    circle(190, 96, 28)


def make(stem, rgb):
    im = Image.new('RGBA', (256 * S, 256 * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    blob(d, 9, OUTLINE)
    blob(d, 0, rgb + (255,))
    # One simple highlight: a curved shine at the top left, in a lighter tint of the colour.
    tint = tuple(int(c * 0.55 + 255 * 0.45) for c in rgb) if stem != 'beyaz' else (214, 224, 236)
    d.arc([66 * S, 50 * S, 170 * S, 154 * S], start=190, end=255, fill=tint + (255,), width=13 * S)
    im.resize((256, 256), Image.LANCZOS).save(os.path.join(OUT, stem + '.png'), optimize=True)
    print('made', stem)


if __name__ == '__main__':
    for stem, rgb in COLOURS.items():
        make(stem, rgb)
