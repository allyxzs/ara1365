#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, offline, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACCENT = "#e93fd8"; ACCENT2 = "#8b5cf6"; BG = (21, 7, 22)
def font(size, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, size) if os.path.exists(p) else ImageFont.load_default()
def hx(c): return tuple(int(c[i:i+2], 16) for i in (1, 3, 5))
def frame(t=0.0):
    W, H = 1200, 750
    img = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(img, "RGBA")
    for y in range(H):
        k = y / H
        d.line([(0, y), (W, y)], fill=tuple(int(BG[i] + (26 - BG[i]) * k) for i in range(3)))
    d.ellipse([-190, -230, 430, 330], fill=hx(ACCENT) + (52,))
    d.ellipse([810, 420, 1370, 910], fill=hx(ACCENT2) + (42,))
    d.rounded_rectangle([48, 34, 620, 92], 28, fill=(255,255,255,18), outline=(255,255,255,48))
    d.text((72, 49), "ARA 1365 · Popular Festivals Curator", font=font(25, True), fill=(242,246,255))
    for i, lab in enumerate(["EN", "PT", "ES"]):
        x = 930 + i * 72
        d.rounded_rectangle([x, 34, x+60, 92], 28, fill=hx(ACCENT) if i == 0 else (255,255,255,22))
        d.text((x+16, 50), lab, font=font(20, True), fill=(18,12,2) if i == 0 else (225,235,250))
    d.text((52, 116), "Festival showcase · selection", font=font(31, True), fill=(244,248,255))
    d.rounded_rectangle([48, 176, 716, 696], 32, fill=(255,255,255,15), outline=(255,255,255,52), width=2)
    # bunting strings over a gallery of pieces
    for row, yy in enumerate([214, 262]):
        pts = [(96 + i * 62, yy + int(16 * math.sin(i / 2.2 + t * 3))) for i in range(10)]
        d.line(pts, fill=(255,255,255,170), width=3)
        cols = [hx(ACCENT), (240,180,41), (56,189,248), hx(ACCENT2)]
        for i in range(9):
            x, y = pts[i]
            d.polygon([(x+4, y+2), (x+52, y+2), (x+28, y+44)], fill=cols[(i+row) % 4] + (235,))
    pieces = [("Máscara do Boi", "87", True), ("Coroa Congada", "85", True),
              ("Estandarte SJ", "81", True), ("Tambor Maracatu", "81", True),
              ("Bandeira Divino", "75", True), ("Fantasia PB", "75", False)]
    for i, (lab, val, sel) in enumerate(pieces):
        x = 96 + (i % 3) * 196; y = 348 + (i // 3) * 164
        d.rounded_rectangle([x, y, x+178, y+146], 18, fill=(255,255,255,16),
                            outline=hx(ACCENT) if sel else (255,255,255,60), width=3 if sel else 1)
        d.text((x+16, y+14), lab, font=font(17, True), fill=(253,242,251))
        d.text((x+16, y+52), val, font=font(44, True), fill=hx(ACCENT))
        if sel:
            d.rounded_rectangle([x+96, y+12, x+166, y+38], 13, fill=hx(ACCENT))
            d.text((x+108, y+16), "SEL", font=font(15, True), fill=(255,255,255))

    cards = [('ITEMS', '8'), ('SELECTED', '5 / 5'), ('MEAN SCORE', '75.1')]
    for i, (lab, val) in enumerate(cards):
        y = 176 + i * 138
        d.rounded_rectangle([742, y, 1152, y+118], 28, fill=(255,255,255,18), outline=(255,255,255,48))
        d.text((772, y+18), lab, font=font(18, True), fill=hx(ACCENT))
        d.text((772, y+50), val, font=font(37, True), fill=(255,255,255))
        bw = int(320 * (0.35 + 0.6 * ((i + 1) / len(cards))) * (0.82 + 0.18 * t))
        d.rounded_rectangle([772, y+98, 772+bw, y+108], 5, fill=hx(ACCENT2))
    return img
def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(0.35).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(i / 11) for i in range(12)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=140, loop=0)
    print("assets ok")
if __name__ == "__main__":
    main()
