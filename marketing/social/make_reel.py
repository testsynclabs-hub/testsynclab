#!/usr/bin/env python3
"""Render a 1080x1920 silent-style reel (text animation + soft original music).

Usage: python3 make_reel.py reel.json out.mp4
reel.json = {"scenes": [{"dur": 3.0, "lines": [{"text": "...", "size": 92, "weight": "ExtraBold",
             "color": "white"|"accent"|"light"|"blue", "box": false}]}], "seed": 1}
Each scene's lines stack vertically centred, appear one after another, and the scene fades out.
The last scene should be the end card; set "end": true on it to draw the logo and site.
Music is synthesised here (soft chord pad + light plucks), so there are no licensing issues.
"""
import json, os, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
NAVY, BLUE = (15, 23, 42), (37, 99, 235)
COLORS = {"white": (255, 255, 255), "accent": (250, 204, 21), "light": (191, 219, 254), "blue": (96, 165, 250)}
HERE = os.path.dirname(os.path.abspath(__file__))
LOGO = os.path.join(HERE, "..", "..", "public", "brand", "logo-icon-1024.png")

def font(weight, size):
    p = f"/usr/share/fonts/opentype/inter/Inter-{weight}.otf"
    return ImageFont.truetype(p if os.path.exists(p) else "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", size)

