import React, { useEffect, useMemo, useRef, useState } from 'react';
import { HelpCircle, Search, Keyboard, ArrowRight, X } from 'lucide-react';
import { GLOBAL_SHORTCUTS, HelpFaqItem, MODULES, ModuleId } from '../data/terminology';
import { EmptyState } from './EmptyState';

interface HelpModalProps {
  faqs: readonly HelpFaqItem[];
  activeModule: ModuleId;
  initialQuery?: string;
  onClose: () => void;
  onNavigateModule: (id: ModuleId) => void;
}

/**
 * H10 随时可得、易检索、任务导向的帮助系统 (F1)
 * 拒绝静态菜单截图说明书，按用户真实任务组织并支持关键词检索与一键直达。
 */
export const HelpModal: React.FC<HelpModalProps> = ({
  faqs,
  activeModule,
  initialQuery = '',
  onClose,
  onNavigateModule,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [scope, setScope] = useState<'all' | ModuleId | 'shortcuts'>('all');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    searchInputRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs
      .filter((item) => {
        if (scope !== 'all' && scope !== 'shortcuts' && item.moduleId !== scope) {
          return false;
        }
        if (!q) return true;
        const haystack = [
          item.taskTitle,
          item.summary,
          ...item.keywords,
          ...item.steps,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      })
      .sort((a, b) => {
        // 当前所在模块的帮助条目自动置顶（识别优于回忆）
        const aCurrent = a.moduleId === activeModule ? 1 : 0;
        const bCurrent = b.moduleId === activeModule ? 1 : 0;
        return bCurrent - aCurrent;
      });
  }, [faqs, query, scope, activeModule]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div className="modal-panel modal-panel--wide">
        <div className="modal-header">
          <h2 id="help-modal-title" className="modal-title">
            <HelpCircle size={20} style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
            <span>任务导向帮助中心</span>
            <span className="kbd">F1</span>
          </h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="关闭帮助中心"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* 关键词搜索框 */}
          <div style={{ position: 'relative' }}>
            <Search
              size={16}
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              ref={searchInputRef}
              type="search"
              className="input"
              style={{ paddingLeft: '2.25rem' }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="输入想完成的任务关键词，如：退课、撤回、键盘、GPA、高对比度..."
              aria-label="搜索帮助条目"
            />
          </div>

          {/* 范围筛选 Tab */}
          <div className="tab-list" role="tablist" aria-label="帮助分类">
            <button
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={scope === 'all'}
              onClick={() => setScope('all')}
            >
              全部常见任务
            </button>
            {MODULES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={scope === m.id}
                onClick={() => setScope(m.id)}
              >
                {m.shortTitle}
              </button>
            ))}
            <button
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={scope === 'shortcuts'}
              onClick={() => setScope('shortcuts')}
            >
              <Keyboard size={14} aria-hidden="true" />
              <span>快捷键总表</span>
            </button>
          </div>

          {/* 内容区 */}
          {scope === 'shortcuts' ? (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>快捷键</th>
                    <th>生效范围</th>
                    <th>操作说明</th>
                  </tr>
                </thead>
                <tbody>
                  {GLOBAL_SHORTCUTS.map((sc) => (
                    <tr key={sc.keys}>
                      <td>
                        <span className="kbd">{sc.keys}</span>
                      </td>
                      <td>{sc.scope}</td>
                      <td>{sc.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : filteredFaqs.length === 0 ? (
            <EmptyState
              title="未找到匹配的帮助任务"
              description={`没有与“${query}”相关的操作指南，可以尝试缩短关键词或查看全部常见任务。`}
              primaryAction={{
                label: '重置搜索',
                onClick: () => {
                  setQuery('');
                  setScope('all');
                },
              }}
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {filteredFaqs.map((faq) => {
                const mod = MODULES.find((m) => m.id === faq.moduleId);
                return (
                  <article key={faq.id} className="section-group">
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        marginBottom: '0.4rem',
                      }}
                    >
                      <h3 style={{ margin: 0, fontSize: '0.96rem', color: 'var(--text-primary)' }}>
                        {faq.taskTitle}
                      </h3>
                      <span className="status-badge status-badge--info">
                        {mod ? mod.shortTitle : '全局通用'}
                      </span>
                    </div>
                    <p style={{ margin: '0 0 0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {faq.summary}
                    </p>
                    <ol style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                      {faq.steps.map((step, i) => (
                        <li key={i} style={{ marginBottom: '0.2rem' }}>
                          {step}
                        </li>
                      ))}
                    </ol>
                    {mod && faq.targetLabel && (
                      <div style={{ marginTop: '0.65rem', display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn btn--sm"
                          onClick={() => onNavigateModule(mod.id)}
                        >
                          <span>{faq.targetLabel}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn--primary" onClick={onClose}>
            关闭
          </button>
        </div>
      </div>
    </div>
  );
};
