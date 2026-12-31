"""Tạo đoạn mẫu 9 giây nói nhanh, lên xuống rõ từ một giọng có sẵn của VieNeu-TTS.
  python tao_mau_giong.py "Mỹ Duyên" giong/nu-nhanh.wav [--nhanh 1.4] [--gian 1.2]
Sau đó ghi "giong": "nu-nhanh.wav" trong tệp tin. Chỉ dùng giọng có sẵn, hoặc giọng người thật đã đồng ý bằng văn bản."""
import argparse, numpy as np, parselmouth as pm, soundfile as sf
from parselmouth.praat import call
from vieneu import Vieneu
p = argparse.ArgumentParser(); p.add_argument('giong'); p.add_argument('ra'); p.add_argument('--nhanh', type=float, default=1.4); p.add_argument('--gian', type=float, default=1.2); a = p.parse_args()
CAU = ["Trời ơi, coi nè! Sáng nay cả xóm đổ ra đường, đông vui hết biết luôn!", "Ủa khoan, chuyện này có thiệt hông? Để tui kể cho nghe nha!", "Mà nè, nhớ rủ thêm bạn bè, đi chung cho vui đó!"]
m = Vieneu(); sr = m.sample_rate; X = []
for c in CAU:
    x = np.asarray(m.infer(c, voice=a.giong, temperature=.8), float).flatten(); k = np.where(np.abs(x) > .012)[0]; s = pm.Sound(x[k[0]:k[-1]], sr)
    n = call(s, 'To Manipulation', .01, 65, 500); t = call(n, 'Extract pitch tier'); g = call(s.to_pitch(.01, 65, 500), 'Get quantile', 0, 0, .5, 'Hertz')
    call(t, 'Formula', f'{g}*(self/{g})^{a.gian}'); call([t, n], 'Replace pitch tier')
    d = call('Create DurationTier', 'd', 0, s.duration); call(d, 'Add point', 0, 1/a.nhanh); call([d, n], 'Replace duration tier')
    X += [call(n, 'Get resynthesis (overlap-add)').values[0], np.zeros(int(sr*.1))]
x = np.concatenate(X)[:sr*9]; sf.write(a.ra, x/np.abs(x).max()*.8, sr); print(a.ra, round(len(x)/sr, 1), 'giây')
