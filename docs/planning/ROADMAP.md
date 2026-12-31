# Lộ trình workTeam

[Đặc tả](../MVP_SPEC.md) · [Câu cần chốt](../business/OPEN_QUESTIONS.md) · [Nghiệm thu](../testing/ACCEPTANCE_TESTS.md)

Đã thiết lập Git và công cụ cục bộ ở Mốc 0. Mốc 1 chờ duyệt bước khởi tạo giao diện. Các Phase chia nhỏ từng mốc để có thể chạy thử, kiểm tra và giải thích luồng dữ liệu sau mỗi bước. MVP v1 không tích hợp AI. Việc mở biểu quyết theo Q14 do hệ thống thực hiện.

| Mốc | Sản phẩm bàn giao | Điều kiện qua mốc |
|---|---|---|
| 0 · Phase 0 · Chốt phạm vi | Sơ đồ vai trò, cách chia công, các quyết định cần cho bước đầu, lựa chọn kỹ thuật và chi phí | Chủ dự án duyệt kế hoạch, phạm vi tệp và công nghệ trước khi triển khai |
| 1 · Phase 1–3 · Kế hoạch trên máy | Tạo nháp thủ công, mốc, Task, Subtask, chia công, xem trước bảng phân công | Dữ liệu giả chạy được ở 320 px và desktop. Ví dụ A, B, C về đóng góp tính đúng. |
| 2 · Phase 4–6 · Phòng chung | Lời mời, phiên cá nhân, Dashboard, quyền, biểu quyết cơ bản và chốt bản gốc | Hai thiết bị dùng quyền riêng. Tạo lại sau mất mạng không trùng. Người dùng mở lại đúng dự án. |
| 3 · Phase 7 · Thực hiện | Nộp link, duyệt, sửa nhiều lần, Reviewer, tự mở biểu quyết theo Q14 | Phân biệt thời điểm nộp và thời điểm duyệt, giữ lịch sử từng hạn |
| 4 · Phase 8–9 · Biến động nhóm | Làm thay, chia lại, rời nhóm, thay Leader, báo cáo và đóng | Không cộng công hai lần. Truy vết từ báo cáo về hoạt động nguồn. Dự án đóng chỉ đọc. |
| 5 · Phase 10 · Thử riêng và beta | Kiểm tra trên hai điện thoại qua Zalo/Messenger, xuất PDF và sao chép Word | Chỉ triển khai HTTPS hoặc mời bên ngoài khi được phép. Có số liệu thật và quyết định giữ, sửa hoặc dừng. |

## Kết quả cần thấy ở từng Phase

| Phase | Đầu ra | Kiểm tra chính |
|---|---|---|
| 0 | Git, cấu hình cục bộ, đặc tả và sơ đồ | Đường dẫn, quy tắc và mã HO khớp nhau |
| 1 | Danh sách dự án mẫu → chi tiết → quay lại, trạng thái trống | 320 px và desktop, kiểm một phần HO-19, HO-21 |
| 2 | Nháp có hoặc không có Milestone, chia Task và Subtask | Hỏi Q24, kiểm HO-01, HO-08 |
| 3 | Bảng công và điểm với dữ liệu mẫu | [A, B, C](../business/CONTRIBUTION_RULES.md), HO-08, HO-09, phần số học HO-10, HO-20 |
| 4 | Phương án máy chủ, lưu trữ, tạo phòng an toàn khi thử lại | Hỏi Q23 và Q25, kiểm HO-02 |
| 5 | Hai thiết bị, một lời mời, phiên riêng và Dashboard | HO-03, phần quyền HO-04, HO-05 |
| 6 | Đề xuất, biểu quyết và bản gốc | HO-06, HO-07 |
| 7 | Nộp và duyệt, sửa nhiều lần, tự mở biểu quyết khi đủ 24 giờ chờ duyệt, điều chỉnh tỷ lệ theo Q20B | HO-04, HO-11, HO-12, HO-13, HO-18 |
| 8 | Làm thay, tự rời và đổi Leader | Hỏi Q19, kiểm đầy đủ HO-10, HO-14 và kiểm lại công |
| 9 | Đóng và xuất báo cáo | Hỏi Q21, kiểm HO-15, HO-16, HO-17, HO-19, HO-20 |
| 10 | Chạy trọn luồng trên hai điện thoại, chuẩn bị beta | Chạy lại cả 21 ca, gồm HO-21 |

Chủ dự án duyệt phạm vi, tệp, công nghệ, chi phí và ca nghiệm thu trước mỗi bước triển khai. Cần có cho phép riêng trước khi đẩy Git, đăng ký dịch vụ, triển khai công khai hoặc mời người thử.

## Đo giá trị với nhóm thật

**Đề xuất thử miễn phí 14 ngày** — Bắt đầu với 5–10 nhóm sinh viên 4–6 người đang có bài tập. Mời từ bạn học hoặc cộng đồng cho phép. Chỉ dùng dữ liệu mà nhóm đồng ý chia sẻ. Không thu nội dung trò chuyện, MSSV hoặc link bài thật vào bộ số liệu nghiên cứu. Người phụ trách nhóm là người dùng đầu tiên, người trả tiền và mức giá chưa được xác minh.

- So với cách làm hiện tại của chính nhóm, ví dụ Zalo + Google Sheets. Đo thời gian từ nhận đề đến chốt phân công, số lần phải nhắc, thời gian tổng hợp báo cáo, số việc làm thay có thể đối chiếu. Đừng chỉ đếm phòng tạo.
- Tách người muốn thử, nhóm tạo phòng, thành viên tự cập nhật hoặc nộp link, nhóm dùng lại ở bài kế tiếp và thanh toán thực tế. Nhóm chưa có bài tiếp theo chưa đủ cơ hội để đo quay lại.
- Ngưỡng tham khảo từ v1 là ít nhất 5 nhóm thật tạo phòng, trong 5 nhóm đầu có ít nhất 3 nhóm đạt 80% thành viên tự cập nhật. Nếu hơn 70% nhóm chỉ chụp bảng gửi Zalo rồi bỏ phòng, kiểm tra lại luồng tham gia trước khi mở rộng. Đây là ngưỡng đề xuất, chưa có kết quả.
- Minh chứng EXE101 gồm báo cáo đã ẩn thông tin riêng, số liệu tổng hợp, lỗi phát hiện, thay đổi sau phản hồi và lý do nhóm dùng lại hoặc bỏ cuộc. Không suy ra mức sẵn sàng trả tiền từ lời khen.
