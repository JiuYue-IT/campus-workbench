import React, { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { UndoTask } from '../context/FeedbackContext';

interface UndoBarProps {
  task: UndoTask;
  onUndo: () => void;
  onDismiss: () => void;
}

/**
 * 底部 5 秒可撤回 Undo 条（替代烦人的“你确定吗”弹窗，支持 Ctrl+Z 一键恢复）
 */
export const UndoBar: React.FC<UndoBarProps> = ({ task, onUndo, onDismiss }) => {
  const [remainingMs, setRemainingMs] = useState(task.durationMs);

  useEffect(() => {
    setRemainingMs(task.durationMs);
    const interval = window.setInterval(() => {
      const elapsed = Date.now() - task.createdAt;
      setRemainingMs(Math.max(0, task.durationMs - elapsed));
    }, 100);
    return () => window.clearInterval(interval);
  }, [task]);

  const percent = Math.max(0, Math.min(100, (remainingMs / task.durationMs) * 100));
  const secondsLeft = Math.ceil(remainingMs / 1000);

  return (
    <div className="undo-bar" role="status" aria-live="polite">
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{task.message}</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
          剩余 {secondsLeft} 秒可撤回，也可直接按 <span className="kbd">Ctrl+Z</span> 恢复
        </div>
        <div className="undo-bar__progress" aria-hidden="true">
          <div className="undo-bar__progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
        <button type="button" className="btn btn--primary btn--sm" onClick={onUndo}>
          <RotateCcw size={14} aria-hidden="true" />
          <span>撤回</span>
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-label="关闭撤回提示"
          onClick={onDismiss}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
