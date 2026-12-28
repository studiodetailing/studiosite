'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const THEME_KEY = 'tds_theme';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const isLight = document.documentElement.classList.contains('light');
    setTheme(isLight ? 'light' : 'dark');
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to Day theme' : 'Switch to Night theme'}
      title={theme === 'dark' ? 'Day Mode' : 'Night Mode'}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 text-xs font-medium text-[var(--text)] transition hover:border-[var(--accent)]"
    >
      {theme === 'dark' ? (
        <>
          <Sun className="h-4 w-4 text-[#ff7a3d]" />
          <span className="hidden sm:inline">Day</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-[#e85d25]" />
          <span className="hidden sm:inline">Night</span>
        </>
      )}
    </button>
  );
}
