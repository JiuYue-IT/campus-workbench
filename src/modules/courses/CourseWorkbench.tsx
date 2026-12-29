import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { COURSE_MOCK, INITIAL_SELECTED_COURSE_IDS } from './courseMock';
import { CURRENT_USER } from '../../shared/data/currentUser';
import { useFeedback } from '../../shared/context/FeedbackContext';
import { StatusBadge } from '../../shared/components/StatusBadge';

/**
 * 成员 B 独立开发入口：「智能选课、冲突预警与周课表工作台」
 * 请在此目录 (src/modules/courses/) 下完成选课池筛选、冲突检测、二维周课表网格与双模式退课。
 * 详细交互验收点与注意点请查阅根目录《团队规范与分工方案.md》成员 B 章节。
 */
export const CourseWorkbench: React.FC = () => {
  const { showUndo, showToast } = useFeedback();
  const [editMode, setEditMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([...INITIAL_SELECTED_COURSE_IDS]);

  const totalCredits = COURSE_MOCK.filter((c) => selectedIds.includes(c.id)).reduce(
    (sum, item) => sum + item.credits,
    0,
  );

  const handleDemoDropWithUndo = () => {
    const targetId = selectedIds[selectedIds.length - 1];
    if (!targetId) {
      showToast('当前已无已选课程可演示退课。', 'warning');
      return;
    }
    const targetCourse = COURSE_MOCK.find((c) => c.id === targetId);
    const snapshot = [...selectedIds];
    setSelectedIds((prev) => prev.filter((id) => id !== targetId));

    showUndo({
      message: `已退选《${targetCourse?.name ?? targetId}》（未弹烦人确认框）`,
      durationMs: 5000,
      onUndo: () => setSelectedIds(snapshot),
    });
  };

  return (
    <section aria-label="智能选课与周课表工作台">
      <div className="page-header">
        <div>
          <h1 className="page-title">智能选课、冲突预警与周课表工作台</h1>
          <p className="page-subtitle">
            成员 B 负责模块 · 杜绝 A320 式模式混淆、5 秒 Undo 撤回替代弹窗、H5 冲突防错与周次快捷键
          </p>
        </div>
        <StatusBadge
          tone={editMode ? 'warning' : 'info'}
          label={editMode ? '当前：编辑退课模式' : '当前：只读查看模式'}
        />
      </div>

      {editMode && (
        <div className="mode-banner" role="status">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontWeight: 700 }}>
            <AlertTriangle size={18} aria-hidden="true" />
            <span>
              已进入【编辑退课模式】：点击已选课程可直接退课（5 秒内支持 Ctrl+Z 撤回），点击空白网格可反向筛课
            </span>
          </div>
          <button type="button" className="btn btn--sm" onClick={() => setEditMode(false)}>
            退出编辑模式
          </button>
        </div>
      )}

      <div className="surface-card">
        <div className="grid-auto" style={{ marginBottom: '1rem' }}>
          <div className="section-group" tabIndex={-1}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>预置课程池总量</div>
            <div className="num-tabular" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '0.25rem' }}>
              {COURSE_MOCK.length} 门（含 3 冲突 · 2 已满）
            </div>
          </div>
          <div className="section-group" tabIndex={-1}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>当前已选课程 / 学分上限</div>
            <div className="num-tabular" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '0.25rem' }}>
              {selectedIds.length} 门 · {totalCredits} / {CURRENT_USER.maxCreditsPerTerm} 学分
            </div>
          </div>
        </div>

        <div className="readonly-box" tabIndex={-1} style={{ fontSize: '0.88rem' }}>
          <strong>开发接入提示：</strong>数据已预置在 <code>src/modules/courses/courseMock.ts</code>。
          实现 <code>J / K</code> 切换第 1–18 周时，务必调用公共 <code>isEditableTarget(e.target)</code> 屏蔽搜索框打字冲突；
          退课直接调用 <code>useFeedback().showUndo</code> 即可自动接入底部 5 秒撤回条与 <code>Ctrl+Z</code>。
        </div>

        <div className="action-bar">
          <button
            type="button"
            className="btn"
            onClick={() => setEditMode((prev) => !prev)}
          >
            {editMode ? '切回只读查看模式' : '体验切换编辑退课模式'}
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleDemoDropWithUndo}
            disabled={selectedIds.length === 0}
          >
            体验退课 + 5 秒 Undo (Ctrl+Z)
          </button>
        </div>
      </div>
    </section>
  );
};
