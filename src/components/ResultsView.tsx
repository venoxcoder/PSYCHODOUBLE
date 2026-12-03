import { useState } from 'react';
import { Check, Copy, Printer, RotateCcw, ArrowRight } from 'lucide-react';
import { Language, SessionRecord } from '../types/simulator';
import { COMPETENCY_KEYS, TRANSLATIONS } from '../data/translations';
import { CompetencyRadar } from './CompetencyRadar';

interface ResultsViewProps {
  session: SessionRecord;
  lang: Language;
  onRetry?: () => void;
  onNewTraining?: () => void;
  onBack?: () => void;
}

export function ResultsView({
  session,
  lang,
  onRetry,
  onNewTraining,
  onBack,
}: ResultsViewProps) {
  const t = TRANSLATIONS[lang];
  const [copied, setCopied] = useState(false);

  const summaryText =
    session.overallPct >= 80
      ? t.results.summaryStrong
      : session.overallPct >= 55
        ? t.results.summaryMedium
        : t.results.summaryNeedsWork;

  const sortedCompetencies = [...COMPETENCY_KEYS].sort(
    (a, b) => session.competenciesPct[a] - session.competenciesPct[b]
  );

  const recommendations: string[] = [];
  for (const key of sortedCompetencies) {
    if (session.competenciesPct[key] < 75 && recommendations.length < 3) {
      recommendations.push(`${t.competencies[key].label}: ${t.competencies[key].desc}`);
    }
  }
  if (session.finalTension > 55) {
    recommendations.push(
      lang === 'uz'
        ? 'Yakuniy keskinlik yuqori bo‘lib qoldi. Murojaatchining hissiyotini tan olish va xotirjam sur’atda aniq yechim taklif qilishga ko‘proq e’tibor qarating.'
        : 'Итоговое напряжение осталось повышенным. Уделите больше внимания признанию эмоций и спокойному темпу диалога.'
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      lang === 'uz'
        ? 'Barcha mezonlar bo‘yicha yuqori natija. Endi stress-rejim (yuqori murakkablik) darajasida tezkor qaror qabul qilishni mashq qilib ko‘ring.'
        : 'Отличный баланс по всем компетенциям. Попробуйте пройти этот же сценарий на высоком уровне сложности с ограничением времени.'
    );
  }

  const handleCopyReport = async () => {
    const lines = [
      `PSYCHO-DOUBLE — ${t.results.title}`,
      `${session.scenarioName[lang]} (${t.difficulties[session.difficulty].label})`,
      `${t.results.overallScore}: ${session.overallPct}%`,
      `${t.results.finalTension}: ${session.finalTension}% · ${t.results.finalTrust}: ${session.finalTrust}%`,
      '',
      ...COMPETENCY_KEYS.map(
        (key) => `- ${t.competencies[key].label}: ${session.competenciesPct[key]}%`
      ),
      '',
      `${t.results.recommendationsTitle}:`,
      ...recommendations.map((r) => `* ${r}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5ECF2] pb-5">
        <div>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mb-2 text-xs font-semibold text-[#164E7A] hover:underline"
            >
              ← {t.history.backToList}
            </button>
          )}
          <h2 className="text-2xl font-bold text-[#0F2740]">{t.results.title}</h2>
          <p className="mt-1 text-sm text-[#516275]">
            {session.scenarioName[lang]} · {t.difficulties[session.difficulty].label} ·{' '}
            {summaryText}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={handleCopyReport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4EC] bg-white px-3.5 py-2 text-xs font-semibold text-[#152332] transition-colors hover:bg-[#F4F7FA]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#1E7E58]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? t.results.copied : t.results.copyBtn}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4EC] bg-white px-3.5 py-2 text-xs font-semibold text-[#152332] transition-colors hover:bg-[#F4F7FA]"
          >
            <Printer className="h-3.5 w-3.5" />
            {t.results.printBtn}
          </button>
        </div>
      </div>

      {/* 4 KPI summary strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-[#DCE4EC] bg-[#FAFBFD] p-4">
          <div className="text-xs font-medium text-[#5C6E82]">{t.results.overallScore}</div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#0F2740]">
            {session.overallPct}%
          </div>
        </div>
        <div className="rounded-xl border border-[#DCE4EC] bg-[#FAFBFD] p-4">
          <div className="text-xs font-medium text-[#5C6E82]">{t.results.avgResponse}</div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#0F2740]">
            {session.avgResponseTimeSec} {t.results.secUnit}
          </div>
        </div>
        <div className="rounded-xl border border-[#DCE4EC] bg-[#FAFBFD] p-4">
          <div className="text-xs font-medium text-[#5C6E82]">{t.results.finalTension}</div>
          <div
            className={`mt-1 font-mono text-2xl font-semibold tabular-nums ${
              session.finalTension >= 60 ? 'text-[#B83B3B]' : 'text-[#1E7E58]'
            }`}
          >
            {session.finalTension}%
          </div>
        </div>
        <div className="rounded-xl border border-[#DCE4EC] bg-[#FAFBFD] p-4">
          <div className="text-xs font-medium text-[#5C6E82]">{t.results.finalTrust}</div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#164E7A]">
            {session.finalTrust}%
          </div>
        </div>
      </div>

      {/* Radar + Competency Bars */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[#DCE4EC] bg-white p-5">
          <h3 className="mb-3 text-base font-bold text-[#0F2740]">{t.results.radarTitle}</h3>
          <CompetencyRadar scores={session.competenciesPct} lang={lang} />
          <div className="mt-3 text-center text-xs text-[#5C6E82]">
            {t.results.hintsUsedLabel}{' '}
            <span className="font-mono font-semibold tabular-nums text-[#152332]">
              {session.hintsUsed}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE4EC] bg-white p-5">
          <h3 className="mb-4 text-base font-bold text-[#0F2740]">{t.results.breakdownTitle}</h3>
          <div className="space-y-3.5">
            {COMPETENCY_KEYS.map((key) => {
              const val = session.competenciesPct[key];
              const barColor =
                val >= 80 ? 'bg-[#1E7E58]' : val >= 55 ? 'bg-[#B88B32]' : 'bg-[#B83B3B]';
              return (
                <div key={key}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#152332]">
                      {t.competencies[key].label}
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-[#0F2740]">
                      {val}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAEFF5]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                      style={{ width: `${val}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-[#617386]">{t.competencies[key].desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="rounded-xl border border-[#DCE4EC] bg-[#FAFBFD] p-5">
        <h3 className="mb-2.5 text-base font-bold text-[#0F2740]">
          {t.results.recommendationsTitle}
        </h3>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#324559]">
          {recommendations.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </div>

      {/* Step-by-step replay */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-[#0F2740]">{t.results.replayTitle}</h3>
        <div className="divide-y divide-[#E5ECF2] rounded-xl border border-[#DCE4EC] bg-white">
          {session.decisions.map((item) => {
            const qualityLabel =
              item.quality === 'optimal'
                ? t.stage.qualities.optimal
                : item.quality === 'partial'
                  ? t.stage.qualities.partial
                  : t.stage.qualities.escalating;
            const qualityColor =
              item.quality === 'optimal'
                ? 'text-[#1E7E58]'
                : item.quality === 'partial'
                  ? 'text-[#A36A16]'
                  : 'text-[#B83B3B]';

            return (
              <div key={item.stepId} className="p-4 sm:p-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#5C6E82]">
                    {item.stepIndex + 1}-bosqich · {item.technique}
                  </span>
                  <span className={`font-semibold ${qualityColor}`}>{qualityLabel}</span>
                </div>
                <p className="text-sm font-medium text-[#152332]">“{item.citizenLine}”</p>
                <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                  <div className="rounded-lg border border-[#E5ECF2] bg-[#FAFBFD] p-3">
                    <div className="mb-1 font-semibold text-[#516275]">{t.results.yourChoice}</div>
                    <p className="text-[#152332]">{item.chosenText}</p>
                  </div>
                  {item.quality !== 'optimal' && (
                    <div className="rounded-lg border border-[#D4E7DE] bg-[#F4FAF7] p-3">
                      <div className="mb-1 font-semibold text-[#1E7E58]">
                        {t.results.optimalChoice}
                      </div>
                      <p className="text-[#152332]">{item.optimalText}</p>
                    </div>
                  )}
                </div>
                <p className="mt-2.5 text-xs text-[#516275]">{item.rationale}</p>
              </div>
            );
          })}
        </div>
      </div>

      {(onRetry || onNewTraining) && (
        <div className="flex flex-wrap items-center gap-3 pt-2 no-print">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 rounded-lg bg-[#164E7A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103B5E]"
            >
              <RotateCcw className="h-4 w-4" />
              {t.results.retryBtn}
            </button>
          )}
          {onNewTraining && (
            <button
              type="button"
              onClick={onNewTraining}
              className="inline-flex items-center gap-2 rounded-lg border border-[#DCE4EC] bg-white px-5 py-2.5 text-sm font-semibold text-[#152332] transition-colors hover:bg-[#F4F7FA]"
            >
              {t.results.newBtn}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
