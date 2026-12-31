# Hoạt hình 2D Việt

Bộ dựng clip dọc hoạt hình 2D bằng mã: chợ nổi, dãy nhà trọ, tiệm tạp hóa, hẻm Sài Gòn, sân quê. Có giọng đọc tiếng Việt, phụ đề chạy theo tiếng và hiệu ứng âm thanh. Không cần After Effects, CapCut hay dịch vụ trả tiền. Dùng được như một skill cho Claude, hoặc tự chạy bằng dòng lệnh.

![Clip mẫu](anh/mau.jpg)

## Dùng với Claude Code

```bash
git clone https://github.com/lvhoang90/hoat-hinh-2d-viet ~/.claude/skills/hoat-hinh-2d-viet
```

Rồi nói, ví dụ: "Dùng skill hoat-hinh-2d-viet làm clip 45 giây kể chuyện anh Hai đi chợ nổi quên đem bóp."

## Cài đặt

Cần `ffmpeg`, Node 18 trở lên, Python 3.12. Bản này đã chạy thử trên Linux; Windows và macOS chưa thử.

```bash
npm install
npx playwright install chromium
```

Giọng đọc và máy nghe lại nên để hai môi trường riêng:

```bash
python3.12 -m venv .giong && .giong/bin/pip install vieneu soundfile numpy "numba>=0.61" "llvmlite>=0.44" praat-parselmouth
python3.12 -m venv .dung && .dung/bin/pip install faster-whisper soundfile numpy praat-parselmouth
```

`doc_giong.py` và `tao_mau_giong.py` chạy bằng `.giong/bin/python`, các tệp còn lại bằng `.dung/bin/python`. Lần đầu máy tự tải mô hình giọng và mô hình nghe, khá nặng.

## Chạy thử clip mẫu

Coi hình liền, chưa cần giọng:

```bash
cd xuong
../.dung/bin/python giong_gia.py ../tin/mau_cho-noi.json /tmp/thu
../.dung/bin/python dung.py ../tin/mau_cho-noi.json /tmp/thu --anh 1,5,9
```

Làm trọn clip:

```bash
cd xuong
../.giong/bin/python doc_giong.py ../tin/mau_cho-noi.json /tmp/clip --luot 5
../.dung/bin/python chon_luot.py ../tin/mau_cho-noi.json /tmp/clip --cham 0/1
../.dung/bin/python chon_luot.py ../tin/mau_cho-noi.json /tmp/clip
../.dung/bin/python dung.py ../tin/mau_cho-noi.json /tmp/clip
```

Clip nằm ở `/tmp/clip/mau_cho-noi.mp4`.

## Đổi thành kênh của bạn

- `xuong/kenh.js`: tên kênh, ID, ảnh đại diện.
- `xuong/thuong_hieu.css`: màu và phông.
- `xuong/2d/dien_vien.js`: thêm nhân vật riêng.
- Giọng: ghi tên một giọng có sẵn của VieNeu-TTS vào dòng `giong`, hoặc tạo mẫu nói nhanh bằng `tao_mau_giong.py`.

Cách viết kịch bản, tọa độ, vùng an toàn: xem `SKILL.md`.

## Giấy phép

Tác giả: **Lương Việt Hoàng** (kênh TikTok [@tinnoihong](https://www.tiktok.com/@tinnoihong)).

Mã và hình vẽ: MIT, dùng thương mại thoải mái, giữ lại tệp `LICENSE`. Phông: SIL OFL 1.1. Âm thanh: CC0. Chi tiết ở `GHI-CONG.md`.

Đừng dùng bộ này để làm tin giả hoặc nhái giọng người chưa đồng ý. Khi đăng nhớ bật nhãn nội dung AI.

---

**English:** Code-only 2D cartoon toolkit for vertical videos with Vietnamese scenery, Vietnamese TTS, word-timed captions and CC0 sound effects. Works as a Claude skill or from the command line. MIT licensed.
