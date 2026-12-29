import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  Clock,
} from 'lucide-react';

export type BadgeTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export interface StatusBadgeProps {
  tone: BadgeTone;
  label: string;
  /** 可选自定义图标，未传时按语义自动搭配标准图标（禁止单维颜色编码） */
  icon?: React.ReactNode;
}

const DEFAULT_ICONS: Record<BadgeTone, React.ReactNode> = {
  info: <Info size={14} aria-hidden="true" />,
  success: <CheckCircle2 size={14} aria-hidden="true" />,
  warning: <AlertTriangle size={14} aria-hidden="true" />,
  danger: <XCircle size={14} aria-hidden="true" />,
  neutral: <Clock size={14} aria-hidden="true" />,
};

/**
 * 非单维状态徽章（落实实践指南：绝不仅凭红绿颜色传递状态，始终同时含 颜色 + 图标 + 文字）
 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({ tone, label, icon }) => {
  return (
    <span className={`status-badge status-badge--${tone}`}>
      {icon ?? DEFAULT_ICONS[tone]}
      <span>{label}</span>
    </span>
  );
};
