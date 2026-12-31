# Trình tự xử lý

[Quy tắc](../business/BUSINESS_RULES.md) · [Trạng thái](STATE_MACHINE.md) · [Hành vi máy chủ](../technical/API_CONTRACT.md)

Các bên dưới đây là vai trò xử lý logic. Cách chạy bộ kiểm tra thời gian và kiểu lưu trữ vẫn là đề xuất kỹ thuật.

## Mở biểu quyết đổi người duyệt

```mermaid
sequenceDiagram
    participant M as Người nộp
    participant S as Hệ thống
    participant D as Dữ liệu dự án
    participant G as Nhóm
    M->>S: Nộp link cho phần việc của mình
    S->>D: Ghi lần nộp và giờ máy chủ T
    S-->>M: Xác nhận đã nộp
    Note over S,D: Không cần người dùng giữ trang mở
    S->>D: Đối chiếu giờ, trạng thái phòng và lần nộp
    alt Phòng đã đóng hoặc bài đã có kết quả
        D-->>S: Không mở biểu quyết
    else Chưa đủ 24 giờ
        D-->>S: Tiếp tục chờ
    else Đủ 24 giờ và bài vẫn chờ duyệt
        S->>D: Kiểm tra và mở một lần cho lần nộp này
        D-->>S: Trả về cuộc biểu quyết mới hoặc đã có
        S-->>G: Hiển thị biểu quyết trong phòng
        G->>S: Gửi từng phiếu cá nhân
        alt Đủ đa số cho người thay
            S->>D: Ghi kết quả và quyền duyệt thay
        else Chưa đạt đa số
            S-->>G: Chưa chuyển quyền
        end
    end
```

[BR-REVIEW-002](../business/BUSINESS_RULES.md#br-review-002) · [HO-13](../testing/ACCEPTANCE_TESTS.md#ho-13). Thao tác kiểm tra và tạo phải chịu được hai lượt chạy đồng thời. Chỉ ghi nhận công sau một kết quả duyệt đạt. Cách đề cử và việc xử lý kết quả đến giữa cuộc bỏ phiếu [còn mở](../business/OPEN_QUESTIONS.md).

## Tạo phòng và nhận lời mời

```mermaid
sequenceDiagram
    participant L as Leader
    participant S as Hệ thống
    participant A as Người mở lần đầu
    participant B as Người mở tiếp
    L->>S: Gửi yêu cầu tạo phòng với requestId
    S-->>L: Phòng và quyền quản lý
    opt Mất phản hồi
        L->>S: Thử lại với cùng requestId
        S-->>L: Khôi phục đúng phòng và quyền
    end
    L->>S: Phát lời mời cá nhân
    S-->>L: Liên kết dùng một lần
    L-->>A: Chia sẻ qua kênh của nhóm
    A->>S: Đổi lời mời lấy quyền
    S-->>A: Nhận thành công và cấp phiên riêng
    B->>S: Thử lại cùng lời mời
    S-->>B: Từ chối vì lời mời đã dùng
```

[HO-02](../testing/ACCEPTANCE_TESTS.md#ho-02) và [HO-03](../testing/ACCEPTANCE_TESTS.md#ho-03) bao gồm cả thử đồng thời. Chỉ một người nhận thành công. Leader không xem lại được khóa cá nhân đã cấp.
