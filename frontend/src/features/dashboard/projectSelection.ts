import type {
  GroupedProjectWork,
  MilestoneTaskGroup,
  ProjectStatusFilter,
  ProjectSummary,
  SampleProject,
  SampleTask,
} from '../../types/project.ts';

/**
 * Tìm một dự án mẫu theo mã định danh.
 * Dùng hàm thuần (pure function): không sửa mảng đầu vào và luôn trả về null khi không khớp.
 */
export function selectProjectById(
  projects: readonly SampleProject[],
  projectId: string | null,
): SampleProject | null {
  if (projectId === null) {
    return null;
  }

  const normalizedId = projectId.trim();
  if (normalizedId.length === 0) {
    return null;
  }

  const matched = projects.find((project) => project.id === normalizedId);
  return matched ?? null;
}

/**
 * Lọc danh sách dự án theo trạng thái hiển thị trên Dashboard.
 * Luôn trả về mảng mới để tránh làm thay đổi dữ liệu mẫu gốc.
 */
export function filterProjectsByStatus(
  projects: readonly SampleProject[],
  statusFilter: ProjectStatusFilter,
): SampleProject[] {
  if (statusFilter === 'all') {
    return [...projects];
  }

  return projects.filter((project) => project.status === statusFilter);
}

/**
 * Tổ chức công việc của dự án theo cấu trúc Q18:
 * Project -> [Milestone tùy chọn] -> Task -> [Subtask tùy chọn].
 * Không tự tạo Milestone giả cho Task trực tiếp thuộc dự án.
 */
export function groupTasksForDisplay(project: SampleProject): GroupedProjectWork {
  const sortedMilestones = [...project.milestones].sort(
    (left, right) => left.orderIndex - right.orderIndex,
  );

  const tasksByMilestone = new Map<string, SampleTask[]>();
  for (const milestone of sortedMilestones) {
    tasksByMilestone.set(milestone.id, []);
  }

  const directTasks: SampleTask[] = [];
  for (const task of project.tasks) {
    if (task.milestoneId !== null) {
      const bucket = tasksByMilestone.get(task.milestoneId);
      if (bucket !== undefined) {
        bucket.push(task);
        continue;
      }
    }
    directTasks.push(task);
  }

  const milestoneGroups: MilestoneTaskGroup[] = sortedMilestones.map((milestone) => ({
    milestone,
    tasks: tasksByMilestone.get(milestone.id) ?? [],
  }));

  return {
    milestoneGroups,
    directTasks,
    hasAnyWork: project.milestones.length > 0 || project.tasks.length > 0,
  };
}

/**
 * Tổng hợp số lượng cấu trúc của dự án để hiển thị trên thẻ Dashboard và đầu trang chi tiết.
 * Chỉ đếm cấu trúc (thành viên, mốc, việc, việc con) — không tính công hay điểm (thuộc Phase 3).
 */
export function summarizeProject(project: SampleProject): ProjectSummary {
  let subtaskCount = 0;
  for (const task of project.tasks) {
    subtaskCount += task.subtasks.length;
  }

  return {
    memberCount: project.members.length,
    milestoneCount: project.milestones.length,
    taskCount: project.tasks.length,
    subtaskCount,
    usesMilestones: project.milestones.length > 0,
  };
}
