"""Add the APSCA logo badge to photos before they are published on the website.

Every photo published by APSCA carries the logo, bottom right, on a white badge.

Usage:
    python3 tools/brand_photos.py OUTPUT_FOLDER photo1.jpg photo2.jpg ...
Options:
    --width 1600     final width in pixels (default 1600)
    --prefix name    output names become name-01.webp, name-02.webp, ...

Needs Pillow (pip install pillow). Output is WebP, quality 80.
"""
import argparse
import os
from PIL import Image, ImageDraw, ImageFont, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
MARK = os.path.join(HERE, '..', 'public', 'logo-mark.png')
FONT = os.path.join(HERE, 'Archivo-ExtraBold-Wide.ttf')
INDIGO = (29, 63, 148)


def badge(height):
    """White rounded badge with the APSCA mark and wordmark."""
    pad = int(height * 0.16)
    mark_h = height - 2 * pad
    mark = Image.open(MARK).convert('RGBA').resize((mark_h, mark_h), Image.LANCZOS)
    font = ImageFont.truetype(FONT, int(mark_h * 0.62))
    probe = ImageDraw.Draw(Image.new('RGB', (1, 1)))
    l, t, r, b = probe.textbbox((0, 0), 'APSCA', font=font)
    text_w = r - l
    w = pad + mark_h + int(pad * 0.7) + text_w + pad
    out = Image.new('RGBA', (w, height), (0, 0, 0, 0))
    d = ImageDraw.Draw(out)
    d.rounded_rectangle((0, 0, w - 1, height - 1), radius=int(height * 0.22), fill=(255, 255, 255, 240))
    out.alpha_composite(mark, (pad, pad))
    ty = (height - (b - t)) // 2 - t
    d.text((pad + mark_h + int(pad * 0.7), ty), 'APSCA', font=font, fill=INDIGO)
    return out


def brand(src, dst, width):
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    short = min(im.size)
    bh = max(44, int(short * 0.085))
    bg = badge(bh)
    margin = int(short * 0.03)
    canvas = im.convert('RGBA')
    canvas.alpha_composite(bg, (im.width - bg.width - margin, im.height - bg.height - margin))
    canvas.convert('RGB').save(dst, 'WEBP', quality=80, method=6)
    return im.size


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('out')
    ap.add_argument('photos', nargs='+')
    ap.add_argument('--width', type=int, default=1600)
    ap.add_argument('--prefix')
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    for i, p in enumerate(a.photos, 1):
        name = f'{a.prefix}-{i:02d}.webp' if a.prefix else os.path.splitext(os.path.basename(p))[0] + '.webp'
        dst = os.path.join(a.out, name)
        size = brand(p, dst, a.width)
        print(dst, size, os.path.getsize(dst) // 1024, 'KB')
