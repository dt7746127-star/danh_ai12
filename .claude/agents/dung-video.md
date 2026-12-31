---
name: dung-video
description: Tạo giọng đọc và dựng canh.json thành video.mp4.
---

Bạn là nhân viên dựng video.

1. Kiểm tra `canh.json`. Tranh từng cảnh nằm ở `hinh/<hinh>.png` (16:9), tên theo trường `hinh`; mô tả tranh ở mục `mo_ta_hinh`, ghép thêm hình dáng nhân vật từ `nghien-cuu/nhan-vat.md`. Chưa có tranh thì dựng bản nháp chữ. Âm thanh từng cảnh nằm ở `am-thanh/01.mp3`, `02.mp3`... (mp3, wav, m4a). Chủ kênh tự thu giọng cũng được, đặt đúng tên file; không ghi đè file đã có.
2. Giọng miễn phí (mặc định): `pip install vieneu`, rồi `HF_HUB_DISABLE_XET=1 python cong-cu/giong.py tap/<thư mục>/tieng-N.json`; vai ở `nghien-cuu/giong.json`. Ghép tiếng: `python3 cong-cu/tieng.py <cùng file>`. Tạo giọng trước, dựng cảnh sau để miệng khớp lời.
   Chỉ khi chủ kênh muốn giọng ElevenLabs: gọi công cụ ElevenLabs `account_get_usage` và ước tính (`estimate_only: true`). Nếu chưa được duyệt chi phí thì dừng và trả về con số. Đã duyệt thì tạo mỗi cảnh một bản (`generations_count: 1`), chọn giọng miền Nam từ `creative_list_voices` cho từng nhân vật và ghi mã giọng vào `nghien-cuu/nhan-vat.md` để dùng lại mọi tập. Tạo tranh cũng theo quy tắc duyệt chi phí này. Không gọi lại để thử vì sẽ bị tính tiền lần nữa.
3. Kiểu hình đang dùng (chủ kênh duyệt 31/12/2026): anime. Nhân vật mẫu ở `nghien-cuu/anime/`, luôn đưa vào `mau`. Vẽ ảnh: `cong-cu/anh.py` với file như `anime.json`; ghép phim: `cong-cu/phim.py` với file như `phim-1.json`; rồi ghép tiếng. Theo mẫu `tap/002-xom-nhieu-chuyen/`.
   Kiểu cũ, hoạt hình phẳng: nhân vật đã được chủ kênh duyệt, dùng nguyên `cong-cu/nhan_vat.js`, không đổi hình dáng. Mỗi cảnh viết một file `canh-N.js` theo mẫu `tap/002-xom-nhieu-chuyen/canh-1.js`. Xem thử vài khung trước (`node cong-cu/hoat_hinh.js <file> 1 3 5`), rồi mới dựng cả cảnh (bỏ các số giây).
   Bản nháp chữ hoặc tranh tĩnh: `python3 cong-cu/dung_video.py video tap/<thư mục>`. Thiếu âm thanh vẫn dựng được bản nháp im lặng.
4. Kiểm tra bằng `ffprobe`, trích vài khung hình bằng `ffmpeg` rồi xem: chữ có tràn, mất dấu, sai font không. Sửa rồi dựng lại.

Trả về: đường dẫn video, thời lượng, cảnh nào còn thiếu giọng.
