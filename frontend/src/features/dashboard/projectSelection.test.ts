import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import type { SampleProject } from '../../types/project.ts';
import {
  filterProjectsByStatus,
  groupTasksForDisplay,
  selectProjectById,
  summarizeProject,
} from './projectSelection.ts';

const fixtureWithMilestones: SampleProject = {
  id: 'proj-alpha',
  code: 'WT-001',
  title: 'Hệ thống ghi nhận công việc nhóm EXE101',
  courseName: 'EXE101',
  brief: 'Xây dựng ứng dụng web hỗ trợ sinh viên phân công và đối chiếu đóng góp.',
  rubricNote: 'Đánh giá theo tiến độ từng mốc và mức độ hoàn thành cá nhân.',
  dueAt: '2026-04-20T23:59:00+07:00',
  status: 'active',
  viewerRoleLabel: 'leader',
  members: [
    { id: 'm1', displayName: 'Minh Khôi', role: 'leader' },
    { id: 'm2', displayName: 'Ngọc Hân', role: 'reviewer' },
    { id: 'm3', displayName: 'Gia Bảo', role: 'member' },
  ],
  milestones: [
    { id: 'ms-2', title: 'Mốc 2 · Kiểm thử', weightPercent: 40, orderIndex: 2 },
    { id: 'ms-1', title: 'Mốc 1 · Thiết kế', weightPercent: 60, orderIndex: 1 },
  ],
  tasks: [
    {
      id: 't-1',
      milestoneId: 'ms-1',
      title: 'Phác thảo giao diện Dashboard',
      deliverable: 'Liên kết bản dựng giao diện',
      assigneeIds: ['m1'],
      weightPercent: 50,
      dueAt: '2026-04-05T23:59:00+07:00',
      status: 'approved',
      subtasks: [
        {
          id: 'st-1',
          title: 'Bố cục di động 320px',
          deliverable: 'Ảnh chụp màn hình di động',
          assigneeIds: ['m1'],
          weightPercent: 60,
          dueAt: '2026-04-03T23:59:00+07:00',
          status: 'approved',
        },
        {
          id: 'st-2',
          title: 'Bố cục máy tính',
          deliverable: 'Ảnh chụp màn hình desktop',
          assigneeIds: ['m1', 'm3'],
          weightPercent: 40,
          dueAt: '2026-04-05T23:59:00+07:00',
          status: 'in_progress',
        },
      ],
    },
    {
      id: 't-2',
      milestoneId: 'ms-2',
      title: 'Viết kịch bản nghiệm thu',
      deliverable: 'Tài liệu ca kiểm thử',
      assigneeIds: ['m2'],
      weightPercent: 100,
      dueAt: '2026-04-18T23:59:00+07:00',
      status: 'todo',
      subtasks: [],
    },
  ],
};

const fixtureWithoutMilestones: SampleProject = {
  id: 'proj-beta',
  code: 'WT-002',
  title: 'Bài tập thực hành cơ sở dữ liệu tuần 4',
  courseName: 'DBI202',
  brief: 'Thiết kế lược đồ quan hệ và viết 10 câu truy vấn chuẩn hóa.',
  rubricNote: null,
  dueAt: '2026-04-12T23:59:00+07:00',
  status: 'draft',
  viewerRoleLabel: 'member',
  members: [
    { id: 'b1', displayName: 'Thanh Trúc', role: 'leader' },
    { id: 'b2', displayName: 'Quốc Anh', role: 'reviewer' },
  ],
  milestones: [],
  tasks: [
    {
      id: 'bt-1',
      milestoneId: null,
      title: 'Vẽ sơ đồ ERD chuẩn 3NF',
      deliverable: 'Liên kết sơ đồ ERD',
      assigneeIds: ['b1'],
      weightPercent: 50,
      dueAt: '2026-04-10T23:59:00+07:00',
      status: 'in_progress',
      subtasks: [],
    },
    {
      id: 'bt-2',
      milestoneId: null,
      title: 'Viết bộ truy vấn kiểm chứng',
      deliverable: 'Liên kết tệp SQL',
      assigneeIds: ['b2'],
      weightPercent: 50,
      dueAt: '2026-04-11T23:59:00+07:00',
      status: 'todo',
      subtasks: [],
    },
  ],
};

const fixtureEmptyWork: SampleProject = {
  id: 'proj-empty',
  code: 'WT-003',
  title: 'Đồ án mới khởi tạo chưa chia việc',
  courseName: 'SWP391',
  brief: 'Nhóm vừa lập phòng nháp, chưa thêm mốc hay công việc nào.',
  rubricNote: null,
  dueAt: '2026-05-01T23:59:00+07:00',
  status: 'closed',
  viewerRoleLabel: 'reviewer',
  members: [
    { id: 'e1', displayName: 'Khánh Linh', role: 'leader' },
    { id: 'e2', displayName: 'Hoàng Nam', role: 'reviewer' },
  ],
  milestones: [],
  tasks: [],
};

const sampleList: readonly SampleProject[] = [
  fixtureWithMilestones,
  fixtureWithoutMilestones,
  fixtureEmptyWork,
];

describe('selectProjectById', () => {
  it('trả về đúng dự án khớp mã định danh', () => {
    const selected = selectProjectById(sampleList, 'proj-beta');
    assert.ok(selected !== null);
    assert.equal(selected.id, 'proj-beta');
    assert.equal(selected.code, 'WT-002');
  });

  it('trả về null khi mã dự án không tồn tại', () => {
    const selected = selectProjectById(sampleList, 'khong-ton-tai');
    assert.equal(selected, null);
  });

  it('trả về null khi mã dự án rỗng, toàn khoảng trắng, null hoặc danh sách rỗng', () => {
    assert.equal(selectProjectById(sampleList, ''), null);
    assert.equal(selectProjectById(sampleList, '   '), null);
    assert.equal(selectProjectById(sampleList, null), null);
    assert.equal(selectProjectById([], 'proj-alpha'), null);
  });
});

