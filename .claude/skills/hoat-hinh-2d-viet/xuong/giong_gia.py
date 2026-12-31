"""Giọng giả để coi hình ngay, chưa cần thu: python giong_gia.py ../tin/<ma>.json <thư mục dựng>"""
import sys, json, pathlib, numpy as np, soundfile as sf
from tin_loi import nap
T = nap(sys.argv[1]); d = pathlib.Path(sys.argv[2])/'giong'; d.mkdir(parents=True, exist_ok=True)
for i, c in enumerate(T['canh']):
    t = [.02+.235*k for k in range(len(c['doc'].split())+1)]
    sf.write(d/f'{i:02d}.wav', .1*np.random.randn(int((t[-1]+.1)*48000)), 48000); json.dump(t, open(d/f'{i:02d}.json', 'w'))
