"""Builds the 1200x630 Open Graph image from the white logo variant."""
import sys
from PIL import Image, ImageDraw
logo_path, out = sys.argv[1], sys.argv[2]
W, H = 1200, 630
img = Image.new("RGB", (W, H), (27, 8, 58))
d = ImageDraw.Draw(img)
for x in range(0, W, 64): d.line([(x, 0), (x, H)], fill=(40, 22, 72))
for y in range(0, H, 64): d.line([(0, y), (W, y)], fill=(40, 22, 72))
logo = Image.open(logo_path).convert("RGBA")
lw = 760; logo = logo.resize((lw, round(logo.height * lw / logo.width)), Image.LANCZOS)
img.paste(logo, ((W - lw) // 2, (H - logo.height) // 2 - 30), logo)
try:
    from PIL import ImageFont
    font = ImageFont.truetype("arial.ttf", 30)
except Exception:
    font = None
text = "Innovating Today. Engineering Tomorrow."
tw = d.textlength(text, font=font)
d.text(((W - tw) / 2, H // 2 + 130), text, fill=(200, 196, 220), font=font)
img.save(out, optimize=True)
