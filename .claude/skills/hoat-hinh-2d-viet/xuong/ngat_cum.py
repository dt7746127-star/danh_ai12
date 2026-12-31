"""Soát chỗ ngắt hơi theo cụm nghĩa. tin/cum-tu.txt ghi mỗi câu một dòng, dấu "/" là chỗ được phép ngắt.
  python ngat_cum.py ../tin/<ma>.json <thư mục dựng>     in chỗ ngắt sai của lượt tốt nhất từng câu"""
import json, pathlib, sys, numpy as np, parselmouth
def nap_cum(f=pathlib.Path(__file__).parent.parent/'tin'/'cum-tu.txt'):
    R = {}
    for l in open(f):
        W, B = [], set()
        for w in l.split():
            if w == '/': B.add(len(W)-1)
            else: W.append(w)
        if W: R[' '.join(W)] = B
    return R
def khoang(f, c, moc):
    """Khoảng lặng (giây) sau mỗi tiếng, trừ tiếng cuối câu."""
    W = c.split(); S = parselmouth.Sound(str(f)); M = list(moc); M[0] = .02
    b = [j for j in range(len(W)) if M[j] is not None]; T = np.interp(range(len(W)+1), b+[len(W)], [M[j] for j in b]+[S.duration])
    I = S.to_intensity(100, .005); ti, vi = I.xs(), I.values[0]; lang = vi < np.percentile(vi, 90)-20; G = [0.]*(len(W)-1); i = 0
    while i < len(lang):
        j = i
        while j < len(lang) and lang[j]: j += 1
        if j-i >= 8 and ti[i] > .1 and ti[min(j, len(ti)-1)] < S.duration-.1 and len(G):
            k = int(np.argmin([min(abs(T[n+1]-ti[i]), abs(T[n+1]-ti[j-1]), abs(T[n+1]-(ti[i]+ti[j-1])/2)) for n in range(len(G))])); k -= k > 0 and W[k-1][-1] in ',:.' and ti[i] < T[k]+.15; G[k] = max(G[k], (j-i)*.005)      # máy nghe hay tính khoảng nghỉ sau dấu phẩy vào tiếng kế
        i = max(j, i+1)
    d = np.diff(T); m = np.median(d)          # tiếng giữa câu bị kéo dài cũng nghe như ngắt
    return [max(g, .13+(d[n]-max(.36, 1.8*m))) if d[n] > max(.36, 1.8*m) and W[n][-1] not in ',.:!?' and not (n and W[n-1][-1] in ',:.') else g for n, g in enumerate(G)]
def nguong(a, b):
    """Tiếng kết bằng p, t, c, ch tự có khoảng khép môi, lưỡi nên được phép dài hơn."""
    return .16 if a.lower().rstrip('.,!?:')[-1] in 'ptch' and not a.lower().endswith('nh') else .12
def phat(c, B, G):
    """(điểm phạt, [(chỗ ngắt sai, giây)]). Ngắt giữa cụm trên 0,12 giây (0,16 sau p, t, c, ch) là lỗi; dấu phẩy, hai chấm mà không nghỉ thì phạt nhẹ."""
    W = c.split(); sai = [(' '.join(W[max(0, n-1):n+1])+' | '+' '.join(W[n+1:n+3]), round(g, 2)) for n, g in enumerate(G) if n not in B and g > nguong(W[n], W[n+1])]
    lien = [n for n, g in enumerate(G) if W[n][-1] in ',:' and g < .05]
    return sum(.8+6*max(0, g-.12) for _, g in sai)+.9*len(lien), sai, [' '.join(W[max(0, n-1):n+2]) for n in lien]
if __name__ == '__main__':
    from doc_giong import cau, ma; from tin_loi import nap
    T = nap(sys.argv[1]); L = pathlib.Path(sys.argv[2])/'luot'; D = nap_cum()
    for i, k in enumerate(T['canh']):
        for c in cau(k['doc']):
            if c not in D: print(i, 'CHƯA CÓ CỤM:', c); continue
            R = []
            for f in sorted(L.glob(ma(k.get('giong', T['giong']), c)+'_*.json')):
                q = json.load(open(f))
                if len(q[3]) == len(c.split()): R.append((phat(c, D[c], khoang(f.with_suffix('.wav'), c, q[3])), q[0], round(q[2], 2), f.stem[-1]))
            print(i, c, '\n   ', ' '.join(f'{r[3]}:{r[0][0]:.1f}' for r in R)); [print('      ', r[3], r[0][1], r[0][2]) for r in R if r[0][1]][:4]
