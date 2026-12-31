"""Đo cao độ và nhịp từng tiếng của mỗi lượt đọc, so với mặt bằng của chính giọng đó để bắt lượt sượng hoặc lệch dấu.
Mặt bằng lấy từ mọi lượt đã thu: mỗi dấu (ngang, huyền, sắc, hỏi, ngã, nặng) có độ cao và độ dốc thường gặp ở đầu, giữa, cuối câu.
Số đo chỉ để chọn lượt tốt nhất, không thay được tai người."""
import json, unicodedata as U, numpy as np, parselmouth
DAU = {'\u0300': 'huyen', '\u0301': 'sac', '\u0309': 'hoi', '\u0303': 'nga', '\u0323': 'nang'}
def dau(t): return next((DAU[x] for x in U.normalize('NFD', t) if x in DAU), 'ngang')
def do(f, c, moc):
    """Mỗi tiếng: (dấu, chỗ trong câu, độ cao so với cả câu, độ dốc, độ dài), kèm cao độ giữa của câu và số chỗ ngắt vô lý."""
    W = c.split(); S = parselmouth.Sound(str(f)); dai = S.duration
    g = lambda a, b: S.to_pitch_ac(.01, a, pitch_ceiling=b)
    F = g(65, 480).selected_array['frequency']; F = F[F > 0]; m = float(np.median(F)) if len(F) else 150
    P = g(max(65, m*.5), min(520, m*2.1)); t, F = P.xs(), P.selected_array['frequency']; giua = float(np.median(F[F > 0])) if (F > 0).any() else m
    M = list(moc); M[0] = 0.02; b = [j for j in range(len(W)) if M[j] is not None]; T = np.interp(range(len(W)+1), b+[len(W)], [M[j] for j in b]+[dai])
    I = S.to_intensity(75, .01); ti, vi = I.xs(), I.values[0]; nen = vi.max()-28; ngat = 0; R = []
    for i, w in enumerate(W):
        a, z = T[i], T[i+1]; k = (t >= a) & (t < z) & (F > 0); st = 12*np.log2(F[k]/giua)
        if len(st) >= 4 and w.isalpha() | w.strip(',.!?:').isalpha():
            n = max(2, len(st)//3); R.append((dau(w), 'dau' if i == 0 else 'cuoi' if w[-1] in ',.!?:' else 'giua', float(np.median(st)), float(np.median(st[-n:])-np.median(st[:n])), float(z-a)))
    lang = vi < nen; i = 0
    cho = [T[j+1] for j in range(len(W)-1) if W[j][-1] in ',.:!?']
    while i < len(lang):
        j = i
        while j < len(lang) and lang[j]: j += 1
        if j-i > 17 and .15 < ti[i] and ti[min(j, len(ti)-1)] < dai-.15 and not any(abs(x-(ti[i]+ti[j-1])/2) < .35 for x in cho): ngat += 1
        i = max(j, i+1)
    return R, giua, ngat
def mat_bang(D):
    G = {}
    for R, _, _ in D:
        for d, o, *x in R: G.setdefault((d, o), []).append(x); G.setdefault((d, 'chung'), []).append(x)
    B = {k: (np.median(v, 0), np.maximum(1.4826*np.median(np.abs(np.array(v)-np.median(v, 0)), 0), [.8, .8, .035])) for k, v in G.items() if len(v) >= 12}
    return B, float(np.median([g for _, g, _ in D]))
def diem(D, B, chung):
    """Điểm lệch: càng thấp càng tự nhiên. Trả (điểm, lệch tông so với cả bài tính bằng nửa cung, số chỗ ngắt vô lý, tiếng lệch nhất)."""
    R, g, ngat = D; Z = []
    for d, o, *x in R:
        k = (d, o) if (d, o) in B else (d, 'chung')
        if k in B: z = np.minimum(4, np.abs((np.array(x)-B[k][0])/B[k][1])); Z.append(float(z @ [.5, .3, .2]))
    lech = 12*np.log2(g/chung); s = sorted(Z)[-3:]
    return (np.mean(Z)+.35*np.mean(s) if Z else 2)+.45*max(0, abs(lech)-.6)+.5*ngat, float(lech), ngat, max(Z, default=0)
def keo(x, sr, lech):
    """Câu lệch tông quá 0,9 nửa cung so với cả bài thì kéo nhẹ về gần (PSOLA, tối đa 1,5 nửa cung, giữ nguyên nhịp và âm sắc)."""
    if abs(lech) <= .9: return x
    from parselmouth.praat import call
    m = call(parselmouth.Sound(np.asarray(x, float), sr), 'To Manipulation', .01, 65, 500); p = call(m, 'Extract pitch tier')
    call(p, 'Multiply frequencies', 0, 1e3, 2**(-np.sign(lech)*min(1.5, abs(lech)-.4)/12)); call([m, p], 'Replace pitch tier')
    y = call(m, 'Get resynthesis (overlap-add)').values[0]; return np.pad(y, (0, max(0, len(x)-len(y))))[:len(x)]
