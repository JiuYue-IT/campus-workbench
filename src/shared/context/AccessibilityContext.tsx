import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type ThemeMode = 'light' | 'high-contrast';
export type FontScaleMode = 'standard' | 'large';
export type SimulationMode = 'normal' | 'slow-network' | 'export-error';

interface AccessibilityContextValue {
  theme: ThemeMode;
  fontScale: FontScaleMode;
  simulationMode: SimulationMode;
  toggleTheme: () => void;
  toggleFontScale: () => void;
  setTheme: (mode: ThemeMode) => void;
  setFontScale: (mode: FontScaleMode) => void;
  setSimulationMode: (mode: SimulationMode) => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

const STORAGE_THEME_KEY = 'campus-wb-theme';
const STORAGE_FONT_KEY = 'campus-wb-font-scale';

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    return saved === 'high-contrast' ? 'high-contrast' : 'light';
  });

  const [fontScale, setFontScale] = useState<FontScaleMode>(() => {
    const saved = localStorage.getItem(STORAGE_FONT_KEY);
    return saved === 'large' ? 'large' : 'standard';
  });

  const [simulationMode, setSimulationMode] = useState<SimulationMode>('normal');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.fontScale = fontScale;
    localStorage.setItem(STORAGE_FONT_KEY, fontScale);
  }, [fontScale]);

  const value = useMemo<AccessibilityContextValue>(
    () => ({
      theme,
      fontScale,
      simulationMode,
      toggleTheme: () => setTheme((prev) => (prev === 'light' ? 'high-contrast' : 'light')),
      toggleFontScale: () => setFontScale((prev) => (prev === 'standard' ? 'large' : 'standard')),
      setTheme,
      setFontScale,
      setSimulationMode,
    }),
    [theme, fontScale, simulationMode],
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility 必须在 AccessibilityProvider 内调用');
  }
  return ctx;
}
