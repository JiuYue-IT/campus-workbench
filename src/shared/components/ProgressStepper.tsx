import React from 'react';
import { Check } from 'lucide-react';

export interface StepItem {
  label: string;
  description?: string;
}

export interface ProgressStepperProps {
  steps: readonly StepItem[];
  /** 当前所在步骤索引（0 开始） */
  currentIndex: number;
}

/**
 * 统一分步步骤条（可用于成员 A 的 3 步借用向导与 Miller >1s 分步校验状态反馈）
 */
export const ProgressStepper: React.FC<ProgressStepperProps> = ({ steps, currentIndex }) => {
  return (
    <ol className="stepper" aria-label="步骤进度">
      {steps.map((step, idx) => {
        const isDone = idx < currentIndex;
        const isActive = idx === currentIndex;
        const stateClass = isDone
          ? 'stepper__item--done'
          : isActive
            ? 'stepper__item--active'
            : '';

        return (
          <li
            key={step.label}
            className={`stepper__item ${stateClass}`}
            aria-current={isActive ? 'step' : undefined}
          >
            <span className="stepper__dot" aria-hidden="true">
              {isDone ? <Check size={14} /> : idx + 1}
            </span>
            <div>
              <div>{step.label}</div>
              {step.description && (
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 400 }}>
                  {step.description}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
};
