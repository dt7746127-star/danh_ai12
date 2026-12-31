#!/usr/bin/env python3
"""Ghép tiếng động tự tạo và giọng đọc vào một cảnh hoạt hình.
  python3 cong-cu/tieng.py tap/002-xom-nhieu-chuyen/tieng-1.json
File json: video, tieng_dong [[giây, tên, độ to]], giong [[giây, tên file trong am-thanh/ (không đuôi), ...]].
Thiếu file giọng nào thì bỏ qua và báo tên."""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np
R = 48000
rng = np.random.default_rng(7)
tg = lambda d: np.arange(int(R * d)) / R
def quet_tan(d, f0, f1):
    return np.sin(2 * np.pi * np.cumsum(np.geomspace(f0, f1, int(R * d))) / R)
def on(d, thap, cao):
    """Tiếng ồn trong dải tần thap-cao."""
    n = int(R * d); f = np.fft.rfft(rng.standard_normal(n)); h = np.fft.rfftfreq(n, 1 / R)
    f[(h < thap) | (h > cao)] = 0; x = np.fft.irfft(f, n); return x / np.abs(x).max()
def ting():
    t = tg(1.0); return sum(a * np.sin(2 * np.pi * f * t) for f, a in ((1760, .6), (3520, .25), (5280, .12))) * np.exp(-5 * t)
def tung():
    t = tg(.9); f = 170 + 60 * np.sin(2 * np.pi * 13 * t) * np.exp(-3 * t)
    p = 2 * np.pi * np.cumsum(f) / R; return (np.sin(p) + .5 * np.sin(2 * p) + .3 * np.sin(3 * p)) * np.exp(-4.5 * t)
def bop():
    t = tg(.35); return quet_tan(.35, 190, 55) * np.exp(-12 * t) + .5 * on(.35, 300, 3000) * np.exp(-45 * t)
def quet():
    t = tg(.42); return on(.42, 1800, 7000) * np.sin(np.pi * t / .42) ** 2
def vut():
    t = tg(.8); return on(.8, 300, 4500) * np.interp(t, [0, .12, .8], [0, 1, 0]) ** 1.5 + .25 * quet_tan(.8, 900, 180) * np.exp(-4 * t)
def vuon():
    t = tg(1.1); return quet_tan(1.1, 180, 620) * (.7 + .3 * np.sin(2 * np.pi * 17 * t)) * np.sin(np.pi * t / 1.1) ** .5
def troi():
    t = tg(.3); return quet_tan(.3, 250, 900) * np.sin(np.pi * t / .3)
def thut():
    t = tg(1.5); return quet_tan(1.5, 700, 150) * np.sin(np.pi * t / 1.5) ** .5
def de():
    t = tg(1.6); return np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 28 * t) > 0) * ((t % .8) < .4) * np.sin(np.pi * np.minimum(1, (t % .8) / .4)) 
def dap():
    t = tg(.9); return quet_tan(.9, 130, 38) * np.exp(-5 * t) + .6 * on(.9, 80, 1500) * np.exp(-16 * t)
def tim():
    """Một nhịp tim: thịch thịch."""
    x = np.zeros(int(R * .7))
    for s, a in ((0, 1), (.2, .7)):
        t = tg(.3); i = int(s * R); x[i:i + len(t)] += a * quet_tan(.3, 85, 42) * np.exp(-14 * t)
    return x
def cang():
    """Âm trầm căng thẳng, lớn dần trong 8 giây."""
    t = tg(8); return sum(np.sin(2 * np.pi * f * t) for f in (55, 55.6, 82.5, 87.4)) * (t / 8) ** 1.3 * np.minimum(1, (8 - t) / .05)
def nhac_ten():
    """Đoạn nhạc hiệu ngắn, tự viết."""
    x = np.zeros(int(R * 3.4))
    for i, (b, n) in enumerate([(0, 67), (1, 71), (2, 74), (3, 79), (5, 76), (6, 79), (8, 74), (9, 76), (10, 71), (12, 67), (12, 71), (12, 74), (12, 79)]):
        s = int(b * .19 * R); d = 1.0 if b == 12 else .32; t = tg(d); f = 440 * 2 ** ((n - 69) / 12)
        x[s:s + len(t)] += (np.sin(2 * np.pi * f * t) + .35 * np.sin(6 * np.pi * f * t)) * np.exp(-(3 if b == 12 else 9) * t) * .35
    for b in range(0, 13, 2):
        s = int(b * .19 * R); y = bop(); x[s:s + len(y)] += y * .35
    return x
def doc(f):
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(f), "-f", "f32le", "-ac", "1", "-ar", str(R), "-"])
    return np.frombuffer(raw, np.float32).astype(float)

def main(tep):
    tep = Path(tep); d = json.loads(tep.read_text(encoding="utf-8")); vd = tep.parent / d["video"]
    dai = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(vd)]))
    nen, thieu = np.zeros(int(R * dai) + R * 4), []
    def dat(x, giay, to):
        s = int(giay * R); e = min(len(nen), s + len(x)); nen[s:e] += x[:e - s] * to
    for giay, ten, to in d["tieng_dong"]:
        x = globals()[ten](); dat(x / np.abs(x).max(), giay, to * .5)
    for giay, ten, *_ in d.get("giong", []):
        f = next((q for e in ("wav", "mp3", "m4a") if (q := tep.parent / "am-thanh" / f"{ten}.{e}").exists()), None)
        if f is None: thieu.append(ten); continue
        x = doc(f); dat(x / max(1e-6, np.abs(x).max()), giay, .9)
    nen = np.tanh(nen[:int(R * dai)]); w = tep.with_suffix(".wav")
    with wave.open(str(w), "wb") as o:
        o.setnchannels(1); o.setsampwidth(2); o.setframerate(R); o.writeframes((nen * 32000).astype("<i2").tobytes())
    ra = vd.with_name(vd.stem + "-co-tieng.mp4")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(vd), "-i", str(w), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(ra)], check=True)
    w.unlink(); print("Xong", ra)
    if thieu: print("Chưa có giọng:", ", ".join(thieu))
if __name__ == "__main__":
    if len(sys.argv) != 2: sys.exit(__doc__)
    main(sys.argv[1])
