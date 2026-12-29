import { toHalfWidth } from './formatters';

export interface NumberValidationOptions {
  min: number;
  max: number;
  fieldName: string;
  integerOnly?: boolean;
  required?: boolean;
}

export interface ValidationResult<T = number> {
  valid: boolean;
  value?: T;
  error?: string;
}

/**
 * 严格数值边界校验（供 Model 访问器、器材数量 Spinner、0–100 成绩试算统一复用）
 * 覆盖：空值、全半角转换、非数字字符、小数限制、上下界拦截
 */
export function validateNumberInRange(
  raw: string | number,
  options: NumberValidationOptions,
): ValidationResult<number> {
  const { min, max, fieldName, integerOnly = false, required = true } = options;
  const text = toHalfWidth(String(raw ?? '')).trim();

  if (!text) {
    if (!required) return { valid: true, value: undefined };
    return {
      valid: false,
      error: `请输入${fieldName}（允许范围：${min}–${max}）。`,
    };
  }

  const pattern = integerOnly ? /^-?\d+$/ : /^-?\d+(\.\d+)?$/;
  if (!pattern.test(text)) {
    return {
      valid: false,
      error: integerOnly
        ? `${fieldName}仅支持输入整数（允许范围：${min}–${max}）。`
        : `${fieldName}仅支持输入数字（允许范围：${min}–${max}）。`,
    };
  }

  const num = Number(text);
  if (!Number.isFinite(num) || num < min || num > max) {
    return {
      valid: false,
      error: `${fieldName}超出允许范围，请填写 ${min} 至 ${max} 之间的数值。`,
    };
  }

  return { valid: true, value: num };
}

/** 邮箱格式校验（配合异常三段式给出人话原因） */
export function validateEmail(raw: string): ValidationResult<string> {
  const text = toHalfWidth(raw).trim();
  if (!text) {
    return {
      valid: false,
      error: '请填写接收电子证明的邮箱地址（例如 name@campus.edu.cn）。',
    };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(text)) {
    return {
      valid: false,
      error: '邮箱格式不正确：请检查是否漏写了“@”符号或完整的域名后缀（如 .edu.cn / .com）。',
    };
  }
  return { valid: true, value: text };
}

/**
 * 报错后智能聚焦并高亮选中非法原文本（落实指南检查清单第 4 项）
 * 用户无需手动按退格删除，直接键入即可覆盖重输。
 */
export function focusAndSelectInput(
  el: HTMLInputElement | HTMLTextAreaElement | null | undefined,
): void {
  if (!el) return;
  el.focus();
  if (typeof el.select === 'function') {
    el.select();
  }
}

/** 判断事件目标是否处于可编辑输入态，防止单键快捷键与打字冲突 */
export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}
