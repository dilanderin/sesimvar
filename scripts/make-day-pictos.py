#!/usr/bin/env python3
"""Day-of-the-week pictograms in the outlined style: a calendar page with the
seven days as a row of boxes, Monday first; the day's box (or both weekend
boxes) is filled in colour, the others stay pale. No letters, so the place in
the week does the talking.

    python3 scripts/make-day-pictos.py
Writes public/pictos/v2/<stem>.png (256×256, transparent).
"""
import os
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'pictos', 'v2')
OUTLINE = (58, 36, 32, 255)
PAPER = (255, 250, 240, 255)
PALE = (238, 226, 214, 255)
TOP = (229, 80, 60, 255)
# stem, highlighted days (0 = Monday), colour
DAYS = [
    ('pazartesi', [0], (47, 128, 237)),
    ('sali', [1], (43, 182, 115)),
    ('carsamba', [2], (255, 138, 31)),
    ('persembe', [3], (142, 91, 216)),
    ('cuma', [4], (0, 150, 170)),
    ('cumartesi', [5], (255, 176, 32)),
    ('pazar', [6], (229, 57, 53)),
    ('hafta-sonu', [5, 6], (255, 123, 176)),
]
S = 4


def make(stem, days, rgb):
    im = Image.new('RGBA', (256 * S, 256 * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # Page with a red top band.
    d.rounded_rectangle([14 * S, 40 * S, 242 * S, 222 * S], radius=30 * S, fill=OUTLINE)
    d.rounded_rectangle([23 * S, 49 * S, 233 * S, 213 * S], radius=22 * S, fill=PAPER)
    d.rounded_rectangle([23 * S, 49 * S, 233 * S, 100 * S], radius=22 * S, fill=TOP)
    d.rectangle([23 * S, 80 * S, 233 * S, 100 * S], fill=TOP)
    d.rectangle([23 * S, 100 * S, 233 * S, 108 * S], fill=OUTLINE)
    # Two rings.
    for x in (78, 178):
        d.rounded_rectangle([(x - 10) * S, 22 * S, (x + 10) * S, 70 * S], radius=10 * S, fill=OUTLINE)
        d.rounded_rectangle([(x - 4) * S, 28 * S, (x + 4) * S, 64 * S], radius=4 * S, fill=(200, 200, 210, 255))
    # Seven day boxes, Monday first.
    left, right, top, bottom, gap = 34, 222, 128, 196, 4
    w = (right - left - gap * 6) / 7
    for i in range(7):
        x0 = left + i * (w + gap)
        on = i in days
        box = [x0 * S, (top - (8 if on else 0)) * S, (x0 + w) * S, (bottom + (8 if on else 0)) * S]
        d.rounded_rectangle(box, radius=7 * S, fill=OUTLINE)
        inner = [box[0] + 4 * S, box[1] + 4 * S, box[2] - 4 * S, box[3] - 4 * S]
        d.rounded_rectangle(inner, radius=4 * S, fill=(rgb + (255,)) if on else PALE)
        if on:  # a small highlight
            d.line([inner[0] + 5 * S, inner[1] + 8 * S, inner[0] + 5 * S, inner[1] + 22 * S], fill=(255, 255, 255, 170), width=3 * S)
    im = im.resize((256, 256), Image.LANCZOS)
    im.save(os.path.join(OUT, f'{stem}.png'), optimize=True)
    try:
        import oxipng
        oxipng.optimize(os.path.join(OUT, f'{stem}.png'), level=4, strip=oxipng.StripChunks.safe())
    except ImportError:
        pass
    print('made', stem)


if __name__ == '__main__':
    for stem, days, rgb in DAYS:
        make(stem, days, rgb)
