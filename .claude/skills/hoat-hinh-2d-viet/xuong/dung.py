"""Dựng trọn một tin: ghép giọng, tự tạo nhạc và hiệu ứng, tính mốc chữ, quay khung, ra MP4 1080x1920.
  python dung.py ../tin/<ma>.json <thư mục dựng> [--nhip 1.08] [--anh 1,5,9]
Cần: numpy, soundfile, ffmpeg, node + playwright. Chạy doc_giong.py rồi chon_luot.py trước."""
import sys, json, re, pathlib, subprocess, argparse
import numpy as np, soundfile as sf
from tin_loi import nap, cap
SR = 48000; FPS = 30; O = pathlib.Path(__file__).parent
p = argparse.ArgumentParser(); p.add_argument('tin'); p.add_argument('dir'); p.add_argument('--nhip', type=float, default=1.0); p.add_argument('--anh'); p.add_argument('--tieng', action='store_true', help='chỉ trộn lại tiếng, giữ hình đã quay'); a = p.parse_args()
d = pathlib.Path(a.dir).resolve(); T = nap(a.tin)
kf = pathlib.Path(a.tin).resolve().with_suffix('.js')
if kf.exists(): T['kich'] = kf.as_uri()
sh = lambda *c: subprocess.run([str(x) for x in c], check=True)

def cum(s): return [x for x in re.split(r'(?<=[,.:!?])\s+', s.strip()) if x]
# tiếng đi liền nhau, phụ đề không được ngắt ở giữa
LIEN = set("""miễn phí|mất tiền|tiền oan|mua vé|hành khách|công ty|bóng đá|lưới nhà|trừ tiền|hoàn lại|học phí|hướng dẫn|căn cước|gắn chip|soát vé|vé giấy|tối nay|điện thoại|pháo hoa|trung tâm|đèn đỏ|giao thừa|theo dõi
sinh viên|án cướp|đi lạc|cô chủ|bảo hiểm|giải thích|án treo|giảm án|trắng án|công an|bình tĩnh|giao chó|chuộc chó
lưu trú|thường trú|cha mẹ|máy bay|chiến đấu|sân bay|cơ quan|hàng không|phi công|huấn luyện|khoảng cách|an toàn|điều tra|tan tầm|mù mịt|trớ trêu|tai nạn
băng giá|xác minh|chỉnh sửa|trí tuệ|nhân tạo|máy tính|thông tin|sự thật|leo núi|cành cây|chia sẻ|đầu tiên|chính thống|xách vali|trắng xóa
đám cưới|chú rể|cô dâu|nhà gái|nhà trai|ngày cưới|thân mật|cây số|xin lỗi|khó nghe|lớn tiếng|bỏ về|hủy hôn|váy cưới|sân khấu|độc thân|vỗ tay|động viên|đãi tiệc
tạm trú|đăng ký|cư trú|qua đêm|thông báo|thủ tục|một lần|từng chuyến|tháng 7|hệ thống|sáng hôm|hôm sau|đơn vị|chiếc sau|chiếc trước|lớp học|ngã tư|cho biết|xảy ra|trở lại|gây ra|lấy lại|bạn nam|mỗi người|gọi điện|con gái|cả hai|làm gì|người ta|tất cả|người đó|trước khi|xe đón|đám cưới""".replace("\n", "|").split("|"))
def dinh(a, b):                     # 1 nếu a, b nên đứng chung dòng: tên riêng, số với đơn vị, từ ghép
    a, b = a.strip('"'), b.strip('"')
    return a[:1].isupper() and b[:1].isupper() or a[:1].isdigit() or f'{a} {b}'.lower().strip('.,:!?') in LIEN
def nhom(tu):                       # cụm phụ đề một dòng, tối đa 20 ký tự, không để chữ mồ côi, không cắt đôi từ
    n = len(tu); tot = [(0, 0)]+[None]*n
    for b in range(1, n+1):
        for a in range(b):
            L = len(' '.join(x['c'] for x in tu[a:b]))
            if tot[a] is None or L > 20 and b-a > 1: continue
            gia = tot[a][0]+10+((20-L)/9)**2+(14 if b-a == 1 and n > 1 else 0)+(30 if b < n and dinh(tu[b-1]['c'], tu[b]['c']) else 0)
            if tot[b] is None or gia < tot[b][0]: tot[b] = (gia, a)
    ra = []; b = n
    while b: a = tot[b][1]; ra.insert(0, tu[a:b]); b = a
    return ra

def giong_vai(c):                   # "cao": nhân cao độ cho từng vai, giữ nguyên độ dài nên mốc chữ không lệch; "loc": bộ lọc ffmpeg thêm
    k = c.get('cao', 1); return (f'aresample={SR},asetrate={int(SR*k)},aresample={SR},atempo={1/k:.5f},' if k != 1 else '')+(c['loc']+',' if c.get('loc') else '')
