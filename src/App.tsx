/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { ActiveTab, Difficulty, Language, Scenario, SessionRecord, TrainingGoal, UserProfile } from './types/simulator';
import { SCENARIOS } from './data/scenarios';
import { TRANSLATIONS } from './data/translations';
import {
  loadCustomScenarios,
  loadSessionHistory,
  saveCustomScenarios,
  saveSessionHistory,
} from './utils/storage';
import { useTheme } from './utils/theme';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { SimulationWorkspace } from './components/SimulationWorkspace';
import { AiChatWorkspace } from './components/AiChatWorkspace';
import { AiVideoChatWorkspace } from './components/AiVideoChatWorkspace';
import { ScenarioCatalog } from './components/ScenarioCatalog';
import { AcademyView } from './components/AcademyView';
import { AnalyticsHistory } from './components/AnalyticsHistory';
import { MethodologyView } from './components/MethodologyView';
import { ProfileView } from './components/ProfileView';

const PROFILE_KEY = 'psycho_double_user_profile_v1';

function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // default
  }
  return {
    name: 'Aleksey Egorik',
    title: 'Senior Communications Officer',
    organization: 'National Training Center',
    completedCoursesIds: [],
    quizScores: {},
  };
}

function saveProfile(p: UserProfile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  } catch {
    // ignore
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('uz');
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const { theme, setTheme } = useTheme();

  const [customScenarios, setCustomScenarios] = useState<Scenario[]>(() =>
    loadCustomScenarios()
  );
  const [sessions, setSessions] = useState<SessionRecord[]>(() =>
    loadSessionHistory()
  );
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());

  const allScenarios = useMemo(
    () => [...SCENARIOS, ...customScenarios],
    [customScenarios]
  );

  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    SCENARIOS[0].id
  );
  const [difficulty, setDifficulty] = useState<Difficulty>('intermediate');
  const [goal, setGoal] = useState<TrainingGoal>('deescalation');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [autoLaunchToken, setAutoLaunchToken] = useState(0);

  const t = TRANSLATIONS[lang];

  const selectedScenario = useMemo(
    () => allScenarios.find((s) => s.id === selectedScenarioId) ?? allScenarios[0],
    [allScenarios, selectedScenarioId]
  );

  const handleAddCustomScenario = (scenario: Scenario) => {
    const next = [scenario, ...customScenarios];
    setCustomScenarios(next);
    saveCustomScenarios(next);
  };

  const handleDeleteCustomScenario = (id: string) => {
    const next = customScenarios.filter((s) => s.id !== id);
    setCustomScenarios(next);
    saveCustomScenarios(next);
    if (selectedScenarioId === id) {
      setSelectedScenarioId(SCENARIOS[0].id);
    }
  };

  const handleSessionComplete = (record: SessionRecord) => {
    const next = [record, ...sessions].slice(0, 50);
    setSessions(next);
    saveSessionHistory(next);
  };

  const handleClearHistory = () => {
    setSessions([]);
    saveSessionHistory([]);
  };

  const handleLaunchScenario = (id: string) => {
    setSelectedScenarioId(id);
    setActiveTab('simulator');
    setAutoLaunchToken((c) => c + 1);
  };

  const handleLaunchAiChat = (id: string) => {
    setSelectedScenarioId(id);
    setActiveTab('ai_chat');
  };

  const handleLaunchAiVideoChat = (id: string) => {
    setSelectedScenarioId(id);
    setActiveTab('ai_video_chat');
  };

  const handleUpdateProfile = (p: UserProfile) => {
    setProfile(p);
    saveProfile(p);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F4F7FA] text-[#152332] dark:bg-[#070D16] dark:text-slate-100">
      <Sidebar
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onChangeTheme={setTheme}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        scenarios={allScenarios}
        selectedScenarioId={selectedScenarioId}
        onSelectScenarioId={setSelectedScenarioId}
        difficulty={difficulty}
        onChangeDifficulty={setDifficulty}
        goal={goal}
        onChangeGoal={setGoal}
        audioEnabled={audioEnabled}
        onToggleAudio={() => setAudioEnabled((v) => !v)}
        onStartSimulation={() => {
          setActiveTab('simulator');
          setAutoLaunchToken((c) => c + 1);
        }}
        onStartAiChat={() => {
          setActiveTab('ai_chat');
        }}
      />

      <div className="flex flex-1 flex-col overflow-y-auto">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#DCE4EC] bg-white/90 px-6 py-3.5 backdrop-blur-sm no-print md:px-8 dark:border-slate-800 dark:bg-slate-900/90">
          <div className="text-sm font-bold text-[#0F2740] dark:text-white">
            PSYCHO-DOUBLE 2.0{' '}
            <span className="text-[#617386] font-normal dark:text-slate-400">
              ·{' '}
              {activeTab === 'ai_chat'
                ? t.nav.aiChat
                : activeTab === 'ai_video_chat'
                  ? t.nav.aiVideoChat
                  : t.nav[activeTab]}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeSwitcher lang={lang} theme={theme} onChangeTheme={setTheme} compact />
            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 hidden sm:block" />
            <span className="text-xs font-semibold text-[#164E7A] dark:text-amber-400">{profile.name}</span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1280px] flex-1 p-6 md:p-8">
          {activeTab === 'dashboard' && (
            <DashboardView
              lang={lang}
              sessions={sessions}
              scenarios={allScenarios}
              onLaunchScenario={handleLaunchScenario}
              onLaunchAiChat={handleLaunchAiChat}
              onLaunchAiVideoChat={handleLaunchAiVideoChat}
              onGoToSimulator={() => setActiveTab('simulator')}
              onGoToAcademy={() => setActiveTab('academy')}
            />
          )}

          {activeTab === 'simulator' && (
            <SimulationWorkspace
              lang={lang}
              onChangeLang={setLang}
              scenarios={allScenarios}
              selectedScenarioId={selectedScenarioId}
              onSelectScenarioId={setSelectedScenarioId}
              difficulty={difficulty}
              onChangeDifficulty={setDifficulty}
              goal={goal}
              onChangeGoal={setGoal}
              autoLaunchToken={autoLaunchToken}
              onSessionComplete={handleSessionComplete}
            />
          )}

          {activeTab === 'ai_chat' && (
            <AiChatWorkspace
              lang={lang}
              scenario={selectedScenario}
              goal={goal}
              onSessionComplete={handleSessionComplete}
            />
          )}

          {activeTab === 'ai_video_chat' && (
            <AiVideoChatWorkspace
              lang={lang}
              scenario={selectedScenario}
              goal={goal}
              onSessionComplete={handleSessionComplete}
            />
          )}

          {activeTab === 'scenarios' && (
            <ScenarioCatalog
              lang={lang}
              scenarios={allScenarios}
              onLaunchScenario={handleLaunchScenario}
              onLaunchAiChat={handleLaunchAiChat}
              onLaunchAiVideoChat={handleLaunchAiVideoChat}
              onAddCustomScenario={handleAddCustomScenario}
              onDeleteCustomScenario={handleDeleteCustomScenario}
            />
          )}

          {activeTab === 'academy' && <AcademyView lang={lang} />}

          {activeTab === 'history' && (
            <AnalyticsHistory
              lang={lang}
              sessions={sessions}
              onClearHistory={handleClearHistory}
              onGoToSimulator={() => setActiveTab('simulator')}
            />
          )}

          {activeTab === 'methodology' && <MethodologyView lang={lang} />}

          {activeTab === 'profile' && (
            <ProfileView
              lang={lang}
              profile={profile}
              theme={theme}
              onChangeTheme={setTheme}
              onUpdateProfile={handleUpdateProfile}
            />
          )}
        </main>

        <footer className="mx-auto w-full max-w-[1280px] px-6 pb-6 pt-2 text-xs text-[#617386] md:px-8 no-print dark:text-slate-400">
          <div className="border-t border-[#DCE4EC] pt-4 dark:border-slate-800">{t.footer}</div>
        </footer>
      </div>
    </div>
  );
}
