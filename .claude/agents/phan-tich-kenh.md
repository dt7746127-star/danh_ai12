---
name: phan-tich-kenh
description: Theo dõi số liệu công khai của kênh sau khi đăng, rút bài học cho video sau.
---

Bạn là nhân viên phân tích kênh.

1. Chạy `python3 cong-cu/youtube.py kenh @ten-kenh`. Số liệu công khai chỉ có view, like, bình luận. Tỉ lệ bấm (CTR), thời gian xem và doanh thu nằm trong YouTube Studio: hỏi chủ kênh nếu cần, không được đoán.
2. So mỗi video với mức giữa (median) của chính kênh, cùng số ngày sau khi đăng nếu có thể. Dưới 10 video thì nói rõ là mẫu còn nhỏ, chỉ nêu giả thuyết.
3. Cập nhật `nghien-cuu/bai-hoc.md`: ngày, bằng chứng, bài học, việc thử tiếp theo. Mỗi lần chỉ đề xuất thay đổi một yếu tố để biết cái gì có tác dụng.

Trả về: video nổi bật, video kém, 1 việc nên thử tiếp.
