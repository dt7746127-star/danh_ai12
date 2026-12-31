#!/usr/bin/env python3
"""Dựng video hoặc thumbnail từ canh.json (cần ffmpeg và Pillow).
  dung_video.py video tap/001-ten
  dung_video.py thumbnail tap/001-ten"""
import json, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

NEN, CHU, PHU, NHAN = "#10231f", "#fff8e7", "#b9cbc3", "#ffc247"
CJK = lambda s: any("\u2e80" <= c <= "\u9fff" or "\uac00" <= c <= "\ud7af" for c in s)

def font(co, chu, dam=False):
    mau = "sans:lang=zh" if CJK(chu) else ("Inter:bold" if dam else "Inter")
    f, i = subprocess.check_output(["fc-match", "-f", "%{file}|%{index}", mau], text=True).split("|")
    return ImageFont.truetype(f, co, index=int(i) & 0xFFFF)

def xuong_dong(d, chu, f, rong):
    dong = [""]
    for tu in (list(chu) if CJK(chu) else chu.split()):
        noi = "" if CJK(chu) else " "
        thu = (dong[-1] + noi + tu).strip()
        if dong[-1] and d.textlength(thu, font=f) > rong:
            dong.append(tu)
        else:
            dong[-1] = thu
    return dong

def ve(khoi, rong, cao, le, can_trai=False):
    """khoi: [(chữ, cỡ, màu, đậm)]. Tự thu nhỏ đến khi vừa khung."""
    anh = Image.new("RGB", (rong, cao), NEN); d = ImageDraw.Draw(anh)
    ti = 1.0
    while True:
        ds = []
        for chu, co, mau, dam in khoi:
            f = font(int(co * ti), chu, dam)
            ds.append((xuong_dong(d, chu, f, rong - 2 * le), f, mau, int(co * ti * 1.25), int(co * ti * .35)))
        tong = sum(len(x[0]) * x[3] + x[4] for x in ds)
        vua = all(d.textlength(l, font=x[1]) <= rong - 2 * le for x in ds for l in x[0])
        if (tong <= cao - 2 * le and vua) or ti < .3:
            break
        ti -= .05
    y = (cao - tong) / 2
    for dong, f, mau, buoc, cach in ds:
        for l in dong:
            x = le if can_trai else (rong - d.textlength(l, font=f)) / 2
            d.text((x, y), l, font=f, fill=mau); y += buoc
        y += cach
    return anh, d

def ve_tranh(tranh, c):
    """Tranh phủ kín khung, lời thoại nằm trên dải tối phía dưới."""
    anh = ImageOps.fit(Image.open(tranh).convert("RGB"), (1920, 1080))
    d = ImageDraw.Draw(anh, "RGBA"); f = font(58, c["chu_lon"], True); fn = font(40, "a", True)
    dong = xuong_dong(d, c["chu_lon"], f, 1640)
    y = 1030 - 74 * len(dong) - (54 if c.get("nhan") else 0)
    d.rectangle((0, y - 24, 1920, 1080), fill=(16, 35, 31, 215))
    if c.get("nhan"):
        d.text((960, y), c["nhan"], font=fn, fill=NHAN, anchor="ma"); y += 54
    for l in dong:
        d.text((960, y), l, font=f, fill=CHU, anchor="ma"); y += 74
    return anh, d

def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-v", "error", *map(str, a)], check=True)

def dai(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], text=True))

def gio(t):
    ms = round(t * 1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"

def video(tm, dl):
    t, srt, thieu, ds, thieu_hinh = 0.0, [], [], [], set()
    canh = dl["canh"]
    with tempfile.TemporaryDirectory() as tam:
        tam = Path(tam)
        for i, c in enumerate(canh, 1):
            khoi = [(c[k], co, mau, dam) for k, co, mau, dam in (
                ("nhan", 40, NHAN, True), ("chu_lon", 120, CHU, True), ("phien_am", 52, NHAN, False),
                ("nghia", 62, CHU, False), ("ghi_chu", 42, PHU, False)) if c.get(k)]
            tranh = tm / "hinh" / f"{c.get('hinh')}.png"
            anh, d = ve_tranh(tranh, c) if tranh.exists() else ve(khoi, 1920, 1080, 150)
            if c.get("hinh") and not tranh.exists():
                thieu_hinh.add(c["hinh"])
            d.rectangle((0, 1068, 1920 * i / len(canh), 1080), fill=NHAN)
            anh.save(tam / f"{i}.png")
            am = next((f for e in ("mp3", "wav", "m4a") if (f := tm / "am-thanh" / f"{i:02}.{e}").exists()), None)
            doc = dai(am) if am else c.get("giay", 4)
            tong = doc + c.get("giay_nghi", .5)
            if not am and c.get("loi_doc"):
                thieu.append(i)
            nguon = ["-i", am] if am else ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"]
            ff("-loop", 1, "-framerate", 25, "-i", tam / f"{i}.png", *nguon, "-af", "apad", "-t", f"{tong:.3f}",
               "-c:v", "libx264", "-preset", "veryfast", "-tune", "stillimage", "-pix_fmt", "yuv420p", "-c:a", "pcm_s16le", "-ar", 48000, "-ac", 2, tam / f"{i}.mkv")
            ds.append(f"file '{tam / f'{i}.mkv'}'")
            if c.get("loi_doc"):
                srt.append(f"{len(srt)+1}\n{gio(t)} --> {gio(t+doc)}\n{c['loi_doc']}\n")
            t += dai(tam / f"{i}.mkv")
        (tam / "ds.txt").write_text("\n".join(ds))
        ff("-f", "concat", "-safe", 0, "-i", tam / "ds.txt", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", tm / "video.mp4")
    (tm / "phu-de.srt").write_text("\n".join(srt), encoding="utf-8")
    print(f"Xong {tm/'video.mp4'}: {dai(tm/'video.mp4'):.0f} giây, {len(canh)} cảnh")
    if thieu:
        print("Cảnh chưa có giọng đọc:", ", ".join(map(str, thieu)))

    if thieu_hinh:
        print("Tranh còn thiếu:", ", ".join(sorted(thieu_hinh)))

def thumbnail(tm, dl):
    n = dl["thumbnail"]
    khoi = [(n["nhan"], 60, PHU, True)] if n.get("nhan") else []
    khoi += [(n["dong_1"], 190, CHU, True)] + ([(n["dong_2"], 190, NHAN, True)] if n.get("dong_2") else [])
    anh, d = ve(khoi, 1280, 720, 80, can_trai=True)
    d.rectangle((0, 0, 24, 720), fill=NHAN)
    anh.save(tm / "thumbnail.png"); print("Xong", tm / "thumbnail.png")

if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in ("video", "thumbnail"):
        sys.exit(__doc__)
    tm = Path(sys.argv[2])
    {"video": video, "thumbnail": thumbnail}[sys.argv[1]](tm, json.loads((tm / "canh.json").read_text(encoding="utf-8")))
