import React, { useRef, useState } from 'react';
import { EQUIPMENT_MOCK, INITIAL_LOAN_ORDERS } from './equipmentMock';
import { CURRENT_USER } from '../../shared/data/currentUser';
import { parseFlexiblePhone } from '../../shared/utils/formatters';
import { focusAndSelectInput } from '../../shared/utils/validators';
import { FormField } from '../../shared/components/FormField';
import { StatusBadge } from '../../shared/components/StatusBadge';
import { EmptyState } from '../../shared/components/EmptyState';
import { useFeedback } from '../../shared/context/FeedbackContext';

/**
 * 成员 C 独立开发入口：「实验室与场馆器材借还录入工作台」
 * 请在此目录 (src/modules/equipment/) 下完成 Tab 1 高频无鼠标录入台与 Tab 2 工单管理结算台。
 * 详细交互验收点与注意点请查阅根目录《团队规范与分工方案.md》成员 C 章节。
 */
export const EquipmentWorkbench: React.FC = () => {
  const { showToast } = useFeedback();
  const [phoneInput, setPhoneInput] = useState(CURRENT_USER.phone);
  const [phoneError, setPhoneError] = useState<string | undefined>();
  const [phoneParsed, setPhoneParsed] = useState<string>('');
  const [previewEmpty, setPreviewEmpty] = useState(false);
  const phoneRef = useRef<HTMLInputElement | null>(null);

  const handleValidatePhone = () => {
    const res = parseFlexiblePhone(phoneInput);
    if (!res.valid) {
      setPhoneError(res.error);
      setPhoneParsed('');
      // 演示报错后自动聚焦并高亮选中非法字符，方便直接覆写
      focusAndSelectInput(phoneRef.current);
      return;
    }
    setPhoneError(undefined);
    setPhoneParsed(res.formatted);
    showToast(`宽容解析成功：${res.formatted}`, 'success');
  };

  return (
    <section aria-label="实验室与场馆器材借还录入工作台">
      <div className="page-header">
        <div>
          <h1 className="page-title">实验室与场馆器材借还录入工作台</h1>
          <p className="page-subtitle">
            成员 C 负责模块 · 全程无鼠标 TabIndex 与快捷键、分层宽容校验、行内+批量双轨操作与空状态
          </p>
        </div>
        <StatusBadge tone="info" label="公共底座已就绪" />
      </div>

      <div className="surface-card" style={{ marginBottom: '1rem' }}>
        <div className="grid-auto" style={{ marginBottom: '1rem' }}>
          <div className="section-group" tabIndex={-1}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>预置器材品类</div>
            <div className="num-tabular" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '0.25rem' }}>
              {EQUIPMENT_MOCK.length} 类实验与体育器材
            </div>
          </div>
          <div className="section-group" tabIndex={-1}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>预置借还工单</div>
            <div className="num-tabular" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '0.25rem' }}>
              {INITIAL_LOAN_ORDERS.length} 条（待领/在借/逾期/已还）
            </div>
          </div>
        </div>

        {/* 演示分层表单宽容校验工具接入 */}
        <div style={{ maxWidth: '28rem', marginBottom: '1rem' }}>
          <FormField
            id="demo-phone"
            label="联系电话宽容校验示例"
            required
            hint="支持输入空格、短横线、+86 或全角数字，例如：１３８ ０５１２-４０９６"
            error={phoneError}
          >
            <input
              ref={phoneRef}
              id="demo-phone"
              type="text"
              className="input"
              aria-invalid={Boolean(phoneError)}
              value={phoneInput}
              onChange={(e) => {
                setPhoneInput(e.target.value);
                if (phoneError) setPhoneError(undefined);
              }}
              onBlur={handleValidatePhone}
            />
          </FormField>
          {phoneParsed && (
            <div style={{ marginTop: '0.4rem', fontSize: '0.84rem', color: 'var(--color-success)' }}>
              标准清洗结果：<span className="num-tabular">{phoneParsed}</span>
            </div>
          )}
        </div>

        {previewEmpty && (
          <div style={{ marginBottom: '1rem' }}>
            <EmptyState
              title="当前筛选条件下暂无借还工单"
              description="没有命中匹配的器材借用记录。您可以一键清空筛选条件，或立即登记第一笔器材借用。"
              primaryAction={{
                label: '重置筛选',
                onClick: () => setPreviewEmpty(false),
              }}
              secondaryAction={{
                label: '登记首笔借用',
                onClick: () => {
                  setPreviewEmpty(false);
                  phoneRef.current?.focus();
                },
              }}
            />
          </div>
        )}

        <div className="readonly-box" tabIndex={-1} style={{ fontSize: '0.88rem' }}>
          <strong>开发接入提示：</strong>数据已预置在 <code>src/modules/equipment/equipmentMock.ts</code>。
          Web 端请一律使用原生 <code>&lt;button&gt;</code> / <code>&lt;form onSubmit&gt;</code>（等效桌面 Swing 的 ActionPerformed），
          只读提示区统一加 <code>tabIndex=&#123;-1&#125;</code> 实现 TabStop=False 自动跳过。
        </div>

        <div className="action-bar">
          <button
            type="button"
            className="btn"
            onClick={() => setPreviewEmpty((prev) => !prev)}
          >
            {previewEmpty ? '收起空状态示例' : '预览友好空状态组件'}
          </button>
          <button type="button" className="btn btn--primary" onClick={handleValidatePhone}>
            校验电话并演示聚焦高亮
          </button>
        </div>
      </div>
    </section>
  );
};
