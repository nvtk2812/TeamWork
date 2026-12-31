# Tác nhân và chức năng

[Tra cứu](../README.md) · [Bảng quyền](../business/PERMISSIONS.md) · [Quy tắc](../business/BUSINESS_RULES.md)

Biểu diễn các ca sử dụng bằng Mermaid. Leader và Reviewer cũng có những quyền chung của thành viên. Người duyệt thay chỉ nhận quyền khi kết quả biểu quyết cho phép.

```mermaid
flowchart LR
    L["Leader"] --> A(["Tạo phòng và gửi lời mời"])
    L --> B(["Lập nháp và duyệt đề xuất"])
    L --> C(["Duyệt bài thành viên"])
    L --> D(["Điều phối việc còn lại"])
    R["Reviewer chỉ định"] --> E(["Duyệt bài của Leader"])
    M["Thành viên"] --> F(["Nhận lời mời và mở Dashboard"])
    M --> G(["Đề xuất việc và nộp link của mình"])
    M --> H(["Bỏ phiếu và ghi ý kiến bảo lưu"])
    M --> I(["Đề xuất thay Leader hoặc tự rời"])
    M --> J(["Xem lịch sử và xuất báo cáo"])
    S["Hệ thống"] --> K(["Tự mở biểu quyết sau 24 giờ chờ duyệt"])
    K -.-> H
```

- **Phân công** · BR-PLAN-001 và BR-VOTE-001 tách quyền duyệt đề xuất khỏi quyền chốt kế hoạch của cả nhóm.
- **Duyệt bài** · BR-REVIEW-001 và BR-REVIEW-002 tách người duyệt khỏi tác nhân tạo biểu quyết. Hệ thống không có phiếu.
- **Biến động** · BR-MEMBER-001 và BR-MEMBER-002 bảo toàn quyền và lịch sử. Việc phân lại sau khi rời chờ Q19.

[Kiểm tra quyền và ngoại lệ](../testing/ACCEPTANCE_TESTS.md#ho-04) · [Leader nộp bài](../testing/ACCEPTANCE_TESTS.md#ho-12) · [Đổi Leader](../testing/ACCEPTANCE_TESTS.md#ho-14)
