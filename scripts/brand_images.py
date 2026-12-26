"""Rebuild the two photo composites that carry the logo, in Brandingo colours.

    python scripts/brand_images.py

Both source photos were built for the old violet brand and had the previous logo
baked in — one on a laptop screen, one on a mug. This re-renders the screen, swaps
the mug print and pulls the violet ambience onto the brand navy.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

NAVY, NAVY_DEEP, ORANGE = (0, 69, 99), (2, 22, 31), (255, 94, 0)
IMAGES = "frontend/public/images/"
BRAND = "frontend/public/brand/"


def to_brand_light(img, strength=1.0):
    """Rotate the photo's violet lighting onto the brand navy.

    Works in HSV and weights the shift by how violet a pixel already is, so
    neutrals and the white mug stay put and no hard colour edges appear.
    """
    hsv = np.asarray(img.convert("HSV")).astype(np.float32)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    deg = h * 360.0 / 255.0
    d = np.abs(((deg - 288.0 + 180.0) % 360.0) - 180.0)      # distance from violet
    w = np.clip(np.cos(np.clip(d / 72.0, 0, 1) * (np.pi / 2)), 0, 1) ** 2
    w *= np.clip(s / 90.0, 0, 1) * strength                   # ignore near-greys
    target = 197.0 * 255.0 / 360.0                            # hue of #004563
    hsv[..., 0] = h * (1 - w) + target * w
    hsv[..., 1] = s * (1 - 0.30 * w)                          # take the neon off
    hsv[..., 2] = np.clip(v * (1 - 0.06 * w), 0, 255)
    return Image.fromarray(hsv.astype(np.uint8), "HSV").convert("RGB")


def find_coeffs(dst, src):
    """PERSPECTIVE coefficients mapping output quad `dst` back to input quad `src`."""
    m = []
    for (dx, dy), (sx, sy) in zip(dst, src):
        m.append([dx, dy, 1, 0, 0, 0, -sx * dx, -sx * dy])
        m.append([0, 0, 0, dx, dy, 1, -sy * dx, -sy * dy])
    A = np.array(m, dtype=float)
    b = np.array(src, dtype=float).reshape(8)
    return np.linalg.lstsq(A, b, rcond=None)[0]


def warp_onto(canvas_size, content, quad):
    """Perspective-map `content` so its corners land on `quad` (TL, TR, BR, BL)."""
    w, h = content.size
    src = [(0, 0), (w, 0), (w, h), (0, h)]
    coeffs = find_coeffs(quad, src)
    return content.transform(canvas_size, Image.PERSPECTIVE, coeffs, Image.BICUBIC)


def vgrad(size, top, bottom):
    w, h = size
    ramp = np.linspace(0, 1, h)[:, None]
    arr = np.zeros((h, w, 3))
    for i in range(3):
        arr[:, :, i] = top[i] * (1 - ramp) + bottom[i] * ramp
    return Image.fromarray(arr.astype(np.uint8))


# ── 1. about-workspace: re-render the laptop screen ──────────────────────────
photo = Image.open(IMAGES + "about-workspace.webp").convert("RGBA")
alpha = photo.getchannel("A")
SCREEN_QUAD = [(814, 168), (1318, 112), (1332, 500), (800, 532)]

sw, sh = 1040, 780
screen = vgrad((sw, sh), (6, 41, 58), (2, 18, 26)).convert("RGBA")

# soft navy bloom behind the logo, and a warm one low-left for depth
glow = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse([sw * 0.10, sh * 0.16, sw * 0.90, sh * 0.80], fill=NAVY + (120,))
gd.ellipse([sw * 0.04, sh * 0.58, sw * 0.46, sh * 0.98], fill=ORANGE + (34,))
screen = Image.alpha_composite(screen, glow.filter(ImageFilter.GaussianBlur(90)))

logo = Image.open(BRAND + "brandingo-logo-white.png").convert("RGBA")
lw = int(sw * 0.70)
logo = logo.resize((lw, round(logo.height * lw / logo.width)), Image.LANCZOS)
screen.paste(logo, ((sw - lw) // 2, (sh - logo.height) // 2 - int(sh * 0.02)), logo)

# diagonal sheen so the panel still reads as glass
sheen = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
ImageDraw.Draw(sheen).polygon(
    [(0, sh * 0.06), (sw * 0.62, -sh * 0.16), (sw * 0.96, sh * 0.16), (0, sh * 0.62)],
    fill=(255, 255, 255, 16),
)
screen = Image.alpha_composite(screen, sheen.filter(ImageFilter.GaussianBlur(40)))

warped = warp_onto(photo.size, screen, SCREEN_QUAD)
mask = warp_onto(photo.size, Image.new("L", (sw, sh), 255), SCREEN_QUAD)
mask = mask.filter(ImageFilter.GaussianBlur(1.2))          # hide the warp's hard edge
photo = Image.composite(warped, photo, mask)

# the old screen threw violet onto the room: rotate that glow onto the navy
photo = to_brand_light(photo, strength=0.9).convert("RGBA")
photo.putalpha(alpha)
photo.save(IMAGES + "about-workspace.webp", quality=88, method=6)
print(f"  about-workspace.webp   {photo.size[0]}x{photo.size[1]}")


# ── 2. feature-workspace: swap the mug print, pull the light onto the navy ───
photo = Image.open(IMAGES + "feature-workspace.webp").convert("RGB")
arr = np.asarray(photo).astype(np.float32)

# -- 2a. erase the old print by diffusing the surrounding mug surface into it --
X0, Y0, X1, Y1 = 772, 706, 872, 744               # the printed area, with a little margin
patch = arr[Y0:Y1, X0:X1].copy()
lum = patch.sum(axis=2) / 3
ink = lum < (np.median(lum) - 16)                  # the dark lettering
ink = np.array(Image.fromarray((ink * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))) > 127

filled = patch.copy()
for _ in range(90):                                # diffuse clean pixels inward
    blur = np.stack([
        np.asarray(Image.fromarray(filled[..., c].astype(np.uint8)).filter(ImageFilter.GaussianBlur(2)))
        for c in range(3)
    ], axis=-1).astype(np.float32)
    filled[ink] = blur[ink]
arr[Y0:Y1, X0:X1] = filled
photo = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))

# -- 2b. print the new logo, multiplied so the mug's own shading shows through --
LOGO_QUAD = [(781, 712), (864, 710), (866, 736), (783, 740)]   # slight cylinder tilt
logo = Image.open(BRAND + "brandingo-logo.png").convert("RGBA")
logo = logo.resize((330, round(logo.height * 330 / logo.width)), Image.LANCZOS)
pad = Image.new("RGBA", (350, logo.height + 16), (255, 255, 255, 0))
pad.paste(logo, (10, 8), logo)

warped = warp_onto(photo.size, pad, LOGO_QUAD)
ink_mask = warped.getchannel("A").point(lambda v: int(v * 0.86))
base = np.asarray(photo).astype(np.float32) / 255
over = np.asarray(warped.convert("RGB")).astype(np.float32) / 255
mult = Image.fromarray((base * over * 255).astype(np.uint8))
photo = Image.composite(mult, photo, ink_mask)

# -- 2c. the violet wash becomes brand navy; neutrals are left alone --
photo = to_brand_light(photo, strength=1.0)
photo.save(IMAGES + "feature-workspace.webp", quality=88, method=6)
print(f"  feature-workspace.webp {photo.size[0]}x{photo.size[1]}")
