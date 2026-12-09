"""Rebuild DHETech logo from dhetech_ink.png:
- key out magenta background
- knock out white counters inside the mark (become transparent holes)
- recolour flat to site ink #003B2D (or white variant)
- emit horizontal lockups, mark-only PNG, and favicons
"""
from PIL import Image, ImageDraw
import numpy as np

SRC = "public/logos/dhetech_ink.png"
INK = (0, 59, 45)        # site token --color-ink #003B2D
WHITE = (255, 255, 255)

img = Image.open(SRC).convert("RGB")
a = np.asarray(img).astype(np.float32)
H, W, _ = a.shape
bg = a[6, 6].copy()
print("size:", W, "x", H, "| bg sample:", bg)

def dist(c):
    return np.sqrt(((a - np.array(c, dtype=np.float32)) ** 2).sum(axis=2))

d_bg = dist(bg)
d_white = dist(WHITE)

cov_bg = np.clip((d_bg - 25) / 110, 0, 1)              # 0 = pure magenta
hole = np.clip(1 - (d_white - 10) / 130, 0, 1)         # 1 = pure white counter
alpha = cov_bg * (1 - hole)
mask = alpha > 0.5

rows = np.where(mask.any(axis=1))[0]
cols = np.where(mask.any(axis=0))[0]
print("content rows:", rows.min(), rows.max(), "| cols:", cols.min(), cols.max())

# find the empty horizontal gap between mark (top) and wordmark (bottom)
occ = mask.any(axis=1)
best_len, best_start, run_start = 0, 0, None
for y in range(int(H * 0.35), int(H * 0.8)):
    if not occ[y] and run_start is None:
        run_start = y
    if occ[y] and run_start is not None:
        if y - run_start > best_len:
            best_len, best_start = y - run_start, run_start
        run_start = None
gap_top, gap_bot = best_start, best_start + best_len
print("mark/text gap rows:", gap_top, gap_bot)

def tight_crop(y0, y1):
    sub = mask[y0:y1]
    r = np.where(sub.any(axis=1))[0] + y0
    c = np.where(sub.any(axis=0))[0]
    top, bot = r.min(), r.max() + 1
    left, right = c.min(), c.max() + 1
    crop = alpha[top:bot, left:right]
    im = Image.fromarray((np.clip(crop, 0, 1) * 255).astype(np.uint8), "L")
    print(" crop rows", top, bot, "cols", left, right, "->", im.size)
    return im

mark_a = tight_crop(0, gap_top)
text_a = tight_crop(gap_bot, H)

def resize_h(im, new_h):
    w = round(im.width * new_h / im.height)
    return im.resize((w, new_h), Image.LANCZOS)

def solid(color, size):
    return Image.new("RGBA", size, color + (255,))

def lockup(color, out, target_h=220):
    m = resize_h(mark_a, target_h)
    t = resize_h(text_a, round(target_h * 0.46))
    gap = round(target_h * 0.14)
    Wc = m.width + gap + t.width
    canvas = Image.new("RGBA", (Wc, target_h), (0, 0, 0, 0))
    canvas.paste(solid(color, m.size), (0, 0), m)
    canvas.paste(solid(color, t.size), (m.width + gap, (target_h - t.height) // 2), t)
    canvas.save(out)
    print("lockup:", out, canvas.size)

def mark_only(color, out, target_h=512):
    m = resize_h(mark_a, target_h)
    canvas = Image.new("RGBA", m.size, (0, 0, 0, 0))
    canvas.paste(solid(color, m.size), (0, 0), m)
    canvas.save(out)
    print("mark:", out, canvas.size)
    return m

def favicon(out, size=512):
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(canvas)
    r = round(size * 0.22)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, fill=INK + (255,))
    m = resize_h(mark_a, round(size * 0.66))
    canvas.paste(solid(WHITE, m.size), ((size - m.width) // 2, (size - m.height) // 2), m)
    canvas.save(out)
    print("favicon:", out, canvas.size)

lockup(INK, "public/logos/dhetech-logo-dark.png")
lockup(WHITE, "public/logos/dhetech-logo-light.png")
mark_only(INK, "public/logos/dhetech-mark.png")
favicon("public/favicon.png", 512)
favicon("public/apple-touch-icon.png", 180)
print("done")
