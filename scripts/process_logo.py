"""Derive the web logo assets from the master Brandingo artwork.

    python scripts/process_logo.py "frontend/public/brand/BRANDINGO LOGO .png" frontend/public

The master file is a stacked lockup (BG monogram above the "Brandingo / STRATEGIC
DESIGN" wordmark) on transparency, with wide page margins. Too tall to use as-is in
a 32px navbar, so this rebuilds it as a horizontal lockup plus the icon sizes.
"""
import sys
from pathlib import Path
from PIL import Image

NAVY, ORANGE = "#004563", "#ff5e00"
GAP_BETWEEN_MARK_AND_WORDMARK = (1030, 1204)  # empty rows in the trimmed master

src = Path(sys.argv[1] if len(sys.argv) > 1 else "frontend/public/brand/BRANDINGO LOGO .png")
out = Path(sys.argv[2] if len(sys.argv) > 2 else "frontend/public")
brand = out / "brand"
brand.mkdir(parents=True, exist_ok=True)

im = Image.open(src).convert("RGBA")
im = im.crop(im.getchannel("A").getbbox())          # drop the page margins
top, bottom = GAP_BETWEEN_MARK_AND_WORDMARK
mark = im.crop((0, 0, im.width, top))
word = im.crop((0, bottom, im.width, im.height))
mark = mark.crop(mark.getchannel("A").getbbox())
word = word.crop(word.getchannel("A").getbbox())


def to_light(img):
    """Variant for dark surfaces: navy and black go white, the orange stays."""
    img = img.copy()
    px = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, a = px[x, y]
            if a and not (r > 120 and r > g + 30 and r > b + 30):
                px[x, y] = (255, 255, 255, a)
    return img


def lockup(mk, wd, word_ratio=0.56, gap_ratio=0.11):
    """Mark on the left, wordmark on the right, vertically centred."""
    wh = int(mk.height * word_ratio)
    w2 = wd.resize((max(1, round(wd.width * wh / wd.height)), wh), Image.LANCZOS)
    gap = int(mk.height * gap_ratio)
    canvas = Image.new("RGBA", (mk.width + gap + w2.width, mk.height), (0, 0, 0, 0))
    canvas.paste(mk, (0, 0), mk)
    canvas.paste(w2, (mk.width + gap, (mk.height - wh) // 2), w2)
    return canvas.crop(canvas.getchannel("A").getbbox())


def fit(img, h):
    return img.resize((max(1, round(img.width * h / img.height)), h), Image.LANCZOS)


def square(img, size, bg=None, pad=0.08):
    inner = int(size * (1 - 2 * pad))
    s = img.copy()
    s.thumbnail((inner, inner), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), bg or (0, 0, 0, 0))
    canvas.paste(s, ((size - s.width) // 2, (size - s.height) // 2), s)
    return canvas


def save(img, path):
    img.save(path, optimize=True)
    print(f"  {img.size[0]:>4}x{img.size[1]:<4} {path}")


save(fit(lockup(mark, word), 320), brand / "brandingo-logo.png")
save(fit(lockup(to_light(mark), to_light(word)), 320), brand / "brandingo-logo-white.png")
save(fit(mark, 512), brand / "brandingo-mark.png")
save(fit(to_light(mark), 512), brand / "brandingo-mark-white.png")
save(fit(im, 800), brand / "brandingo-logo-stacked.png")
save(square(mark, 64), out / "favicon.png")
# iOS composites transparency onto black, so the touch icon gets a white plate
save(square(mark, 180, bg=(255, 255, 255, 255), pad=0.12), out / "apple-touch-icon.png")

# ── Social share card ────────────────────────────────────────────────────────
W, H = 1200, 630
card = Image.new("RGBA", (W, H), (0, 69, 99, 255))                 # brand navy
for y in range(H):                                                  # subtle vertical lift
    v = int(10 * (1 - y / H))
    card.paste((0 + v, 69 + v, 99 + v, 255), (0, y, W, y + 1))
card.paste((255, 94, 0, 255), (0, H - 10, W, H))                    # orange foot

logo = fit(lockup(to_light(mark), to_light(word)), 150)
card.paste(logo, ((W - logo.width) // 2, (H - logo.height) // 2 - 20), logo)
save(card.convert("RGB"), brand / "og-image.png")
