import { useEffect } from 'react';
import { MODULES, ModuleId } from '../data/terminology';
import { isEditableTarget } from '../utils/validators';

interface GlobalShortcutOptions {
  onToggleHelp: () => void;
  onTriggerUndo: () => boolean;
  onNavigateModule: (id: ModuleId) => void;
}

/**
 * 全局快捷键调度器：
 * - F1：随时打开/关闭任务导向帮助中心（拦截浏览器默认 F1 帮助）
 * - Alt+1 ~ Alt+4：在 4 个模块之间快速切换
 * - Ctrl+Z：非文本编辑焦点时触发底部 5 秒 Undo 撤回条
 */
export function useGlobalShortcuts({
  onToggleHelp,
  onTriggerUndo,
  onNavigateModule,
}: GlobalShortcutOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // F1 帮助入口
      if (event.key === 'F1') {
        event.preventDefault();
        onToggleHelp();
        return;
      }

      // Alt + 1~4 快速切模块
      if (event.altKey && !event.ctrlKey && !event.metaKey) {
        const index = Number(event.key) - 1;
        if (index >= 0 && index < MODULES.length) {
          event.preventDefault();
          onNavigateModule(MODULES[index].id);
          return;
        }
      }

      // Ctrl+Z 撤回（输入框打字时留给浏览器原生文本撤回，不抢占）
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z' && !event.shiftKey) {
        if (!isEditableTarget(event.target)) {
          const handled = onTriggerUndo();
          if (handled) {
            event.preventDefault();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onToggleHelp, onTriggerUndo, onNavigateModule]);
}
