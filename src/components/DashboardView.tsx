import { useMemo } from 'react';
import { Award, BookOpen, Clock, Play, Shield, TrendingUp, Users } from 'lucide-react';
import { Language, Scenario, SessionRecord } from '../types/simulator';
import { TRANSLATIONS } from '../data/translations';

interface DashboardViewProps {
  lang: Language;
  sessions: SessionRecord[];
  scenarios: Scenario[];
  onLaunchScenario: (id: string) => void;
  onLaunchAiChat: (id: string) => void;
  onLaunchAiVideoChat: (id: string) => void;
  onGoToSimulator: () => void;
  onGoToAcademy: () => void;
}

export function DashboardView({
  lang,
  sessions,
  scenarios,
  onLaunchScenario,
  onLaunchAiChat,
  onLaunchAiVideoChat,
  onGoToSimulator,
  onGoToAcademy,
}: DashboardViewProps) {
  const t = TRANSLATIONS[lang];

  const stats = useMemo(() => {
    if (sessions.length === 0) {
      return { count: 0, avgScore: 0, avgEmpathy: 0, avgDeescalation: 0 };
    }
    const count = sessions.length;
    const avgScore = Math.round(sessions.reduce((acc, s) => acc + s.overallPct, 0) / count);
    const avgEmpathy = Math.round(
      sessions.reduce((acc, s) => acc + s.competenciesPct.empathy, 0) / count
    );
    const avgDeescalation = Math.round(
      sessions.reduce((acc, s) => acc + s.competenciesPct.deescalation, 0) / count
    );
    return { count, avgScore, avgEmpathy, avgDeescalation };
  }, [sessions]);

  const recommended = scenarios.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#DCE4EC] bg-gradient-to-r from-[#0F2740] to-[#164E7A] p-6 text-white md:p-8">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block rounded-full bg-[#B88B32] px-3 py-1 text-[11px] font-extrabold text-[#0F2740] uppercase tracking-wide">
            PSYCHO-DOUBLE 2.0 AI TRAINER
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t.hero.title}
          </h1>
          <p className="mt-2 text-sm text-white/80 leading-relaxed">{t.hero.subtitle}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onGoToSimulator}
              className="inline-flex items-center gap-2 rounded-xl bg-[#B88B32] px-5 py-2.5 text-xs font-bold text-[#0F2740] transition-transform hover:scale-105"
            >
              <Play className="h-4 w-4" />
              {t.sidebar.startButton}
            </button>
            <button
              type="button"
              onClick={onGoToAcademy}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <BookOpen className="h-4 w-4" />
              {t.nav.academy}
            </button>
          </div>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#DCE4EC] bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-[#5C6E82] dark:text-slate-400">
            <span className="text-xs font-medium">{t.dashboard.sessionsCount}</span>
            <Users className="h-5 w-5 text-[#164E7A] dark:text-amber-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#0F2740] dark:text-white">
            {stats.count}
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCE4EC] bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-[#5C6E82] dark:text-slate-400">
            <span className="text-xs font-medium">{t.dashboard.avgScore}</span>
            <Award className="h-5 w-5 text-[#B88B32] dark:text-amber-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#0F2740] dark:text-white">
            {stats.avgScore}%
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCE4EC] bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-[#5C6E82] dark:text-slate-400">
            <span className="text-xs font-medium">{t.dashboard.avgEmpathy}</span>
            <TrendingUp className="h-5 w-5 text-[#1E7E58] dark:text-emerald-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#0F2740] dark:text-white">
            {stats.avgEmpathy}%
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCE4EC] bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-[#5C6E82] dark:text-slate-400">
            <span className="text-xs font-medium">{t.dashboard.avgDeescalation}</span>
            <Shield className="h-5 w-5 text-[#164E7A] dark:text-cyan-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#0F2740] dark:text-white">
            {stats.avgDeescalation}%
          </div>
        </div>
      </div>

      {/* Recommended Scenarios & Personal Tips */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-base font-bold text-[#0F2740] dark:text-white">{t.dashboard.recommendedTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {recommended.map((sc) => (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE4EC] bg-white p-5 transition-all hover:border-[#164E7A] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/60"
              >
                <div>
                  <div className="text-[11px] font-semibold text-[#164E7A] dark:text-amber-400">
                    {sc.category[lang]} · {sc.estimatedMinutes} {t.library.minutesUnit}
                  </div>
                  <h3 className="mt-1 text-base font-bold text-[#0F2740] dark:text-white">{sc.name[lang]}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#516275] line-clamp-2 dark:text-slate-300">
                    {sc.description[lang]}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#EAEFF5] pt-3 dark:border-slate-800">
                  <span className="font-mono text-[11px] text-[#5C6E82] dark:text-slate-400">
                    Tension: {sc.initialTension}%
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onLaunchScenario(sc.id)}
                      className="rounded-lg bg-[#164E7A] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#103B5E] dark:bg-[#164E7A] dark:hover:bg-[#1E6299]"
                    >
                      {t.dashboard.startQuick}
                    </button>
                    <button
                      type="button"
                      onClick={() => onLaunchAiChat(sc.id)}
                      className="rounded-lg border border-[#DCE4EC] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#164E7A] hover:bg-[#F4F7FA] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      AI Chat
                    </button>
                    <button
                      type="button"
                      onClick={() => onLaunchAiVideoChat(sc.id)}
                      className="rounded-lg bg-[#B88B32] px-2.5 py-1.5 text-xs font-bold text-[#0F2740] hover:brightness-110"
                    >
                      🎥 Video
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-base font-bold text-[#0F2740] dark:text-white">{t.dashboard.personalTipsTitle}</h2>
          <div className="rounded-2xl border border-[#DCE4EC] bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="rounded-xl border border-[#EAEFF5] bg-[#FAFBFD] p-3.5 text-xs leading-relaxed text-[#324559] dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
              <div className="font-bold text-[#0F2740] mb-1 dark:text-amber-400">💡 Pro Tip #1</div>
              {lang === 'uz'
                ? 'Suhbatdoshning hissiyotini tan olish (validatsiya) nizoning 50% kuchini darhol pasaytiradi.'
                : lang === 'ru'
                  ? 'Валидация эмоций собеседника мгновенно снижает накал конфликта вдвое.'
                  : 'Validating the interlocutor emotions instantly diffuses half the conflict intensity.'}
            </div>
            <div className="rounded-xl border border-[#EAEFF5] bg-[#FAFBFD] p-3.5 text-xs leading-relaxed text-[#324559] dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
              <div className="font-bold text-[#0F2740] mb-1 dark:text-amber-400">💡 Pro Tip #2</div>
              {lang === 'uz'
                ? 'Buyruq ohangi o‘rniga ochiq va aniqlashtiruvchi savollardan foydalaning.'
                : lang === 'ru'
                  ? 'Заменяйте директивы открытыми вопросами для поиска совместного решения.'
                  : 'Replace directives with open questions to foster cooperative problem solving.'}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Sessions List */}
      <div className="rounded-2xl border border-[#DCE4EC] bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-base font-bold text-[#0F2740] dark:text-white">{t.dashboard.recentTitle}</h2>
        {sessions.length === 0 ? (
          <div className="py-8 text-center text-sm text-[#617386] dark:text-slate-400">{t.dashboard.emptyHistory}</div>
        ) : (
          <div className="divide-y divide-[#EAEFF5] dark:divide-slate-800">
            {sessions.slice(0, 5).map((s) => (
              <div key={s.id} className="flex flex-wrap items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <div>
                  <div className="text-sm font-bold text-[#0F2740] dark:text-white">{s.scenarioName[lang]}</div>
                  <div className="text-xs text-[#617386] dark:text-slate-400">
                    {t.difficulties[s.difficulty].label} ·{' '}
                    {new Date(s.completedAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-bold tabular-nums text-[#164E7A] dark:text-amber-400">
                    {s.overallPct}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
