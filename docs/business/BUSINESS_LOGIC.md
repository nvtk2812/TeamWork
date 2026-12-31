# Nghiệp vụ workTeam

[Tra cứu](../README.md) · [Quy tắc](BUSINESS_RULES.md) · [Vai trò](PERMISSIONS.md) · [Sơ đồ hoạt động](../diagrams/ACTIVITY.md)

Mỗi dự án cần trả lời được ba câu hỏi. Nhóm đã thống nhất những gì? Ai đã nộp và được duyệt phần nào? Khi có thay đổi, nhóm còn đối chiếu được với cam kết gốc hay không?

## 1. Tạo phòng và tham gia

- **Kế thừa từ WT-BR-001/002** — Nhóm 2–8 người. Tên hiển thị hoặc biệt danh 1–40 ký tự, không trùng khi bỏ khoảng trắng hai đầu và so sánh không phân biệt hoa thường. Đề bài 10–6.000 ký tự, Rubric tùy chọn tối đa 6.000 ký tự. Hạn giảng viên phải ở tương lai, mặc định 23:59 giờ Việt Nam nếu chỉ chọn ngày. Rubric là tài liệu để người dùng đối chiếu thủ công.
- **Đã chốt** — Leader có quyền quản lý riêng và phát lời mời cá nhân dùng một lần. Người nhận đổi lời mời lấy quyền cá nhân. Link mời hết hiệu lực sau khi nhận. Leader không xem lại được khóa cá nhân đã cấp. Ghi lịch sử cấp lại. Không quay về cơ chế chọn tên và PIN 4 số.
- **Giới hạn** — Link chứng minh quyền truy cập của người cầm link. Người mở lời mời đầu tiên có thể không phải người dự kiến. Không quảng bá xác minh danh tính thật. Trình duyệt nhúng (in-app browser) của Zalo/Messenger hay xóa bộ nhớ cục bộ làm mất phiên. Nên nhắc mở bằng Chrome/Safari và chốt quy trình cấp lại lời mời (thu hồi phiên cũ + ghi lịch sử cấp lại) trong [các ngoại lệ](OPEN_QUESTIONS.md).
- **Đề xuất** — Dashboard chỉ lưu chỉ mục phòng khi được đồng ý, tách khỏi quyền truy cập. Có chế độ máy dùng chung. Bỏ một mục khỏi danh sách cục bộ không làm thành viên rời nhóm. Không dùng thông tin cục bộ để tự cấp quyền. Dữ liệu dự án và lịch sử nằm trên máy chủ.

## 2. Lập kế hoạch

Cấu trúc đã chốt là **Project → [Milestone (tùy chọn)] → Task → [Subtask (tùy chọn)]**. Bài tập nhỏ tạo thẳng Task thuộc Project, không bắt buộc tạo Milestone hay Subtask cho việc đơn giản. Mỗi đầu việc cần nêu người thực hiện, kết quả phải nộp, trọng số, hạn và tiêu chí liên quan nếu có. Nếu giữ việc phụ thuộc từ v2.0, chặn tự phụ thuộc và vòng lặp.

Nháp thủ công → mọi người xem và phản hồi → biểu quyết → lưu bản phân công gốc chỉ đọc → thực hiện. Lưu người, trọng số và hạn gốc để còn đối chiếu. Bản gốc không bị ghi đè. Cách lưu tất cả các bản sau và so sánh chi tiết còn ở câu 25.

