import { useEffect, useRef } from 'react';

import type {
  ProjectStatus,
  ProjectStatusFilter,
  SampleProject,
} from '../../types/project.ts';
import {
  formatVietnamDateTime,
  getMemberRoleLabel,
  getProjectStatusLabel,
} from '../../shared/formatters.ts';
import {
  filterProjectsByStatus,
  summarizeProject,
} from './projectSelection.ts';
import './ProjectDashboard.css';

interface ProjectDashboardProps {
  readonly projects: readonly SampleProject[];
  readonly isEmptyPreview: boolean;
  readonly statusFilter: ProjectStatusFilter;
  readonly onChangeStatusFilter: (nextFilter: ProjectStatusFilter) => void;
  readonly onToggleEmptyPreview: () => void;
  readonly onSelectProject: (projectId: string) => void;
}

const FILTER_OPTIONS: readonly {
  readonly value: ProjectStatusFilter;
  readonly label: string;
}[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'active', label: 'Đang thực hiện' },
  { value: 'draft', label: 'Nháp' },
  { value: 'closed', label: 'Đã đóng' },
];

function countByStatus(
  projects: readonly SampleProject[],
  status: ProjectStatus,
): number {
  let count = 0;
  for (const project of projects) {
    if (project.status === status) {
      count += 1;
    }
  }
  return count;
}

function formatWorkStructureLabel(project: SampleProject): string {
  const summary = summarizeProject(project);
  if (summary.milestoneCount === 0 && summary.taskCount === 0) {
    return 'Chưa có công việc';
  }

  if (summary.usesMilestones) {
    const subtaskSuffix =
      summary.subtaskCount > 0 ? ` · ${summary.subtaskCount} việc con` : '';
    return `${summary.milestoneCount} mốc · ${summary.taskCount} việc${subtaskSuffix}`;
  }

  const subtaskSuffix =
    summary.subtaskCount > 0 ? ` · ${summary.subtaskCount} việc con` : '';
  return `${summary.taskCount} việc trực tiếp (không mốc)${subtaskSuffix}`;
}

