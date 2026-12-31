# Kiến trúc đề xuất

[Tra cứu](../README.md) · [Sơ đồ dữ liệu](ERD.md) · [Hành vi API](../technical/API_CONTRACT.md)

Mốc 1 chạy bằng dữ liệu mẫu trong bộ nhớ. Từ Mốc 2, cần có nơi kiểm tra quyền và thời gian độc lập với trình duyệt. Hình thể hiện trách nhiệm dự kiến, chưa chọn framework, nhà cung cấp hay cơ sở dữ liệu.

```mermaid
flowchart TD
    UI["Web 320 px và desktop"] --> Gateway["Giao diện truy cập dữ liệu"]
    Gateway -->|Mốc 1| Mock["Bộ nhớ và dữ liệu mẫu"]
    Mock --> Rule["Quy tắc tính công và kiểm tra kế hoạch"]
    Gateway -->|Mốc 2 trở đi| Server["Máy chủ kiểm tra phiên, quyền và dữ liệu"]
    Server --> Rule
    Server --> Reviews["Nộp và duyệt"]
    Timer["Kiểm tra thời gian phía hệ thống"] --> Reviews
    Reviews -->|Q14| Vote["Biểu quyết"]
    Server --> Vote
    Server --> Log["Lịch sử và báo cáo"]
    Server --> Store[("Kho dữ liệu dự án")]
    Reviews --> Store
    Vote --> Store
    Log --> Store
```

1. **Giao diện** hiển thị theo quyền và cho phép kiểm tra nháp. Dữ liệu mẫu chỉ dùng để thử. Dashboard cục bộ không tự cấp quyền vào phòng.
2. **Máy chủ** xác minh quyền cho từng yêu cầu, xác định giờ nộp và bảo vệ bản gốc. Việc mở biểu quyết của [Q14](../business/BUSINESS_RULES.md#br-review-002) cần chạy khi trình duyệt đã đóng. Chưa chọn cơ chế chạy định kỳ hay theo lịch.
3. **Nghiệp vụ** dùng cùng ví dụ A–C khi kiểm thử bản mẫu và bản có máy chủ. Báo cáo dùng dữ liệu lịch sử, không gọi mô hình AI.
4. **Lưu trữ** phải truy được người thao tác hoặc tác nhân hệ thống, thời điểm, phiên bản và kết quả. Loại bỏ khóa truy cập khỏi log, bản in và nội dung sao chép.

[HO-19](../testing/ACCEPTANCE_TESTS.md#ho-19) kiểm tra xuất báo cáo. [HO-21](../testing/ACCEPTANCE_TESTS.md#ho-21) kiểm tra toàn bộ luồng khi không có dịch vụ AI.
