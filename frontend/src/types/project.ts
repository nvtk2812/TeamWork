/**
 * Kiểu dữ liệu mẫu cho Phase 1 (hiển thị trong bộ nhớ trình duyệt).
 * Đối chiếu: docs/diagrams/ERD.md, docs/diagrams/STATE_MACHINE.md, docs/business/PERMISSIONS.md.
 * Lưu ý: Chưa phải schema cơ sở dữ liệu (chốt từ Phase 4) và chưa chứa trường của câu mở Q19, Q21, Q23–Q25.
 */

export type ProjectStatus = 'draft' | 'active' | 'closed';

export type ProjectStatusFilter = 'all' | ProjectStatus;

export type MemberRole = 'leader' | 'reviewer' | 'member';

export type WorkItemStatus =
  | 'todo'
  | 'in_progress'
  | 'submitted'
  | 'revision_needed'
  | 'approved';

export interface SampleMember {
  readonly id: string;
  readonly displayName: string;
  readonly role: MemberRole;
}

export interface SampleSubtask {
  readonly id: string;
  readonly title: string;
  readonly deliverable: string;
  readonly assigneeIds: readonly string[];
  readonly weightPercent: number;
  readonly dueAt: string;
  readonly status: WorkItemStatus;
}

export interface SampleTask {
  readonly id: string;
  readonly milestoneId: string | null;
  readonly title: string;
  readonly deliverable: string;
  readonly assigneeIds: readonly string[];
  readonly weightPercent: number;
  readonly dueAt: string;
  readonly status: WorkItemStatus;
  readonly subtasks: readonly SampleSubtask[];
}

export interface SampleMilestone {
  readonly id: string;
  readonly title: string;
  readonly weightPercent: number;
  readonly orderIndex: number;
}

export interface SampleProject {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly courseName: string;
  readonly brief: string;
  readonly rubricNote: string | null;
  readonly dueAt: string;
  readonly status: ProjectStatus;
  readonly viewerRoleLabel: MemberRole;
  readonly members: readonly SampleMember[];
  readonly milestones: readonly SampleMilestone[];
  readonly tasks: readonly SampleTask[];
}

export interface MilestoneTaskGroup {
  readonly milestone: SampleMilestone;
  readonly tasks: readonly SampleTask[];
}

export interface GroupedProjectWork {
  readonly milestoneGroups: readonly MilestoneTaskGroup[];
  readonly directTasks: readonly SampleTask[];
  readonly hasAnyWork: boolean;
}

export interface ProjectSummary {
  readonly memberCount: number;
  readonly milestoneCount: number;
  readonly taskCount: number;
  readonly subtaskCount: number;
  readonly usesMilestones: boolean;
}
