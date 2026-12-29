import React from 'react';
import {
  Building2,
  CalendarClock,
  Wrench,
  GraduationCap,
  HelpCircle,
  Contrast,
  Type,
  UserCheck,
  Wifi,
} from 'lucide-react';
import { MODULES, ModuleId } from '../data/terminology';
import { CURRENT_USER } from '../data/currentUser';
import { SimulationMode, useAccessibility } from '../context/AccessibilityContext';
import { useHelp } from '../context/HelpContext';

interface AppShellProps {
  activeModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  children: React.ReactNode;
}

const MODULE_ICONS: Record<ModuleId, React.ReactNode> = {
  classroom: <Building2 size={18} aria-hidden="true" />,
  courses: <CalendarClock size={18} aria-hidden="true" />,
  equipment: <Wrench size={18} aria-hidden="true" />,
  transcript: <GraduationCap size={18} aria-hidden="true" />,
};

/**
 * 全站统一主框架：
 * - 左上角放核心品牌与一级模块导航（符合从左到右、从上到下阅读顺序）
 * - 右上角提供全局无障碍【大字关怀】【高对比度】、演示环境切换、【帮助 (F1)】与当前身份胶囊
 * - 任意窗口缩放自动响应式折行，零裁切
 */
export const AppShell: React.FC<AppShellProps> = ({
  activeModule,
  onSelectModule,
  children,
}) => {
  const {
    theme,
    fontScale,
    simulationMode,
    toggleTheme,
    toggleFontScale,
    setSimulationMode,
  } = useAccessibility();
  const { openHelp } = useHelp();

  return (
    <div className="app-shell">
      <header className="app-topbar">
        <div className="app-brand">
          <div className="app-brand__logo" aria-hidden="true">
            <GraduationCap size={20} />
          </div>
          <div>
            <div className="app-brand__name">知行校园事务工作台</div>
            <div className="app-brand__meta">
              {CURRENT_USER.currentTerm} · 统一交互底座
            </div>
          </div>
        </div>

        <div className="app-topbar__tools">
          {/* 全局大字关怀切换（由成员 D 设计并抽成全站共用） */}
          <button
            type="button"
            className={`btn btn--sm ${fontScale === 'large' ? 'btn--primary' : ''}`}
            onClick={toggleFontScale}
            aria-pressed={fontScale === 'large'}
            title="全站一键切换标准字号与大字关怀版"
          >
            <Type size={15} aria-hidden="true" />
            <span>{fontScale === 'large' ? '大字关怀：开' : '标准字号'}</span>
          </button>

          {/* 全局高对比度切换 */}
          <button
            type="button"
            className={`btn btn--sm ${theme === 'high-contrast' ? 'btn--primary' : ''}`}
            onClick={toggleTheme}
            aria-pressed={theme === 'high-contrast'}
            title="全站一键切换默认浅色与高对比度无障碍视图"
          >
            <Contrast size={15} aria-hidden="true" />
            <span>{theme === 'high-contrast' ? '高对比度：开' : '默认浅色'}</span>
          </button>

          {/* 低调的答辩演练网络/异常模拟选择器（不破坏正式表单真实感） */}
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
            }}
            title="供答辩现场演示弱网等待阈值或导出异常三段式恢复"
          >
            <Wifi size={14} aria-hidden="true" />
            <span className="sr-only">网络与异常模拟环境</span>
            <select
              className="select"
              style={{
                width: 'auto',
                minHeight: '2rem',
                padding: '0.2rem 0.5rem',
                fontSize: '0.82rem',
              }}
              value={simulationMode}
              onChange={(e) => setSimulationMode(e.target.value as SimulationMode)}
              aria-label="演示网络环境"
            >
              <option value="normal">网络：正常</option>
              <option value="slow-network">演练：弱网延迟</option>
              <option value="export-error">演练：导出失败</option>
            </select>
          </label>

          {/* H10 随时可得的任务型帮助入口 (F1) */}
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => openHelp()}
            title="打开任务导向帮助中心（快捷键 F1）"
          >
            <HelpCircle size={15} aria-hidden="true" />
            <span>帮助</span>
            <span className="kbd">F1</span>
          </button>

          {/* 全站唯一学生身份展示（只读，tabIndex=-1 跳过表单焦点链） */}
          <div className="user-pill" tabIndex={-1} title={`${CURRENT_USER.college} · ${CURRENT_USER.className}`}>
            <UserCheck size={15} style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
            <span>{CURRENT_USER.name}</span>
            <span className="num-tabular" style={{ color: 'var(--text-muted)' }}>
              {CURRENT_USER.studentId}
            </span>
          </div>
        </div>
      </header>

      <div className="app-body">
        <nav className="app-sidebar" aria-label="业务工作台导航">
          <div className="nav-section-label">核心业务模块</div>
          {MODULES.map((mod) => {
            const isCurrent = mod.id === activeModule;
            return (
              <button
                key={mod.id}
                type="button"
                className="nav-item"
                aria-current={isCurrent ? 'page' : undefined}
                onClick={() => onSelectModule(mod.id)}
              >
                <span className="nav-item__icon">{MODULE_ICONS[mod.id]}</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span className="nav-item__title">{mod.shortTitle}</span>
                  <span className="nav-item__sub">
                    {mod.owner} · {mod.shortcut}
                  </span>
                </span>
              </button>
            );
          })}

          <div className="sidebar-footer" tabIndex={-1}>
            <div>快捷导航：<span className="kbd">Alt+1~4</span></div>
            <div>撤回恢复：<span className="kbd">Ctrl+Z</span></div>
            <div>随时求助：<span className="kbd">F1</span> / <span className="kbd">Esc</span></div>
          </div>
        </nav>

        <main className="app-main">
          <div className="app-main__inner">{children}</div>
        </main>
      </div>
    </div>
  );
};