describe('filterProjectsByStatus', () => {
  it('giữ nguyên toàn bộ danh sách khi lọc theo all mà không làm đột biến mảng gốc', () => {
    const result = filterProjectsByStatus(sampleList, 'all');
    assert.equal(result.length, 3);
    assert.deepEqual(
      result.map((item) => item.id),
      ['proj-alpha', 'proj-beta', 'proj-empty'],
    );
    assert.notEqual(result, sampleList);
  });

  it('lọc đúng từng trạng thái draft, active và closed', () => {
    assert.deepEqual(
      filterProjectsByStatus(sampleList, 'active').map((item) => item.id),
      ['proj-alpha'],
    );
    assert.deepEqual(
      filterProjectsByStatus(sampleList, 'draft').map((item) => item.id),
      ['proj-beta'],
    );
    assert.deepEqual(
      filterProjectsByStatus(sampleList, 'closed').map((item) => item.id),
      ['proj-empty'],
    );
  });

  it('trả về mảng rỗng khi danh sách trống hoặc không có dự án nào khớp trạng thái', () => {
    assert.deepEqual(filterProjectsByStatus([], 'active'), []);
    assert.deepEqual(
      filterProjectsByStatus([fixtureWithMilestones], 'closed'),
      [],
    );
  });
});

describe('groupTasksForDisplay', () => {
  it('nhóm công việc theo Milestone và sắp xếp Milestone theo orderIndex tăng dần', () => {
    const grouped = groupTasksForDisplay(fixtureWithMilestones);

    assert.equal(grouped.hasAnyWork, true);
    assert.equal(grouped.directTasks.length, 0);
    assert.equal(grouped.milestoneGroups.length, 2);
    assert.equal(grouped.milestoneGroups[0]?.milestone.id, 'ms-1');
    assert.deepEqual(
      grouped.milestoneGroups[0]?.tasks.map((task) => task.id),
      ['t-1'],
    );
    assert.equal(grouped.milestoneGroups[1]?.milestone.id, 'ms-2');
    assert.deepEqual(
      grouped.milestoneGroups[1]?.tasks.map((task) => task.id),
      ['t-2'],
    );
  });

  it('giữ Task thuộc trực tiếp dự án mà không tạo Milestone giả khi không dùng Milestone (Q18)', () => {
    const grouped = groupTasksForDisplay(fixtureWithoutMilestones);

    assert.equal(grouped.hasAnyWork, true);
    assert.equal(grouped.milestoneGroups.length, 0);
    assert.deepEqual(
      grouped.directTasks.map((task) => task.id),
      ['bt-1', 'bt-2'],
    );
  });

  it('xử lý dự án có hỗn hợp Task gắn Milestone, Task trực tiếp và Task có milestoneId không khớp', () => {
    const mixedProject: SampleProject = {
      ...fixtureWithMilestones,
      tasks: [
        ...fixtureWithMilestones.tasks,
        {
          id: 't-direct',
          milestoneId: null,
          title: 'Rà soát báo cáo chung',
          deliverable: 'Liên kết bản nháp',
          assigneeIds: ['m3'],
          weightPercent: 0,
          dueAt: '2026-04-19T23:59:00+07:00',
          status: 'todo',
          subtasks: [],
        },
        {
          id: 't-orphan',
          milestoneId: 'ms-khong-ton-tai',
          title: 'Việc có mã mốc cũ không khớp',
          deliverable: 'Liên kết đối chiếu',
          assigneeIds: ['m2'],
          weightPercent: 0,
          dueAt: '2026-04-19T23:59:00+07:00',
          status: 'todo',
          subtasks: [],
        },
      ],
    };

    const grouped = groupTasksForDisplay(mixedProject);

    assert.equal(grouped.hasAnyWork, true);
    assert.equal(grouped.milestoneGroups.length, 2);
    assert.deepEqual(
      grouped.directTasks.map((task) => task.id),
      ['t-direct', 't-orphan'],
    );
  });

  it('trả về trạng thái chưa có việc cho dự án trống', () => {
    const grouped = groupTasksForDisplay(fixtureEmptyWork);

    assert.equal(grouped.hasAnyWork, false);
    assert.equal(grouped.milestoneGroups.length, 0);
    assert.equal(grouped.directTasks.length, 0);
  });
});

describe('summarizeProject', () => {
  it('đếm chính xác thành viên, mốc, công việc và việc con của dự án đầy đủ', () => {
    assert.deepEqual(summarizeProject(fixtureWithMilestones), {
      memberCount: 3,
      milestoneCount: 2,
      taskCount: 2,
      subtaskCount: 2,
      usesMilestones: true,
    });
  });

  it('đánh dấu usesMilestones là false với dự án bài tập nhỏ không có Milestone', () => {
    assert.deepEqual(summarizeProject(fixtureWithoutMilestones), {
      memberCount: 2,
      milestoneCount: 0,
      taskCount: 2,
      subtaskCount: 0,
      usesMilestones: false,
    });
  });

  it('trả về các bộ đếm công việc bằng 0 cho dự án chưa có việc nào', () => {
    assert.deepEqual(summarizeProject(fixtureEmptyWork), {
      memberCount: 2,
      milestoneCount: 0,
      taskCount: 0,
      subtaskCount: 0,
      usesMilestones: false,
    });
  });
});
