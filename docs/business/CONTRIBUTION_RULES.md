# Cách tính đóng góp và điểm tham khảo

[Quy tắc](BUSINESS_RULES.md) · [Ca nghiệm thu](../testing/ACCEPTANCE_TESTS.md) · [Câu hỏi bàn giao](OPEN_QUESTIONS.md)

**Phần đã chốt** — Phân biệt trọng số cam kết ban đầu, tỷ lệ hoàn thành việc gốc, công làm thay và tổng đóng góp được công nhận. Tính trên các phần việc được duyệt. Phần chưa làm không được tự phân bổ cho người còn lại. Tổng tỷ lệ của người thực hiện trong cùng một phần đã chia không vượt 100%.

**Q20B** · Làm chung mặc định chia đều. Hai người có thể chọn 50/50. Sau khi nộp link, chỉ điều chỉnh tỷ lệ khi các bên đồng ý. Làm thay nhận phần việc còn lại, không thay đổi người đã được ghi nhận trước đó.

**Q22A** · Với cam kết gốc lớn hơn 0, điểm tham khảo là `min(10, 10 × phần gốc đã duyệt / cam kết ban đầu)`. Dùng cùng đơn vị cho tử và mẫu. Khi cam kết bằng 0, hiện “Chưa đủ dữ liệu”. Luôn hiển thị công làm thay riêng. Giảng viên quyết định điểm môn học.

**Quy ước đề xuất để tránh cộng trùng**

- Mỗi cấp dùng tỷ lệ tương đối trong cấp cha. Tổng trọng số của các phần cùng cấp bằng 100% khi chốt. Khi chưa có Milestone, bỏ thừa số Milestone. Trọng số công sức và hệ số điểm môn học là hai dữ liệu khác nhau.
- Trọng số quy về dự án = trọng số Milestone × tỷ lệ Task trong Milestone × tỷ lệ Subtask trong Task. Ví dụ 20% × 60% × 50% = 6% dự án. Hai người cùng làm và chia đều thì mỗi người nhận 3 điểm phần trăm dự án.
- Cộng từ phần việc nhỏ nhất. Task có Subtask chỉ hiển thị tổng con. Không cộng lần nữa ở Task cha. Giữ độ chính xác khi tính, chỉ làm tròn khi hiển thị.
- Khi đổi kế hoạch, lưu riêng phần đã được công nhận và phần còn lại. Nếu phải thay đổi công đã duyệt, cần một quyết định có lý do và dấu vết. Việc chuyển người phụ trách không tạo thêm khối lượng.
- Không biến 75% khối lượng đã được công nhận thành 100% chỉ vì đã đến hạn nộp. Báo cáo còn 25% chưa được công nhận.

## Ví dụ A · Chia đôi phần còn lại

Backend chiếm 30% dự án, B đã được duyệt 40% của Backend. B nhận 30% × 40% = **12 điểm phần trăm dự án**. A và C chia đều 60% còn lại. Khi cả hai hoàn thành và được duyệt, mỗi người nhận thêm 9 điểm phần trăm. Kiểm tra 12 + 9 + 9 = 30. Nếu A và C chưa nộp, mới ghi nhận 12.

## Ví dụ B · B tự rời, Leader phân lại

| Phần việc | Trọng số toàn dự án | Người được ghi nhận khi hoàn tất |
|---|---:|---|
| Frontend | 30% | A |
| Backend đã duyệt trước khi rời | 12% | B |
| API mới, thay một phần Backend | 10% | A |
| Kiểm thử mới, thay phần Backend còn lại | 8% | C |
| Database | 20% | C |
| Tài liệu | 20% | D |

Sau khi tất cả được duyệt, A = 40%, B = 12%, C = 28%, D = 20%. Để giữ đúng HO-08, khi tạo 2 việc thay thế (10% + 8%), phải đóng băng trọng số hiệu lực của Task Backend gốc từ `30%` xuống đúng `12%` đã duyệt (chỉ giữ `30%` trong Snapshot gốc) để tổng trọng số hiệu lực các Task cùng cấp luôn bằng `100%` (`30 + 12 + 10 + 8 + 20 + 20`), không cộng thêm Task Backend cũ 30% và không cộng 18% cho Leader khi vừa nhận lại công việc.

## Ví dụ C · Điểm theo cam kết gốc

Giả sử bốn người mỗi người cam kết 25%. Xét phần công của A và B.

- Trường hợp 1 · A làm đủ `25/25` phần gốc và làm thay `15` điểm phần trăm cho B. B hoàn thành `10/25` (`40%` cam kết). Điểm tham khảo lần lượt là **A 10, B 4, C 10, D 10**, đồng thời hiển thị riêng **`+15%` công làm thay** của A để không bỏ sót công sức vượt mức.
- Trường hợp 2 · A chỉ làm `15/25` phần gốc và làm thay `10` điểm phần trăm. Theo 22A, điểm tham khảo phần gốc của A là **`6/10`** và hiển thị riêng **`+10%` công làm thay** để giảng viên tự đánh giá tổng thể. Khi cam kết ban đầu bằng `0`, hiển thị **“Chưa đủ dữ liệu”**, không tự quy điểm `0` hoặc `10`.

## Kiểm tra trước khi cộng công

- HO-08 kiểm tổng trọng số và chặn cộng trùng giữa cha và con.
- HO-09 kiểm ba kết quả trước và sau duyệt trong ví dụ A.
- HO-10 cần kiểm cả quyền, thông báo và lịch sử khi thành viên rời. Ví dụ B chỉ chứng minh phần số học.
- HO-20 kiểm tách công làm thay và trường hợp không có cam kết gốc.
