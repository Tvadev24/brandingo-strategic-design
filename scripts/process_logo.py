"""Derive web logo assets from the original brand file (keeps proportions, only trims whitespace)."""
import sys
from pathlib import Path
from PIL import Image

src = Path(sys.argv[1]); out = Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
im = Image.open(src).convert("RGBA")
px = im.load()
w, h = im.size
# white -> transparent with soft edge (alpha from distance to white)
data = []
for r, g, b, a in im.get_flattened_data():
    m = min(r, g, b)
    alpha = 255 - m if m > 200 else 255
    alpha = max(0, min(255, int((255 - m) * 255 / 55))) if m > 200 else 255
    data.append((r, g, b, alpha if a else 0))
t = Image.new("RGBA", im.size); t.putdata(data)
bbox = t.getbbox()
t = t.crop(bbox)
print("bbox", bbox, "size", t.size)
def save(img, name, width):
    r = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    r.save(out / name, optimize=True)
save(t, "vortexx-logo.png", 1200)
# white variant for dark surfaces: keep ring colours brighter, wordmark white
wd = []
for r, g, b, a in t.get_flattened_data():
    if a == 0: wd.append((0, 0, 0, 0)); continue
    # dark navy wordmark ~ (35,11,74); ring dashes are bluish/greenish
    if g - r > 15:   # blue/green ring dashes -> lighten (purple wordmark has r > g)
        wd.append((min(255, r + 70), min(255, g + 110), min(255, b + 110), a))
    else:
        wd.append((255, 255, 255, a))
wi = Image.new("RGBA", t.size); wi.putdata(wd)
save(wi, "vortexx-logo-white.png", 1200)
# mark = the "O" ring. In the original, ring spans x≈393..613, y≈713..933 at 1932 display => scale 2.33
s = 4500 / 1932
ring = (int(394 * s) - bbox[0], int(708 * s) - bbox[1], int(618 * s) - bbox[0], int(938 * s) - bbox[1])
mark = t.crop(ring)
save(mark, "vortexx-mark.png", 256)
fav = Image.new("RGBA", mark.size, (0, 0, 0, 0)); fav.paste(mark, (0, 0), mark)
fav.resize((64, 64), Image.LANCZOS).save(out / "favicon.png")
mark.resize((180, 180), Image.LANCZOS).save(out / "apple-touch-icon.png")
