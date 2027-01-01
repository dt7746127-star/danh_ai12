# Văn phòng YouTube AI

Kênh hoạt hình hài **Xóm Nhiều Chuyện**, cho người Việt, giọng miền Nam. Nhân vật và công thức series: `nghien-cuu/nhan-vat.md` (giữ nhất quán mọi tập). Luôn trả lời chủ kênh bằng tiếng Việt, đơn giản, không thuật ngữ code.

## Đội (trong `.claude/agents/`)
1. `nghien-cuu-ngach`: tìm và chấm điểm ngách, đề xuất ý tưởng
2. `bien-kich`: viết kịch bản và `canh.json`
3. `dung-video`: tạo giọng đọc, dựng `video.mp4`
4. `thumbnail`: làm `thumbnail.png`, tiêu đề, mô tả
5. `phan-tich-kenh`: đọc số liệu công khai, rút bài học vào `nghien-cuu/bai-hoc.md`

Lệnh: `/tim-ngach [chủ đề]`, `/lam-video [ý tưởng]`.

## Cấu trúc
- `nghien-cuu/`: `ngach.md` (ngách đang chọn), `bai-hoc.md` (bài học từ số liệu)
- `tap/NNN-ten/`: mỗi video một thư mục: `canh.json`, `hinh/c1.png`..., `am-thanh/01.mp3`..., `video.mp4`, `thumbnail.png`, `dang.md`
- Kiểu hình đang dùng: anime. `nghien-cuu/anime/` (nhân vật mẫu đã duyệt), `cong-cu/anh.py` (vẽ ảnh), `cong-cu/phim.py` (ghép phim), `cong-cu/may_quay.py` (máy quay 3D đi vào ảnh, lướt qua vai, đổi nét; mẫu `tap/004-thu-may-quay/`), `cong-cu/giong.py` (giọng đọc), `cong-cu/tieng.py` (ghép tiếng)
- Clip dọc hoạt hình 2D, nhân vật cử động: skill `.claude/skills/hoat-hinh-2d-viet/` (tác giả Lương Việt Hoàng, giấy phép MIT, giữ tệp `LICENSE`). Nhân vật có sẵn chỉ là mẫu; kênh phải dùng dàn riêng. Chủ kênh chọn giữ nhân vật 2D này (`xom_nhieu_chuyen.js`) với góc máy kiểu phim: `xuong/2d/may_quay.js`, mẫu `tap/005-ba-sau-nghe-len-may-quay/`. Nhịp: chủ kênh thấy bản đầu hơi nhanh; mặc định dựng `--nhip .88`, `CHAM = .78`, nhạc 96. Không hiện dòng chữ "Nguồn… Giọng đọc AI" (để `"nguon": []`). Chủ kênh đã duyệt bản 39 giây `tap/003-ba-sau-nghe-len/`. Kiểu "tỉnh bơ" (chủ kênh muốn cách quay, cử động, lối nói gần kênh Thỏ Bảy Màu, giữ nhân vật của mình; chỉ học cách làm, không chép nhân vật, thoại, giọng diễn viên): `"kieu_hinh": "tinh_bo"`, mẫu `tap/006-tap-2/thu-tinh-bo.*`, chờ duyệt.
- Kiểu cũ: `cong-cu/nhan_vat.js` (bộ nhân vật, chủ kênh đã duyệt), `cong-cu/hoat_hinh.js` (dựng cảnh hoạt hình), `cong-cu/dung_video.py`, `cong-cu/youtube.py`

## Quy tắc chung
- Chủ kênh duyệt 2 lần mỗi video: chọn ý tưởng, xem video trước khi đăng. Không tự đăng.
- Không bịa số liệu. Mỗi con số phải có nguồn; không tìm được thì ghi "chưa có số liệu".
- Tốn credit ElevenLabs (giọng, ảnh, video): báo chi phí và số credit còn lại, chờ đồng ý rồi mới tạo.
- Không sao chép kịch bản, hình hay nhạc của kênh khác. Chỉ học cấu trúc và chủ đề.
- YouTube không cho kiếm tiền với nội dung làm hàng loạt theo khuôn. Mỗi tập phải có tình huống, ví dụ và góc nhìn riêng.
- Cười cùng nhân vật, không chế giễu vùng miền, ngoại hình, giới tính hay người có thật.
