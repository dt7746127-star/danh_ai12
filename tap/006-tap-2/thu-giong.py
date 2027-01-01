"""Thử giọng: mỗi vai 3 lựa chọn. doc i n = thu, cham i n = máy nghe lại, ghep = chọn lượt, đổi chất giọng, ghi json dựng.
Đổi giọng bằng Praat "Change gender": chat = chất giọng (nhỏ: già, trầm; lớn: trẻ con), cao = cao độ, nhun = độ lên xuống."""
import sys, json, subprocess, pathlib, hashlib
import numpy as np, soundfile as sf
D = pathlib.Path(sys.argv[1]); lenh = sys.argv[2]; O = pathlib.Path(__file__).parent
sys.path.insert(0, str(O.parent.parent/'.claude/skills/hoat-hinh-2d-viet/xuong'))
CU = lambda g, k, **o: dict(g=g, cu=k, **o)
M = lambda g, chat, cao, nhun, **o: dict(g=g, chat=chat, cao=cao, nhun=nhun, **o)
RUNG = 'tremolo=f=22:d=0.35'
VAI = [('BÀ SÁU', 'sau', 'Tui hổng có nhiều chuyện nha, nhưng mà chuyện này phải nhiều!', [CU('Kim Thanh', .9), M('Kim Thanh', .93, .97, 1.6), M('Thùy Dung', .9, .86, 1.6)]),
 ('CÔ NĂM', 'nam', 'Trời đất ơi, thiệt hả? Chắc là vợ Tây rồi!', [CU('Mỹ Duyên', 1.05), M('Mỹ Duyên', 1.0, 1.14, 1.7), M('Thục Đoan', .97, 1.06, 1.6)]),
 ('CHÚ TƯ', 'tu', 'Theo phân tích của tui, vợ nó sắp sinh ba!', [CU('Đức Trí', .86), M('Đức Trí', .9, .92, 1.6), M('Minh Triết', .87, .88, 1.6)]),
 ('ANH TÍ', 'ti', 'Dạ, hổng phải vậy đâu cô chú ơi!', [CU('Adam', 1.28), M('Adam', 1.04, 1.18, 1.5), M('Minh Triết', 1.07, 1.28, 1.5)]),
 ('BÉ NA', 'na', 'Con biết nè! Mà có ai hỏi con đâu.', [CU('Thục Đoan', 1.27), M('Thục Đoan', 1.2, 1.36, 1.1), M('Mỹ Duyên', 1.22, 1.42, 1.3)]),
 ('CON VẸT', 'vet', 'Thằng Tí lấy cái cây! Lấy cái cây!', [CU('Thái Sơn', 1.7, loc=RUNG), M('Adam', 1.35, 2.6, 1.5, loc=RUNG), M('Kim Thanh', 1.38, 1.5, 1.6, loc=RUNG)])]
ma = lambda g, c: hashlib.sha1((g+c).encode()).hexdigest()[:10]
CAP = list(dict.fromkeys((v['g'], c) for _, _, c, L in VAI for v in L)); N = 4
if lenh == 'doc':
    from vieneu import Vieneu
    may = Vieneu(); i, n = int(sys.argv[3]), int(sys.argv[4])
    for g, c, j in [(g, c, j) for g, c in CAP for j in range(N)][i::n]:
        f = D/'luot'/f'{ma(g, c)}_{j}.wav'
        if f.exists(): continue
        x = np.asarray(may.infer(c, voice=g, temperature=.75+.1*j), np.float32).flatten(); k = np.where(np.abs(x) > .012)[0]; R = may.sample_rate
        sf.write(f, x[max(0, k[0]-int(.03*R)):k[-1]+int(.09*R)], R)
elif lenh == 'cham':
    from cham import nap_may, nghe, cham
    may = nap_may(); i, n = int(sys.argv[3]), int(sys.argv[4]); T = {ma(g, c): c for g, c in CAP}
    for f in sorted((D/'luot').glob('*.wav'))[i::n]:
        if not f.with_suffix('.json').exists(): json.dump(cham(nghe(may, f), T[f.stem[:10]]), open(f.with_suffix('.json'), 'w'), ensure_ascii=False)
else:
    import parselmouth
    from parselmouth.praat import call
    def cao_do(x, R):
        p = parselmouth.Sound(x, R).to_pitch(time_step=.01, pitch_floor=75, pitch_ceiling=500).selected_array['frequency']; p = p[p > 0]; return np.median(p), np.std(12*np.log2(p/np.median(p)))
    K = []
    for ten, hinh, c, L in VAI:
        for s, v in enumerate(L):
            R_ = []
            for f in (D/'luot').glob(ma(v['g'], c)+'_*.wav'):
                n, sai, p, moc = json.load(open(f.with_suffix('.json')))
                if len(moc) != len(c.split()): continue
                x, R = sf.read(f); m, bd = cao_do(x, R); R_.append((n-.12*min(bd, 5)+2*(1-p), str(f), n, sai, p, bd, m, moc))
            _, f, n, sai, p, bd, m, moc = min(R_); x, R = sf.read(f); dai = len(x)/R
            if 'cao' in v and 'chat' in v:
                y = call(parselmouth.Sound(x, R), 'Change gender', 75, 500, v['chat'], m*v['cao'], v['nhun'], 1.0).values[0]; y *= .8/np.abs(y).max()
            else: y = x
            i = len(K); sf.write(D/'giong'/f'{i:02d}.wav', y, R); W = c.split(); moc[0] = .02; b = [j for j in range(len(W)) if moc[j] is not None]
            json.dump(np.interp(range(len(W)+1), b+[len(W)], [moc[j] for j in b]+[dai]).tolist(), open(D/'giong'/f'{i:02d}.json', 'w'))
            print(ten, s+1, v['g'], 'sai', n, sai, f'rõ {p:.2f} nhún {bd:.1f} {m:.0f}Hz {dai:.1f}s')
            q = dict(mau='vui', loi=c, nghi=.75, dan=[dict(t=f'{ten}: SỐ {s+1}', tai=0, mau='do', co=104, y=-20)], hinh=hinh)
            if 'cu' in v: q['cao'] = v['cu']
            if 'loc' in v: q['loc'] = v['loc']
            K.append(q)
    json.dump(dict(ma='thu-giong', ngay='THỬ GIỌNG', chuyen_muc='', giong='', nguon=[], kieu_hinh='tinh_bo', nhac_to=0, canh=K), open(O/'thu-giong.json', 'w'), ensure_ascii=False, indent=1)
