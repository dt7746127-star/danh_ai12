#!/usr/bin/env python3
"""Tạo giọng đọc miễn phí cho một cảnh bằng VieNeu-TTS (pip install vieneu).
  HF_HUB_DISABLE_XET=1 python cong-cu/giong.py tap/002-xom-nhieu-chuyen/tieng-1.json [tên file cần làm lại...]
Mục giong trong json: [giây, tên file, nhân vật, lời đọc, số giây tối đa]. File đã có thì giữ nguyên, trừ khi nêu tên."""
import json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from vieneu import Vieneu
R = 48000
def cat_lang(x):
    m = np.flatnonzero(np.abs(x) > .02 * np.abs(x).max()); return x[max(0, m[0] - 1200):m[-1] + 3600]
def main(tep, lam_lai):
    tep = Path(tep); goc = Path(__file__).parent.parent; vai = json.loads((goc / "nghien-cuu/giong.json").read_text(encoding="utf-8"))
    ra = tep.parent / "am-thanh"; ra.mkdir(exist_ok=True); may = None
    do = ra / 'dai.json'; ds = json.loads(do.read_text()) if do.exists() else {}
    for _, ten, nhan, loi, toi_da in json.loads(tep.read_text(encoding="utf-8"))["giong"]:
        if any((ra / f"{ten}.{e}").exists() for e in ("wav", "mp3", "m4a")) and ten not in lam_lai: continue
        v = vai[nhan]; may = may or Vieneu(); mong = .35 + len(loi) / 14; tot = None
        for _ in range(3):
            x = cat_lang(np.asarray(may.infer(loi, voice=v["giong"]), float)); lech = abs(np.log(len(x) / R / mong))
            if tot is None or lech < tot[0]: tot = (lech, x)
            if lech < .45: break
        x = tot[1]; dai = len(x) / R / v["nhanh"]; ep = min(1.25, max(.8, dai / (toi_da * .9))); nhanh = v["nhanh"] * ep
        loc = f"asetrate={int(R * v['cao'])},aresample={R},atempo={nhanh / v['cao']:.4f}" + ("," + v["them"] if "them" in v else "")
        with tempfile.NamedTemporaryFile(suffix=".f32") as f:
            x.astype(np.float32).tofile(f.name)
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(R), "-ac", "1", "-i", f.name, "-af", loc, "-b:a", "160k", str(ra / f"{ten}.mp3")], check=True)
        ds[ten] = round(dai / ep, 2); do.write_text(json.dumps(ds, indent=1))
        print(f"{ten}: {dai / ep:.1f}s / {toi_da}s{'  QUÁ DÀI' if dai / ep > toi_da + .1 else ''}", flush=True)
if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2:])
