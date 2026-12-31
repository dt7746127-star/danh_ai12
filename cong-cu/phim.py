#!/usr/bin/env python3
"""Ghép ảnh tĩnh thành phim: máy quay lia/tiến/rung, bụi bay, phụ đề, chữ lớn.
  python3 cong-cu/phim.py tap/.../phim-1.json [giây cần xem thử...]
json: {ra, canh: [{anh, giay, tu:[zoom,x,y], den:[zoom,x,y], rung, chop, bui}], thoai: [[từ, đến, ai, lời]], chu: [[từ, đến, lời, cỡ, màu, x, y, nghiêng]]}
x, y là tâm máy quay, từ 0 đến 1."""
import json, math, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from functools import lru_cache
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
W, H, FPS = 1920, 1080, 25
@lru_cache(None)
def font(co):
    return ImageFont.truetype(subprocess.check_output(["fc-match", "-f", "%{file}", "Inter:weight=210"], text=True), co)
@lru_cache(4)
def anh(f): return Image.open(f).convert("RGB")
@lru_cache(64)
def nhan(loi, co, mau, nghieng):
    v = max(4, co // 9); r = font(co).getbbox(loi, stroke_width=v); o = Image.new("RGBA", (r[2] - r[0] + 8, r[3] - r[1] + 8))
    ImageDraw.Draw(o).text((4 - r[0], 4 - r[1]), loi, font=font(co), fill=mau, stroke_width=v, stroke_fill="#140d12")
    return o.rotate(nghieng, Image.BICUBIC, expand=True) if nghieng else o
@lru_cache(None)
def vien():
    y, x = np.mgrid[-1:1:H * 1j, -1:1:W * 1j]; return np.clip(1.12 - .38 * (x * x * .8 + y * y * .6) ** 1.2, 0, 1)[..., None].astype(np.float32)
BUI = np.random.default_rng(3).random((34, 5))
def khung(d, goc, t):
    s = 0
    for c in d["canh"]:
        if t < s + c["giay"] or c is d["canh"][-1]: break
        s += c["giay"]
    u = min(1, (t - s) / c["giay"]); u = u * u * (3 - 2 * u) if c.get("em", True) else u
    z, x, y = (a + (b - a) * u for a, b in zip(c["tu"], c["den"])); g = anh(str(goc / c["anh"])); k = min(g.width / W, g.height / H) / z
    if c.get("rung"): m = c["rung"] * math.exp(-2.5 * (t - s)); x += m * math.sin(t * 83) / W; y += m * math.cos(t * 97) / H
    w, h = W * k, H * k; x0 = min(max(0, x * g.width - w / 2), g.width - w); y0 = min(max(0, y * g.height - h / 2), g.height - h)
    f = g.transform((W, H), Image.AFFINE, (k, 0, x0, 0, k, y0), Image.BICUBIC)
    if c.get("bui", True):
        lop = Image.new("RGBA", (W // 2, H // 2)); ve = ImageDraw.Draw(lop)
        for a, b, v, r, p in BUI:
            px = (a + .012 * v * t + .01 * math.sin(t * .7 + p * 6)) % 1 * W / 2; py = (b - .016 * (v + .3) * t) % 1 * H / 2; q = .8 + 1.7 * r
            ve.ellipse((px - q, py - q, px + q, py + q), fill=(255, 226, 150, int(105 * (.5 + .5 * math.sin(t * 1.6 + p * 20)))))
        lop = lop.resize((W, H), Image.BILINEAR); f.paste(lop, (0, 0), lop)
    a = np.asarray(f, np.float32) * vien()
    if c.get("chop") and t - s < .24: a += (255 - a) * (1 - (t - s) / .24) * .85
    if t < .5: a *= t / .5
    f = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); ve = ImageDraw.Draw(f)
    ve.rectangle((0, 0, W, 64), fill="#000"); ve.rectangle((0, H - 64, W, H), fill="#000")
    for tu, den, loi, co, mau, cx, cy, ng in d.get("chu", []):
        if tu <= t < den:
            o = nhan(loi, co, mau, ng); n = min(1, (t - tu) / .16); k2 = 1.5 - .5 * n if n < 1 else 1
            if k2 != 1: o = o.resize((int(o.width * k2), int(o.height * k2)), Image.BILINEAR)
            f.paste(o, (int(cx * W - o.width / 2), int(cy * H - o.height / 2)), o)
    for tu, den, ai, loi in d.get("thoai", []):
        if tu <= t < den:
            o = nhan(loi, 56, "#ffffff", 0); f.paste(o, ((W - o.width) // 2, H - 84 - o.height), o)
    return f
def doan(tep, i, j):
    tep = Path(tep); d = json.loads(tep.read_text(encoding="utf-8")); ra = tep.parent / f".doan-{i:05}.mp4"
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-threads", "1", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", str(ra)], stdin=subprocess.PIPE)
    for n in range(i, j): p.stdin.write(khung(d, tep.parent, n / FPS).tobytes())
    p.stdin.close()
    if p.wait(): raise RuntimeError("ffmpeg lỗi")
    return ra
def main(tep, thu):
    tep = Path(tep); d = json.loads(tep.read_text(encoding="utf-8"))
    if thu:
        for t in thu: khung(d, tep.parent, float(t)).save(tep.parent / f".thu-{float(t):05.1f}.png")
        return
    n = round(sum(c["giay"] for c in d["canh"]) * FPS); moc = [n * i // 4 for i in range(5)]
    with ProcessPoolExecutor(4) as e: ds = list(e.map(doan, [str(tep)] * 4, moc[:4], moc[1:]))
    l = tep.parent / ".ds.txt"; l.write_text("".join(f"file '{f.name}'\n" for f in ds)); ra = tep.parent / d["ra"]
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(l), "-c", "copy", "-movflags", "+faststart", str(ra)], check=True)
    for f in [*ds, l]: f.unlink()
    print("Xong", ra, f"{n / FPS:.1f} giây")
if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2:])
