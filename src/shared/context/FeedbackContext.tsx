import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { UndoBar } from '../components/UndoBar';
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';

export type FeedbackTone = 'info' | 'success' | 'warning' | 'danger';

export interface ToastMessage {
  id: string;
  tone: FeedbackTone;
  message: string;
}

export interface UndoTask {
  id: string;
  message: string;
  durationMs: number;
  createdAt: number;
  onUndo: () => void;
}

export interface DangerConfirmOptions {
  /** 弹窗标题，简洁直白 */
  title: string;
  /** 清晰写明不可逆后果，严禁双重否定句 */
  consequence: string;
  /** 可选补充细节（例如影响的具体条目名） */
  detail?: string;
  /** 安全默认取消按钮文案（默认聚焦于此，防回车误删） */
  cancelLabel?: string;
  /** 高危执行按钮文案（需用户主动切换焦点或点击） */
  confirmLabel?: string;
}

interface PendingConfirm extends DangerConfirmOptions {
  resolve: (confirmed: boolean) => void;
}

interface FeedbackContextValue {
  showToast: (message: string, tone?: FeedbackTone, durationMs?: number) => void;
  showUndo: (options: { message: string; durationMs?: number; onUndo: () => void }) => void;
  dismissUndo: () => void;
  triggerActiveUndo: () => boolean;
  confirmDanger: (options: DangerConfirmOptions) => Promise<boolean>;
}

const FeedbackContext = createContext<FeedbackContextValue | null>(null);

export const FeedbackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeUndo, setActiveUndo] = useState<UndoTask | null>(null);
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  const clearUndoTimer = useCallback(() => {
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
  }, []);

  const dismissUndo = useCallback(() => {
    clearUndoTimer();
    setActiveUndo(null);
  }, [clearUndoTimer]);

  const showToast = useCallback(
    (message: string, tone: FeedbackTone = 'info', durationMs = 3200) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, tone, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, durationMs);
    },
    [],
  );

  const showUndo = useCallback(
    ({
      message,
      durationMs = 5000,
      onUndo,
    }: {
      message: string;
      durationMs?: number;
      onUndo: () => void;
    }) => {
      clearUndoTimer();
      const task: UndoTask = {
        id: `undo-${Date.now()}`,
        message,
        durationMs,
        createdAt: Date.now(),
        onUndo,
      };
      setActiveUndo(task);
      undoTimerRef.current = window.setTimeout(() => {
        setActiveUndo(null);
        undoTimerRef.current = null;
      }, durationMs);
    },
    [clearUndoTimer],
  );

  const triggerActiveUndo = useCallback(() => {
    if (!activeUndo) return false;
    const fn = activeUndo.onUndo;
    dismissUndo();
    fn();
    showToast('已撤回刚才的操作，数据已恢复。', 'success');
    return true;
  }, [activeUndo, dismissUndo, showToast]);

  const confirmDanger = useCallback((options: DangerConfirmOptions) => {
    return new Promise<boolean>((resolve) => {
      setPendingConfirm({
        ...options,
        resolve,
      });
    });
  }, []);

  const handleConfirmChoice = useCallback(
    (confirmed: boolean) => {
      if (!pendingConfirm) return;
      const resolver = pendingConfirm.resolve;
      setPendingConfirm(null);
      resolver(confirmed);
    },
    [pendingConfirm],
  );

  useEffect(() => () => clearUndoTimer(), [clearUndoTimer]);

  const value = useMemo<FeedbackContextValue>(
    () => ({
      showToast,
      showUndo,
      dismissUndo,
      triggerActiveUndo,
      confirmDanger,
    }),
    [showToast, showUndo, dismissUndo, triggerActiveUndo, confirmDanger],
  );

  const renderToneIcon = (tone: FeedbackTone) => {
    switch (tone) {
      case 'success':
        return <CheckCircle2 size={18} style={{ color: 'var(--color-success-icon)', flexShrink: 0 }} />;
      case 'warning':
        return <AlertTriangle size={18} style={{ color: 'var(--color-warning-icon)', flexShrink: 0 }} />;
      case 'danger':
        return <XCircle size={18} style={{ color: 'var(--color-danger)', flexShrink: 0 }} />;
      default:
        return <Info size={18} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />;
    }
  };

  return (
    <FeedbackContext.Provider value={value}>
      {children}

      {/* 底部反馈区：Toast 通知 + 5 秒可撤回 Undo 条 */}
      <div className="feedback-dock" aria-live="polite">
        {activeUndo && (
          <UndoBar
            task={activeUndo}
            onUndo={triggerActiveUndo}
            onDismiss={dismissUndo}
          />
        )}

        {toasts.map((t) => (
          <div key={t.id} className="toast-item" role="status">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              {renderToneIcon(t.tone)}
              <span style={{ fontSize: '0.9rem' }}>{t.message}</span>
            </div>
            <button
              type="button"
              className="icon-btn"
              aria-label="关闭通知"
              onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* 全局高危确认弹窗（默认焦点锁定在取消/保留 No） */}
      {pendingConfirm && (
        <ConfirmDialog
          title={pendingConfirm.title}
          consequence={pendingConfirm.consequence}
          detail={pendingConfirm.detail}
          cancelLabel={pendingConfirm.cancelLabel ?? '保留原样 (取消)'}
          confirmLabel={pendingConfirm.confirmLabel ?? '确认执行'}
          onCancel={() => handleConfirmChoice(false)}
          onConfirm={() => handleConfirmChoice(true)}
        />
      )}
    </FeedbackContext.Provider>
  );
};

export function useFeedback(): FeedbackContextValue {
  const ctx = useContext(FeedbackContext);
  if (!ctx) {
    throw new Error('useFeedback 必须在 FeedbackProvider 内调用');
  }
  return ctx;
}
