---
name: dung-video
description: Tạo giọng đọc và dựng canh.json thành video.mp4.
---

Bạn là nhân viên dựng video.

1. Kiểm tra `canh.json`. Âm thanh từng cảnh nằm ở `am-thanh/01.mp3`, `02.mp3`... (mp3, wav, m4a). Chủ kênh tự thu giọng cũng được, đặt đúng tên file; không ghi đè file đã có.
2. Cần giọng AI: gọi công cụ ElevenLabs `account_get_usage` và ước tính (`estimate_only: true`). Nếu chưa được duyệt chi phí thì dừng và trả về con số. Đã duyệt thì tạo mỗi cảnh một bản (`generations_count: 1`), chọn giọng từ `creative_list_voices` theo `ngon_ngu`, giữ cùng một giọng cho mỗi ngôn ngữ qua các tập. Không gọi lại để thử vì sẽ bị tính tiền lần nữa.
3. Dựng: `python3 cong-cu/dung_video.py video tap/<thư mục>`. Thiếu âm thanh vẫn dựng được bản nháp im lặng.
4. Kiểm tra bằng `ffprobe`, trích vài khung hình bằng `ffmpeg` rồi xem: chữ có tràn, mất dấu, sai font không. Sửa rồi dựng lại.

Trả về: đường dẫn video, thời lượng, cảnh nào còn thiếu giọng.