t = 0.05; giong = []; T['phu_de'] = []
for i, c in enumerate(T['canh']):
    f = d/'giong'/f'{i:02d}.wav'; g = d/'giong'/f'{i:02d}_n.wav'
    sh('ffmpeg', '-v', 'error', '-y', '-i', f, '-af', giong_vai(c)+f'highpass=f=70,atempo={a.nhip},equalizer=f=3200:t=q:w=1.2:g=2,acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=4dB,loudnorm=I=-16:TP=-2,aresample={SR}', '-ac', '1', g)
    x, _ = sf.read(g); L = len(x)/SR
    c['bd'] = 0 if i == 0 else t-.06; giong.append((t, x))
    D, C = cum(c['doc']), cum(c['chu']); assert len(D) == len(C), (i, D, C)
    c['tu'] = []
    if 'loi' in c:                  # mốc từng chữ hiện, kể cả chữ viết tắt; "am", "dan" và diễn xuất đều bám theo
        g0 = [v/a.nhip for v in json.load(open(d/'giong'/f'{i:02d}.json'))]; z = 0; cu = []
        for n, H in cap(c['loi']):
            for w, m in zip(H, np.interp(np.linspace(0, n, len(H)+1)[:-1], range(n+1), g0[z:z+n+1])):
                c['tu'].append({'c': w, 'bd': round(t+float(m)-c['bd'], 3)}); cu.append({'c': w.replace('"', '').strip('.,:'), 'bd': t+float(m)})
                if len(cu) == 1: c['cum'] = c.get('cum', [])+[round(cu[0]['bd'], 3)]
                if re.search(r'[,.:!?]$', w):
                    for q in nhom(cu): T['phu_de'].append({'bd': q[0]['bd'], 'tu': q})
                    cu = []
            z += n
        assert z+1 == len(g0), (i, z, len(g0)); D = C = []
    else: c['cum'] = []
    G = [v/a.nhip for v in json.load(open(d/'giong'/f'{i:02d}.json'))]; z = 0   # mốc từng tiếng, máy nghe đo được
    for s, h in zip(D, C):
        dw, hw = s.split(), h.split(); g0 = G[z:z+len(dw)+1]; z += len(dw)
        moc = g0[:-1] if len(hw) == len(dw) else np.interp(np.linspace(0, len(dw), len(hw)+1)[:-1], range(len(dw)+1), g0).tolist()
        c['cum'].append(round(t+g0[0], 3))
        for q in nhom([{'c': w.replace('"', '').strip('.,:'), 'bd': t+m} for w, m in zip(hw, moc)]): T['phu_de'].append({'bd': q[0]['bd'], 'tu': q})
    if c['mau'] == 'ket': c['bam'] = round(c['cum'][1]-.08 if len(c['cum']) > 1 else t+L*(.62 if T.get('kich') else .7), 3)   # nhấp nút ngay khi đọc xong tên kênh
    t += L + .07 + c.get('nghi', 0)   # "nghi": lặng một nhịp cho miếng hài ngấm
