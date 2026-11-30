import React, { useState, useRef, useEffect } from 'react';
import { Palette, ChevronDown, Folder } from 'lucide-react';
import { ThemeName } from '../types/index.ts';

interface DashboardHeaderProps {
  theme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  theme,
  onThemeChange,
}) => {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  const themes: { name: ThemeName; label: string; dotColor: string }[] = [
    { name: 'dark-gold', label: 'Dark Gold', dotColor: '#d4af37' },
    { name: 'neon-green', label: 'Neon Green', dotColor: '#00ff88' },
    { name: 'charcoal', label: 'Charcoal Slate', dotColor: '#38bdf8' },
    { name: 'sepia', label: 'Warm Sepia Paper', dotColor: '#92400e' },
  ];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    if (themeMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [themeMenuOpen]);

  return (
    <header className="h-10 bg-[var(--bg-secondary)] border-b border-[var(--border-color-subtle)] px-2.5 flex items-center justify-between select-none relative z-30 font-sans text-[var(--text-primary)] w-full">
      {/* App Identity */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
          <Folder className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
          <span>LocTex</span>
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-color-subtle)]">
            Workspace Dashboard
          </span>
        </div>
      </div>

      <div className="flex-1 h-full mx-4" />

      {/* Theme Switcher */}
      <div className="flex items-center justify-end gap-2 flex-shrink-0">
        <div className="relative" ref={themeMenuRef}>
          <button
            onClick={() => setThemeMenuOpen(!themeMenuOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md hover:bg-[var(--bg-surface-hover)] border border-[var(--border-color-subtle)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer shadow-xs"
            title="Change Appearance Theme"
          >
            <Palette className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span
              className="w-2.5 h-2.5 rounded-full inline-block shadow-sm"
              style={{ backgroundColor: themes.find((t) => t.name === theme)?.dotColor }}
            />
            <span className="text-[11px] font-medium hidden sm:inline">Theme</span>
            <ChevronDown className="w-2.5 h-2.5 text-[var(--text-muted)]" />
          </button>

          {themeMenuOpen && (
            <div className="absolute top-full mt-1.5 right-0 w-44 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-xl shadow-2xl py-1 z-50">
              <div className="px-3 py-1 text-[9px] uppercase tracking-wider text-[var(--text-muted)] font-semibold border-b border-[var(--border-color-subtle)] mb-1">
                Color Themes
              </div>
              {themes.map((t) => (
                <button
                  key={t.name}
                  onClick={() => {
                    onThemeChange(t.name);
                    setThemeMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 hover:bg-[var(--bg-surface-hover)] text-[11px] flex items-center justify-between transition-colors ${
                    theme === t.name
                      ? 'text-[var(--accent-primary)] font-semibold bg-[var(--bg-surface-hover)]/40'
                      : 'text-[var(--text-primary)]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shadow-xs" style={{ backgroundColor: t.dotColor }} />
                    <span>{t.label}</span>
                  </div>
                  {theme === t.name && <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
