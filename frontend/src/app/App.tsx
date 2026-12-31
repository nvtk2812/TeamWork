import { useCallback, useState } from 'react';

import type { ProjectStatusFilter } from '../types/project.ts';
import { SAMPLE_PROJECTS } from '../mocks/projects.ts';
import { ProjectDashboard } from '../features/dashboard/ProjectDashboard.tsx';
import './app.css';

export function App() {
  const [isEmptyPreview, setIsEmptyPreview] = useState(false);
  const [statusFilter, setStatusFilter] = useState<ProjectStatusFilter>('all');

  const activeProjects = isEmptyPreview ? [] : SAMPLE_PROJECTS;

  const handleToggleEmptyPreview = useCallback(() => {
    setIsEmptyPreview((previous) => !previous);
    setStatusFilter('all');
  }, []);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Bỏ qua tới nội dung chính
      </a>

      <header className="site-header">
        <div className="site-header-inner">
          <div className="brand-group">
            <span className="brand-mark" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2.5" y="3" width="6" height="6" rx="1.5" />
                <rect x="11.5" y="3" width="6" height="6" rx="1.5" />
                <rect x="2.5" y="11.5" width="6" height="5.5" rx="1.5" />
                <path d="M11.5 14.25h6" />
              </svg>
            </span>
            <div className="brand-text">
              <span className="brand-name">workTeam</span>
              <span className="brand-tagline">Minh bạch đóng góp nhóm</span>
            </div>
          </div>

          <span className="sample-badge" role="status">
            <span className="sample-badge-dot" aria-hidden="true" />
            <span>Dữ liệu mẫu</span>
          </span>
        </div>
      </header>

      <aside className="sample-banner" aria-label="Thông báo dữ liệu mẫu">
        <div className="sample-banner-inner">
          <strong>Dữ liệu mẫu (Phase 1):</strong> Toàn bộ thông tin đang nằm
          trong bộ nhớ trình duyệt và sẽ trở về trạng thái ban đầu khi tải lại
          trang. Chưa lưu phòng, chưa phân quyền máy chủ và chưa tính điểm thật.
        </div>
      </aside>

      <main id="main-content" className="site-main">
        <ProjectDashboard
          projects={activeProjects}
          isEmptyPreview={isEmptyPreview}
          statusFilter={statusFilter}
          onChangeStatusFilter={setStatusFilter}
          onToggleEmptyPreview={handleToggleEmptyPreview}
        />
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <span>workTeam · MVP v1 · Khung giao diện Phase 1</span>
          <span>Chạy cục bộ không dùng AI · Múi giờ hiển thị UTC+7</span>
        </div>
      </footer>
    </div>
  );
}
