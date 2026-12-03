import React from 'react';
import { Laptop, Moon, Sun } from 'lucide-react';
import { Language, ThemeMode } from '../types/simulator';
import { TRANSLATIONS } from '../data/translations';

interface ThemeSwitcherProps {
  lang: Language;
  theme: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  compact?: boolean;
}

export function ThemeSwitcher({ lang, theme, onChangeTheme, compact = false }: ThemeSwitcherProps) {
  const t = TRANSLATIONS[lang];

  const options: { id: ThemeMode; label: string; icon: any }[] = [
    { id: 'light', label: t.theme.light, icon: Sun },
    { id: 'dark', label: t.theme.dark, icon: Moon },
    { id: 'system', label: t.theme.system, icon: Laptop },
  ];

  if (compact) {
    return (
      <div
        className="inline-flex items-center gap-0.5 rounded-lg border border-[#DCE4EC] bg-[#F4F7FA] p-0.5 dark:border-slate-800 dark:bg-slate-900"
        role="group"
        aria-label={t.theme.label}
      >
        {options.map((opt) => {
          const Icon = opt.icon;
          const isActive = theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeTheme(opt.id)}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-white text-[#0F2740] shadow-xs dark:bg-slate-800 dark:text-amber-400'
                  : 'text-[#617386] hover:text-[#0F2740] dark:text-slate-400 dark:hover:text-white'
              }`}
              title={opt.label}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline text-[11px]">{opt.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#324559] dark:text-slate-300">
        {t.theme.label}
      </label>
      <div className="grid grid-cols-3 gap-2.5">
        {options.map((opt) => {
          const Icon = opt.icon;
          const isActive = theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeTheme(opt.id)}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-3.5 text-xs font-semibold transition-all ${
                isActive
                  ? 'border-[#164E7A] bg-[#164E7A]/10 text-[#0F2740] ring-2 ring-[#164E7A]/20 dark:border-amber-400 dark:bg-slate-800 dark:text-amber-300 dark:ring-amber-400/20'
                  : 'border-[#DCE4EC] bg-white text-[#4A5C6F] hover:bg-[#F4F7FA] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'text-[#164E7A] dark:text-amber-400' : 'text-[#617386] dark:text-slate-400'}`} />
              <span className="text-center">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
