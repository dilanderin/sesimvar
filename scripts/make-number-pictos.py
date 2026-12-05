#!/usr/bin/env python3
"""Number pictograms 1–10 in the outlined style: a rounded badge with the
digit and the same number of dots under it (for counting without reading).

    python3 scripts/make-number-pictos.py
Writes public/pictos/v2/<stem>.png (256×256, transparent).
"""
import os
from PIL import Image, ImageDraw, ImageFont

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'pictos', 'v2')
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
OUTLINE = (58, 36, 32, 255)
STEMS = ['bir', 'iki', 'uc', 'dort', 'bes', 'alti', 'yedi', 'sekiz', 'dokuz', 'on']
COLOURS = [(255, 138, 31), (47, 128, 237), (43, 182, 115), (142, 91, 216), (229, 57, 53),
           (255, 176, 32), (0, 150, 170), (255, 123, 176), (122, 92, 60), (91, 108, 255)]
S = 4


def make(n, stem, rgb):
    im = Image.new('RGBA', (256 * S, 256 * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # Badge
    d.rounded_rectangle([20 * S, 14 * S, 236 * S, 242 * S], radius=48 * S, fill=OUTLINE)
    d.rounded_rectangle([29 * S, 23 * S, 227 * S, 233 * S], radius=40 * S, fill=rgb + (255,))
    tint = tuple(int(c * 0.55 + 255 * 0.45) for c in rgb)
    d.arc([44 * S, 36 * S, 120 * S, 112 * S], start=190, end=255, fill=tint + (255,), width=10 * S)
    # Digit
    font = ImageFont.truetype(FONT, (118 if n < 10 else 100) * S)
    txt = str(n)
    box = d.textbbox((0, 0), txt, font=font, stroke_width=9 * S)
    w, h = box[2] - box[0], box[3] - box[1]
    d.text(((256 * S - w) / 2 - box[0], 34 * S - box[1]), txt, font=font, fill=(255, 255, 255, 255),
           stroke_width=9 * S, stroke_fill=OUTLINE)
    # Counting dots: one or two rows of up to five.
    rows = [min(n, 5)] + ([n - 5] if n > 5 else [])
    r = 9
    for ri, count in enumerate(rows):
        y = (190 if len(rows) == 1 else 178 + ri * 26)
        total = count * 2 * r + (count - 1) * 8
        x0 = 128 - total / 2 + r
        for i in range(count):
            cx = x0 + i * (2 * r + 8)
            d.ellipse([(cx - r - 3) * S, (y - r - 3) * S, (cx + r + 3) * S, (y + r + 3) * S], fill=OUTLINE)
            d.ellipse([(cx - r) * S, (y - r) * S, (cx + r) * S, (y + r) * S], fill=(255, 255, 255, 255))
    im.resize((256, 256), Image.LANCZOS).save(os.path.join(OUT, stem + '.png'), optimize=True)
    print('made', stem)


if __name__ == '__main__':
    for i, stem in enumerate(STEMS):
        make(i + 1, stem, COLOURS[i])
