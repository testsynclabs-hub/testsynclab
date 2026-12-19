#!/usr/bin/env python3
"""Make a 1080x1350 TestSync Lab tip image for LinkedIn / Instagram.

Usage: python3 make_post.py spec.json out.png
spec = {"tag": "APP LAUNCH", "title": "5 things to test before launch",
        "points": ["...", "..."], "cta": "Free quote in 24h"}
Fonts: Inter (falls back to DejaVu). Logo: public/brand/logo-icon-1024.png.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1350
NAVY, BLUE, LIGHT, WHITE, MUTED, ACCENT = (15, 23, 42), (37, 99, 235), (219, 234, 254), (255, 255, 255), (148, 163, 184), (250, 204, 21)
HERE = os.path.dirname(os.path.abspath(__file__))
LOGO = os.path.join(HERE, "..", "..", "public", "brand", "logo-icon-1024.png")

def font(weight, size):
    for p in (f"/usr/share/fonts/opentype/inter/Inter-{weight}.otf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if weight != "Regular" else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def wrap(d, text, f, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= width: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def make(spec, out, _offset=None):
    im = Image.new("RGB", (W, H), NAVY)
    d = ImageDraw.Draw(im)
    # soft blue glow top-right
    glow = Image.new("RGB", (W, H), NAVY); gd = ImageDraw.Draw(glow)
    for i in range(40):
        r = 700 - i * 15
        c = tuple(int(NAVY[k] + (BLUE[k] - NAVY[k]) * (i / 40) * 0.5) for k in range(3))
        gd.ellipse((W - r // 2 - 150, -r // 2 - 50, W + r // 2 - 150, r // 2 - 50), fill=c)
    im = glow; d = ImageDraw.Draw(im)
    M = 90
    # header: logo + name
    if os.path.exists(LOGO):
        lg = Image.open(LOGO).convert("RGBA").resize((72, 72), Image.LANCZOS)
        mask = Image.new("L", (72, 72), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, 71, 71), 16, fill=255)
        im.paste(lg, (M, 80), mask)
    d.text((M + 92, 92), "TestSync Lab", font=font("Bold", 40), fill=WHITE)
    # tag pill
    tf = font("Bold", 26); tag = spec.get("tag", "").upper()
    y = 230 if _offset is None else 230 + _offset
    if tag:
        tw = d.textlength(tag, font=tf)
        d.rounded_rectangle((M, y, M + tw + 44, y + 54), 27, fill=BLUE)
        d.text((M + 22, y + 12), tag, font=tf, fill=WHITE)
        y += 90
    # title
    size = 76
    while True:
        f = font("ExtraBold", size); lines = wrap(d, spec["title"], f, W - 2 * M)
        if len(lines) <= 4 or size <= 52: break
        size -= 4
    for ln in lines:
        d.text((M, y), ln, font=f, fill=WHITE); y += int(size * 1.14)
    y += 40
    # points
    pf = font("Medium", 36); nf = font("Bold", 30)
    pts = spec.get("points", [])
    for i, p in enumerate(pts, 1):
        d.ellipse((M, y, M + 52, y + 52), fill=ACCENT)
        n = str(i); nw = d.textlength(n, font=nf)
        d.text((M + 26 - nw / 2, y + 9), n, font=nf, fill=NAVY)
        ls = wrap(d, p, pf, W - 2 * M - 80)
        ty = y + 6
        for ln in ls:
            d.text((M + 80, ty), ln, font=pf, fill=LIGHT); ty += 48
        y = max(y + 72, ty + 26)
    # footer
    d.line((M, H - 150, W - M, H - 150), fill=(51, 65, 85), width=2)
    d.text((M, H - 115), spec.get("cta", "Free quote in 24 hours"), font=font("Bold", 34), fill=ACCENT)
    site = "testsynclab.com"; sf = font("SemiBold", 34)
    d.text((W - M - d.textlength(site, font=sf), H - 115), site, font=sf, fill=WHITE)
    if _offset is None:
        free = (H - 190) - y
        if free > 40:
            return make(spec, out, _offset=free // 2)
    if y > H - 170:
        print(f"WARNING: content overflows footer (y={y})", file=sys.stderr)
    im.save(out)

if __name__ == "__main__":
    make(json.load(open(sys.argv[1])), sys.argv[2])
