import { ActiveTab, Language } from '../types/simulator';
import { TRANSLATIONS } from '../data/translations';

interface TopBarProps {
  lang: Language;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onNewSession: () => void;
}

export function TopBar({ lang, activeTab, onSelectTab, onNewSession }: TopBarProps) {
  const t = TRANSLATIONS[lang];

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'simulator', label: t.nav.simulator },
    { id: 'scenarios', label: t.nav.scenarios },
    { id: 'history', label: t.nav.history },
    { id: 'methodology', label: t.nav.methodology },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE4EC] bg-white/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-5 py-3.5 md:px-8">
        <button
          type="button"
          onClick={() => onSelectTab('simulator')}
          className="text-left text-lg font-extrabold tracking-tight text-[#0F2740] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164E7A]"
        >
          PSYCHO-DOUBLE
        </button>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#516275]"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164E7A] ${
                  isActive
                    ? 'font-semibold text-[#0F2740]'
                    : 'text-[#516275] hover:text-[#0F2740]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#164E7A]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onNewSession}
          className="rounded-lg bg-[#164E7A] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#103B5E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E7A]"
        >
          {t.nav.newSession}
        </button>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-[#EAEFF5] px-5 py-2 text-xs font-medium text-[#516275]"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`py-1 whitespace-nowrap shrink-0 ${
                isActive ? 'font-semibold text-[#164E7A] underline underline-offset-4' : ''
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
