import React, { useState } from 'react';
import { CLASSROOM_MOCK, INITIAL_BOOKING_RECORDS } from './classroomMock';
import { CURRENT_USER } from '../../shared/data/currentUser';
import { CAMPUSES } from '../../shared/data/campusCatalog';
import { useFeedback } from '../../shared/context/FeedbackContext';
import { ProgressStepper } from '../../shared/components/ProgressStepper';
import { StatusBadge } from '../../shared/components/StatusBadge';

/**
 * 成员 A 独立开发入口：分步式「教室借用申请与记录工作台」
 * 请在此目录 (src/modules/classroom/) 下完成 3 步借用向导与“我的借用记录”子视图开发。
 * 详细交互验收点与注意点请查阅根目录《团队规范与分工方案.md》成员 A 章节。
 */
export const ClassroomWorkbench: React.FC = () => {
  const { confirmDanger, showToast } = useFeedback();
  const [demoStep, setDemoStep] = useState(0);

  const handleDemoDangerConfirm = async () => {
    const confirmed = await confirmDanger({
      title: '确认取消已通过的教室借用申请？',
      consequence: '取消后该教室时段将立即释放，其他同学可重新预约，原电子借用凭证将失效且不可自动恢复。',
      detail: `涉及凭证：${INITIAL_BOOKING_RECORDS[0].voucherNo} · ${INITIAL_BOOKING_RECORDS[0].classroomCode}（${INITIAL_BOOKING_RECORDS[0].activityName}）`,
      cancelLabel: '保留申请 (No)',
      confirmLabel: '确认取消申请',
    });

    if (confirmed) {
      showToast('已模拟取消借用申请（实际开发请同步更新记录列表状态）。', 'warning');
    } else {
      showToast('已保留原借用申请，安全默认焦点防误删生效。', 'info');
    }
  };

  return (
    <section aria-label="教室借用申请与记录工作台">
      <div className="page-header">
        <div>
          <h1 className="page-title">教室借用申请与记录工作台</h1>
          <p className="page-subtitle">
            成员 A 负责模块 · 以 3 步向导重构单页大杂烩表单，落实 H8 极简、H6 摘要回显与高危安全焦点
          </p>
        </div>
        <StatusBadge tone="info" label="公共底座已就绪" />
      </div>

      <div className="surface-card" style={{ marginBottom: '1rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <ProgressStepper
            currentIndex={demoStep}
            steps={[
              { label: 'Step 1：选条件', description: '校区 / 周次 / 人数 / 设备' },
              { label: 'Step 2：选教室', description: '冲突原位灰显并标明原因' },
              { label: 'Step 3：核对提交', description: '摘要回显 + 1.5s 分步校验' },
            ]}
          />
        </div>

        <div className="grid-auto" style={{ marginBottom: '1rem' }}>
          <div className="section-group" tabIndex={-1}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>预置教室总量</div>
            <div className="num-tabular" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '0.25rem' }}>
              {CAMPUSES.length} 校区 × {CLASSROOM_MOCK.length} 间
            </div>
          </div>
          <div className="section-group" tabIndex={-1}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>预置历史借用记录</div>
            <div className="num-tabular" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '0.25rem' }}>
              {INITIAL_BOOKING_RECORDS.length} 条（待审批 / 已通过 / 已撤回）
            </div>
          </div>
          <div className="section-group" tabIndex={-1}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>默认申请人（全站统一）</div>
            <div style={{ fontSize: '1rem', fontWeight: 700, marginTop: '0.35rem' }}>
              {CURRENT_USER.name} · <span className="num-tabular">{CURRENT_USER.studentId}</span>
            </div>
          </div>
        </div>

        <div className="readonly-box" tabIndex={-1} style={{ fontSize: '0.88rem' }}>
          <strong>开发接入提示：</strong>数据已预置在 <code>src/modules/classroom/classroomMock.ts</code>。
          可直接复用公共 <code>ProgressStepper</code>、<code>FormField</code>、<code>confirmDanger</code>（高危安全焦点）与{' '}
          <code>StatusBadge</code>，并注意按钮统一放置在底部右侧或居中，每步核心按钮 ≤ 4 个。
        </div>

        <div className="action-bar">
          <button
            type="button"
            className="btn"
            onClick={() => setDemoStep((prev) => (prev + 1) % 3)}
          >
            预览切换向导步骤
          </button>
          <button
            type="button"
            className="btn btn--danger-outline"
            onClick={handleDemoDangerConfirm}
          >
            体验高危取消弹窗 (焦点落 No)
          </button>
        </div>
      </div>
    </section>
  );
};
