# workTeam · Bắt đầu từ đây

**MVP v1 · Tài liệu v2.3 · 31/12/2026**  
Một nhóm sinh viên có thể đối chiếu ai đã nhận, nộp, duyệt và làm thay từng phần việc. Đọc [phạm vi MVP](MVP_SPEC.md) trước khi thiết kế.

## Tìm đúng tài liệu

| Việc cần làm | Đọc trước | Đối chiếu |
|---|---|---|
| Hiểu một nhóm đi từ nhận đề đến báo cáo | [Business logic](business/BUSINESS_LOGIC.md) | [Luồng hoạt động](diagrams/ACTIVITY.md) |
| Kiểm tra một hành động có được phép | [Phân quyền](business/PERMISSIONS.md) | [Tác nhân và chức năng](diagrams/USE_CASE.md) |
| Duyệt bài, sửa bài, xử lý mốc 24 giờ | [BR-REVIEW-002](business/BUSINESS_RULES.md#br-review-002) | [Trình tự](diagrams/SEQUENCE.md) và [trạng thái](diagrams/STATE_MACHINE.md) |
| Tính công, bàn giao và đối chiếu điểm | [Công thức và ví dụ A–C](business/CONTRIBUTION_RULES.md) | [Ca nghiệm thu](testing/ACCEPTANCE_TESTS.md) |
| Thiết kế dữ liệu, máy chủ | [Sơ đồ dữ liệu](diagrams/ERD.md) và [từ điển](technical/DATA_DICTIONARY.md) | [Kiến trúc](diagrams/ARCHITECTURE.md) và [phạm vi API](technical/API_CONTRACT.md) |
| Chuẩn bị một Phase | [Lộ trình](planning/ROADMAP.md) | [Câu còn mở](business/OPEN_QUESTIONS.md) |

## Cách đọc cho người phát triển và trợ lý AI

1. Xác định Phase và phần được giao. Mở [sổ quy tắc](business/BUSINESS_RULES.md). Mỗi mã `Q` ghi quyết định của chủ dự án, `BR` định danh quy tắc, `HO` định danh ca nghiệm thu.
2. Theo liên kết từ BR đến sơ đồ và HO. Xem cả trường hợp bị từ chối, dữ liệu phải giữ và thời điểm thay đổi quyền. Quy tắc và công thức ở trang nguồn có giá trị cao hơn bản vẽ minh họa.
3. Phân biệt **đã chốt**, **kế thừa**, **đề xuất** và **còn mở**. Nếu thiếu quyết định hoặc các nguồn mâu thuẫn, nêu mã và hỏi đúng điểm ảnh hưởng trước khi cài đặt hành vi đó. Không suy ra quyền từ một nút trên giao diện hoặc từ tên trường dữ liệu.
4. Trong kế hoạch triển khai, ghi BR, HO và tệp liên quan. Khi nghiệp vụ đổi, sửa nguồn chính trước rồi đồng bộ các hình và ca kiểm thử. Chỉ báo PASS khi đã chạy và có kết quả. Kiểm tra tài liệu và kiểm thử ứng dụng là hai bước riêng.

**Ví dụ tra cứu** · [Q14](business/BUSINESS_RULES.md#br-review-002) → [trình tự mở biểu quyết](diagrams/SEQUENCE.md) → [HO-13](testing/ACCEPTANCE_TESTS.md#ho-13). Người dùng không cần mở trang để kích hoạt việc tính thời gian.

Các sơ đồ dùng Mermaid trong Markdown. Nếu trình xem chỉ hiển thị mã, đọc phần diễn giải và bảng kèm theo. Toàn bộ căn cứ nghiệp vụ của MVP nằm trong `docs/`.
