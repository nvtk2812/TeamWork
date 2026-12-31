# workTeam · Đặc tả MVP v1

**Phiên bản tài liệu v2.3 · 31/12/2026**  
[Tra cứu toàn bộ tài liệu](README.md) · [Luồng nghiệp vụ](business/BUSINESS_LOGIC.md) · [Sổ quy tắc](business/BUSINESS_RULES.md) · [Câu còn mở](business/OPEN_QUESTIONS.md)

**Mục tiêu bản đầu** — Một nhóm sinh viên mở web qua link, thống nhất công việc, nộp và duyệt từng phần, ghi nhận cả việc làm thay, rồi xuất lịch sử để trao đổi với giảng viên. Nhóm không phải tự tổng hợp lại diễn biến từ tin nhắn. Mục tiêu chi phí phát sinh cho beta là 0 đồng, chưa có số liệu vận hành xác nhận.

## Phạm vi sản phẩm

**Trong MVP** — Web dùng được ở 320 px và trên desktop, vào phòng bằng link, danh sách dự án trên trình duyệt, Leader/Reviewer/Member, phân công thủ công, Task, Milestone và Subtask tùy chọn, trọng số, phiên bản phân công, nộp bằng link, yêu cầu sửa, biểu quyết, làm chung và làm thay, lịch sử, báo cáo và điểm tham khảo.

**Ngoài MVP** — Mọi tích hợp AI, kể cả AI Planning, AI Project Memory, đọc Rubric, sinh báo cáo bằng AI, bộ dựng ngữ cảnh, Gemini/Groq, 9Router và nhật ký gọi AI. Không chat nhóm, nhắn riêng, bình luận tự do, tải tệp lên máy chủ, đăng nhập tài khoản, thanh toán hay ứng dụng Electron. Trao đổi ngoài web qua kênh nhóm đang dùng. Không tự gửi tin cho thành viên, mentor hoặc giảng viên.

**Hướng tương lai** — Có thể khảo sát AI gợi ý kế hoạch, cảnh báo quá tải và đưa ra các phương án kèm dữ liệu để nhóm cân nhắc. AI không tự đổi người, chấm điểm, phán xét thành viên hoặc quyết định thay nhóm. Electron để sau. Chỉ kế thừa cách tổ chức kế hoạch, mốc, tiêu chí hoàn thành, lịch sử và bàn giao từ Skill Hub. Không đưa quy tắc Git, quản lý repo hay skill lập trình vào nghiệp vụ sinh viên.

Phân công do con người thực hiện. Các quy tắc xác định rõ có thể chạy tự động, gồm [mở biểu quyết khi chờ duyệt đủ 24 giờ](business/BUSINESS_RULES.md#br-review-002). Quyết định chọn người thay vẫn thuộc về nhóm.

## Căn cứ và tình trạng

Bản v2.3 kế thừa đặc tả v1, v2.0 ngày 26/12/2026 và bản tổng hợp v2.2. Chủ dự án xác nhận lại Q14 khi duyệt Phase 0.8. Bản này cập nhật tác nhân mở biểu quyết và sửa sơ đồ dữ liệu theo Q18. MVP v1 vẫn là phiên bản sản phẩm đầu tiên.

- **Đã chốt** gồm Q01–Q18, Q20B và Q22A. [Sổ quy tắc](business/BUSINESS_RULES.md) ghi quyết định, nguồn kế thừa và mã nghiệm thu.
- **Chờ quyết định** gồm Q19, Q21, Q23–Q25 và các ngoại lệ trong [danh sách câu mở](business/OPEN_QUESTIONS.md). Không dùng lựa chọn đề xuất làm mặc định.
- **Đề xuất kỹ thuật** gồm [kiến trúc](diagrams/ARCHITECTURE.md), [dữ liệu](technical/DATA_DICTIONARY.md) và [giao tiếp với máy chủ](technical/API_CONTRACT.md). Chưa chốt công nghệ, schema hoặc endpoint.
- **Tiến độ** được tách thành [sáu mốc, 11 Phase](planning/ROADMAP.md). Chưa có mã ứng dụng, kết quả [21 ca nghiệm thu](testing/ACCEPTANCE_TESTS.md), khách hàng trả tiền hay kết quả beta được xác nhận.

**Bối cảnh dự án** — workTeam có kho Git riêng với remote `origin` trỏ đến [nvtk2812/TeamWork](https://github.com/nvtk2812/TeamWork). Dự án độc lập với Chạm. Giữ mã nguồn và tài liệu của hai dự án tách biệt. React + TypeScript + Vite cho giao diện, Supabase hoặc Node/Express với SQLite/Postgres cho máy chủ và dữ liệu vẫn là đề xuất. Chưa xác nhận dịch vụ hay ngân sách trả phí.

## Đối chiếu mã cũ

Các dòng sau giúp tra tài liệu cũ. Dùng mã BR hiện hành để thiết kế và kiểm thử.

| Mã cũ | Xử lý trong bản đầu |
|---|---|
| WT-BR-001 | Giữ không đăng nhập, dùng biệt danh. Bổ sung Dashboard cục bộ và lời mời một lần, thay PIN và link thành viên dùng chung từ v1. |
| WT-BR-002 | Giữ đề bài, Rubric tùy chọn, hạn cuối. Tách hạn nộp khỏi thời hạn tồn tại dự án. |
| WT-BR-003 | Bỏ AI Planning, schema AI, nhà cung cấp, quota và fallback AI. Nhập thủ công là luồng chính. |
| WT-BR-004 | Thêm Milestone, Subtask, làm chung. Giữ bản gốc đã chốt, tách cam kết với công được duyệt. |
| WT-BR-005 | Thay phát link cá nhân dùng lâu ngay từ đầu bằng lời mời dùng một lần. Lưu sự kiện cấp lại quyền. |
| WT-BR-006 | Thay ba cấp quyền bằng quyền theo vai trò và quyết định trên 50%. Đóng phòng khác xóa dữ liệu. |
| WT-BR-007 | Loại cơ chế phiếu 2/1/0. Không phạt mất quyền bỏ phiếu vì chưa làm hoặc trễ hạn. |
| WT-BR-008 | Thêm Reviewer, hạn sửa riêng, hệ thống tự mở biểu quyết khi đủ 24 giờ chờ duyệt, chia công, tự rời và phân lại việc. |
| WT-BR-009 | Bỏ AI Project Memory. Tiến độ lấy từ dữ liệu nghiệp vụ. Tóm tắt Zalo theo mẫu có thể làm thủ công nếu giữ chức năng này. |
| WT-BR-010 | Báo cáo theo sự kiện, thêm công làm thay và thang 10 tham khảo. Bỏ nhãn chuẩn trường chưa xác minh. |
| WT-BR-011 | Giữ chống tạo trùng, kiểm soát quyền và link. Bỏ thời hạn 60 ngày, xóa tự động sau hạn và giới hạn AI. |
| WT-BR-012 của v1 | Giữ đo hành vi thật ở beta. Hoãn cả hai thử nghiệm so sánh AI tới khi có AI. |
