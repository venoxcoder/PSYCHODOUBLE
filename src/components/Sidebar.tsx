import { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  History,
  LayoutDashboard,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  User,
  Users,
  Video,
} from 'lucide-react';
import { ActiveTab, Difficulty, Language, Scenario, ThemeMode, TrainingGoal } from '../types/simulator';
import { TRANSLATIONS } from '../data/translations';
import { Laptop, Moon, Sun } from 'lucide-react';

interface SidebarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  scenarios: Scenario[];
  selectedScenarioId: string;
  onSelectScenarioId: (id: string) => void;
  difficulty: Difficulty;
  onChangeDifficulty: (d: Difficulty) => void;
  goal: TrainingGoal;
  onChangeGoal: (g: TrainingGoal) => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onStartSimulation: () => void;
  onStartAiChat: () => void;
}

export function Sidebar({
  lang,
  onChangeLang,
  theme,
  onChangeTheme,
  activeTab,
  onSelectTab,
  scenarios,
  selectedScenarioId,
  onSelectScenarioId,
  difficulty,
  onChangeDifficulty,
  goal,
  onChangeGoal,
  audioEnabled,
  onToggleAudio,
  onStartSimulation,
  onStartAiChat,
}: SidebarProps) {
  const t = TRANSLATIONS[lang];
  const [collapsed, setCollapsed] = useState(false);

  const navItems: { id: ActiveTab; label: string; icon: any }[] = [
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'simulator', label: t.nav.simulator, icon: Users },
    { id: 'ai_chat', label: t.nav.aiChat, icon: MessageSquare },
    { id: 'ai_video_chat', label: t.nav.aiVideoChat, icon: Video },
    { id: 'scenarios', label: t.nav.scenarios, icon: BookOpen },
    { id: 'academy', label: t.nav.academy, icon: ShieldCheck },
    { id: 'history', label: t.nav.history, icon: History },
    { id: 'methodology', label: t.nav.methodology, icon: BarChart3 },
    { id: 'profile', label: t.nav.profile, icon: User },
  ];

  return (
    <aside
      className={`relative flex flex-col border-r border-[#DCE4EC] bg-[#0F2740] text-white transition-all duration-300 no-print ${
        collapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Brand & Collapse Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        {!collapsed && (
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#B88B32] font-extrabold text-[#0F2740]">
              PD
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-wider text-white">PSYCHO-DOUBLE</div>
              <div className="text-[10px] text-[#B88B32] font-semibold tracking-wide">2.0 AI TRAINER</div>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
          title={collapsed ? t.sidebar.expand : t.sidebar.collapse}
        >
          {collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
        </button>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-[#B88B32] text-[#0F2740] shadow-md'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Simulator Quick Settings (Visible when expanded) */}
      {!collapsed && (
        <div className="border-t border-white/10 bg-black/20 p-4 space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white/90">{t.sidebar.settingsTitle}</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onChangeLang('uz')}
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  lang === 'uz' ? 'bg-[#B88B32] text-[#0F2740]' : 'text-white/60 hover:text-white'
                }`}
              >
                UZ
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ru')}
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  lang === 'ru' ? 'bg-[#B88B32] text-[#0F2740]' : 'text-white/60 hover:text-white'
                }`}
              >
                RU
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  lang === 'en' ? 'bg-[#B88B32] text-[#0F2740]' : 'text-white/60 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-[11px] font-medium text-white/70">{t.theme.label}</span>
            <div className="flex items-center gap-1 bg-[#0A1D30] rounded-lg p-0.5 border border-white/15">
              <button
                type="button"
                onClick={() => onChangeTheme('light')}
                className={`rounded p-1 text-[10px] font-bold transition-colors ${
                  theme === 'light' ? 'bg-[#B88B32] text-[#0F2740]' : 'text-white/60 hover:text-white'
                }`}
                title={t.theme.light}
              >
                <Sun className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                className={`rounded p-1 text-[10px] font-bold transition-colors ${
                  theme === 'dark' ? 'bg-[#B88B32] text-[#0F2740]' : 'text-white/60 hover:text-white'
                }`}
                title={t.theme.dark}
              >
                <Moon className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('system')}
                className={`rounded p-1 text-[10px] font-bold transition-colors ${
                  theme === 'system' ? 'bg-[#B88B32] text-[#0F2740]' : 'text-white/60 hover:text-white'
                }`}
                title={t.theme.system}
              >
                <Laptop className="h-3 w-3" />
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium text-white/70">
              {t.sidebar.scenarioLabel}
            </label>
            <select
              value={selectedScenarioId}
              onChange={(e) => onSelectScenarioId(e.target.value)}
              className="w-full rounded-lg border border-white/20 bg-[#0A1D30] px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#B88B32]"
            >
              {scenarios.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium text-white/70">
              {t.sidebar.difficultyLabel}
            </label>
            <select
              value={difficulty}
              onChange={(e) => onChangeDifficulty(e.target.value as Difficulty)}
              className="w-full rounded-lg border border-white/20 bg-[#0A1D30] px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#B88B32]"
            >
              {(['beginner', 'intermediate', 'high'] as Difficulty[]).map((d) => (
                <option key={d} value={d}>
                  {t.difficulties[d].label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium text-white/70">
              {t.sidebar.goalLabel}
            </label>
            <select
              value={goal}
              onChange={(e) => onChangeGoal(e.target.value as TrainingGoal)}
              className="w-full rounded-lg border border-white/20 bg-[#0A1D30] px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#B88B32]"
            >
              {(
                [
                  'deescalation',
                  'active_listening',
                  'effective_questioning',
                  'emotional_stability',
                ] as TrainingGoal[]
              ).map((g) => (
                <option key={g} value={g}>
                  {t.goals[g]}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={onStartSimulation}
              className="rounded-lg bg-[#B88B32] px-3 py-2 text-xs font-extrabold text-[#0F2740] transition-colors hover:brightness-110"
            >
              {t.sidebar.startButton}
            </button>
            <button
              type="button"
              onClick={onStartAiChat}
              className="rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              {t.nav.aiChat}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
