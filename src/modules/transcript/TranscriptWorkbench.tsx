import React, { useState } from 'react';
import {
  CERTIFICATE_PRODUCTS,
  GRADUATION_RULES,
  INITIAL_CERTIFICATE_ORDERS,
  TRANSCRIPT_MOCK,
  scoreToGradePoint,
} from './transcriptMock';
import { useAccessibility } from '../../shared/context/AccessibilityContext';
import { StatusBadge } from '../../shared/components/StatusBadge';
import { ErrorNotice } from '../../shared/components/ErrorNotice';
import { useFeedback } from '../../shared/context/FeedbackContext';

/**
 * 成员 D 独立开发入口：「学业成绩分析、GPA 试算与证明办理中心」
 * 请在此目录 (src/modules/transcript/) 下完成 Tab 1 成绩筛选/GPA实时试算模型 与 Tab 2 卡片式出证办理。
 * 详细交互验收点与注意点请查阅根目录《团队规范与分工方案.md》成员 D 章节。
 */
export const TranscriptWorkbench: React.FC = () => {
  const { simulationMode, setSimulationMode, fontScale, theme } = useAccessibility();
  const { showToast } = useFeedback();
  const [showErrorDemo, setShowErrorDemo] = useState(false);

  const earnedCredits = TRANSCRIPT_MOCK.filter((g) => g.score >= 60).reduce(
    (sum, g) => sum + g.credits,
    0,
  );
  const totalCredits = TRANSCRIPT_MOCK.reduce((sum, g) => sum + g.credits, 0);
  const weightedPoints = TRANSCRIPT_MOCK.reduce(
    (sum, g) => sum + scoreToGradePoint(g.score) * g.credits,
    0,
  );
  const realGpa = totalCredits > 0 ? (weightedPoints / totalCredits).toFixed(2) : '0.00';

  const handleTestExport = () => {
    if (simulationMode === 'export-error') {
      setShowErrorDemo(true);
      return;
    }
    setShowErrorDemo(false);
    showToast('电子成绩单生成成功（可在顶栏切换“演练：导出失败”测试异常三段式）。', 'success');
  };

  return (
    <section aria-label="学业成绩分析与证明办理中心">
      <div className="page-header">
        <div>
          <h1 className="page-title">学业成绩分析、GPA 试算与证明办理中心</h1>
          <p className="page-subtitle">
            成员 D 负责模块 · 统一 Model 联动重算、异常三段式恢复、非单维预警编码与全站关怀可读性
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          <StatusBadge tone="success" label="达标" />
          <StatusBadge tone="warning" label="低分预警 (60–69)" />
          <StatusBadge tone="danger" label="挂科需重修 (<60)" />
        </div>
      </div>

      <div className="surface-card" style={{ marginBottom: '1rem' }}>
        <div className="grid-auto" style={{ marginBottom: '1rem' }}>
          <div className="section-group" tabIndex={-1}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>当前真实累计 GPA</div>
            <div className="num-tabular" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '0.25rem' }}>
              {realGpa} / 4.00
            </div>
          </div>
          <div className="section-group" tabIndex={-1}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>已获学分 / 毕业要求</div>
            <div className="num-tabular" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '0.25rem' }}>
              {earnedCredits} / {GRADUATION_RULES.requiredTotalCredits} 学分
            </div>
          </div>
          <div className="section-group" tabIndex={-1}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>预置数据与无障碍态</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 600, marginTop: '0.35rem' }}>
              {TRANSCRIPT_MOCK.length} 门课 · {CERTIFICATE_PRODUCTS.length} 类证明 ·{' '}
              {INITIAL_CERTIFICATE_ORDERS.length} 条记录
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                当前全局视图：{fontScale === 'large' ? '大字关怀' : '标准字号'} /{' '}
                {theme === 'high-contrast' ? '高对比度' : '默认浅色'}
              </div>
            </div>
          </div>
        </div>

        {(showErrorDemo || simulationMode === 'export-error') && (
          <div style={{ marginBottom: '1rem' }}>
            <ErrorNotice
              title="电子成绩单暂未能生成预览凭证"
              diagnosis="原因说明：当前处于教务签章服务模拟拥堵状态（或网络连接暂时中断），本次未产生重复扣费，您填写的收件信息已保留。"
              actions={[
                {
                  label: '切回正常网络并重试',
                  primary: true,
                  onClick: () => {
                    setSimulationMode('normal');
                    setShowErrorDemo(false);
                    showToast('已恢复正常网络并重新生成电子成绩单。', 'success');
                  },
                },
                {
                  label: '暂存草稿稍后再试',
                  onClick: () => setShowErrorDemo(false),
                },
              ]}
            />
          </div>
        )}

        <div className="readonly-box" tabIndex={-1} style={{ fontSize: '0.88rem' }}>
          <strong>开发接入提示：</strong>数据已预置在 <code>src/modules/transcript/transcriptMock.ts</code>。
          开启 GPA 试算模式时，请用 <code>.mode-banner</code> 明确标识“试算模式不修改真实成绩”，并同屏对照显示“真实 GPA vs 试算 GPA”；
          右上角大字/高对比度开关已抽为全局能力，无需在本模块重复造轮子。
        </div>

        <div className="action-bar">
          <button
            type="button"
            className="btn"
            onClick={() => setShowErrorDemo((prev) => !prev)}
          >
            {showErrorDemo ? '隐藏三段式异常示例' : '预览异常三段式提示'}
          </button>
          <button type="button" className="btn btn--primary" onClick={handleTestExport}>
            模拟出证（联动顶栏网络环境）
          </button>
        </div>
      </div>
    </section>
  );
};
