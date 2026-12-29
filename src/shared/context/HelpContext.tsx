import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { HelpFaqItem, INITIAL_HELP_FAQS, ModuleId } from '../data/terminology';
import { HelpModal } from '../components/HelpModal';

interface HelpContextValue {
  isOpen: boolean;
  faqs: readonly HelpFaqItem[];
  openHelp: (initialQuery?: string) => void;
  closeHelp: () => void;
  toggleHelp: () => void;
  registerFaqs: (items: readonly HelpFaqItem[]) => void;
}

const HelpContext = createContext<HelpContextValue | null>(null);

interface HelpProviderProps {
  children: React.ReactNode;
  activeModule: ModuleId;
  onNavigateModule: (id: ModuleId) => void;
}

export const HelpProvider: React.FC<HelpProviderProps> = ({
  children,
  activeModule,
  onNavigateModule,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [initialQuery, setInitialQuery] = useState('');
  const [extraFaqs, setExtraFaqs] = useState<HelpFaqItem[]>([]);

  const openHelp = useCallback((query = '') => {
    setInitialQuery(query);
    setIsOpen(true);
  }, []);

  const closeHelp = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleHelp = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const registerFaqs = useCallback((items: readonly HelpFaqItem[]) => {
    setExtraFaqs((prev) => {
      const existingIds = new Set(prev.map((f) => f.id));
      const baseIds = new Set(INITIAL_HELP_FAQS.map((f) => f.id));
      const next = [...prev];
      for (const item of items) {
        if (!existingIds.has(item.id) && !baseIds.has(item.id)) {
          next.push(item);
        }
      }
      return next;
    });
  }, []);

  const faqs = useMemo(() => [...INITIAL_HELP_FAQS, ...extraFaqs], [extraFaqs]);

  const value = useMemo<HelpContextValue>(
    () => ({
      isOpen,
      faqs,
      openHelp,
      closeHelp,
      toggleHelp,
      registerFaqs,
    }),
    [isOpen, faqs, openHelp, closeHelp, toggleHelp, registerFaqs],
  );

  return (
    <HelpContext.Provider value={value}>
      {children}
      {isOpen && (
        <HelpModal
          faqs={faqs}
          activeModule={activeModule}
          initialQuery={initialQuery}
          onClose={closeHelp}
          onNavigateModule={(id) => {
            onNavigateModule(id);
            closeHelp();
          }}
        />
      )}
    </HelpContext.Provider>
  );
};

export function useHelp(): HelpContextValue {
  const ctx = useContext(HelpContext);
  if (!ctx) {
    throw new Error('useHelp 必须在 HelpProvider 内调用');
  }
  return ctx;
}
