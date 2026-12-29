import React from 'react';
import { AlertCircle } from 'lucide-react';

export interface FormFieldProps {
  id: string;
  /** 控件标签，组件自动保证左对齐并带中文冒号 */
  label: string;
  required?: boolean;
  /** 旁注示例提示（如电话格式示例或合法数值范围） */
  hint?: string;
  /** 失焦即时内联报错文案 */
  error?: string;
  children: React.ReactNode;
}

/**
 * 队内统一表单项封装：
 * 1. 标签左对齐带冒号；
 * 2. 旁注合法范围或格式示例（前置防错）；
 * 3. 失焦时就地内联红字 + 图标报错。
 */
export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  required = false,
  hint,
  error,
  children,
}) => {
  const normalizedLabel = label.endsWith('：') || label.endsWith(':') ? label : `${label}：`;

  return (
    <div className="form-field">
      <label className="form-label" htmlFor={id}>
        <span>{normalizedLabel}</span>
        {required && (
          <span className="form-required" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <div className="form-error" role="alert" id={`${id}-error`}>
          <AlertCircle size={14} aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : (
        hint && (
          <div className="form-hint" id={`${id}-hint`}>
            {hint}
          </div>
        )
      )}
    </div>
  );
};
