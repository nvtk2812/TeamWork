# Trạng thái dự án và lần nộp

[Quy tắc](../business/BUSINESS_RULES.md) · [Trình tự 24 giờ](SEQUENCE.md)

## Dự án

```mermaid
stateDiagram-v2
    state "Nháp" as Draft
    state "Đang thực hiện" as Active
    state "Đã đóng" as Closed
    [*] --> Draft
    Draft --> Active : Thông qua và khóa bản gốc
    Active --> Closed : Biểu quyết đóng được thông qua
```

BR-CLOSE-001 · Việc tới hạn hoặc qua 60 ngày không làm dự án đổi trạng thái. Sau khi đóng chỉ xem và xuất. Sơ đồ chưa vẽ đường mở lại vì Q21 còn mở.

## Một lần nộp

```mermaid
stateDiagram-v2
    state "Chờ duyệt" as Pending
    state "Chờ duyệt sau khi mở biểu quyết" as Voting
    state "Cần bổ sung" as Revise
    state "Đạt" as Approved
    [*] --> Pending : Ghi link và thời điểm nộp
    Pending --> Voting : Đủ 24 giờ vẫn chờ, hệ thống tự mở biểu quyết
    Pending --> Revise : Người có quyền yêu cầu sửa
    Pending --> Approved : Người có quyền duyệt đạt
    Voting --> Revise : Có kết quả yêu cầu sửa hợp lệ
    Voting --> Approved : Có kết quả duyệt đạt hợp lệ
    Revise --> [*]
    Approved --> [*]
```

BR-SUBMIT-002 · “Cần bổ sung” kết thúc lần nộp đó. Nộp lại tạo lần mới với hạn sửa riêng và mốc chờ duyệt mới. Giữ nguyên kết quả cũ.

BR-REVIEW-002 · Hai trạng thái chờ đều chưa có kết quả duyệt. Việc mở hay thông qua biểu quyết không tự tạo kết quả Đạt. Nếu người duyệt xử lý khi biểu quyết đang diễn ra, cách kết thúc **cuộc biểu quyết** còn chờ quyết định. Khi dự án đóng, chặn mọi chuyển trạng thái ghi mới.

[HO-11](../testing/ACCEPTANCE_TESTS.md#ho-11) · [HO-13](../testing/ACCEPTANCE_TESTS.md#ho-13) · [HO-16](../testing/ACCEPTANCE_TESTS.md#ho-16) · [HO-17](../testing/ACCEPTANCE_TESTS.md#ho-17)
