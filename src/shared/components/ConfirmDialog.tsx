import React, { useEffect, useRef } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmDialogProps {
  title: string;
  consequence: string;
  detail?: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

/**
 * 高危操作二次确认弹窗（严格遵循实践指南 H5 错误预防与安全默认焦点）：
 * 1. 打开后默认焦点强制落在“取消 / 保留 (No)”按钮，防止用户手快按回车永久误删；
 * 2. 支持按 Esc 直接取消；
 * 3. 文案写清不可逆后果，禁止双重否定句。
 */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  title,
  consequence,
  detail,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
}) => {
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    // 核心防误删机制：默认焦点强制落在“否 / 保留 (No)”
    cancelBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
    >
      <div className="modal-panel">
        <div className="modal-header">
          <h2 id="confirm-dialog-title" className="modal-title" style={{ color: 'var(--color-danger)' }}>
            <AlertTriangle size={20} aria-hidden="true" />
            <span>{title}</span>
          </h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="关闭确认弹窗"
            onClick={onCancel}
          >
            <X size={18} />
          </button>
        </div>

        <div id="confirm-dialog-desc" className="modal-body">
          <p style={{ margin: '0 0 0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {consequence}
          </p>
          {detail && (
            <div className="readonly-box" tabIndex={-1} style={{ fontSize: '0.88rem' }}>
              {detail}
            </div>
          )}
          <p style={{ margin: '0.75rem 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            安全提示：当前默认焦点位于“{cancelLabel}”，直接按 <span className="kbd">Enter</span> 或{' '}
            <span className="kbd">Esc</span> 不会执行删除。
          </p>
        </div>

        <div className="modal-footer">
          <button
            ref={cancelBtnRef}
            type="button"
            className="btn btn--primary"
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className="btn btn--danger-outline"
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
