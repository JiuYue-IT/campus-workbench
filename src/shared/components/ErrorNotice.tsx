import React from 'react';
import { AlertCircle } from 'lucide-react';

export interface RecoveryAction {
  label: string;
  onClick: () => void;
  primary?: boolean;
}

export interface ErrorNoticeProps {
  /** ① 识别：用用户听得懂的人话明确指出哪里出错（禁止错误码或英文堆栈） */
  title: string;
  /** ② 务实诊断：说明可能原因，定位不清绝不瞎编 */
  diagnosis: string;
  /** ③ 恢复路径：给出直接可执行的修正/重试按钮 */
  actions?: readonly RecoveryAction[];
}

/**
 * 异常三段式组件（说人话 + 务实诊断 + 给恢复入口，落实实践指南 H9）
 */
export const ErrorNotice: React.FC<ErrorNoticeProps> = ({ title, diagnosis, actions }) => {
  return (
    <div className="error-notice" role="alert">
      <h4 className="error-notice__title">
        <AlertCircle size={18} aria-hidden="true" />
        <span>{title}</span>
      </h4>
      <p className="error-notice__diagnosis">{diagnosis}</p>
      {actions && actions.length > 0 && (
        <div className="error-notice__actions">
          {actions.map((act) => (
            <button
              key={act.label}
              type="button"
              className={`btn btn--sm ${act.primary ? 'btn--primary' : ''}`}
              onClick={act.onClick}
            >
              {act.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
