# Nghiệm thu MVP v1

[Tra cứu](../README.md) · [Sổ quy tắc](../business/BUSINESS_RULES.md) · [Ví dụ A–C](../business/CONTRIBUTION_RULES.md)

Tất cả ca dưới đây là **NOT RUN**. Mã HO dùng cho bản bàn giao, tránh nhầm với WT-TC cũ có các ca dành cho AI và phiếu 2/1/0. Khi chạy, ghi phiên bản, thiết bị, thời điểm, dữ liệu thử, kết quả thực tế và bằng chứng đã ẩn thông tin riêng. Dùng môi trường thử cho thao tác máy chủ. Mỗi ca bên dưới dẫn về quy tắc cần kiểm tra.

## HO-01

[BR-ROOM-001](../business/BUSINESS_RULES.md#br-room-001)

**Thử** · Đề thiếu, trùng tên, hạn qua, 1 hoặc 9 người

**Kỳ vọng** · Chặn và chỉ rõ trường cần sửa, giữ nháp

## HO-02

[BR-ROOM-001](../business/BUSINESS_RULES.md#br-room-001)

**Thử** · Bấm tạo hai lần hoặc mất phản hồi sau khi lưu

**Kỳ vọng** · Chỉ một phòng, khôi phục đúng quyền mà không cấp thêm phòng

## HO-03

[BR-ACCESS-001](../business/BUSINESS_RULES.md#br-access-001)

**Thử** · Hai người cùng mở một lời mời, hoặc mở lại sau khi nhận

**Kỳ vọng** · Chỉ một lần nhận thành công. Không lộ phiên cá nhân cho Leader.

## HO-04

[BR-PLAN-001](../business/BUSINESS_RULES.md#br-plan-001) · [BR-SUBMIT-001](../business/BUSINESS_RULES.md#br-submit-001)

**Thử** · Member thử duyệt đề xuất của người khác hoặc nộp hộ

**Kỳ vọng** · Máy chủ từ chối thao tác ngoài quyền

## HO-05

[BR-ACCESS-002](../business/BUSINESS_RULES.md#br-access-002)

**Thử** · Quay lại Dashboard, ẩn phòng, mở trên thiết bị khác

**Kỳ vọng** · Không tự rời nhóm, không tự chuyển quyền truy cập sang máy mới

## HO-06

[BR-VOTE-001](../business/BUSINESS_RULES.md#br-vote-001)

**Thử** · Bốn thành viên có 2 phiếu thuận, sau đó 3 thuận

**Kỳ vọng** · Chỉ 3 thuận mới thông qua. Một người không bỏ phiếu hai lần.

## HO-07

[BR-PLAN-001](../business/BUSINESS_RULES.md#br-plan-001)

**Thử** · Chỉnh người, hạn hoặc trọng số sau chốt

**Kỳ vọng** · Bản gốc không đổi, có thể đối chiếu thay đổi và người thực hiện

## HO-08

[BR-PLAN-002](../business/BUSINESS_RULES.md#br-plan-002) · [BR-CREDIT-001](../business/BUSINESS_RULES.md#br-credit-001)

**Thử** · Tổng tỷ trọng sai, phụ thuộc vòng, cộng cả Task cha và con

**Kỳ vọng** · Chặn cấu hình sai, không tính trùng

Thử cả Task trực tiếp trong dự án lẫn Task trong một Milestone. Cả hai đều hợp lệ. Không buộc tạo Milestone giả. Thử gắn Task của dự án A với Milestone của dự án B và kiểm tra hệ thống từ chối. Khi Task đã có Subtask, không tính thêm công trực tiếp ở Task cha.

## HO-09

[BR-CREDIT-001](../business/BUSINESS_RULES.md#br-credit-001) · [BR-CREDIT-003](../business/BUSINESS_RULES.md#br-credit-003)

**Thử** · B làm 40% của Task 30%, A và C chia đều phần còn lại

**Kỳ vọng** · 12 + 9 + 9 = 30 sau duyệt. Trước đó 18 còn chờ.

Thử mặc định chia đều và đề xuất đổi tỷ lệ sau nộp. Khi chưa đủ đồng ý, không áp dụng tỷ lệ mới. Khi các bên đã đồng ý, tổng phần chia vẫn đúng 18 điểm phần trăm.

## HO-10

[BR-MEMBER-001](../business/BUSINESS_RULES.md#br-member-001)

**Thử** · B tự rời, Leader tạo hai việc thay thế 10 và 8

**Kỳ vọng** · Giữ 12 đã duyệt, thu hồi quyền cũ, báo nhóm, Leader chưa được cộng công

Dùng dữ liệu [ví dụ B](../business/CONTRIBUTION_RULES.md). Chỉ kiểm kết quả sau khi phân bổ hợp lệ. Quyền phê duyệt việc chia lại còn chờ Q19.

## HO-11

[BR-SUBMIT-002](../business/BUSINESS_RULES.md#br-submit-002)

**Thử** · Nộp đúng hạn, sửa lần hai trễ, người duyệt chậm

**Kỳ vọng** · Lưu các lần độc lập. Chậm duyệt không tính vào lỗi người nộp.

## HO-12

[BR-REVIEW-001](../business/BUSINESS_RULES.md#br-review-001)

**Thử** · Leader nộp bài của mình

**Kỳ vọng** · Reviewer được chỉ định duyệt, Leader không tự duyệt

## HO-13

[BR-REVIEW-002](../business/BUSINESS_RULES.md#br-review-002)

**Thử** · Dùng đồng hồ thử, một lần nộp lúc 08:00 ngày 10/03 theo giờ Việt Nam và dự án đang hoạt động. Không có thành viên nào đang mở trang.

**Kỳ vọng** · Hệ thống tự mở đúng một cuộc biểu quyết khi bài chờ đủ 24 giờ. Tự mở biểu quyết không làm thay đổi người duyệt hoặc kết quả bài.

| Thời điểm hoặc điều kiện | Phải quan sát được |
|---|---|
| 07:59:59 ngày 11/03 | Chưa mở biểu quyết |
| 08:00 ngày 11/03, vẫn chờ | Có một biểu quyết gắn với lần nộp đó, do hệ thống tạo. Không cần người dùng bấm. Bài vẫn chờ duyệt |
| Kiểm tra hai lần đồng thời hoặc chạy lại lúc 08:05 | Tổng cộng một biểu quyết cho lần nộp. Không thêm công hay cấp quyền |
| Lần kiểm tra đầu tiên bị trễ đến 08:05, bài vẫn chờ | Mở một lần, không bỏ sót vì đã qua đúng mốc |
| Đến 08:05 mới kiểm tra lần đầu, bài đã được duyệt lúc 08:03 | Đọc lại trạng thái và không tạo cuộc biểu quyết cho bài đã xử lý |
| Đã Đạt, đã Cần bổ sung hoặc phòng đã đóng trước mốc | Không mở biểu quyết cho lần nộp này |
| Có lần nộp lại | Dùng giờ của lần mới. Không dùng lại bộ đếm của lần cũ |
| Nhóm 4 người, có 2 phiếu thuận | Chưa thay người duyệt. Kiểm ngưỡng đủ đa số theo HO-06 |

Nếu bài được duyệt khi biểu quyết đã mở, đối chiếu [ngoại lệ chưa chốt](../business/OPEN_QUESTIONS.md). Không tự đặt kỳ vọng cho kết quả phiếu đó.

## HO-14

[BR-MEMBER-002](../business/BUSINESS_RULES.md#br-member-002)

**Thử** · Thay Leader thành công

**Kỳ vọng** · Quyền cũ hết hiệu lực, quyền mới hoạt động, giữ lịch sử

Cho một Member khởi tạo cuộc biểu quyết, kiểm tra cả trường hợp chưa đủ đa số.

## HO-15

[BR-VOTE-001](../business/BUSINESS_RULES.md#br-vote-001) · [BR-REPORT-001](../business/BUSINESS_RULES.md#br-report-001)

**Thử** · 3/5 thuận, một phản đối và một không phản hồi

**Kỳ vọng** · Ghi đa số, không gắn nhãn cả nhóm đồng thuận. Giữ ý kiến bảo lưu.

## HO-16

[BR-REVIEW-002](../business/BUSINESS_RULES.md#br-review-002) · [BR-CLOSE-001](../business/BUSINESS_RULES.md#br-close-001)

**Thử** · Đóng dự án rồi thử nộp bài, đổi hạn, chỉnh trọng số

**Kỳ vọng** · Từ chối thay đổi, vẫn xem và xuất được báo cáo

## HO-17

[BR-CLOSE-001](../business/BUSINESS_RULES.md#br-close-001)

**Thử** · Qua ngày thứ 60 và qua hạn giảng viên

**Kỳ vọng** · Không tự xóa dự án hay thu hồi quyền vì thời gian tồn tại

## HO-18

[BR-SUBMIT-001](../business/BUSINESS_RULES.md#br-submit-001)

**Thử** · Link không phải HTTPS, văn bản có thẻ HTML, link ngoài bị sửa

**Kỳ vọng** · Chặn link không hợp lệ, hiển thị chữ thuần, không khẳng định nội dung ngoài được đóng băng

## HO-19

[BR-REPORT-001](../business/BUSINESS_RULES.md#br-report-001)

**Thử** · Màn hình 320 px, in PDF và sao chép Word

**Kỳ vọng** · Đọc đủ dữ liệu, không tràn giao diện, không lộ link quản lý

## HO-20

[BR-CREDIT-002](../business/BUSINESS_RULES.md#br-credit-002) · [BR-REPORT-001](../business/BUSINESS_RULES.md#br-report-001)

**Thử** · A làm thiếu 10 phần gốc (`15/25`) nhưng làm thay `10%`, và ca thành viên cam kết `0`

**Kỳ vọng** · Theo Q22A: A ra `6/10` phần gốc + hiển thị riêng `+10%` công làm thay. người cam kết `0` hiển thị “Chưa đủ dữ liệu”

## HO-21

[BR-SCOPE-001](../business/BUSINESS_RULES.md#br-scope-001)

**Thử** · Không cấu hình bất kỳ dịch vụ AI nào

**Kỳ vọng** · Toàn bộ luồng MVP chạy được và không gọi model

Rà giao diện và luồng sử dụng để chắc rằng không có chat hay bình luận tự do. Ghi chú gắn với sự kiện vẫn được giữ.
