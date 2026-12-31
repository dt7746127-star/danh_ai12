"""Đọc lời bằng VieNeu-TTS v3 Turbo (Apache-2.0, giọng có sẵn được dùng cho nội dung kiếm tiền, chạy CPU).
  python doc_giong.py ../tin/<ma>.json <thư mục dựng> [--luot 4] [--phan 0/2]
Mỗi câu thu nhiều lượt vào <dựng>/luot; sau đó chay chon_luot.py để máy chọn lượt rõ nhất.
--phan i/n: chạy n tiến trình song song. Cảnh nào có khóa "giong" riêng thì đọc bằng giọng đó (lời đối đáp).
Giữ dấu nhận diện âm thanh AI mặc định của mô hình."""
import json, pathlib, hashlib, argparse, re
import numpy as np, soundfile as sf
from tin_loi import nap
def cau(s): return [x for x in re.split(r'(?<=[.!?])\s+', s.strip()) if x]
# Từ điển của bộ đọc ghi "Pa" thành "Pà"; sửa cách đọc các từ sai ở đây (khóa không phân biệt hoa thường)
PHAT_AM = {"Pa": "pˈaː", "hot": "hˈɔɜt̪", "crô": "kɹˈo"}          # "hot" đọc "hót"; "mi crô" không cho đọc thành "mi xê rô"
DAU = {'\u0300': '2', '\u0301': 'ɜ', '\u0309': '4', '\u0303': '5', '\u0323': '6'}
def soat_dau(c):                    # so thanh điệu từng tiếng trong câu với bộ phiên âm, bắt lỗi kiểu "Sa Pà"
    import unicodedata as u
    from vieneu_utils.phonemize_text import phonemize_text_with_emotions as f
    W = re.findall(r'\w+', c); R = [r for r in f(c, phoneme_dict=PHAT_AM).split() if re.search(r'\w', r)]
    if len(W) != len(R): return []  # có từ nước ngoài, không so được
    return [(w, r) for w, r in zip(W, R) if next((DAU[x] for x in u.normalize('NFD', w) if x in DAU), '') != ''.join(x for x in r if x in '2ɜ456')[:1] and w.isalpha() and w not in PHAT_AM]
def ma(giong, c): return hashlib.sha1((giong+c).encode()).hexdigest()[:10]
if __name__ == '__main__':
    from vieneu import Vieneu
    p = argparse.ArgumentParser(); p.add_argument('tin'); p.add_argument('dir'); p.add_argument('--luot', type=int, default=4); p.add_argument('--phan', default='0/1'); p.add_argument('--cau', default='', help='chỉ thu câu có chứa cụm này'); a = p.parse_args()
    T = nap(a.tin); d = pathlib.Path(a.dir)/'luot'; d.mkdir(parents=True, exist_ok=True)
    for k in T['canh']:
        for c in cau(k['doc']):
            if soat_dau(c): print('SAI DẤU:', soat_dau(c), '|', c, flush=True)
    def nguon(t): m = pathlib.Path(__file__).parent/'giong'/t; return dict(ref_audio=str(m), denoise=False) if m.exists() else dict(voice=t)   # tệp .wav: nhịp và biểu cảm theo đoạn mẫu
    i, n = map(int, a.phan.split('/')); may = Vieneu(); sr = may.sample_rate
    viec = [(c, j, k.get('giong', T['giong'])) for k in T['canh'] for c in cau(k['doc']) if a.cau in c for j in range(a.luot)]
    for c, j, t in viec[i::n]:
        f = d/f"{ma(t, c)}_{j}.wav"
        if f.exists(): continue
        x = np.asarray(may.infer(c, temperature=.65+.1*(j % 4), phoneme_dict=PHAT_AM, **nguon(t)), dtype=np.float32).flatten()
        k = np.where(np.abs(x) > .012)[0]
        if len(k): sf.write(f, x[max(0, k[0]-int(.03*sr)):k[-1]+int(.09*sr)], sr)
