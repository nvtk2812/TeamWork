import { useEffect, useRef } from 'react';

import type { SampleMember, SampleProject, SampleTask } from '../../types/project.ts';
import {
  formatVietnamDateTime,
  getMemberRoleLabel,
  getProjectStatusLabel,
  getWorkItemStatusLabel,
  resolveAssigneeNames,
} from '../../shared/formatters.ts';
import {
  groupTasksForDisplay,
  summarizeProject,
} from '../dashboard/projectSelection.ts';
import './ProjectDetail.css';

interface ProjectDetailProps {
  readonly project: SampleProject;
  readonly onBack: () => void;
}

interface TaskCardProps {
  readonly task: SampleTask;
  readonly members: readonly SampleMember[];
  readonly weightScopeLabel: string;
}

function TaskCard({ task, members, weightScopeLabel }: TaskCardProps) {
  const assigneeNames = resolveAssigneeNames(task.assigneeIds, members);
  const isShared = assigneeNames.length > 1;

  return (
    <li className="task-card">
      <div className="task-card-top">
        <p className="task-title">{task.title}</p>
        <div className="task-pills">
          <span className={`work-status work-status--${task.status}`}>
            {getWorkItemStatusLabel(task.status)}
          </span>
          <span className="weight-chip tabular-nums">
            {task.weightPercent}% {weightScopeLabel}
          </span>
        </div>
      </div>

      <dl className="task-meta">
        <div className="task-meta-item">
          <dt className="task-meta-label">Người thực hiện</dt>
          <dd className="task-meta-value">
            {assigneeNames.length > 0 ? assigneeNames.join(', ') : 'Chưa gán'}
            {isShared ? <span className="shared-tag">Làm chung</span> : null}
          </dd>
        </div>
        <div className="task-meta-item">
          <dt className="task-meta-label">Sản phẩm nộp (mẫu)</dt>
          <dd className="task-meta-value">{task.deliverable}</dd>
        </div>
        <div className="task-meta-item">
          <dt className="task-meta-label">Hạn dự kiến</dt>
          <dd className="task-meta-value tabular-nums">
            {formatVietnamDateTime(task.dueAt)}
          </dd>
        </div>
      </dl>

      {task.subtasks.length > 0 ? (
        <div className="subtask-block">
          <p className="subtask-heading tabular-nums">
            Việc con ({task.subtasks.length})
          </p>
          <ul className="subtask-list">
            {task.subtasks.map((subtask) => {
              const subAssignees = resolveAssigneeNames(
                subtask.assigneeIds,
                members,
              );
              const subIsShared = subAssignees.length > 1;

              return (
                <li key={subtask.id} className="subtask-item">
                  <div className="subtask-top">
                    <span className="subtask-title">{subtask.title}</span>
                    <div className="task-pills">
                      <span
                        className={`work-status work-status--${subtask.status}`}
                      >
                        {getWorkItemStatusLabel(subtask.status)}
                      </span>
                      <span className="weight-chip tabular-nums">
                        {subtask.weightPercent}% việc cha
                      </span>
                    </div>
                  </div>
                  <p className="subtask-deliverable">
                    <span className="subtask-deliverable-label">
                      Sản phẩm nộp (mẫu):
                    </span>{' '}
                    {subtask.deliverable}
                  </p>
                  <div className="subtask-meta">
                    <span>
                      Thực hiện:{' '}
                      {subAssignees.length > 0
                        ? subAssignees.join(', ')
                        : 'Chưa gán'}
                      {subIsShared ? (
                        <span className="shared-tag">Làm chung</span>
                      ) : null}
                    </span>
                    <span className="tabular-nums">
                      Hạn: {formatVietnamDateTime(subtask.dueAt)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </li>
  );
}

export function ProjectDetail({ project, onBack }: ProjectDetailProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const summary = summarizeProject(project);
  const groupedWork = groupTasksForDisplay(project);

  // Chuyển tiêu điểm bàn phím vào tiêu đề trang chi tiết khi vừa mở dự án
  useEffect(() => {
    headingRef.current?.focus();
    window.scrollTo({ top: 0 });
  }, [project.id]);

  // Cho phép nhấn phím Escape để quay lại Dashboard nhanh chóng
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onBack]);

  return (
    <div className="project-detail">
      <div className="detail-topbar">
        <button type="button" className="btn-secondary" onClick={onBack}>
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
            <path d="M12.5 8h-9" />
            <path d="M7.5 3.5 3 8l4.5 4.5" />
          </svg>
          <span>Quay lại Dự án của tôi</span>
        </button>

        <span className="detail-shortcut-hint">
          Nhấn <kbd className="detail-kbd">Esc</kbd> để quay lại
        </span>
      </div>

      <section className="detail-header-card" aria-labelledby="detail-heading">
        <div className="detail-badges">
          <span className="project-code">{project.code}</span>
          <span className="project-course">{project.courseName}</span>
          <span className={`status-pill status-pill--${project.status}`}>
            {getProjectStatusLabel(project.status)}
          </span>
          <span
            className={`role-pill role-pill--${project.viewerRoleLabel}`}
          >
            Vai trò mẫu: {getMemberRoleLabel(project.viewerRoleLabel)}
          </span>
        </div>

        <h1
          id="detail-heading"
          ref={headingRef}
          tabIndex={-1}
          className="detail-title"
        >
          {project.title}
        </h1>

        <div className="detail-brief-block">
          <p className="detail-brief">{project.brief}</p>
          {project.rubricNote !== null ? (
            <div className="detail-rubric">
              <span className="detail-rubric-label">
                Rubric đối chiếu thủ công (mẫu)
              </span>
              <p className="detail-rubric-text">{project.rubricNote}</p>
            </div>
          ) : null}
        </div>

        <dl className="detail-facts">
          <div className="detail-fact">
            <dt className="detail-fact-label">Hạn giảng viên</dt>
            <dd className="detail-fact-value tabular-nums">
              {formatVietnamDateTime(project.dueAt)}
            </dd>
          </div>
          <div className="detail-fact">
            <dt className="detail-fact-label">Thành viên</dt>
            <dd className="detail-fact-value tabular-nums">
              {summary.memberCount} người
            </dd>
          </div>
          <div className="detail-fact">
            <dt className="detail-fact-label">Cách chia mốc (Q18)</dt>
            <dd className="detail-fact-value">
              {summary.usesMilestones
                ? `Có ${summary.milestoneCount} mốc`
                : 'Không dùng Milestone'}
            </dd>
          </div>
          <div className="detail-fact">
            <dt className="detail-fact-label">Tổng đầu việc</dt>
            <dd className="detail-fact-value tabular-nums">
              {summary.taskCount} việc · {summary.subtaskCount} việc con
            </dd>
          </div>
        </dl>
      </section>

      <section className="detail-section" aria-labelledby="members-heading">
        <div className="detail-section-head">
          <h2 id="members-heading" className="detail-section-title">
            Thành viên trong phòng ({summary.memberCount})
          </h2>
          <p className="detail-section-note">
            Hiển thị vai trò Leader, Reviewer chỉ định và Member theo dữ liệu
            mẫu. Chưa kích hoạt quyền chỉnh sửa hoặc xác thực ở Phase 1.
          </p>
        </div>

        <ul className="member-list">
          {project.members.map((member) => (
            <li key={member.id} className="member-item">
              <span className="member-name">{member.displayName}</span>
              <span className={`role-pill role-pill--${member.role}`}>
                {getMemberRoleLabel(member.role)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="detail-section" aria-labelledby="work-heading">
        <div className="detail-section-head">
          <h2 id="work-heading" className="detail-section-title">
            Cấu trúc mốc và công việc
          </h2>
          <p className="detail-section-note">
            Tỷ lệ phần trăm bên dưới là dữ liệu mẫu để hình dung cây công việc
            (Project → Milestone tùy chọn → Task → Subtask tùy chọn). Công thức
            tính đóng góp và điểm tham khảo sẽ triển khai ở Phase 3.
          </p>
        </div>

        {!groupedWork.hasAnyWork ? (
          <div className="work-empty-box">
            <h3 className="work-empty-title">
              Dự án này chưa có mốc hay công việc nào
            </h3>
            <p className="work-empty-desc">
              Đây là dữ liệu mẫu cho phòng nháp mới khởi tạo. Khi chuyển sang
              Phase 2, Leader sẽ thêm trực tiếp công việc hoặc chia theo mốc tùy
              chọn tại đây.
            </p>
          </div>
        ) : (
          <div className="work-groups">
            {groupedWork.milestoneGroups.map((group) => (
              <div key={group.milestone.id} className="milestone-group">
                <div className="milestone-header">
                  <h3 className="milestone-title">{group.milestone.title}</h3>
                  <span className="weight-chip tabular-nums">
                    Trọng số mốc: {group.milestone.weightPercent}%
                  </span>
                </div>

                {group.tasks.length === 0 ? (
                  <p className="detail-section-note">
                    Mốc này hiện chưa có đầu việc mẫu nào.
                  </p>
                ) : (
                  <ul className="task-list">
                    {group.tasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        members={project.members}
                        weightScopeLabel="mốc"
                      />
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {groupedWork.directTasks.length > 0 ? (
              <div className="milestone-group">
                <div className="milestone-header">
                  <h3 className="milestone-title">
                    {groupedWork.milestoneGroups.length === 0
                      ? 'Công việc trực tiếp thuộc dự án (không dùng Milestone)'
                      : 'Công việc trực tiếp chưa gắn mốc'}
                  </h3>
                </div>
                <ul className="task-list">
                  {groupedWork.directTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      members={project.members}
                      weightScopeLabel="dự án"
                    />
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        )}
      </section>
    </div>
  );
}