Member có thể đề xuất. Leader duyệt đề xuất trước khi đưa vào kế hoạch. Khi kế hoạch đã chốt, việc cập nhật cần tuân thủ quy tắc thay đổi của nhóm. Xem [bảng quyền](PERMISSIONS.md) và [BR-PLAN-001](BUSINESS_RULES.md#br-plan-001).

## 3. Quyết định chung

Số phiếu thuận tối thiểu = phần nguyên của N/2 + 1, với N là tổng số thành viên thuộc cuộc biểu quyết, gồm Leader. Nhóm 2, 3, 4, 5, 6, 7, 8 người lần lượt cần 2, 2, 3, 3, 4, 4, 5 phiếu thuận. Ví dụ 2 thuận, 1 chống, 1 im lặng ở nhóm 4 người thì chưa thông qua.

- **Các việc đã xác định** — Chốt phân công, đổi Leader, chọn người duyệt thay theo [Q14](BUSINESS_RULES.md#br-review-002), đóng dự án và ngoại lệ phân bổ công. Thay đổi hạn, trọng số, chuyển giao thông thường và chốt báo cáo kế thừa nguyên tắc đa số. Riêng chia lại việc khi có người rời còn cần chốt câu 19.
- **Đề xuất vận hành** — Khi mở, lưu nội dung đề xuất, phiên bản kế hoạch, danh sách người có quyền và hạn bỏ phiếu. Mỗi người tối đa một phiếu. Im lặng không tính thuận. Hòa hoặc hết hạn mà chưa đủ số phiếu thì giữ trạng thái cũ. Khi đề xuất thay đổi, mở lượt mới. Nếu có người rời giữa lượt, không âm thầm giảm mẫu số. Cần chọn giữ danh sách cũ hoặc hủy và mở lại.
- **Kế thừa cần rà** — v2.0 dùng 24 giờ, hoặc 12 giờ khi còn dưới 48 giờ tới hạn giảng viên. Không nhầm thời hạn bỏ phiếu với thời gian 24 giờ chờ duyệt bài ở câu 14. Cần quyết định riêng khi thời gian còn lại ngắn hơn cả hai.
- **Báo cáo** — Ghi số thuận, chống, không phản hồi và bảo lưu. Chỉ dùng “Toàn nhóm đồng thuận” khi tất cả thực sự xác nhận. Nhóm 5 người có 3 thuận, 1 chống, 1 không phản hồi thì ghi đúng ba số đó. Vẫn xuất được báo cáo chưa thông qua với nhãn tương ứng.

## 4. Nộp, duyệt và sửa bài

Chưa làm → Đang làm → Đã nộp → Đạt hoặc Cần bổ sung → Nộp lại. Mỗi lần nộp dùng link HTTPS và ghi chú tùy chọn. Mỗi lần yêu cầu sửa ghi lý do, người duyệt, thời điểm và hạn sửa riêng. Lưu từng lần nộp, không thay bản ghi cũ. Tính trễ bằng dấu thời gian máy chủ so với hạn áp dụng tại lần đó.

Ví dụ hạn đầu 10/03 lúc 23:59, nộp 20:00 cùng ngày là đúng hạn. Nếu hạn sửa là 15/03 lúc 23:59 và nộp lại 16/03 lúc 08:00 thì riêng lần sửa trễ 8 giờ 1 phút. Chậm duyệt không làm đổi kết quả nộp ban đầu.

Khi một lần nộp vẫn chờ duyệt đủ 24 giờ, hệ thống tự mở biểu quyết chọn người duyệt thay theo [BR-REVIEW-002](BUSINESS_RULES.md#br-review-002). Bài vẫn chờ kết quả duyệt. Xem [trình tự](../diagrams/SEQUENCE.md) và [các trạng thái](../diagrams/STATE_MACHINE.md).

## 5. Làm thay, rời nhóm và đổi Leader

1. **Làm thay thông thường** — Xác định phần đã được công nhận và phần còn lại. Ghi người giao gốc, người dự kiến tiếp nhận, lý do, bằng chứng trước khi chuyển và phản hồi. Đề xuất người nhận xác nhận trước biểu quyết. Không tự cộng công lúc chuyển.
2. **Tự rời** — Không cần phê duyệt. Ghi ai tự rời và thời điểm, thông báo trong phòng, giữ phân công gốc và phần đã được công nhận. Bài đang chờ duyệt phải còn trong lịch sử và được xử lý riêng để tránh mất công hoặc tính hai lần. Chỉ chuyển phần chưa hoàn tất về Leader điều phối. Cách xử lý bài còn chờ duyệt nằm trong [câu mở](OPEN_QUESTIONS.md).
3. **Chia lại** — Leader tạo việc thay thế có liên kết đến việc gốc, đồng thời **đóng băng trọng số hiệu lực của việc gốc ở đúng phần đã duyệt** (chỉ giữ trọng số cũ ở bản phân công gốc) để tổng trọng số các phần cùng cấp luôn giữ `100%`, ngừng tính phần cũ đã được thay thế. Lưu lý do, tỷ lệ, người nhận và kết quả sau khi hoàn thành. Không gắn nhãn “vô trách nhiệm” cho người rời. Giảng viên tự đánh giá.
4. **Đổi Leader** — Bất kỳ thành viên nào cũng có thể mở đề xuất. Khi thông qua, thu hồi quyền quản lý cũ và cấp quyền mới. Nếu Leader tự rời, cần chốt ai giữ việc chờ phân chia trong thời gian bầu lại. Reviewer tạm điều phối mới là đề xuất. Cần thay Reviewer nếu người đó thành Leader.

Xem [cách tính công](CONTRIBUTION_RULES.md) để kiểm tra phần đã công nhận, phần còn thiếu và công làm thay. Điều kiện cho phép áp dụng phương án chia lại còn phụ thuộc Q19.

## 6. Đóng và xuất báo cáo

Nhóm biểu quyết đóng dự án theo Q16. Đề xuất các trạng thái Nháp → Đang thực hiện → Đã đóng. Dự án đã đóng chỉ đọc và xuất báo cáo. Lưu trữ hoặc ẩn một phòng trên Dashboard là tùy chọn cá nhân. Không tự xóa khi đến hạn nộp. Việc xóa dữ liệu thực sự và xử lý yêu cầu riêng tư cần chính sách riêng trước khi mở công khai.

**Báo cáo lịch sử thực hiện dự án** gồm phân công gốc, các mốc thay đổi, người nộp, link, thời gian từng lần nộp và duyệt, lý do sửa, phần làm chung/làm thay, người tự rời, kết quả biểu quyết và ý kiến bảo lưu. Kèm tỷ lệ đã công nhận, phần còn thiếu và điểm tham khảo với công thức đã duyệt. Kế thừa xuất PDF qua in và sao chép sang Word/Docs. Chừa MSSV và chữ ký để điền ngoài hệ thống. Ưu tiên thẻ trên điện thoại và bảng khi in.

Không tuyên bố mẫu đã được FPT/UEH/NEU công nhận. Dòng lưu ý nên in trên báo cáo là “workTeam ghi nhận thao tác và thời điểm trên hệ thống. Nội dung ở link ngoài có thể thay đổi. Giảng viên quyết định kết quả đánh giá.”

Việc hiển thị báo cáo chờ thông qua, việc nhóm chốt báo cáo và việc đóng dự án là ba hành động cần phân biệt. Không tự đóng dự án chỉ vì đến hạn hay vừa duyệt xong một bài.
