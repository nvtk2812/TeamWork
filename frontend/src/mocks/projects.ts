import type { SampleProject } from '../types/project.ts';

/**
 * Dữ liệu mẫu trong bộ nhớ cho Phase 1.
 * Người học có thể sửa trực tiếp tiêu đề dự án hoặc thêm đầu việc ở tệp này để quan sát giao diện cập nhật.
 * Gồm 4 tình huống thực tế và ca biên:
 * 1. Dự án đầy đủ có Milestone -> Task -> Subtask (có việc làm chung 2 người).
 * 2. Bài tập nhỏ không có Milestone (Task trực tiếp thuộc Project theo Q18).
 * 3. Dự án đã đóng có tên rất dài, chuỗi không khoảng trắng và thẻ HTML văn bản thuần (kiểm tra tràn 320px & XSS).
 * 4. Dự án nháp mới khởi tạo chưa có công việc nào (kiểm tra trạng thái trống của phần việc).
 */
export const SAMPLE_PROJECTS: readonly SampleProject[] = [
  {
    id: 'wt-exe101-mvp',
    code: 'WT-EXE101',
    title: 'Nền tảng quản lý bài tập nhóm workTeam (MVP v1)',
    courseName: 'EXE101 · Khởi nghiệp trải nghiệm',
    brief:
      'Xây dựng bản thử nghiệm web giúp nhóm sinh viên 2–8 người phân công thủ công, nộp bài qua liên kết HTTPS, theo dõi các lần sửa và xuất lịch sử đối chiếu cho giảng viên với chi phí phát sinh 0 đồng.',
    rubricNote:
      'Tiêu chí đối chiếu thủ công: đúng phạm vi MVP không AI, rõ cấu trúc mốc/việc, dùng tốt trên điện thoại 320 px và máy tính.',
    dueAt: '2026-04-28T23:59:00+07:00',
    status: 'active',
    viewerRoleLabel: 'leader',
    members: [
      { id: 'm-khoi', displayName: 'Minh Khôi', role: 'leader' },
      { id: 'm-han', displayName: 'Ngọc Hân', role: 'reviewer' },
      { id: 'm-bao', displayName: 'Gia Bảo', role: 'member' },
      { id: 'm-vy', displayName: 'Thảo Vy', role: 'member' },
    ],
    milestones: [
      {
        id: 'ms-design',
        title: 'Mốc 1 · Thiết kế giao diện & cấu trúc dữ liệu mẫu',
        weightPercent: 45,
        orderIndex: 1,
      },
      {
        id: 'ms-verify',
        title: 'Mốc 2 · Kiểm thử luồng phân công & đối chiếu',
        weightPercent: 55,
        orderIndex: 2,
      },
    ],
    tasks: [
      {
        id: 'task-dashboard',
        milestoneId: 'ms-design',
        title: 'Dựng màn hình Dự án của tôi và trang Chi tiết dự án',
        deliverable: 'Liên kết bản dựng giao diện kiểm thử ở 320 px và desktop',
        assigneeIds: ['m-khoi', 'm-bao'],
        weightPercent: 60,
        dueAt: '2026-04-10T23:59:00+07:00',
        status: 'in_progress',
        subtasks: [
          {
            id: 'sub-mobile',
            title: 'Hoàn thiện bố cục di động 320 px và điều hướng bàn phím',
            deliverable: 'Liên kết chụp kiểm chứng 320 px không tràn ngang',
            assigneeIds: ['m-khoi'],
            weightPercent: 50,
            dueAt: '2026-04-08T23:59:00+07:00',
            status: 'approved',
          },
          {
            id: 'sub-empty',
            title: 'Chuẩn hóa bộ dữ liệu mẫu và trạng thái danh sách trống',
            deliverable: 'Liên kết mã nguồn dữ liệu mẫu kèm ca kiểm thử đơn vị',
            assigneeIds: ['m-khoi', 'm-bao'],
            weightPercent: 50,
            dueAt: '2026-04-10T23:59:00+07:00',
            status: 'submitted',
          },
        ],
      },
      {
        id: 'task-review-spec',
        milestoneId: 'ms-design',
        title: 'Rà soát câu chữ tiếng Việt khớp sổ quy tắc BR và nhãn trạng thái',
        deliverable: 'Liên kết bảng đối chiếu thuật ngữ giao diện',
        assigneeIds: ['m-han'],
        weightPercent: 40,
        dueAt: '2026-04-12T23:59:00+07:00',
        status: 'approved',
        subtasks: [],
      },
      {
        id: 'task-test-cases',
        milestoneId: 'ms-verify',
        title: 'Chạy kịch bản kiểm thử các ca biên trên hai kích thước màn hình',
        deliverable: 'Liên kết biên bản kiểm thử có ảnh chụp ẩn thông tin riêng',
        assigneeIds: ['m-vy'],
        weightPercent: 100,
        dueAt: '2026-04-24T23:59:00+07:00',
        status: 'todo',
        subtasks: [],
      },
    ],
  },
  {
    id: 'wt-dbi202-lab',
    code: 'WT-DBI202',
    title: 'Thiết kế cơ sở dữ liệu quản lý thư viện sinh viên',
    courseName: 'DBI202 · Hệ quản trị CSDL',
    brief:
      'Bài tập nhóm ngắn trong 1 tuần: mô hình hóa thực thể, chuẩn hóa về dạng chuẩn 3NF và viết tập truy vấn báo cáo sách mượn quá hạn. Không cần chia Milestone vì khối lượng gọn.',
    rubricNote: null,
    dueAt: '2026-04-14T23:59:00+07:00',
    status: 'draft',
    viewerRoleLabel: 'member',
    members: [
      { id: 'd-truc', displayName: 'Thanh Trúc', role: 'leader' },
      { id: 'd-anh', displayName: 'Quốc Anh', role: 'reviewer' },
      { id: 'd-huy', displayName: 'Đức Huy', role: 'member' },
    ],
    milestones: [],
    tasks: [
      {
        id: 'db-erd',
        milestoneId: null,
        title: 'Vẽ sơ đồ ERD chuẩn hóa 3NF cho nghiệp vụ mượn trả sách',
        deliverable: 'Liên kết tệp sơ đồ ERD',
        assigneeIds: ['d-truc'],
        weightPercent: 35,
        dueAt: '2026-04-10T23:59:00+07:00',
        status: 'in_progress',
        subtasks: [],
      },
      {
        id: 'db-script',
        milestoneId: null,
        title: 'Viết mã tạo bảng và bộ dữ liệu mẫu có ràng buộc khóa ngoại',
        deliverable: 'Liên kết tệp SQL khởi tạo',
        assigneeIds: ['d-huy'],
        weightPercent: 40,
        dueAt: '2026-04-12T23:59:00+07:00',
        status: 'todo',
        subtasks: [],
      },
      {
        id: 'db-queries',
        milestoneId: null,
        title: 'Kiểm chứng 10 truy vấn thống kê và đối chiếu kết quả mẫu',
        deliverable: 'Liên kết tài liệu truy vấn kèm kết quả chạy',
        assigneeIds: ['d-anh'],
        weightPercent: 25,
        dueAt: '2026-04-13T23:59:00+07:00',
        status: 'todo',
        subtasks: [],
      },
    ],
  },
  {
    id: 'wt-edge-long-closed',
    code: 'WT-EDGE-320',
    title:
      'Báo cáo tổng kết học phần phân tích hệ thống quản lý tiến độ nhóm thực hành chuyên sâu với mã tra cứu rất dài WORKTEAM_BOUNDARY_OVERFLOW_CHECK_320PX_20261231',
    courseName: 'SWP391 · Kiểm thử biên & lưu trữ',
    brief:
      'Dự án mẫu đã đóng nhằm kiểm tra bố cục với chuỗi dài không khoảng trắng và nội dung chứa ký tự HTML nguyên bản như <script>alert("xss")</script> hoặc <b>in đậm</b> phải luôn hiển thị thành chữ thuần.',
    rubricNote:
      'Kiểm tra riêng ở màn hình rộng 320 px: không tràn ngang, không thực thi mã HTML, giữ nguyên trạng thái chỉ xem sau khi đóng.',
    dueAt: '2026-03-15T23:59:00+07:00',
    status: 'closed',
    viewerRoleLabel: 'reviewer',
    members: [
      {
        id: 'e-khang',
        displayName: 'Nguyễn Trần Hoàng Phương Minh Khang (Trưởng nhóm)',
        role: 'leader',
      },
      {
        id: 'e-lan',
        displayName: 'Lê Ngọc Phương Anh',
        role: 'reviewer',
      },
      {
        id: 'e-tuan',
        displayName: 'Phạm Anh Tuấn',
        role: 'member',
      },
    ],
    milestones: [
      {
        id: 'ms-edge-final',
        title:
          'Mốc tổng hợp hồ sơ bàn giao cuối kỳ cho mã lớp SE1902_KY_HE_2026_KIEM_THU_BIEN',
        weightPercent: 100,
        orderIndex: 1,
      },
    ],
    tasks: [
      {
        id: 'task-edge-wrap',
        milestoneId: 'ms-edge-final',
        title:
          'KiemTraXuongDongChuoiKhongCoKhoangTrang_WorkTeamPhase1_0123456789_ABCDEFGHIJKLMN',
        deliverable:
          'Văn bản chứa <img src=x onerror=alert(1)> phải hiện đúng nguyên văn dạng chữ thuần',
        assigneeIds: ['e-khang', 'e-tuan'],
        weightPercent: 100,
        dueAt: '2026-03-14T23:59:00+07:00',
        status: 'approved',
        subtasks: [],
      },
    ],
  },
  {
    id: 'wt-empty-work',
    code: 'WT-EMPTY-01',
    title: 'Lập kế hoạch ứng dụng theo dõi lịch ôn thi nhóm',
    courseName: 'PRM392 · Nháp đầu kỳ',
    brief:
      'Phòng nháp mẫu vừa tạo với hai thành viên ban đầu để kiểm chứng giao diện khi dự án chưa có mốc hay đầu việc nào được thêm vào.',
    rubricNote: null,
    dueAt: '2026-05-18T23:59:00+07:00',
    status: 'draft',
    viewerRoleLabel: 'leader',
    members: [
      { id: 'n-linh', displayName: 'Khánh Linh', role: 'leader' },
      { id: 'n-nam', displayName: 'Hoàng Nam', role: 'reviewer' },
    ],
    milestones: [],
    tasks: [],
  },
];