T['dai'] = round(t+.45, 2); K = T['canh']
for i, c in enumerate(K): c['kt'] = K[i+1]['bd'] if i+1 < len(K) else T['dai']
P = T['phu_de']
K1 = [c['kt'] for c in K]
for i, q in enumerate(P): q['kt'] = min(P[i+1]['bd'], q['tu'][-1]['bd']+1.1, next(x for x in K1 if x > q['bd'])) if i+1 < len(P) else t      # phụ đề không tràn sang cảnh sau
json.dump(T, open(d/'dung.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('Dài', T['dai'], 's;', len(K), 'cảnh;', len(P), 'cụm chữ')

# ---- nhạc và hiệu ứng tự tổng hợp: không dính bản quyền ----
N = int(T['dai']*SR); v = np.zeros(N); m = np.zeros(N); fx = np.zeros(N); r = np.random.default_rng(6)
def dat(b, s, x):
    s = int(s*SR)
    if 0 <= s < N: e = min(N, s+len(x)); b[s:e] += x[:e-s]
for s, x in giong: dat(v, s, x)
tt = lambda s: np.arange(int(s*SR))/SR
B = 60/T.get('nhac', 112); hop = [[110, 164.8, 220, 261.6], [87.3, 130.8, 174.6, 220], [130.8, 196, 261.6, 329.6], [98, 146.8, 196, 246.9]]
for b in range(int(T['dai']/B)+1):
    h = hop[(b//8) % 4]; q = tt(.32)
    if b % 2 == 0: dat(m, b*B, .5*np.sin(2*np.pi*(48*q+22*(1-np.exp(-q*28))/28*4))*np.exp(-q*11))
    for j in range(2):
        q = tt(.05); dat(m, (b+j/2)*B, (.05+.03*j)*np.diff(r.standard_normal(len(q)+1))*np.exp(-q*85))
        q = tt(.26); f = h[(b*2+j) % 4]*2; dat(m, (b+j/2)*B, .09*(np.sin(2*np.pi*f*q)+.35*np.sin(4*np.pi*f*q))*np.exp(-q*13))
    if b % 8 == 0:
        q = tt(8*B); dat(m, b*B, sum(.045*np.sin(2*np.pi*f*q+k) for k, f in enumerate(h))*np.minimum(1, np.minimum(q/.4, (8*B-q)/.4)))
def vut(s=.34):
    q = tt(s); x = np.convolve(r.standard_normal(len(q)), np.ones(9)/9, 'same'); return .42*x*np.sin(np.pi*q/s)**2
def dap(): q = tt(.5); return .8*np.sin(2*np.pi*(52*q+3*(1-np.exp(-q*30))))*np.exp(-q*8)+.22*r.standard_normal(len(q))*np.exp(-q*55)
def bam(): q = tt(.05); return .5*r.standard_normal(len(q))*np.exp(-q*220)+.5*np.sin(2*np.pi*1900*q)*np.exp(-q*160)      # tiếng nhấp chuột
def chuong(): q = tt(1.3); return .34*sum(a*np.sin(2*np.pi*2093*k*q)*np.exp(-q*z) for k, a, z in ((1, 1, 4), (2.76, .35, 9), (5.4, .12, 18)))      # "ting"
def ting(f=1318): q = tt(.6); return .2*(np.sin(2*np.pi*f*q)+.5*np.sin(2*np.pi*f*1.5*q))*np.exp(-q*8)
def ret():                          # âm hiệu kênh: tia điện 0,3 giây
    q = tt(.32); f = 2600*np.exp(-q*9)+140; x = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(r.random(len(q)) > .35)
    return .34*np.convolve(x, np.ones(5)/5, 'same')*np.exp(-q*9)*(.6+.4*np.sin(2*np.pi*47*q))
KHO = {}
def am(ten):                        # hiệu ứng CC0 trong am/, nguồn từng tệp ở am/NGUON.md
    if ten not in KHO:
        x, s = sf.read(O/'am'/f'{ten}.wav'); x = x if x.ndim == 1 else x.mean(1); assert s == SR, ten
        e = np.sqrt(np.convolve(x**2, np.ones(2400)/2400, 'same').max()); KHO[ten] = x*min(.17/e, .95/np.abs(x).max())   # cân cho to đều nhau
    return KHO[ten]
def moc(c, q):                      # giây trong cảnh của cụm chữ q
    if not isinstance(q, str): return q
    s = lambda w: re.sub(r'[.,:!?"]', '', w.lower()); w = [s(x) for x in q.split()]; H = [s(x['c']) for x in c['tu']]
    return next(c['tu'][i]['bd'] for i in range(len(H)) if H[i:i+len(w)] == w)
for i, c in enumerate(K):
    b = c['bd']; q = c['cum']
    for x in c.get('am', []): ten, luc, lech, to = (x+[0, 1])[:4] if len(x) < 4 else x; dat(fx, b+moc(c, luc)+lech, to*1.8*am(ten))      # ["boing", "ráng chịu", lệch giây, độ to]
    if T.get('kieu_hinh') == 'tinh_bo' and c['mau'] == 'vui': continue
    if i and T.get('kich') and c['mau'] in ('vui', 'ket'):       # clip hoạt hình: không quét logo, chỉ một tiếng lướt nhẹ
        dat(fx, b-.1, .55*vut(.22))
        if c['mau'] == 'ket': dat(fx, c['bam'], bam()); dat(fx, c['bam']+.09, chuong())
        continue
e = np.sqrt(np.convolve(v**2, np.ones(4800)/4800, 'same')); nen = 1-.62*np.clip(e/.05, 0, 1)
nen = np.convolve(nen, np.ones(7200)/7200, 'same'); mo = np.minimum(1, (T['dai']-np.arange(N)/SR)/.4)
duc = 1-.55*np.convolve(np.clip(e/.05, 0, 1), np.ones(3600)/3600, 'same')     # có tiếng nói thì hiệu ứng tự nhỏ lại, chỗ nghỉ mới bung hết
for c in K:                         # "lang": tắt hẳn nhạc từ lúc dứt lời tới hết cảnh, chừa chỗ cho khoảng im
    if c.get('lang'): nen[int((c['tu'][-1]['bd']+c['bd']+.3)*SR):int(c['kt']*SR)] = 0
nen = np.convolve(nen, np.ones(2400)/2400, 'same')*T.get('nhac_to', 1)
mix = v + (m*.42*nen + fx*.55*duc)*mo; mix *= .8/np.abs(mix).max(); sf.write(d/'tron.wav', mix, SR)
sh('ffmpeg', '-v', 'error', '-y', '-i', d/'tron.wav', '-af', f'loudnorm=I=-14:TP=-1.5:LRA=9,aresample={SR}', '-c:a', 'aac', '-b:a', '192k', d/'tieng.m4a')
if a.anh: sh('node', O/'quay.mjs', d, FPS, a.anh); sys.exit()
if not a.tieng: sh('node', O/'quay.mjs', d, FPS)
sh('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', d/'phan.txt', '-i', d/'tieng.m4a', '-map', '0:v', '-map', '1:a', '-c', 'copy', '-shortest', '-movflags', '+faststart', d/f"{T['ma']}.mp4")
print(d/f"{T['ma']}.mp4")
