# workTeam · Frontend (MVP v1 — Phase 1)

Khung giao diện web cho **workTeam** xây dựng bằng **React**, **TypeScript strict**, **Vite**, **CSS thuần** và **npm**.

> **Phạm vi Phase 1:** Màn hình **“Dự án của tôi”** và **Chi tiết dự án** chạy hoàn toàn bằng dữ liệu mẫu trong bộ nhớ trình duyệt (tải lại trang sẽ khôi phục về ban đầu). Chưa có backend, cơ sở dữ liệu, xác thực, phân quyền máy chủ hay tính công/điểm thật. Không dùng AI, chat hoặc dịch vụ ngoài.

## 1. Yêu cầu môi trường
- **Môi trường đã kiểm chứng:** `Node.js 26.5.0` và `npm 12.2.3`.
- Chỉ dùng duy nhất `npm` với tệp khóa `frontend/package-lock.json` (một số gói trong lockfile như `eslint`, `hashery`, `hookified` và `npm 12.2.3` yêu cầu phiên bản Node cao hơn `22.12`, nên không khẳng định chạy được trên `Node 22.12`).

## 2. Lệnh chạy từ thư mục `frontend/`

```bash
# Cài đặt đúng theo lockfile
npm ci

# Chạy máy chủ phát triển cục bộ
npm run dev

# Kiểm tra quy tắc mã nguồn (ESLint)
npm run lint

# Kiểm tra kiểu dữ liệu TypeScript strict
npm run typecheck

# Chạy kiểm thử đơn vị bằng node --test
npm test

# Biên dịch kiểm tra và đóng gói bản dựng production
npm run build

# Xem trước bản dựng production (dist/)
npm run preview
```

## 3. Cấu trúc mã nguồn

```text
frontend/
├── index.html                           # Trang HTML gốc (lang="vi", viewport chuẩn)
├── eslint.config.js                     # Cấu hình ESLint 10 flat config
├── tsconfig*.json                       # Cấu hình TypeScript strict (tách app và node/test)
├── vite.config.ts                       # Cấu hình Vite + @vitejs/plugin-react
└── src/
    ├── main.tsx                         # Điểm khởi chạy React StrictMode
    ├── styles/tokens.css                # Biến màu, kiểu chữ, bóng phân lớp, bo góc, tiêu điểm
    ├── types/project.ts                 # Kiểu dữ liệu mẫu strict (Project, Milestone, Task, Subtask)
    ├── mocks/projects.ts                # 4 dự án mẫu trong bộ nhớ (đầy đủ mốc, không mốc, tên dài/HTML, trống việc)
    ├── shared/formatters.ts             # Định dạng giờ UTC+7, nhãn trạng thái/vai trò, ánh xạ người thực hiện
    ├── app/
    │   ├── App.tsx                      # Khung chung, điều hướng Dashboard <-> Chi tiết, quản lý focus bàn phím
    │   └── app.css                      # Bố cục tổng thể, header, banner dữ liệu mẫu, nút và nhãn dùng chung
    └── features/
        ├── dashboard/
        │   ├── projectSelection.ts      # Hàm thuần: chọn dự án theo mã, lọc trạng thái, gom Milestone/Task, tóm tắt
        │   ├── projectSelection.test.ts # Unit test bằng node --test
        │   ├── ProjectDashboard.tsx     # Màn hình "Dự án của tôi", bộ lọc trạng thái và chế độ thử danh sách trống
        │   └── ProjectDashboard.css     # Kiểu trình bày Dashboard (320px -> desktop)
        └── planning/
            ├── ProjectDetail.tsx        # Màn hình chi tiết dự án, thành viên và cây công việc
            └── ProjectDetail.css        # Kiểu trình bày chi tiết dự án (320px -> desktop)
```

## 4. Ghi chú học tập & tái hiện nhanh
- **Sửa dữ liệu mẫu ở đâu?** Mở `src/mocks/projects.ts` và đổi trường `title` của một dự án trong mảng `SAMPLE_PROJECTS`, sau đó lưu tệp khi đang chạy `npm run dev` để xem giao diện cập nhật ngay.
- **Vì sao đổi lựa chọn làm giao diện cập nhật?** Khi bấm nút **Xem chi tiết dự án**, `ProjectDashboard` gọi `onSelectProject(project.id)` để cập nhật state `selectedProjectId` trong `src/app/App.tsx`. React render lại `App`, gọi hàm thuần `selectProjectById(activeProjects, selectedProjectId)` và chuyển từ `ProjectDashboard` sang `ProjectDetail`.
- **Kiểm tra trạng thái trống:** Nhấn nút **Thử trạng thái trống** trên màn hình Dashboard, sau đó nhấn **Khôi phục danh sách mẫu** để trở lại.
- **Điều hướng bàn phím:** Dùng `Tab` / `Shift + Tab` để di chuyển qua liên kết bỏ qua đầu trang, bộ lọc và nút mở dự án; nhấn `Enter` để mở chi tiết; nhấn `Esc` hoặc nút **Quay lại Dự án của tôi** để trở về đúng vị trí nút dự án vừa chọn.
