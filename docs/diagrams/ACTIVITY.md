# Hoạt động từ nhận đề đến báo cáo

[Luồng nghiệp vụ](../business/BUSINESS_LOGIC.md) · [Quy tắc](../business/BUSINESS_RULES.md) · [Trạng thái từng bài](STATE_MACHINE.md)

## Chốt phân công và thực hiện

```mermaid
flowchart TD
    A["Leader tạo phòng và chỉ định Reviewer"] --> B["Mỗi người nhận lời mời một lần"]
    B --> C["Lập nháp, thêm Task và chia trọng số"]
    C --> D{"Nhóm thông qua trên 50%?"}
    D -->|Chưa| E["Chưa khóa bản gốc"]
    E -->|Sửa nháp khi cần| C
    D -->|Có| F["Khóa bản gốc và bắt đầu thực hiện"]
    F --> G["Nộp link HTTPS và ghi giờ máy chủ"]
    G --> H{"Kết quả hoặc sự kiện"}
    H -->|Cần bổ sung| I["Ghi lý do và hạn sửa"]
    I -->|Nộp lại| G
    H -->|Đủ 24 giờ vẫn chờ| J["Hệ thống tự mở biểu quyết chọn người duyệt thay"]
    J --> K["Bài vẫn chờ người có quyền duyệt"]
    K -->|Đạt| L["Ghi công phần nhỏ nhất đã duyệt"]
    K -->|Cần bổ sung| I
    H -->|Đạt| L
    L --> M["Cập nhật lịch sử và báo cáo"]
```

Việc duyệt một bài kết thúc ở bước cập nhật lịch sử. Nhóm biểu quyết đóng dự án riêng theo BR-CLOSE-001. Khi đóng chỉ còn quyền xem và xuất. Xem [HO-07](../testing/ACCEPTANCE_TESTS.md#ho-07) và [HO-16](../testing/ACCEPTANCE_TESTS.md#ho-16).

## Khi thành viên tự rời

```mermaid
flowchart TD
    A["Thành viên tự rời"] --> B["Ghi thời điểm, báo nhóm và thu hồi quyền"]
    B --> C["Giữ phần đã duyệt và bản gốc"]
    C --> D{"Còn bài đang chờ?"}
    D -->|Có| E["Giữ lịch sử và tách phần chờ xử lý"]
    D -->|Không| F["Xác định phần việc còn lại"]
    E -->|Phần đã xác định rõ| F
    F --> G["Leader điều phối, chưa được cộng công"]
    G --> H["Đề xuất việc thay thế có liên kết nguồn"]
    H --> I["Chờ điều kiện phê duyệt theo Q19"]
    I -->|Khi phân bổ hợp lệ| J["Giữ trọng số đã duyệt và thay thế phần còn lại"]
```

[Ví dụ B](../business/CONTRIBUTION_RULES.md) minh họa BR-MEMBER-001 và BR-CREDIT-001. Nếu Leader rời hoặc bài chưa duyệt cần sửa, xem [ngoại lệ còn mở](../business/OPEN_QUESTIONS.md).