export function ProjectDashboard({
  projects,
  isEmptyPreview,
  statusFilter,
  onChangeStatusFilter,
  onToggleEmptyPreview,
  onSelectProject,
}: ProjectDashboardProps) {
  const emptyToggleButtonRef = useRef<HTMLButtonElement>(null);
  const shouldFocusEmptyToggleRef = useRef(false);

  const activeCount = countByStatus(projects, 'active');
  const draftCount = countByStatus(projects, 'draft');
  const closedCount = countByStatus(projects, 'closed');
  const visibleProjects = filterProjectsByStatus(projects, statusFilter);

  // Giữ tiêu điểm trên nút chuyển trạng thái phía trên khi khối trống vừa biến mất
  useEffect(() => {
    if (isEmptyPreview || !shouldFocusEmptyToggleRef.current) {
      return;
    }

    shouldFocusEmptyToggleRef.current = false;
    emptyToggleButtonRef.current?.focus();
  }, [isEmptyPreview]);

  const handleRestoreFromEmptyState = () => {
    shouldFocusEmptyToggleRef.current = true;
    onToggleEmptyPreview();
  };

  const countForFilter = (filterValue: ProjectStatusFilter): number => {
    switch (filterValue) {
      case 'all':
        return projects.length;
      case 'active':
        return activeCount;
      case 'draft':
        return draftCount;
      case 'closed':
        return closedCount;
    }
  };

  return (
    <div className="dashboard">
      <section className="dashboard-hero" aria-labelledby="dashboard-heading">
        <div className="dashboard-hero-head">
          <p className="dashboard-eyebrow">Dashboard cục bộ · Phase 1</p>
          <h1 id="dashboard-heading" className="dashboard-title">
            Dự án của tôi
          </h1>
          <p className="dashboard-subtitle">
            Danh sách các phòng bài tập nhóm mẫu lưu tạm trong bộ nhớ trình
            duyệt. Chọn một dự án để xem cấu trúc mốc, đầu việc và thành viên.
          </p>
        </div>

        <dl className="dashboard-metrics" aria-label="Tóm tắt danh sách mẫu">
          <div className="metric-tile">
            <dt className="metric-label">Tổng dự án mẫu</dt>
            <dd className="metric-value tabular-nums">{projects.length}</dd>
          </div>
          <div className="metric-tile">
            <dt className="metric-label">Đang thực hiện</dt>
            <dd className="metric-value tabular-nums">{activeCount}</dd>
          </div>
          <div className="metric-tile">
            <dt className="metric-label">Bản nháp</dt>
            <dd className="metric-value tabular-nums">{draftCount}</dd>
          </div>
          <div className="metric-tile">
            <dt className="metric-label">Đã đóng</dt>
            <dd className="metric-value tabular-nums">{closedCount}</dd>
          </div>
        </dl>
      </section>

      <div className="dashboard-controls">
        <div
          className="filter-group"
          role="group"
          aria-label="Lọc dự án theo trạng thái"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = statusFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                className={
                  isActive ? 'filter-pill filter-pill--active' : 'filter-pill'
                }
                aria-pressed={isActive}
                onClick={() => onChangeStatusFilter(option.value)}
              >
                <span>{option.label}</span>
                <span className="filter-count tabular-nums">
                  {countForFilter(option.value)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="dashboard-controls-end">
          <button
            ref={emptyToggleButtonRef}
            type="button"
            className="btn-secondary"
            onClick={onToggleEmptyPreview}
          >
            {isEmptyPreview
              ? 'Khôi phục danh sách mẫu'
              : 'Thử trạng thái trống'}
          </button>
        </div>
      </div>

      {visibleProjects.length === 0 ? (
        <section className="empty-state" aria-live="polite">
          <div className="empty-state-icon" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
              <path d="M9 13h6" />
            </svg>
          </div>
          {projects.length === 0 ? (
            <>
              <h2 className="empty-state-title">
                Chưa có dự án nào trên trình duyệt này
              </h2>
              <p className="empty-state-desc">
                Danh sách đang ở trạng thái trống để kiểm thử giao diện Phase 1.
                Khi có máy chủ ở các Phase sau, các phòng nhóm tham gia sẽ xuất
                hiện tại đây.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={handleRestoreFromEmptyState}
              >
                Khôi phục danh sách mẫu
              </button>
            </>
          ) : (
            <>
              <h2 className="empty-state-title">
                Không có dự án khớp trạng thái đang chọn
              </h2>
              <p className="empty-state-desc">
                Hiện chưa có dự án mẫu nào thuộc trạng thái này. Em có thể quay
                lại xem toàn bộ danh sách mẫu.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onChangeStatusFilter('all')}
              >
                Xem tất cả dự án
              </button>
            </>
          )}
        </section>
      ) : (
        <section aria-label="Danh sách dự án mẫu">
          <div className="project-grid">
            {visibleProjects.map((project) => {
              const summary = summarizeProject(project);

              return (
                <article key={project.id} className="project-card">
                  <div className="project-card-top">
                    <div className="project-card-id-group">
                      <span className="project-code">{project.code}</span>
                      <span className="project-course">
                        {project.courseName}
                      </span>
                    </div>
                    <span
                      className={`status-pill status-pill--${project.status}`}
                    >
                      {getProjectStatusLabel(project.status)}
                    </span>
                  </div>

                  <h2 className="project-card-title">{project.title}</h2>
                  <p className="project-card-brief">{project.brief}</p>

                  <dl className="project-meta-grid">
                    <div className="project-meta-row">
                      <dt className="project-meta-label">Vai trò xem mẫu</dt>
                      <dd className="project-meta-value">
                        <span
                          className={`role-pill role-pill--${project.viewerRoleLabel}`}
                        >
                          {getMemberRoleLabel(project.viewerRoleLabel)}
                        </span>
                      </dd>
                    </div>
                    <div className="project-meta-row">
                      <dt className="project-meta-label">Thành viên</dt>
                      <dd className="project-meta-value tabular-nums">
                        {summary.memberCount} người
                      </dd>
                    </div>
                    <div className="project-meta-row">
                      <dt className="project-meta-label">Cấu trúc việc</dt>
                      <dd className="project-meta-value tabular-nums">
                        {formatWorkStructureLabel(project)}
                      </dd>
                    </div>
                    <div className="project-meta-row">
                      <dt className="project-meta-label">Hạn giảng viên</dt>
                      <dd className="project-meta-value tabular-nums">
                        {formatVietnamDateTime(project.dueAt)}
                      </dd>
                    </div>
                  </dl>

                  <div className="project-card-footer">
                    <button
                      type="button"
                      className="btn-primary project-card-action"
                      data-project-trigger={project.id}
                      aria-label={`Xem chi tiết dự án ${project.title}`}
                      onClick={() => onSelectProject(project.id)}
                    >
                      <span>Xem chi tiết dự án</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3.5 8h9" />
                        <path d="M8.5 3.5 13 8l-4.5 4.5" />
                      </svg>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
