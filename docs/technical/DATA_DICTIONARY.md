# Từ điển dữ liệu nghiệp vụ

[Sơ đồ dữ liệu](../diagrams/ERD.md) · [Quy tắc](../business/BUSINESS_RULES.md) · [Quyết định còn mở](../business/OPEN_QUESTIONS.md)

Đây là các khái niệm cần lưu hoặc truy xuất. Tên tiếng Anh là nhãn đối chiếu với ERD. Đến Phase 4 mới chốt kiểu dữ liệu, khóa, ràng buộc và phương án lưu trữ.

| Nhóm dữ liệu | Điều phải truy xuất lại được |
|---|---|
| Dự án, thành viên, vai trò, lời mời và phiên | Ai còn quyền trong phòng, ai đã rời, ai được cấp lại quyền và khi nào |
| Mốc, Task, Subtask, phụ thuộc, phần công từng người | Ai nhận việc gốc, tỷ lệ trong từng cấp, ai làm cùng, những phần chưa hoàn thành |
| Bản kế hoạch, đề xuất và phiếu | Nội dung được bỏ phiếu, danh sách đủ quyền, lựa chọn, thời điểm, kết quả và phiên bản liên quan |
| Lần nộp, duyệt và yêu cầu sửa | Link từng lần, người thao tác, hạn áp dụng lúc đó, thời điểm máy chủ, lý do và người duyệt |
| Bàn giao, phân bổ lại, nhật ký | Nguồn việc cũ, phần giữ lại, phần chuyển, người mới, xác nhận, phản hồi và kết quả về sau |
| Báo cáo đóng dự án | Số liệu và phiên bản tại thời điểm đóng, trạng thái đồng thuận và ý kiến bảo lưu |

## Dữ liệu tối thiểu cần diễn đạt

| Khái niệm | Ý nghĩa và dữ kiện cần phân biệt | Đối chiếu |
|---|---|---|
| PROJECTS | Yêu cầu tạo, tiêu đề, đề bài, rubric, hạn giảng viên, trạng thái dự án | HO-01, HO-02, HO-17 |
| MEMBERS | Phòng, tên hiển thị, tên chuẩn hóa, vai trò, thời điểm tham gia và tự rời | HO-01, HO-10 |
| INVITE_TOKENS | Lời mời cho một người, người phát, đã dùng hay thu hồi, dấu vết cấp lại | HO-03 |
| MEMBER_SESSIONS | Quyền truy cập của một thành viên trong một phòng, hiệu lực và thu hồi | HO-03, HO-05 |
| MILESTONES | Nhóm công việc tùy chọn, thứ tự và trọng số | Q18 |
| TASKS | Dự án, mốc nếu có, kết quả cần nộp, hạn, trọng số gốc và hiệu lực, nguồn việc thay thế | Q24, HO-07 |
| SUBTASKS | Task cha và phần việc có trọng số trong Task | HO-08 |
| TASK_DEPENDENCIES | Việc cần làm và việc phải hoàn tất trước. Không tự trỏ hoặc tạo vòng | HO-08 |
| WORK_ALLOCATIONS | Người làm, đầu việc nhỏ nhất, tỷ lệ chia, phần gốc hay làm thay, trạng thái công nhận | HO-09, HO-20 |
| PLAN_SNAPSHOTS | Bản gốc chỉ đọc gồm người, hạn, tỷ lệ và cam kết. Các phiên bản sau chờ Q25 | HO-07 |
| VOTES | Mục đích biểu quyết, đối tượng, thành viên có quyền, ngưỡng, kết quả, tác nhân mở. Q14 gắn lần nộp và tác nhân hệ thống | HO-06, HO-13 |
| VOTE_BALLOTS | Lượt biểu quyết, người bỏ phiếu, lựa chọn, thời điểm và bảo lưu. Mỗi người tối đa một phiếu trong lượt | HO-15 |
| SUBMISSIONS | Bài, người nộp, thứ tự lần nộp, URL, giờ nộp phía máy chủ, hạn áp dụng và kết quả đúng hoặc trễ | HO-11, HO-18 |
| REVIEWS | Lần nộp, người có quyền, căn cứ quyền, giờ duyệt, kết quả, lý do và hạn sửa nếu cần | HO-11, HO-12 |
| HANDOVERS | Nguồn cũ, phần đã duyệt, phần bàn giao, người nhận và các việc thay thế, căn cứ chấp thuận | Q19, HO-10 |
| ACTIVITY_LOGS | Ai hoặc hệ thống thực hiện hành động gì, thời điểm, đối tượng, thay đổi và lý do | HO-07, HO-14 |
| CLOSURE_REPORTS | Tình trạng khi đóng, bản gốc, công, kết quả biểu quyết và ý kiến bảo lưu | Q21, HO-16, HO-19 |

## Đơn vị và giới hạn

- Giờ hiển thị là UTC+7. Phân biệt giờ nộp, hạn áp dụng, hạn sửa, thời điểm mở biểu quyết và hạn bỏ phiếu. So sánh 24 giờ đã trôi qua trên cùng trục thời gian.
- 40% của Task nặng 30% tương ứng 12 điểm phần trăm dự án. Phân biệt tỷ lệ nội bộ và tỷ lệ toàn dự án theo [ví dụ A](../business/CONTRIBUTION_RULES.md).
- Không ghi giá trị khóa truy cập thô vào cơ sở dữ liệu, nhật ký hoặc báo cáo. Lưu URL bài nộp không chứng minh nội dung đích bất biến.
- Số khái niệm không ràng buộc số bảng. Dữ liệu chia công phải biểu diễn được nhiều người cùng thực hiện và việc bàn giao mà vẫn giữ lịch sử.
