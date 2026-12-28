#!/usr/bin/env python3
"""Render the README banners (assets/banner-light.png, assets/banner-dark.png).

1280 x 640 px, which is also the size GitHub expects for a social preview image.
Needs Pillow:  python3 -m pip install pillow  then  python3 scripts/make-banner.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "fonts"
OUT = ROOT / "assets"

W, H = 1280, 640
SCALE = 2  # draw at 2x then downsample for smooth arcs and text

THEMES = {
    "light": dict(bg="#FAFAFA", fg="#0D0D0D", muted="#737373", line="#D4D4D4"),
    "dark": dict(bg="#0A0A0A", fg="#F5F5F5", muted="#A3A3A3", line="#2E2E2E"),
}
DANGER = "#EF4444"
FIB = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377]


def inter(size: int, weight: int) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(str(FONTS / "inter_variable.ttf"), size)
    try:
        # Inter 4 axes: optical size (14-32), weight (100-900)
        font.set_variation_by_axes([min(32, max(14, size // SCALE)), weight])
    except Exception:  # older FreeType without variation support: default weight
        pass
    return font


def golden_spiral(draw: ImageDraw.ImageDraw, x: float, y: float, unit: float, color: str, width: int) -> None:
    """Fibonacci tiling + quarter arcs, largest square first, turning clockwise."""
    sizes = [f * unit for f in reversed(FIB[:11])]
    # bounding rectangle of the whole tiling: sizes[0] + sizes[1] wide, sizes[0] high
    left, top, right, bottom = x, y, x + sizes[0] + sizes[1], y + sizes[0]
    for i, s in enumerate(sizes):
        d = i % 4
        if d == 0:    # square on the left
            box = (left, top, left + s, top + s); left += s
            arc = ((box[0], box[1], box[0] + 2 * s, box[1] + 2 * s), 180, 270)
        elif d == 1:  # square on the top
            box = (right - s, top, right, top + s); top += s
            arc = ((box[0] - s, box[1], box[2], box[1] + 2 * s), 270, 360)
        elif d == 2:  # square on the right
            box = (right - s, bottom - s, right, bottom); right -= s
            arc = ((box[0] - s, box[1] - s, box[2], box[3]), 0, 90)
        else:         # square at the bottom
            box = (left, bottom - s, left + s, bottom); bottom -= s
            arc = ((box[0], box[1] - s, box[0] + 2 * s, box[3]), 90, 180)
        draw.rectangle(box, outline=color, width=max(1, width // 2))
        draw.arc(arc[0], arc[1], arc[2], fill=color, width=width)


def render(name: str, t: dict) -> None:
    S = SCALE
    img = Image.new("RGB", (W * S, H * S), t["bg"])
    d = ImageDraw.Draw(img)

    # golden spiral bleeding off the right edge
    golden_spiral(d, 789 * S, 17 * S, 4.2 * S, t["line"], 3 * S)

    # brand title, DominiumFraktur
    brand = ImageFont.truetype(str(FONTS / "DominiumFraktur-Bold.ttf"), 178 * S)
    d.text((89 * S, 300 * S), "Dominium", font=brand, fill=t["fg"], anchor="ls")

    # tagline, Inter
    d.text((94 * S, 377 * S), "Design system", font=inter(42 * S, 800), fill=t["fg"], anchor="ls")
    d.text((94 * S, 432 * S), "Pure black & white. Proportions from the golden ratio.",
           font=inter(26 * S, 400), fill=t["muted"], anchor="ls")

    # grey ramp + the one red
    greys = ["#FFFFFF", "#FAFAFA", "#F4F4F4", "#E5E5E5", "#D4D4D4", "#A3A3A3",
             "#737373", "#525252", "#2E2E2E", "#1A1A1A", "#0D0D0D", "#000000"]
    x, y, sw = 94 * S, 500 * S, 34 * S
    for c in greys:
        d.rounded_rectangle((x, y, x + sw, y + sw), radius=8 * S, fill=c, outline=t["line"], width=S)
        x += sw + 8 * S
    x += 13 * S
    d.rounded_rectangle((x, y, x + sw, y + sw), radius=8 * S, fill=DANGER)
    d.text((x + sw + 21 * S, y + sw / 2), "φ = 1.618", font=inter(21 * S, 600), fill=t["muted"], anchor="lm")

    img = img.resize((W, H), Image.LANCZOS)
    OUT.mkdir(exist_ok=True)
    img.save(OUT / f"banner-{name}.png", optimize=True)
    print("wrote", OUT / f"banner-{name}.png")


if __name__ == "__main__":
    for name, theme in THEMES.items():
        render(name, theme)
