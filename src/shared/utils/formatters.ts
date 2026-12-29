/**
 * 统一数据格式化与宽容输入解析工具（队内 7 维一致性：数据格式维度）
 * 统一规定：日期 YYYY-MM-DD，金额 ¥0.00，电话后台宽容解析
 */

/** 全角数字、字母与常见标点转半角，避免全半角校验误伤 */
export function toHalfWidth(input: string): string {
  return input.replace(/[\uFF01-\uFF5E]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0),
  ).replace(/\u3000/g, ' ');
}

/** 统一日期格式：YYYY-MM-DD */
export function formatDate(date: Date | string): string {
  if (typeof date === 'string') {
    const trimmed = date.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
    const parsed = new Date(trimmed);
    if (Number.isNaN(parsed.getTime())) return trimmed;
    return formatDate(parsed);
  }
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** 统一金额格式：¥0.00 */
export function formatCurrency(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `¥${safe.toFixed(2)}`;
}

export interface FlexiblePhoneResult {
  valid: boolean;
  digits: string;
  formatted: string;
  warning?: string;
  error?: string;
}

/**
 * 电话号码宽容解析器（落实分层表单校验，避免“企业 A4 纸表单严苛校验惨案”）
 * 允许用户输入空格、破折号、括号、+86 前缀及全角数字，自动清洗格式化。
 */
export function parseFlexiblePhone(raw: string): FlexiblePhoneResult {
  const half = toHalfWidth(raw).trim();
  if (!half) {
    return {
      valid: false,
      digits: '',
      formatted: '',
      error: '请填写联系电话（如 138-0512-4096 或 138 0512 4096）。',
    };
  }

  // 去掉常见分隔符：空格、短横线、括号、加号
  let digits = half.replace(/[\s\-()（）+]/g, '');
  if (digits.startsWith('86') && digits.length === 13) {
    digits = digits.slice(2);
  }

  if (!/^\d+$/.test(digits)) {
    return {
      valid: false,
      digits,
      formatted: half,
      error: '联系电话包含无法识别的字母或符号，请仅输入数字（可带空格或短横线）。',
    };
  }

  // 兼容 11 位中国大陆手机号或 7–12 位校园座机/分机号
  if (digits.length === 11 && digits.startsWith('1')) {
    const formatted = `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
    return { valid: true, digits, formatted };
  }

  if (digits.length >= 7 && digits.length <= 12) {
    return {
      valid: true,
      digits,
      formatted: digits,
      warning: '已按校园座机/固话号格式宽容识别。',
    };
  }

  return {
    valid: false,
    digits,
    formatted: half,
    error: `当前识别到 ${digits.length} 位数字，请输入 11 位手机号（或 7–12 位座机号）。`,
  };
}
