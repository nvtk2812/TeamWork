import type {
  MemberRole,
  ProjectStatus,
  SampleMember,
  WorkItemStatus,
} from '../types/project.ts';

const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  draft: 'Nháp',
  active: 'Đang thực hiện',
  closed: 'Đã đóng',
};

const MEMBER_ROLE_LABELS: Record<MemberRole, string> = {
  leader: 'Leader',
  reviewer: 'Reviewer',
  member: 'Member',
};

const WORK_STATUS_LABELS: Record<WorkItemStatus, string> = {
  todo: 'Chưa làm',
  in_progress: 'Đang làm',
  submitted: 'Đã nộp',
  revision_needed: 'Cần bổ sung',
  approved: 'Đạt',
};

const VIETNAM_DATE_TIME_FORMATTER = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

export function getProjectStatusLabel(status: ProjectStatus): string {
  return PROJECT_STATUS_LABELS[status];
}

export function getMemberRoleLabel(role: MemberRole): string {
  return MEMBER_ROLE_LABELS[role];
}

export function getWorkItemStatusLabel(status: WorkItemStatus): string {
  return WORK_STATUS_LABELS[status];
}

/**
 * Định dạng mốc thời gian theo múi giờ Việt Nam (UTC+7).
 * Trả về chuỗi gốc nếu dữ liệu không phải ngày giờ hợp lệ để giao diện không bị lỗi.
 */
export function formatVietnamDateTime(isoDateTime: string): string {
  const parsed = new Date(isoDateTime);
  if (Number.isNaN(parsed.getTime())) {
    return isoDateTime;
  }

  return `${VIETNAM_DATE_TIME_FORMATTER.format(parsed)} (UTC+7)`;
}

/**
 * Đổi danh sách mã người thực hiện sang tên hiển thị từ danh sách thành viên.
 */
export function resolveAssigneeNames(
  assigneeIds: readonly string[],
  members: readonly SampleMember[],
): string[] {
  const memberById = new Map<string, string>();
  for (const member of members) {
    memberById.set(member.id, member.displayName);
  }

  const names: string[] = [];
  for (const id of assigneeIds) {
    const displayName = memberById.get(id);
    if (displayName !== undefined) {
      names.push(displayName);
    }
  }

  return names;
}
