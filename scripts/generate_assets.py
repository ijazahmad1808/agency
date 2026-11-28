#!/usr/bin/env python3
"""Regenerate VIRALMEDIA brand assets (icons, favicon.ico, OG image).

Usage: python3 scripts/generate_assets.py
Requires: pillow (pip install pillow). Fonts: DejaVu (ships with most Linux distros).
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
FONT_SERIF = '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'

BLACK = (0, 0, 0, 255)
WHITE = (255, 255, 255, 255)
GREY = (163, 163, 163, 255)


def draw_v(draw: ImageDraw.ImageDraw, cx: float, cy: float, size: float, joint_radius: float, width: float):
    """Geometric V mark centered at (cx, cy) with stroke width and round joints."""
    left_top = (cx - size * 0.32, cy - size * 0.30)
    right_top = (cx + size * 0.32, cy - size * 0.30)
    bottom = (cx, cy + size * 0.30)
    draw.line([left_top, bottom], fill=WHITE, width=int(width), joint='curve')
    draw.line([right_top, bottom], fill=(212, 212, 212, 255), width=int(width), joint='curve')
    # round caps
    r = width / 2
    for pt in (left_top, right_top, bottom):
        draw.ellipse([pt[0] - r, pt[1] - r, pt[0] + r, pt[1] + r], fill=WHITE)


def rounded_gradient_glow(size: int) -> Image.Image:
    """Black rounded-square with a soft radial glow at the top."""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    base = ImageDraw.Draw(img)
    radius = int(size * 0.225)
    base.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=BLACK)

    glow = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gw, gh = size, size
    cy = int(-size * 0.35)
    for i in range(60, 0, -1):
        t = i / 60
        alpha = int(70 * (1 - t) ** 1.6)
        rx, ry = int(gw * (0.35 + 0.75 * t)), int(gh * (0.30 + 0.55 * t))
        gd.ellipse([gw / 2 - rx, cy - ry, gw / 2 + rx, cy + ry], fill=(255, 255, 255, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(size * 0.06))
    mask = Image.new('L', (size, size), 0)
    md = ImageDraw.Draw(mask)
    md.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    img = Image.composite(Image.alpha_composite(img, glow), img, mask)
    return img


def make_icon(size: int) -> Image.Image:
    img = rounded_gradient_glow(size)
    layer = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    # glow pass
    draw_v(d, size / 2, size / 2 + size * 0.02, size * 0.62, 0, size * 0.115)
    glow = layer.filter(ImageFilter.GaussianBlur(size * 0.045))
    img = Image.alpha_composite(img, glow)
    # crisp pass
    layer = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    draw_v(d, size / 2, size / 2 + size * 0.02, size * 0.62, 0, size * 0.075)
    img = Image.alpha_composite(img, layer)
    return img


def make_og() -> Image.Image:
    w, h = 1200, 630
    img = Image.new('RGBA', (w, h), BLACK)

    glow = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    for i in range(80, 0, -1):
        t = i / 80
        alpha = int(60 * (1 - t) ** 1.5)
        rx, ry = int(w * (0.30 + 0.55 * t)), int(h * (0.28 + 0.55 * t))
        gd.ellipse([w / 2 - rx, -int(h * 0.28) - ry, w / 2 + rx, -int(h * 0.28) + ry], fill=(255, 255, 255, alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(28))
    img = Image.alpha_composite(img, glow)

    d = ImageDraw.Draw(img)
    # V mark
    draw_v(d, w / 2, 180, 150, 0, 21)
    # Wordmark + tagline
    word_font = ImageFont.truetype(FONT_SERIF, 116)
    tag_font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 30)
    word = 'VIRALMEDIA'
    tag = 'AI-Powered Web Design Agency'
    wb = d.textbbox((0, 0), word, font=word_font)
    tb = d.textbbox((0, 0), tag, font=tag_font)
    d.text(((w - (wb[2] - wb[0])) / 2 - wb[0], 292), word, font=word_font, fill=WHITE)
    d.text(((w - (tb[2] - tb[0])) / 2 - tb[0], 452), tag, font=tag_font, fill=GREY)
    return img.convert('RGB')


def main() -> None:
    make_icon(512).save(PUBLIC / 'icon-512.png')
    make_icon(192).save(PUBLIC / 'icon-192.png')
    make_icon(180).save(PUBLIC / 'apple-touch-icon.png')
    make_icon(32).save(PUBLIC / 'favicon-32x32.png')
    make_icon(48).save(PUBLIC / 'favicon-16x16.png')
    make_icon(48).save(PUBLIC / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
    make_og().save(PUBLIC / 'og-image.jpg', quality=88, optimize=True, progressive=True)
    print('assets written to public/')


if __name__ == '__main__':
    main()
