import { useState } from 'react';
import { Plus, Trash2, Play } from 'lucide-react';
import { Language, Scenario, ScenarioStep } from '../types/simulator';
import { TRANSLATIONS } from '../data/translations';

interface ScenarioCatalogProps {
  lang: Language;
  scenarios: Scenario[];
  onLaunchScenario: (id: string) => void;
  onLaunchAiChat: (id: string) => void;
  onLaunchAiVideoChat: (id: string) => void;
  onAddCustomScenario: (scenario: Scenario) => void;
  onDeleteCustomScenario: (id: string) => void;
}

type FilterMode = 'all' | 'built_in' | 'custom';

interface DraftStep {
  say: string;
  optimal: string;
  partial: string;
  bad: string;
  rationale: string;
}

const emptySteps = (): DraftStep[] => [
  { say: '', optimal: '', partial: '', bad: '', rationale: '' },
  { say: '', optimal: '', partial: '', bad: '', rationale: '' },
  { say: '', optimal: '', partial: '', bad: '', rationale: '' },
];

export function ScenarioCatalog({
  lang,
  scenarios,
  onLaunchScenario,
  onLaunchAiChat,
  onLaunchAiVideoChat,
  onAddCustomScenario,
  onDeleteCustomScenario,
}: ScenarioCatalogProps) {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<FilterMode>('all');
  const [showBuilder, setShowBuilder] = useState(false);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [steps, setSteps] = useState<DraftStep[]>(emptySteps);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredScenarios = scenarios.filter((s) => {
    if (filter === 'built_in') return !s.isCustom;
    if (filter === 'custom') return Boolean(s.isCustom);
    return true;
  });

  const handleStepChange = (idx: number, field: keyof DraftStep, value: string) => {
    setSteps((prev) =>
      prev.map((st, i) => (i === idx ? { ...st, [field]: value } : st))
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid =
      name.trim() &&
      role.trim() &&
      description.trim() &&
      steps.every(
        (s) => s.say.trim() && s.optimal.trim() && s.partial.trim() && s.bad.trim() && s.rationale.trim()
      );

    if (!isValid) {
      setErrorMsg(t.library.validationError);
      return;
    }

    const id = `custom_${Date.now()}`;
    const catText = category.trim() || (lang === 'uz' ? 'Maxsus vaziyat' : 'Пользовательский кейс');

    const builtSteps: ScenarioStep[] = steps.map((st, idx) => ({
      id: `${id}_step_${idx + 1}`,
      speakerUtterance: { uz: st.say.trim(), ru: st.say.trim() },
      hint: {
        uz: 'Suhbatdosh hissiyotini tan oling va xotirjam aniqlashtiruvchi savol bering.',
        ru: 'Признайте эмоции собеседника и задайте спокойный уточняющий вопрос.',
      },
      options: [
        {
          id: `${id}_${idx}_opt`,
          text: { uz: st.optimal.trim(), ru: st.optimal.trim() },
          scores: { respect: 2, listening: 2, empathy: 2, clarification: 2, deescalation: 2 },
          tensionDelta: -18,
          trustDelta: 18,
          technique: { uz: 'Konstruktiv yondashuv', ru: 'Конструктивный подход' },
          rationale: { uz: st.rationale.trim(), ru: st.rationale.trim() },
          quality: 'optimal',
        },
        {
          id: `${id}_${idx}_part`,
          text: { uz: st.partial.trim(), ru: st.partial.trim() },
          scores: { respect: 1, listening: 1, empathy: 0, clarification: 1, deescalation: 1 },
          tensionDelta: 4,
          trustDelta: -4,
          technique: { uz: 'Formal javob', ru: 'Формальный ответ' },
          rationale: {
            uz: 'Bu javob neytral bo‘lsa-da, empatiya va aniqlikni kuchaytirish mumkin.',
            ru: 'Ответ допустим, однако не хватает эмпатии и ясного шага.',
          },
          quality: 'partial',
        },
        {
          id: `${id}_${idx}_bad`,
          text: { uz: st.bad.trim(), ru: st.bad.trim() },
          scores: { respect: 0, listening: 0, empathy: 0, clarification: 0, deescalation: 0 },
          tensionDelta: 18,
          trustDelta: -18,
          technique: { uz: 'Keskin reaksiya', ru: 'Резкая реакция' },
          rationale: {
            uz: 'Bosim yoki sovuq munosabat vaziyatni keskinlashtiradi.',
            ru: 'Давление или резкий тон усиливают конфликт.',
          },
          quality: 'escalating',
        },
      ],
    }));

    const initials = name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('');

    const newScenario: Scenario = {
      id,
      category: { uz: catText, ru: catText },
      name: { uz: name.trim(), ru: name.trim() },
      personaRole: { uz: role.trim(), ru: role.trim() },
      avatarInitials: initials || 'MS',
      description: { uz: description.trim(), ru: description.trim() },
      initialTension: 62,
      initialTrust: 32,
      estimatedMinutes: 3,
      isCustom: true,
      steps: builtSteps,
    };

    onAddCustomScenario(newScenario);
    setName('');
    setRole('');
    setCategory('');
    setDescription('');
    setSteps(emptySteps());
    setErrorMsg(null);
    setShowBuilder(false);
    setFilter('all');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#0F2740] dark:text-white">{t.library.title}</h1>
          <p className="mt-1.5 text-sm text-[#4A5C6F] dark:text-slate-300">{t.library.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowBuilder((v) => !v);
            setErrorMsg(null);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-[#164E7A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103B5E] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
        >
          <Plus className="h-4 w-4" />
          {showBuilder ? t.library.cancelCreate : t.library.createToggle}
        </button>
      </div>

      {/* Custom Scenario Builder */}
      {showBuilder && (
        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8"
        >
          <h2 className="text-lg font-bold text-[#0F2740]">{t.library.builderTitle}</h2>

          {errorMsg && (
            <div className="rounded-lg border border-[#ECC2C2] bg-[#FDF4F4] px-4 py-3 text-xs font-medium text-[#B83B3B]">
              {errorMsg}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#324559]">
                {t.library.builderName}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[#DCE4EC] px-3 py-2 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#324559]">
                {t.library.builderRole}
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-lg border border-[#DCE4EC] px-3 py-2 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#324559]">
                {t.library.builderCategory}
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-[#DCE4EC] px-3 py-2 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#324559]">
              {t.library.builderDesc}
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-[#DCE4EC] px-3 py-2 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none"
            />
          </div>

          <div className="space-y-4">
            {steps.map((st, idx) => (
              <div
                key={idx}
                className="space-y-3 rounded-xl border border-[#E5ECF2] bg-[#FAFBFD] p-4"
              >
                <div className="text-xs font-bold text-[#0F2740]">0{idx + 1}.</div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#324559]">
                    {t.library.builderStepSay}
                  </label>
                  <input
                    type="text"
                    value={st.say}
                    onChange={(e) => handleStepChange(idx, 'say', e.target.value)}
                    className="w-full rounded-lg border border-[#DCE4EC] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#1E7E58]">
                      {t.library.builderOptOptimal}
                    </label>
                    <input
                      type="text"
                      value={st.optimal}
                      onChange={(e) => handleStepChange(idx, 'optimal', e.target.value)}
                      className="w-full rounded-lg border border-[#DCE4EC] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#A36A16]">
                      {t.library.builderOptPartial}
                    </label>
                    <input
                      type="text"
                      value={st.partial}
                      onChange={(e) => handleStepChange(idx, 'partial', e.target.value)}
                      className="w-full rounded-lg border border-[#DCE4EC] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#B83B3B]">
                      {t.library.builderOptBad}
                    </label>
                    <input
                      type="text"
                      value={st.bad}
                      onChange={(e) => handleStepChange(idx, 'bad', e.target.value)}
                      className="w-full rounded-lg border border-[#DCE4EC] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#324559]">
                    {t.library.builderRationale}
                  </label>
                  <input
                    type="text"
                    value={st.rationale}
                    onChange={(e) => handleStepChange(idx, 'rationale', e.target.value)}
                    className="w-full rounded-lg border border-[#DCE4EC] bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-lg bg-[#164E7A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103B5E]"
            >
              {t.library.saveScenario}
            </button>
            <button
              type="button"
              onClick={() => setShowBuilder(false)}
              className="rounded-lg border border-[#DCE4EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#324559] hover:bg-[#F4F7FA]"
            >
              {t.library.cancelCreate}
            </button>
          </div>
        </form>
      )}

      {/* Segmented Filter Control */}
      <div className="inline-flex items-center gap-1 rounded-lg bg-[#E9EEF4] p-1 dark:bg-slate-800">
        {(
          [
            { id: 'all', label: t.library.filterAll },
            { id: 'built_in', label: t.library.filterBuiltIn },
            { id: 'custom', label: t.library.filterCustom },
          ] as { id: FilterMode; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              filter === tab.id
                ? 'bg-white text-[#0F2740] shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-[#516275] hover:text-[#0F2740] dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Scenario Cards Grid (zero pills, single-level borders) */}
      <div className="grid gap-5 md:grid-cols-2">
        {filteredScenarios.map((scenario) => (
          <article
            key={scenario.id}
            className="flex flex-col justify-between rounded-2xl border border-[#DCE4EC] bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between gap-3 text-xs text-[#5C6E82] dark:text-slate-400">
                <span>
                  {scenario.category[lang]} · {scenario.steps.length} {t.library.stepsCount} ·{' '}
                  {scenario.estimatedMinutes} {t.library.minutesUnit}
                </span>
                {scenario.isCustom && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomScenario(scenario.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#B83B3B] hover:underline dark:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {t.library.deleteBtn}
                  </button>
                )}
              </div>

              <h2 className="mt-2 text-lg font-bold text-[#0F2740] dark:text-white">{scenario.name[lang]}</h2>
              <p className="mt-0.5 text-xs font-medium text-[#164E7A] dark:text-amber-400">
                {scenario.personaRole[lang]}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5C6F] dark:text-slate-300">
                {scenario.description[lang]}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAEFF5] pt-4 dark:border-slate-800">
              <span className="font-mono text-xs text-[#5C6E82] tabular-nums dark:text-slate-400">
                {t.stage.tensionLabel}: {scenario.initialTension}%
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onLaunchScenario(scenario.id)}
                  className="rounded-lg bg-[#164E7A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#103B5E] dark:bg-[#164E7A] dark:hover:bg-[#1E6299]"
                >
                  {t.library.launchBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onLaunchAiChat(scenario.id)}
                  className="rounded-lg border border-[#DCE4EC] bg-white px-3 py-2 text-xs font-semibold text-[#164E7A] hover:bg-[#F4F7FA] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  AI Chat
                </button>
                <button
                  type="button"
                  onClick={() => onLaunchAiVideoChat(scenario.id)}
                  className="rounded-lg bg-[#B88B32] px-3 py-2 text-xs font-bold text-[#0F2740] hover:brightness-110"
                >
                  🎥 Video & Ovoz
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
