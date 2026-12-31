"""Máy nghe lại mọi lượt, giữ lượt ít sai tiếng nhất và rõ nhất, ghép thành giong/NN.wav kèm mốc từng tiếng.
  python chon_luot.py ../tin/<ma>.json <thư mục dựng> --cham 0/2     chấm (chạy song song được)
  python chon_luot.py ../tin/<ma>.json <thư mục dựng>                chọn và ghép, in câu còn nghi sai"""
import sys, json, pathlib, numpy as np, soundfile as sf
from doc_giong import cau, ma
from tin_loi import nap
from cham import nap_may, nghe, cham
tin, d = sys.argv[1], pathlib.Path(sys.argv[2]); T = nap(tin); L = d/'luot'
C = {ma(k.get('giong', T['giong']), c): c for k in T['canh'] for c in cau(k['doc'])}
if '--cham' in sys.argv:
    i, n = map(int, sys.argv[4].split('/')); F = [f for m in C for f in sorted(L.glob(m+'_*.wav'))][i::n]; F = [f for f in F if not f.with_suffix('.json').exists()]; may = nap_may() if F else None
    for f in F: json.dump(cham(nghe(may, f), C[f.stem[:10]]), open(f.with_suffix('.json'), 'w'), ensure_ascii=False)
    sys.exit()
import cao_do                         # cao độ và nhịp từng tiếng, so với mặt bằng của chính giọng này
DO = {}
for f in sorted(L.glob('*.json')):
    q = json.load(open(f)); c = C.get(f.stem[:10])
    if c and len(q[3]) == len(c.split()): DO[f] = cao_do.do(f.with_suffix('.wav'), c, q[3])
import ngat_cum                        # chỗ ngắt hơi phải đúng cụm nghĩa, theo tin/cum-tu.txt
CUM = ngat_cum.nap_cum(); NG = {f: ngat_cum.phat(C[f.stem[:10]], CUM[C[f.stem[:10]]], ngat_cum.khoang(f.with_suffix('.wav'), C[f.stem[:10]], json.load(open(f))[3])) for f in DO if C[f.stem[:10]] in CUM}
GI = {ma(k.get('giong', T['giong']), c): k.get('giong', T['giong']) for k in T['canh'] for c in cau(k['doc'])}   # mỗi giọng một mặt bằng cao độ riêng
MB = {g: cao_do.mat_bang([v for f, v in DO.items() if GI[f.stem[:10]] == g]) for g in {GI[f.stem[:10]] for f in DO}}
def gia(r):                          # thấp là tốt: sai tiếng, máy nghe không rõ, cao độ lệch, ngắt vô lý, lạc tông
    (n, sai, p, moc), f = r; return n+2.5*(1-p)+cao_do.diem(DO[f], *MB[GI[f.stem[:10]]])[0]+NG.get(f, (0,))[0]
(d/'giong').mkdir(exist_ok=True); tong = 0
for i, k in enumerate(T['canh']):
    X, M, t = [], [], 0
    for c in cau(k['doc']):
        R = [(json.load(open(f)), f) for f in sorted(L.glob(ma(k.get('giong', T['giong']), c)+'_*.json'))]
        R = [r for r in R if r[1].stem.endswith('_'+str(T.get('ghim', {}).get(c)))] or R     # "ghim": {câu: số lượt} khi người nghe chọn tay
        R = [r for r in R if r[1] in DO]; (n, sai, p, moc), f = min([r for r in R if NG.get(r[1], (0,))[0] == 0 and r[0][0] <= min(q[0][0] for q in R)+1 and r[0][2] > .85] or R, key=gia); tong += n; z = cao_do.diem(DO[f], *MB[GI[f.stem[:10]]])
        x, sr = sf.read(f.with_suffix('.wav')); x = cao_do.keo(x, sr, z[1]); W = c.split(); dai = len(x)/sr
        assert len(moc) == len(W), (c, len(moc), len(W))
        moc[0] = 0.02; b = [j for j in range(len(W)) if moc[j] is not None]
        g = np.interp(range(len(W)+1), b+[len(W)], [moc[j] for j in b]+[dai]).tolist()
        for n in [n for n, h in enumerate(ngat_cum.khoang(f.with_suffix('.wav'), c, moc)) if W[n][-1] in ',:' and h < .05][::-1]:   # dấu phẩy bị đọc liền: chèn nghỉ 0,12 giây ở điểm nhỏ tiếng nhất
            a, b2 = [int(max(0, g[n+1]+v)*sr) for v in (-.07, .05)]; r = int(.012*sr); e = np.convolve(x[a:b2]**2, np.ones(r)/r, 'same'); q = a+int(np.argmin(e)); m = np.linspace(1, 0, r)
            x = np.concatenate([x[:q-r], x[q-r:q]*m, np.zeros(int(.12*sr)), x[q:q+r]*m[::-1], x[q+r:]]); g = g[:n+1]+[max(v, q/sr)+.12 for v in g[n+1:]]; dai = len(x)/sr
        print(f'{i} sai {n} rõ {p:.2f} lệch {z[0]:.2f} tông {z[1]:+.1f} ngắt {z[2]} | lượt {f.stem[-1]}/{len(R)} | {c}', '  NGHI SAI: '+str(sai) if sai else '', ('  NGẮT SAI: '+str(NG[f][1]) if NG[f][1] else '')+('  LIỀN: '+str(NG[f][2]) if NG[f][2] else '') if f in NG else '  CHƯA CÓ CỤM')
        if X: X.append(np.zeros(int(.07*sr))); t += .07
        X.append(x); M += [t+v for v in g[:-1]]; t += dai
    sf.write(d/'giong'/f'{i:02d}.wav', np.concatenate(X), sr); json.dump(M+[t], open(d/'giong'/f'{i:02d}.json', 'w'))
print('Tổng tiếng nghi sai:', tong)
