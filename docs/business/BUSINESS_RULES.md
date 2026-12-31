# Sổ quy tắc nghiệp vụ

[Tổng quan](../MVP_SPEC.md) · [Luồng nghiệp vụ](BUSINESS_LOGIC.md) · [Quyền](PERMISSIONS.md) · [Tính công](CONTRIBUTION_RULES.md) · [Câu còn mở](OPEN_QUESTIONS.md)

**Nguồn áp dụng** · Các quyết định Q01–Q18, Q20B, Q22A của chủ dự án, gồm xác nhận mới nhất về Q14 ngày 31/12/2026. Mã BR là điểm tra cứu cho từng hành vi. Dòng ghi “Kế thừa” giữ yêu cầu từ các bản trước. Các kiểm tra bổ sung ghi trong HO là tiêu chí nghiệm thu. Phương án kỹ thuật và các lựa chọn còn mở chưa phải quyết định nghiệp vụ.

## Truy vết quyết định

| Quyết định | Nội dung | Quy tắc cần đọc |
|---|---|---|
| Q01 | Ngưỡng biểu quyết | [BR-VOTE-001](#br-vote-001) |
| Q02 | Subtask có trọng số | [BR-PLAN-002](#br-plan-002), [BR-CREDIT-001](#br-credit-001) |
| Q03 | Duyệt bài Leader | [BR-REVIEW-001](#br-review-001) |
| Q04 | Hạn sửa | [BR-SUBMIT-002](#br-submit-002) |
| Q05 | Chưa tích hợp AI | [BR-SCOPE-001](#br-scope-001) |
| Q06 | Dashboard cục bộ | [BR-ACCESS-002](#br-access-002) |
| Q07 | Đề xuất và chốt việc | [BR-PLAN-001](#br-plan-001) |
| Q08 | Thành viên tự rời | [BR-MEMBER-001](#br-member-001) |
| Q09 | Đổi Leader | [BR-MEMBER-002](#br-member-002) |
| Q10 | Chưa có chat | [BR-SCOPE-001](#br-scope-001) |
| Q11 | Nộp bằng link | [BR-SUBMIT-001](#br-submit-001) |
| Q12 | Làm chung và làm thay | [BR-CREDIT-003](#br-credit-003) |
| Q13 | Leader điều phối phần còn lại | [BR-MEMBER-001](#br-member-001) |
| Q14 | Tự mở biểu quyết khi chờ duyệt đủ 24 giờ | [BR-REVIEW-002](#br-review-002) |
| Q15 | Thời gian tồn tại | [BR-CLOSE-001](#br-close-001) |
| Q16 | Đóng dự án | [BR-CLOSE-001](#br-close-001) |
| Q17 | Điểm tham khảo | [BR-CREDIT-002](#br-credit-002) |
| Q18 | Milestone tùy chọn | [BR-PLAN-002](#br-plan-002) |
| Q20B | Tỷ lệ khi làm chung | [BR-CREDIT-003](#br-credit-003) |
| Q22A | Tính điểm phần gốc | [BR-CREDIT-002](#br-credit-002) |

## Quy tắc và ca kiểm tra

### BR-ROOM-001

**Kế thừa** · Tạo nháp theo giới hạn [đầu vào](BUSINESS_LOGIC.md). Khi tạo lại sau mất phản hồi, cùng yêu cầu chỉ sinh một phòng.

[Trình tự](../diagrams/SEQUENCE.md) · [HO-01](../testing/ACCEPTANCE_TESTS.md#ho-01) · [HO-02](../testing/ACCEPTANCE_TESTS.md#ho-02)

### BR-ACCESS-001

**Đã chốt** · Lời mời cá nhân chỉ đổi thành phiên một lần. Leader không xem được khóa đã cấp. Ghi lịch sử cấp lại.

[Trình tự](../diagrams/SEQUENCE.md) · [HO-03](../testing/ACCEPTANCE_TESTS.md#ho-03)

### BR-ACCESS-002

**Q06** · Dashboard cục bộ nhớ nhiều phòng. Ẩn phòng không làm rời nhóm. Máy khác không tự có quyền.

[Tác nhân](../diagrams/USE_CASE.md) · [HO-05](../testing/ACCEPTANCE_TESTS.md#ho-05)

### BR-PLAN-001

**Q07** · Member đề xuất việc, Leader duyệt. Sau khi chốt, lưu phân công gốc chỉ đọc. Ghi ai thay đổi người, hạn hoặc trọng số.

[Hoạt động](../diagrams/ACTIVITY.md) · [HO-04](../testing/ACCEPTANCE_TESTS.md#ho-04) · [HO-07](../testing/ACCEPTANCE_TESTS.md#ho-07)

### BR-PLAN-002

**Q02, Q18** · Mỗi Task thuộc dự án và có thể thuộc 0 hoặc 1 Milestone. Subtask có trọng số là tùy chọn. Kiểm tổng trọng số và chặn phụ thuộc vòng theo HO-08.

[Dữ liệu](../diagrams/ERD.md) · [HO-08](../testing/ACCEPTANCE_TESTS.md#ho-08)

### BR-VOTE-001

**Q01** · Một phiếu mỗi người. Cần trên 50% tổng thành viên có quyền, gồm Leader. Im lặng không tính thuận. Ghi nhận bảo lưu và phân biệt đa số với nhất trí.

[Hoạt động](../diagrams/ACTIVITY.md) · [HO-06](../testing/ACCEPTANCE_TESTS.md#ho-06) · [HO-15](../testing/ACCEPTANCE_TESTS.md#ho-15)

### BR-SUBMIT-001

**Q11** · Người được giao nộp bằng link HTTPS, không nộp hộ. Mỗi lần nộp là bản ghi riêng. Hiển thị chữ thuần. Nội dung link ngoài có thể đổi.

[Trình tự](../diagrams/SEQUENCE.md) · [HO-04](../testing/ACCEPTANCE_TESTS.md#ho-04) · [HO-18](../testing/ACCEPTANCE_TESTS.md#ho-18)

### BR-SUBMIT-002

**Q04** · Lưu giờ máy chủ và hạn áp dụng cho từng lần nộp. Mỗi lần yêu cầu bổ sung có lý do và hạn sửa riêng. Chậm duyệt không đổi kết quả đúng hạn của người nộp.

[Trạng thái](../diagrams/STATE_MACHINE.md) · [HO-11](../testing/ACCEPTANCE_TESTS.md#ho-11)

### BR-REVIEW-001

**Q03** · Reviewer được chỉ định từ đầu duyệt bài Leader. Leader không tự duyệt.

[Tác nhân](../diagrams/USE_CASE.md) · [HO-12](../testing/ACCEPTANCE_TESTS.md#ho-12)

### BR-REVIEW-002

**Q14** · Khi một lần nộp vẫn chờ duyệt đủ 24 giờ trong dự án đang hoạt động, **hệ thống tự mở một cuộc biểu quyết chọn người duyệt thay**. Không cần thành viên yêu cầu. Chưa tự đổi người, duyệt đạt hay cộng công.

[Trình tự](../diagrams/SEQUENCE.md) · [HO-13](../testing/ACCEPTANCE_TESTS.md#ho-13) · [HO-16](../testing/ACCEPTANCE_TESTS.md#ho-16)

Tính từ giờ máy chủ nhận **từng lần nộp**, kể cả lần nộp lại. Trước mốc 24 giờ chưa kích hoạt. Từ mốc 24 giờ trở đi, kiểm tra lại trạng thái và chỉ mở một lần cho lần nộp đó, kể cả khi xử lý trễ hay lặp. Bài đã có kết quả hoặc phòng đã đóng thì không tạo biểu quyết. Không phụ thuộc có ai đang mở trang.

Việc chọn người thay tuân theo BR-VOTE-001. Mốc 24 giờ không quy định hạn bỏ phiếu. Các trường hợp đặc biệt được liệt kê tại [câu còn mở](OPEN_QUESTIONS.md).

### BR-CREDIT-001

**Q02, HO-08** · Chỉ tính phần việc nhỏ nhất đã duyệt. Không cộng cha và con hai lần. Không tự chia phần chưa làm cho thành viên khác.

[Dữ liệu](../diagrams/ERD.md) · [HO-08](../testing/ACCEPTANCE_TESTS.md#ho-08) · [HO-09](../testing/ACCEPTANCE_TESTS.md#ho-09)

### BR-CREDIT-002

**Q17, Q22A** · Điểm tham khảo thang 10 chỉ tính phần gốc theo [công thức Q22A](CONTRIBUTION_RULES.md). Công làm thay hiển thị riêng.

[Hoạt động](../diagrams/ACTIVITY.md) · [HO-20](../testing/ACCEPTANCE_TESTS.md#ho-20)

### BR-CREDIT-003

**Q12, Q20B** · Cho phép cá nhân, làm chung và làm thay. Làm chung mặc định chia đều, có nút chia đôi. Sau nộp chỉ điều chỉnh khi các bên đồng ý.

[Hoạt động](../diagrams/ACTIVITY.md) · [HO-09](../testing/ACCEPTANCE_TESTS.md#ho-09)

### BR-MEMBER-001

**Q08, Q13** · Thành viên tự rời, nhóm nhận thông báo. Thu hồi quyền, giữ công đã duyệt, đưa phần còn lại về Leader điều phối. Điều kiện chia lại chờ Q19.

[Hoạt động](../diagrams/ACTIVITY.md) · [HO-10](../testing/ACCEPTANCE_TESTS.md#ho-10)

### BR-MEMBER-002

**Q09** · Thành viên bất kỳ có thể đề xuất thay Leader. Khi thông qua theo BR-VOTE-001, chuyển quyền quản lý và lưu lịch sử.

[Tác nhân](../diagrams/USE_CASE.md) · [HO-14](../testing/ACCEPTANCE_TESTS.md#ho-14)

### BR-CLOSE-001

**Q15, Q16** · Không tự xóa theo tuổi dự án hay hạn bài. Nhóm biểu quyết đóng. Khi đã đóng chỉ xem và xuất. Việc mở lại chờ Q21.

[Trạng thái](../diagrams/STATE_MACHINE.md) · [HO-16](../testing/ACCEPTANCE_TESTS.md#ho-16) · [HO-17](../testing/ACCEPTANCE_TESTS.md#ho-17)

### BR-REPORT-001

**Kế thừa** · Báo cáo truy về từng sự kiện, ý kiến bảo lưu và điểm tham khảo. Xem được ở 320 px, in PDF và sao chép sang Word. Không lộ link quản lý.

[Kiến trúc](../diagrams/ARCHITECTURE.md) · [HO-15](../testing/ACCEPTANCE_TESTS.md#ho-15) · [HO-19](../testing/ACCEPTANCE_TESTS.md#ho-19) · [HO-20](../testing/ACCEPTANCE_TESTS.md#ho-20)

### BR-SCOPE-001

**Q05, Q10** · Không tích hợp AI hoặc chat. Ghi chú nộp, lý do sửa và bảo lưu thuộc từng sự kiện. Kiểm cả [giới hạn MVP](../MVP_SPEC.md).

[Kiến trúc](../diagrams/ARCHITECTURE.md) · [HO-21](../testing/ACCEPTANCE_TESTS.md#ho-21)
