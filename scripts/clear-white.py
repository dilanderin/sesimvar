"""Make an enclosed white gap in a pictogram transparent.

add-pictos.py only removes white that touches the picture's border, so a white
gap enclosed by the drawing (between arms and body, the hole of a gear or a
scarf loop) stays white. This lists the enclosed white areas, or clears the
ones that contain the given points.

  python3 scripts/clear-white.py <stem>               # list white areas
  python3 scripts/clear-white.py <stem> x,y [x,y...]  # clear the areas at these points
"""
import sys
from collections import deque

from PIL import Image


def white(c):
    return c[3] > 0 and min(c[:3]) > 232


def areas(px, w, h, min_size=30):
    seen, out = set(), []
    for y in range(h):
        for x in range(w):
            if (x, y) in seen or not white(px[x, y]):
                continue
            q, pts = deque([(x, y)]), []
            seen.add((x, y))
            while q:
                a, b = q.popleft()
                pts.append((a, b))
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    n = (a + dx, b + dy)
                    if 0 <= n[0] < w and 0 <= n[1] < h and n not in seen and white(px[n]):
                        seen.add(n)
                        q.append(n)
            if len(pts) >= min_size:
                out.append(pts)
    return out


def main():
    stem, points = sys.argv[1], [tuple(map(int, p.split(','))) for p in sys.argv[2:]]
    path = f'public/pictos/v2/{stem}.png'
    im = Image.open(path).convert('RGBA')
    w, h = im.size
    px = im.load()
    for pts in areas(px, w, h):
        cx = sum(p[0] for p in pts) // len(pts)
        cy = sum(p[1] for p in pts) // len(pts)
        hit = any(p in set(pts) for p in points)
        print(f'{stem}: {len(pts)} px around {cx},{cy}' + (' -> cleared' if hit else ''))
        if hit:
            for a, b in pts:
                px[a, b] = (255, 255, 255, 0)
    if points:
        im.save(path)


if __name__ == '__main__':
    main()
