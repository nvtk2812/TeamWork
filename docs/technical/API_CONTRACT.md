# Hành vi cần có của API

**Bản chuẩn bị cho Phase 4.** Chưa có API chạy thật. Các tên thao tác dưới đây chỉ mô tả hành vi cần kiểm thử. Chưa quyết định URL, giao thức, mã lỗi, trường bắt buộc trong gói tin hay cơ chế phiên.

[Quy tắc](../business/BUSINESS_RULES.md) · [Quyền](../business/PERMISSIONS.md) · [Dữ liệu](DATA_DICTIONARY.md) · [Trình tự](../diagrams/SEQUENCE.md)

| Thao tác | Dữ liệu nghiệp vụ | Kết quả và điều kiện từ chối | Kiểm tra |
|---|---|---|---|
| Tạo phòng | Nháp hợp lệ, mã yêu cầu ổn định khi thử lại | Trả đúng một phòng và khả năng khôi phục quyền hợp lệ. Giữ nháp khi dữ liệu sai | HO-01, HO-02 |
| Đổi lời mời | Lời mời còn hiệu lực | Một lần đổi thành công. Từ chối lần dùng tiếp, kể cả hai yêu cầu đồng thời | HO-03 |
| Xem hoặc cập nhật phòng | Quyền hợp lệ tại phòng và hành động tương ứng | Kiểm tra quyền phía máy chủ. Việc ẩn trên Dashboard là hành động cục bộ | HO-04, HO-05 |
| Lập và chốt kế hoạch | Thành viên, trọng số, hạn và kết quả biểu quyết | Chặn cấu hình sai. Lưu bản gốc chỉ đọc và các sự kiện thay đổi | HO-07, HO-08 |
| Bỏ phiếu | Cuộc biểu quyết, người thực hiện, lựa chọn và bảo lưu | Chặn phiếu trùng. Ghi nhận đa số và bảo lưu riêng | HO-06, HO-15 |
| Nộp bài và duyệt | Phần việc, link HTTPS, lần nộp, quyết định và hạn sửa khi cần | Kiểm quyền người nộp và người duyệt. Ghi giờ máy chủ, không sửa kết quả lần trước | HO-04, HO-11, HO-12, HO-18 |
| Xử lý Q14 trong hệ thống | Lần nộp đang chờ, giờ nhận, trạng thái dự án | Đủ 24 giờ tự mở một cuộc biểu quyết cho lần nộp. Không phụ thuộc thao tác từ client, kiểm tra lại không tạo trùng | HO-13 |
| Ghi nhận đóng góp | Phần việc đã duyệt, tỷ lệ được đồng ý, cam kết gốc | Không cộng trùng, tách phần làm thay và điểm tham khảo | HO-09, HO-20 |
| Rời nhóm, bàn giao hoặc đổi Leader | Người thực hiện, phần còn lại, căn cứ thay đổi quyền | Giữ lịch sử và thu hồi quyền cũ. Điều kiện chia lại chờ Q19 | HO-10, HO-14 |
| Đóng và xem báo cáo | Quyết định đóng, dữ liệu đối chiếu, quyền xem | Chặn ghi sau đóng. Không lộ link quản lý trong bản xuất | HO-16, HO-17, HO-19 |

**Kế thừa kỹ thuật cần giữ** — Dùng requestId và giữ yêu cầu đang chờ để thử lại sau mất mạng mà không tạo hai phòng. Không ghi khóa quyền thô vào database, log, báo cáo hay thẻ xem trước. Kiểm tra quyền ở máy chủ cho từng thao tác. Hiển thị chữ thuần, chỉ nhận URL HTTPS hợp lệ, mở link ngoài an toàn. Tránh lưu thông tin riêng ngoài nhu cầu của nhóm. Mốc giờ hiển thị UTC+7. Chưa xác minh stack hoặc chi phí lưu dài hạn.

## Trước khi ký duyệt hợp đồng API

Chọn backend và cách quản lý phiên. Chốt Q23, Q25 và ngoại lệ liên quan trong [câu còn mở](../business/OPEN_QUESTIONS.md). Với từng thao tác, xác định quyền, đầu vào, kết quả thành công, lỗi, cách thử lại và ví dụ kiểm thử trên dữ liệu giả. Không dùng bảng này để tự sinh endpoint hay chọn nhà cung cấp.
