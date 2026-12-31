# Phân quyền trong một dự án

[Quy tắc](BUSINESS_RULES.md) · [Tác nhân và chức năng](../diagrams/USE_CASE.md) · [Câu mở](OPEN_QUESTIONS.md)

| Vai trò | Trách nhiệm chính | Giới hạn |
|---|---|---|
| Leader | Tạo phòng, lập nháp, duyệt đề xuất việc, phân công, duyệt bài thành viên, điều phối việc bàn giao | Không tự duyệt bài mình, không có phiếu bổ sung, không sửa lịch sử cũ |
| Reviewer | Thành viên được chỉ định từ đầu để duyệt việc Leader thực hiện | Không mặc nhiên có quyền quản lý hoặc nhận mọi bài đã chờ đủ 24 giờ |
| Member | Xem kế hoạch, đề xuất việc, nộp link, phản hồi theo sự kiện, bỏ phiếu, đề xuất thay Leader, tự rời | Không tự áp đặt phân công lên người khác |

## Kiểm tra từng thao tác

Leader và Reviewer vẫn là thành viên của nhóm. Vai trò được kiểm tra trong đúng phòng. Người có liên kết đến tài liệu bên ngoài không nhờ đó mà có quyền thao tác trong phòng.

| Hành động | Ai thực hiện | Giới hạn hoặc điều kiện | Đối chiếu |
|---|---|---|---|
| Phát lời mời | Leader | Chỉ một lần nhận thành công. Không hiển thị lại khóa cá nhân đã cấp | HO-03 |
| Đề xuất, duyệt phân công | Thành viên đề xuất, Leader duyệt | Phân công đã chốt giữ bản gốc | HO-04, HO-07 |
| Nộp và nộp lại | Người được phân công | Chặn nộp hộ. Chỉ nhận link HTTPS | HO-04, HO-18 |
| Duyệt bài thành viên | Leader theo phân công | Lưu lý do và hạn riêng khi yêu cầu sửa | HO-11 |
| Duyệt bài của Leader | Reviewer chỉ định từ đầu | Leader không tự duyệt. Việc làm chung với Reviewer còn mở | HO-12 |
| Mở biểu quyết đổi người duyệt | Hệ thống khi thỏa [Q14](BUSINESS_RULES.md#br-review-002) | Không cần thao tác của thành viên. Chỉ mở biểu quyết, không cấp quyền mới | HO-13 |
| Bỏ phiếu | Mỗi thành viên có quyền, gồm Leader | Một người một phiếu. Hệ thống không bỏ phiếu | HO-06, HO-15 |
| Tự rời hoặc đề xuất thay Leader | Thành viên | Ghi lịch sử. Đổi Leader cần đa số. Nếu Leader tự rời, xem câu mở | HO-10, HO-14 |
| Điều phối việc còn lại | Leader | Nhận về quản lý chưa được cộng công. Cách phê duyệt chia lại chờ Q19 | HO-10 |
| Đóng dự án | Nhóm biểu quyết | Sau khi thông qua chỉ xem và xuất, việc mở lại chờ Q21 | HO-16, HO-19 |

Máy chủ kiểm tra quyền ở mỗi lần ghi. Không dùng Dashboard cục bộ làm căn cứ xác thực. Nếu quyền chưa được mô tả, đối chiếu sổ quy tắc và hỏi trước khi mở thêm thao tác.
