#!/usr/bin/env python3
"""Build public/downloads/testsync-lab-pre-launch-qa-checklist.pdf from lib/prelaunch-checklist.ts."""
import os, re
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
src = open(os.path.join(ROOT, "lib", "prelaunch-checklist.ts")).read()
body = src[src.index("prelaunchChecklist"):]
groups = []
for m in re.finditer(r'group:\s*"([^"]+)",\s*items:\s*\[(.*?)\]', body, re.S):
    items = re.findall(r'"((?:[^"\\]|\\.)*)"', m.group(2))
    groups.append((m.group(1), items))

def reg(name, path):
    if os.path.exists(path):
        pdfmetrics.registerFont(TTFont(name, path)); return name
    return None
F = reg("InterR", "/usr/share/fonts/truetype/inter/Inter-Regular.ttf") or reg("InterR", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf") or "Helvetica"
FB = reg("InterB", "/usr/share/fonts/truetype/inter/Inter-Bold.ttf") or reg("InterB", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf") or "Helvetica-Bold"

NAVY, BLUE, INK, MUTED, LINE = HexColor("#0f172a"), HexColor("#1d4ed8"), HexColor("#0f172a"), HexColor("#64748b"), HexColor("#cbd5e1")
W, H = A4
out = os.path.join(ROOT, "public", "downloads", "testsync-lab-pre-launch-qa-checklist.pdf")
c = canvas.Canvas(out, pagesize=A4)
c.setTitle("Pre-launch QA checklist | TestSync Lab"); c.setAuthor("TestSync Lab")
M = 50
logo = os.path.join(ROOT, "public", "brand", "logo-icon-1024.png")

def header(first):
    c.setFillColor(NAVY); c.rect(0, H - (120 if first else 50), W, 120 if first else 50, fill=1, stroke=0)
    if os.path.exists(logo): c.drawImage(logo, M, H - 40, 24, 24, mask="auto")
    c.setFillColor(HexColor("#ffffff")); c.setFont(FB, 12); c.drawString(M + 32, H - 33, "TestSync Lab")
    if first:
        c.setFont(FB, 24); c.drawString(M, H - 78, "Pre-launch QA checklist")
        c.setFont(F, 10.5); c.setFillColor(HexColor("#bfdbfe"))
        c.drawString(M, H - 98, f"{sum(len(i) for _, i in groups)} checks to run before you ship a web app, mobile app or online store.")
    return H - (150 if first else 80)

def footer(n):
    c.setFont(F, 8.5); c.setFillColor(MUTED)
    c.drawString(M, 30, "Want us to run this for you? Free QA audit at testsynclab.com/free-qa-audit")
    c.drawRightString(W - M, 30, f"Page {n}")

def wrap(text, font, size, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if pdfmetrics.stringWidth(t, font, size) <= width: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

page = 1; y = header(True)
for g, items in groups:
    need = 30 + sum(14 * len(wrap(i, F, 10, W - 2 * M - 22)) + 6 for i in items[:2])
    if y - need < 60:
        footer(page); c.showPage(); page += 1; y = header(False)
    c.setFillColor(BLUE); c.setFont(FB, 13); c.drawString(M, y, g); y -= 20
    for it in items:
        lines = wrap(it, F, 10, W - 2 * M - 22)
        if y - 14 * len(lines) < 60:
            footer(page); c.showPage(); page += 1; y = header(False)
        c.setStrokeColor(LINE); c.setLineWidth(1); c.rect(M, y - 2, 10, 10, fill=0, stroke=1)
        c.setFillColor(INK); c.setFont(F, 10)
        for k, ln in enumerate(lines):
            c.drawString(M + 22, y - k * 14, ln)
        y -= 14 * len(lines) + 6
    y -= 10
footer(page); c.save()
print(out, page, "pages", sum(len(i) for _, i in groups), "items")
