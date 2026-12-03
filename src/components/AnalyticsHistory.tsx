import { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { CompetencyScores, Language, SessionRecord } from '../types/simulator';
import { COMPETENCY_KEYS, TRANSLATIONS } from '../data/translations';
import { CompetencyRadar } from './CompetencyRadar';
import { ResultsView } from './ResultsView';

interface AnalyticsHistoryProps {
  lang: Language;
  sessions: SessionRecord[];
  onClearHistory: () => void;
  onGoToSimulator: () => void;
}

export function AnalyticsHistory({
  lang,
  sessions,
  onClearHistory,
  onGoToSimulator,
}: AnalyticsHistoryProps) {
  const t = TRANSLATIONS[lang];
  const [inspectedId, setInspectedId] = useState<string | null>(null);

  const inspectedSession = useMemo(
    () => sessions.find((s) => s.id === inspectedId) ?? null,
    [inspectedId, sessions]
  );

  const aggregates = useMemo(() => {
    if (sessions.length === 0) return null;
    const avgOverall = Math.round(
      sessions.reduce((acc, s) => acc + s.overallPct, 0) / sessions.length
    );

    const avgCompetencies: CompetencyScores = {
      respect: 0,
      listening: 0,
      empathy: 0,
      clarification: 0,
      deescalation: 0,
    };

    for (const key of COMPETENCY_KEYS) {
      avgCompetencies[key] = Math.round(
        sessions.reduce((acc, s) => acc + s.competenciesPct[key], 0) / sessions.length
      );
    }

    const sorted = [...COMPETENCY_KEYS].sort(
      (a, b) => avgCompetencies[b] - avgCompetencies[a]
    );

    return {
      avgOverall,
      avgCompetencies,
      bestSkill: sorted[0],
      focusSkill: sorted[sorted.length - 1],
    };
  }, [sessions]);

  if (inspectedSession) {
    return (
      <div className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8">
        <ResultsView
          session={inspectedSession}
          lang={lang}
          onBack={() => setInspectedId(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#0F2740] dark:text-white">{t.history.title}</h1>
          <p className="mt-1.5 text-sm text-[#4A5C6F] dark:text-slate-300">{t.history.subtitle}</p>
        </div>

        {sessions.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4EC] bg-white px-3.5 py-2 text-xs font-semibold text-[#B83B3B] transition-colors hover:bg-[#FDF4F4] dark:border-slate-800 dark:bg-slate-800 dark:text-rose-400 dark:hover:bg-slate-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {t.history.clearBtn}
          </button>
        )}
      </div>

      {sessions.length === 0 || !aggregates ? (
        <div className="rounded-2xl border border-[#DCE4EC] bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-[#0F2740] dark:text-white">{t.history.emptyTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#516275] dark:text-slate-300">{t.history.emptyDesc}</p>
          <button
            type="button"
            onClick={onGoToSimulator}
            className="mt-5 rounded-lg bg-[#164E7A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103B5E] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
          >
            {t.history.startNow}
          </button>
        </div>
      ) : (
        <>
          {/* 4 KPI Strip */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#DCE4EC] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-medium text-[#5C6E82] dark:text-slate-400">{t.history.sessionsCount}</div>
              <div className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#0F2740] dark:text-white">
                {sessions.length}
              </div>
            </div>
            <div className="rounded-2xl border border-[#DCE4EC] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-medium text-[#5C6E82] dark:text-slate-400">{t.history.avgScore}</div>
              <div className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#164E7A] dark:text-amber-400">
                {aggregates.avgOverall}%
              </div>
            </div>
            <div className="rounded-2xl border border-[#DCE4EC] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-medium text-[#5C6E82] dark:text-slate-400">{t.history.bestSkill}</div>
              <div className="mt-1.5 text-base font-bold text-[#1E7E58] dark:text-emerald-400">
                {t.competencies[aggregates.bestSkill].label}
              </div>
              <div className="font-mono text-xs tabular-nums text-[#5C6E82] dark:text-slate-400">
                {aggregates.avgCompetencies[aggregates.bestSkill]}%
              </div>
            </div>
            <div className="rounded-2xl border border-[#DCE4EC] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-medium text-[#5C6E82] dark:text-slate-400">{t.history.focusSkill}</div>
              <div className="mt-1.5 text-base font-bold text-[#A36A16] dark:text-amber-400">
                {t.competencies[aggregates.focusSkill].label}
              </div>
              <div className="font-mono text-xs tabular-nums text-[#5C6E82] dark:text-slate-400">
                {aggregates.avgCompetencies[aggregates.focusSkill]}%
              </div>
            </div>
          </div>

          {/* Radar + Recent Table */}
          <div className="grid items-start gap-6 lg:grid-cols-[340px_1fr]">
            <div className="rounded-2xl border border-[#DCE4EC] bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="mb-3 text-base font-bold text-[#0F2740] dark:text-white">{t.results.radarTitle}</h2>
              <CompetencyRadar scores={aggregates.avgCompetencies} lang={lang} />
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#DCE4EC] bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-[#E5ECF2] px-6 py-4 dark:border-slate-800">
                <h2 className="text-base font-bold text-[#0F2740] dark:text-white">{t.history.recentTitle}</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5ECF2] bg-[#FAFBFD] text-xs font-semibold text-[#516275] dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300">
                      <th className="px-5 py-3">{t.history.colDate}</th>
                      <th className="px-5 py-3">{t.history.colScenario}</th>
                      <th className="px-5 py-3">{t.history.colDifficulty}</th>
                      <th className="px-5 py-3 text-right">{t.history.colScore}</th>
                      <th className="px-5 py-3 text-right">{t.history.colTime}</th>
                      <th className="px-5 py-3 text-right">{t.history.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAEFF5] dark:divide-slate-800">
                    {sessions.map((s) => {
                      const d = new Date(s.completedAt);
                      const dateStr = d.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'uz-UZ', {
                        day: '2-digit',
                        month: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                      });
                      return (
                        <tr key={s.id} className="hover:bg-[#FAFBFD] dark:hover:bg-slate-800/50">
                          <td className="px-5 py-3 font-mono text-xs text-[#516275] tabular-nums whitespace-nowrap dark:text-slate-400">
                            {dateStr}
                          </td>
                          <td className="px-5 py-3 font-medium text-[#152332] dark:text-white">
                            {s.scenarioName[lang]}
                          </td>
                          <td className="px-5 py-3 text-xs text-[#516275] dark:text-slate-400">
                            {t.difficulties[s.difficulty].label}
                          </td>
                          <td className="px-5 py-3 text-right font-mono font-semibold tabular-nums text-[#0F2740] dark:text-white">
                            {s.overallPct}%
                          </td>
                          <td className="px-5 py-3 text-right font-mono text-xs tabular-nums text-[#516275] dark:text-slate-400">
                            {s.avgResponseTimeSec} {t.results.secUnit}
                          </td>
                          <td className="px-5 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => setInspectedId(s.id)}
                              className="text-xs font-semibold text-[#164E7A] hover:underline whitespace-nowrap dark:text-amber-400"
                            >
                              {t.history.inspectBtn}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