def background():
    im = Image.new("RGB", (W, H), NAVY); d = ImageDraw.Draw(im)
    for cx, cy, R, k in ((W - 120, 260, 1300, 0.45), (120, H - 260, 1100, 0.28)):
        for i in range(60):
            r = R - i * (R // 60)
            c = tuple(int(NAVY[j] + (BLUE[j] - NAVY[j]) * (i / 60) * k) for j in range(3))
            d.ellipse((cx - r // 2, cy - r // 2, cx + r // 2, cy + r // 2), fill=c)
    from PIL import ImageFilter
    im = im.filter(ImageFilter.GaussianBlur(40)); d = ImageDraw.Draw(im)
    if os.path.exists(LOGO):
        lg = Image.open(LOGO).convert("RGBA").resize((72, 72), Image.LANCZOS)
        m = Image.new("L", (72, 72), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 71, 71), 16, fill=255)
        im.paste(lg, (80, 150), m)
    d.text((170, 162), "TestSync Lab", font=font("Bold", 40), fill=(255, 255, 255))
    return im

def wrap(text, f, width):
    d = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    out, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= width: cur = t
        else: out.append(cur); cur = w
    if cur: out.append(cur)
    return out

def tile(line):
    f = font(line.get("weight", "Bold"), line.get("size", 72))
    rows = wrap(line["text"], f, W - 160)
    lh = int(line.get("size", 72) * 1.18)
    pad = 28 if line.get("box") else 0
    tw = int(max(ImageDraw.Draw(Image.new("RGB", (1, 1))).textlength(r, font=f) for r in rows))
    im = Image.new("RGBA", (tw + 2 * pad, lh * len(rows) + 2 * pad), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if line.get("box"):
        d.rounded_rectangle((0, 0, im.width - 1, im.height - 1), 26, fill=(37, 99, 235, 255))
    for i, r in enumerate(rows):
        x = (im.width - d.textlength(r, font=f)) / 2
        d.text((x, pad + i * lh), r, font=f, fill=COLORS.get(line.get("color", "white"), (255, 255, 255)) + (255,))
    return im

def end_card():
    im = Image.new("RGBA", (W, 520), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if os.path.exists(LOGO):
        lg = Image.open(LOGO).convert("RGBA").resize((180, 180), Image.LANCZOS)
        m = Image.new("L", (180, 180), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 179, 179), 40, fill=255)
        im.paste(lg, ((W - 180) // 2, 0), m)
    for txt, f, y, c in (("TestSync Lab", font("ExtraBold", 84), 220, (255, 255, 255)),
                         ("testsynclab.com", font("SemiBold", 56), 340, COLORS["accent"]),
                         ("QA · Testing · Support", font("Medium", 40), 430, COLORS["light"])):
        d.text(((W - d.textlength(txt, font=f)) / 2, y), txt, font=f, fill=c + (255,))
    return im

def ease(x): x = max(0.0, min(1.0, x)); return 1 - (1 - x) ** 3

def music(seconds, path, seed=1):
    sr = 44100; n = int(seconds * sr); t = np.arange(n) / sr
    rng = np.random.default_rng(seed)
    hz = lambda m: 440.0 * 2 ** ((m - 69) / 12)
    chords = [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 59]]  # Cmaj7 Am7 Fmaj7 G
    seg = 3.2; out = np.zeros(n)
    for ci in range(int(seconds / seg) + 1):
        notes = chords[ci % 4]; s0 = int(ci * seg * sr); s1 = min(n, int((ci + 1) * seg * sr + 1.2 * sr))
        if s0 >= n: break
        tt = np.arange(s1 - s0) / sr
        env = np.minimum(1, tt / 0.9) * np.exp(-np.maximum(0, tt - seg) * 2.5)
        for m in notes:
            for det in (-0.6, 0.6):
                out[s0:s1] += 0.05 * env * np.sin(2 * np.pi * (hz(m) + det) * tt)
        for k in range(4):  # gentle plucks
            p0 = s0 + int(k * seg / 4 * sr); p1 = min(n, p0 + int(1.4 * sr))
            if p0 >= n: break
            pt = np.arange(p1 - p0) / sr; m = notes[rng.integers(1, 4)] + 12
            out[p0:p1] += 0.07 * np.exp(-pt * 3.2) * (np.sin(2 * np.pi * hz(m) * pt) + 0.3 * np.sin(4 * np.pi * hz(m) * pt))
    # soft echo
    dl = int(0.33 * sr); echo = np.zeros(n); echo[dl:] = out[:-dl] * 0.3; out += echo
    fade = int(1.5 * sr); out[:fade] *= np.linspace(0, 1, fade); out[-fade:] *= np.linspace(1, 0, fade)
    out = out / (np.abs(out).max() + 1e-9) * 0.35
    st = np.stack([out, np.roll(out, 300)], 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((st * 32767).astype(np.int16).tobytes())

def render(spec, out):
    bg = background()
    scenes = spec["scenes"]; total = sum(s["dur"] for s in scenes)
    tmp = out[:-4] + ".tmp.mp4"
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                           "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                           "-pix_fmt", "yuv420p", tmp], stdin=subprocess.PIPE)
    t0 = 0.0
    for si, sc in enumerate(scenes):
        tiles = [end_card()] if sc.get("end") else [tile(l) for l in sc["lines"]]
        gap = 40; th = sum(t.height for t in tiles) + gap * (len(tiles) - 1)
        y0 = (H - th) // 2
        pos = []
        for t in tiles: pos.append(((W - t.width) // 2, y0)); y0 += t.height + gap
        step = min(0.45, (sc["dur"] - 1.2) / max(1, len(tiles)))
        frames = int(round(sc["dur"] * FPS))
        last = si == len(scenes) - 1
        for fi in range(frames):
            ts = fi / FPS
            fr = bg.copy()
            out_a = 1.0 if last else 1 - ease((ts - (sc["dur"] - 0.35)) / 0.35)
            for k, (t, (x, y)) in enumerate(zip(tiles, pos)):
                a = ease((ts - 0.15 - k * step) / 0.5) * out_a
                if a <= 0: continue
                dy = int((1 - a) * 50) if out_a == 1 or last else 0
                tt = t if a >= 1 else Image.fromarray((np.asarray(t) * np.array([1, 1, 1, a])).astype(np.uint8), "RGBA")
                fr.paste(tt, (x, y + dy), tt)
            ff.stdin.write(fr.tobytes())
        t0 += sc["dur"]
    ff.stdin.close(); ff.wait()
    if ff.returncode != 0: sys.exit("ffmpeg failed")
    wav = out[:-4] + ".wav"; music(total, wav, spec.get("seed", 1))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-i", wav, "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", out], check=True)
    os.remove(tmp); os.remove(wav)

def still(spec, idx, out):
    """Draw scene idx fully shown, for checking layout."""
    sc = spec["scenes"][idx]; bg = background()
    tiles = [end_card()] if sc.get("end") else [tile(l) for l in sc["lines"]]
    gap = 40; th = sum(t.height for t in tiles) + gap * (len(tiles) - 1); y = (H - th) // 2
    for t in tiles: bg.paste(t, ((W - t.width) // 2, y), t); y += t.height + gap
    bg.save(out)

if __name__ == "__main__":
    spec = json.load(open(sys.argv[1]))
    if len(sys.argv) > 3 and sys.argv[3] == "--stills":
        for i in range(len(spec["scenes"])): still(spec, i, sys.argv[2].replace(".mp4", f"_s{i}.png"))
    else:
        render(spec, sys.argv[2])
