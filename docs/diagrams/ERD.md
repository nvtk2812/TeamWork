# Sơ đồ quan hệ dữ liệu

[Tra cứu](../README.md) · [Từ điển dữ liệu](../technical/DATA_DICTIONARY.md) · [Quy tắc](../business/BUSINESS_RULES.md)

**Mô hình khái niệm đề xuất.** Các hình chia theo nghiệp vụ. Một tên xuất hiện ở hai hình vẫn chỉ cùng một thực thể. Sơ đồ chưa quyết định bảng, khóa ngoại hay hệ quản trị dữ liệu.

## Phòng, quyền và biểu quyết

```mermaid
erDiagram
    PROJECTS ||--o{ MEMBERS : includes
    MEMBERS ||--o{ INVITE_TOKENS : receives
    MEMBERS ||--o{ MEMBER_SESSIONS : uses
    PROJECTS ||--o{ PLAN_SNAPSHOTS : preserves
    PROJECTS ||--o{ VOTES : holds
    VOTES ||--o{ VOTE_BALLOTS : contains
    MEMBERS ||--o{ VOTE_BALLOTS : casts
    PROJECTS ||--o{ ACTIVITY_LOGS : records
    PROJECTS ||--o| CLOSURE_REPORTS : captures
```

BR-ROOM-001 kiểm điều kiện 2–8 người khi tạo phòng. ERD còn biểu diễn giai đoạn nháp và những người đã rời. Một thành viên có tối đa một phiếu trong mỗi cuộc biểu quyết. Việc lưu các phiên bản sau bản gốc chờ Q25. Hình chỉ mô tả lần đóng hiện tại, Q21 chưa chốt mở lại.

## Công việc, phân bổ và xét duyệt

```mermaid
erDiagram
    PROJECTS ||--o{ MILESTONES : groups
    PROJECTS ||--o{ TASKS : owns
    MILESTONES |o--o{ TASKS : optionally_groups
    TASKS ||--o{ SUBTASKS : splits
    TASKS ||--o{ TASK_DEPENDENCIES : depends
    TASKS ||--o{ TASK_DEPENDENCIES : prerequisite
    TASKS |o--o{ WORK_ALLOCATIONS : direct
    SUBTASKS |o--o{ WORK_ALLOCATIONS : detail
    MEMBERS ||--o{ WORK_ALLOCATIONS : contributes
    WORK_ALLOCATIONS ||--o{ SUBMISSIONS : supplies
    SUBMISSIONS ||--o{ REVIEWS : receives
    SUBMISSIONS |o--o| VOTES : triggers_review_vote
    PROJECTS ||--o{ HANDOVERS : traces
```

- **Q18** · Một Task luôn thuộc một Project. Phía Milestone là `|o`, nghĩa là mỗi Task gắn với 0 hoặc 1 Milestone trong cùng dự án. Không cần tạo mốc giả.
- **HO-08** · Mỗi phần phân bổ thuộc đúng một trong hai loại đầu việc. Chọn Task chưa chia nhỏ **hoặc** một Subtask. Hai đường tùy chọn không cho phép chọn cả hai hay bỏ trống cả hai.
- **Q20B** · Một phần việc có thể có nhiều người. Liên hệ giữa phần phân bổ và lần nộp là đề xuất để truy vết. Cách biểu diễn một link chung cho nhiều người cần được xác nhận trước khi chốt schema.
- **Q14** · Quan hệ giữa lần nộp và cuộc biểu quyết chỉ mô tả lần mở tự động cho việc đổi người duyệt. Các phiếu chốt kế hoạch, đổi Leader hoặc đóng dự án không cần liên hệ với bài nộp. Kiểm [HO-13](../testing/ACCEPTANCE_TESTS.md#ho-13).
- **HO-10** · Mỗi sự kiện bàn giao cần nối được phần gốc, phần giữ lại và các việc thay thế. Cách chia lại sau khi rời chờ Q19.
