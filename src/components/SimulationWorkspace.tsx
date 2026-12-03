import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  HelpCircle,
  Info,
  MessageSquareText,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CompetencyScores,
  DecisionLogItem,
  Difficulty,
  Language,
  Scenario,
  SessionRecord,
  StepOption,
  TrainingGoal,
} from '../types/simulator';
import { COMPETENCY_KEYS, TRANSLATIONS } from '../data/translations';
import { shuffleOptions } from '../utils/storage';
import { TensionCurveChart } from './TensionCurveChart';
import { ResultsView } from './ResultsView';

interface SimulationWorkspaceProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  scenarios: Scenario[];
  selectedScenarioId: string;
  onSelectScenarioId: (id: string) => void;
  difficulty: Difficulty;
  onChangeDifficulty: (d: Difficulty) => void;
  goal: TrainingGoal;
  onChangeGoal: (g: TrainingGoal) => void;
  autoLaunchToken: number;
  onSessionComplete: (record: SessionRecord) => void;
}

type Phase = 'welcome' | 'active' | 'results';

interface ToneAnalysisResult {
  scoreLabel: string;
  toneClass: string;
  notes: string[];
}

function analyzeDraftTone(text: string, lang: Language): ToneAnalysisResult {
  const normalized = text.trim().toLowerCase();
  const notes: string[] = [];
  let positiveSignals = 0;
  let riskSignals = 0;

  const empathyMarkers =
    lang === 'uz'
      ? ['tushun', 'xavotir', 'charchat', 'noqulay', 'uzr', 'birga', 'tinglayman', 'rahmat', 'marhamat', 'keling']
      : ['понима', 'волнен', 'устал', 'неудоб', 'извин', 'вместе', 'слуша', 'спасибо', 'давайте', 'пожалуйста'];

  const escalationMarkers =
    lang === 'uz'
      ? ['tinchlan', 'aybim emas', 'gapirmang', 'mumkin emas', 'haqqingiz yo', 'shunchaki', 'tezroq', 'boring', 'bandman']
      : ['успокойт', 'не моя вина', 'не повышайте', 'не имеете права', 'просто', 'быстрее', 'идите', 'я занят', 'ваши проблемы'];

  if (empathyMarkers.some((m) => normalized.includes(m))) {
    positiveSignals += 1;
    notes.push(
      lang === 'uz'
        ? 'Empatik yoki hamkorlikka undovchi ibora aniqlandi.'
        : 'Обнаружены маркеры эмпатии или приглашения к сотрудничеству.'
    );
  } else {
    notes.push(
      lang === 'uz'
        ? 'Suhbatdosh hissiyotini tan oluvchi ibora qo‘shish tavsiya etiladi («tushunaman», «keling, ko‘raylik»).'
        : 'Рекомендуется добавить признание эмоций собеседника («понимаю», «давайте разберёмся»).'
    );
  }

  if (normalized.includes('?')) {
    positiveSignals += 1;
    notes.push(
      lang === 'uz'
        ? 'Aniqlashtiruvchi savol mavjud — bu diqqatni yechimga qaratadi.'
        : 'Есть уточняющий вопрос — это переводит диалог в конструктив.'
    );
  }

  if (escalationMarkers.some((m) => normalized.includes(m)) || normalized.includes('!')) {
    riskSignals += 1;
    notes.push(
      lang === 'uz'
        ? 'Diqqat: buyruq ohangi, undov belgisi yoki ayblovchi ibora keskinlikni oshirishi mumkin.'
        : 'Внимание: директивные формулировки, упрёки или восклицания могут усилить напряжение.'
    );
  }

  if (normalized.length < 18) {
    notes.push(
      lang === 'uz'
        ? 'Javob juda qisqa — hurmatli murojaat va keyingi qadamni aniqroq yozing.'
        : 'Ответ слишком короткий — добавьте уважительное обращение и следующий шаг.'
    );
  }

  if (riskSignals > 0) {
    return {
      scoreLabel: lang === 'uz' ? 'Keskinlik xavfi bor' : 'Есть риск эскалации',
      toneClass: 'text-[#B83B3B]',
      notes,
    };
  }
  if (positiveSignals >= 2) {
    return {
      scoreLabel: lang === 'uz' ? 'Konstruktiv va empatik ohang' : 'Конструктивный и эмпатичный тон',
      toneClass: 'text-[#1E7E58]',
      notes,
    };
  }
  return {
    scoreLabel: lang === 'uz' ? 'Neytral ohang · Kuchaytirish mumkin' : 'Нейтральный тон · Можно усилить',
    toneClass: 'text-[#A36A16]',
    notes,
  };
}

export function SimulationWorkspace({
  lang,
  onChangeLang,
  scenarios,
  selectedScenarioId,
  onSelectScenarioId,
  difficulty,
  onChangeDifficulty,
  goal,
  onChangeGoal,
  autoLaunchToken,
  onSessionComplete,
}: SimulationWorkspaceProps) {
  const t = TRANSLATIONS[lang];

  const activeScenario = useMemo(
    () => scenarios.find((s) => s.id === selectedScenarioId) ?? scenarios[0],
    [scenarios, selectedScenarioId]
  );

  const [phase, setPhase] = useState<Phase>('welcome');
  const [stepIndex, setStepIndex] = useState(0);
  const [shuffledOpts, setShuffledOpts] = useState<StepOption[]>([]);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState(false);

  const [tension, setTension] = useState(50);
  const [trust, setTrust] = useState(50);
  const [curvePoints, setCurvePoints] = useState<{ step: number; tension: number; trust: number }[]>([]);
  const [decisions, setDecisions] = useState<DecisionLogItem[]>([]);
  const [completedSession, setCompletedSession] = useState<SessionRecord | null>(null);

  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [showHint, setShowHint] = useState(false);
  const [hintUsedThisStep, setHintUsedThisStep] = useState(false);
  const [hintsUsedTotal, setHintsUsedTotal] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  const [showDraftPad, setShowDraftPad] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [draftCheck, setDraftCheck] = useState<ToneAnalysisResult | null>(null);

  const difficultyTimer = t.difficulties[difficulty].timerSec;
  const [secondsLeft, setSecondsLeft] = useState<number | null>(difficultyTimer);
  const [paused, setPaused] = useState(false);
  const stepStartTimeRef = useRef<number>(Date.now());

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakUtterance = useCallback(
    (text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'ru' ? 'ru-RU' : 'uz-UZ';
      utterance.rate = 0.96;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    },
    [lang]
  );

  const startSession = useCallback(
    (targetScenario?: Scenario) => {
      const scenario = targetScenario ?? activeScenario;
      if (!scenario || scenario.steps.length === 0) return;

      stopSpeech();
      const startTension =
        difficulty === 'high'
          ? Math.min(92, scenario.initialTension + 10)
          : scenario.initialTension;
      const startTrust = scenario.initialTrust;

      setPhase('active');
      setStepIndex(0);
      setShuffledOpts(shuffleOptions(scenario.steps[0].options));
      setSelectedOptId(null);
      setTimedOut(false);
      setTension(startTension);
      setTrust(startTrust);
      setCurvePoints([{ step: 0, tension: startTension, trust: startTrust }]);
      setDecisions([]);
      setCompletedSession(null);
      setShowHint(false);
      setHintUsedThisStep(false);
      setHintsUsedTotal(0);
      setShowTranscript(false);
      setShowDraftPad(false);
      setDraftText('');
      setDraftCheck(null);
      setPaused(false);
      setSecondsLeft(t.difficulties[difficulty].timerSec);
      stepStartTimeRef.current = Date.now();
    },
    [activeScenario, difficulty, stopSpeech, t.difficulties]
  );

  // Trigger launch when user clicks launch from Scenario Library or TopBar CTA
  const lastLaunchToken = useRef(autoLaunchToken);
  useEffect(() => {
    if (autoLaunchToken !== lastLaunchToken.current) {
      lastLaunchToken.current = autoLaunchToken;
      startSession();
    }
  }, [autoLaunchToken, startSession]);

  const currentStep = activeScenario?.steps[stepIndex];

  const currentCitizenLine = useMemo(() => {
    if (!currentStep) return '';
    let prefix = '';
    if (stepIndex > 0 && currentStep.adaptivePrefix) {
      if (tension >= 65) {
        prefix = currentStep.adaptivePrefix.highTension[lang] || currentStep.adaptivePrefix.highTension.uz || '';
      } else if (tension < 48) {
        prefix = currentStep.adaptivePrefix.calm[lang] || currentStep.adaptivePrefix.calm.uz || '';
      }
    }
    return `${prefix}${currentStep.speakerUtterance[lang] || currentStep.speakerUtterance.uz || ''}`;
  }, [currentStep, lang, stepIndex, tension]);

  // Auto-speak when audioEnabled and step changes
  useEffect(() => {
    if (phase === 'active' && audioEnabled && currentCitizenLine) {
      speakUtterance(currentCitizenLine);
    }
    return () => {
      stopSpeech();
    };
  }, [phase, stepIndex, audioEnabled, currentCitizenLine, speakUtterance, stopSpeech]);

  const recordDecision = useCallback(
    (opt: StepOption, wasTimeout: boolean) => {
      if (!currentStep || selectedOptId !== null || timedOut) return;

      const elapsedSec = Math.max(
        1,
        Math.round((Date.now() - stepStartTimeRef.current) / 1000)
      );

      const newTension = Math.max(
        5,
        Math.min(100, tension + opt.tensionDelta + (wasTimeout ? 8 : 0))
      );
      const newTrust = Math.max(
        0,
        Math.min(100, trust + opt.trustDelta - (wasTimeout ? 5 : 0))
      );

      const optimalOpt =
        currentStep.options.find((o) => o.quality === 'optimal') ?? currentStep.options[0];

      const logItem: DecisionLogItem = {
        stepIndex,
        stepId: currentStep.id,
        citizenLine: currentCitizenLine,
        chosenOptionId: opt.id,
        chosenText: opt.text[lang] || opt.text.uz || '',
        optimalText: optimalOpt.text[lang] || optimalOpt.text.uz || '',
        quality: wasTimeout ? 'escalating' : opt.quality,
        technique: opt.technique[lang] || opt.technique.uz || '',
        rationale: opt.rationale[lang] || opt.rationale.uz || '',
        tensionAfter: newTension,
        trustAfter: newTrust,
        responseTimeSec: elapsedSec,
        usedHint: hintUsedThisStep,
        timedOut: wasTimeout,
        scores: wasTimeout
          ? {
              respect: Math.max(0, opt.scores.respect - 1),
              listening: Math.max(0, opt.scores.listening - 1),
              empathy: Math.max(0, opt.scores.empathy - 1),
              clarification: Math.max(0, opt.scores.clarification - 1),
              deescalation: Math.max(0, opt.scores.deescalation - 1),
            }
          : opt.scores,
      };

      setSelectedOptId(opt.id);
      setTimedOut(wasTimeout);
      setTension(newTension);
      setTrust(newTrust);
      setCurvePoints((prev) => [
        ...prev,
        { step: stepIndex + 1, tension: newTension, trust: newTrust },
      ]);
      setDecisions((prev) => [...prev, logItem]);
    },
    [
      currentCitizenLine,
      currentStep,
      hintUsedThisStep,
      lang,
      selectedOptId,
      stepIndex,
      tension,
      timedOut,
      trust,
    ]
  );

  // Countdown timer effect for Intermediate / High difficulties
  useEffect(() => {
    if (
      phase !== 'active' ||
      difficultyTimer === null ||
      paused ||
      selectedOptId !== null ||
      timedOut
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          // Timeout triggers worst/lowest option penalty
          if (currentStep) {
            const worstOpt =
              [...currentStep.options].sort(
                (a, b) =>
                  a.scores.deescalation +
                  a.scores.empathy -
                  (b.scores.deescalation + b.scores.empathy)
              )[0] ?? currentStep.options[0];
            recordDecision(worstOpt, true);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [
    currentStep,
    difficultyTimer,
    paused,
    phase,
    recordDecision,
    selectedOptId,
    timedOut,
  ]);

  const handleNextStep = useCallback(() => {
    if (!activeScenario || (selectedOptId === null && !timedOut)) return;

    if (stepIndex < activeScenario.steps.length - 1) {
      const nextIdx = stepIndex + 1;
      setStepIndex(nextIdx);
      setShuffledOpts(shuffleOptions(activeScenario.steps[nextIdx].options));
      setSelectedOptId(null);
      setTimedOut(false);
      setShowHint(false);
      setHintUsedThisStep(false);
      setShowDraftPad(false);
      setDraftText('');
      setDraftCheck(null);
      setPaused(false);
      setSecondsLeft(t.difficulties[difficulty].timerSec);
      stepStartTimeRef.current = Date.now();
    } else {
      // Finalize session
      stopSpeech();
      const maxPerCompetency = activeScenario.steps.length * 2;
      const sums: CompetencyScores = {
        respect: 0,
        listening: 0,
        empathy: 0,
        clarification: 0,
        deescalation: 0,
      };
      let timeSum = 0;

      for (const d of decisions) {
        timeSum += d.responseTimeSec;
        for (const key of COMPETENCY_KEYS) {
          sums[key] += d.scores[key];
        }
      }

      const competenciesPct: CompetencyScores = {
        respect: Math.round((sums.respect / maxPerCompetency) * 100),
        listening: Math.round((sums.listening / maxPerCompetency) * 100),
        empathy: Math.round((sums.empathy / maxPerCompetency) * 100),
        clarification: Math.round((sums.clarification / maxPerCompetency) * 100),
        deescalation: Math.round((sums.deescalation / maxPerCompetency) * 100),
      };

      const totalEarned = COMPETENCY_KEYS.reduce((acc, k) => acc + sums[k], 0);
      const totalMax = maxPerCompetency * COMPETENCY_KEYS.length;
      const overallPct = Math.round((totalEarned / totalMax) * 100);

      const record: SessionRecord = {
        id: `sess_${Date.now()}`,
        completedAt: new Date().toISOString(),
        scenarioId: activeScenario.id,
        scenarioName: activeScenario.name,
        difficulty,
        goal,
        overallPct,
        competenciesPct,
        avgResponseTimeSec: Math.round(timeSum / Math.max(1, decisions.length)),
        finalTension: tension,
        finalTrust: trust,
        hintsUsed: hintsUsedTotal,
        mode: 'structured',
        decisions,
      };

      setCompletedSession(record);
      setPhase('results');
      onSessionComplete(record);
    }
  }, [
    activeScenario,
    decisions,
    difficulty,
    goal,
    hintsUsedTotal,
    onSessionComplete,
    selectedOptId,
    stepIndex,
    stopSpeech,
    t.difficulties,
    tension,
    timedOut,
    trust,
  ]);

  // Keyboard shortcuts (1, 2, 3 and Enter)
  useEffect(() => {
    if (phase !== 'active') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT' || target.tagName === 'SELECT')) {
        return;
      }
      if (selectedOptId === null && !timedOut) {
        if (e.key === '1' && shuffledOpts[0]) recordDecision(shuffledOpts[0], false);
        if (e.key === '2' && shuffledOpts[1]) recordDecision(shuffledOpts[1], false);
        if (e.key === '3' && shuffledOpts[2]) recordDecision(shuffledOpts[2], false);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleNextStep();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNextStep, phase, recordDecision, selectedOptId, shuffledOpts, timedOut]);

  const currentDecision =
    decisions.length > stepIndex ? decisions[stepIndex] : null;

  return (
    <div className="space-y-6">
      {/* Workspace Masthead */}
      <section className="rounded-2xl border border-[#DCE4EC] bg-white px-6 py-6 md:px-8 no-print dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#164E7A] dark:text-amber-400">{t.hero.kicker}</p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F2740] sm:text-3xl dark:text-white">
              {t.hero.title}
            </h1>
            <p className="mt-2 text-sm text-[#4A5C6F] dark:text-slate-300">{t.hero.subtitle}</p>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-[#EEF2F6] p-1 self-start md:self-auto dark:bg-slate-800">
            <button
              type="button"
              onClick={() => onChangeLang('uz')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                lang === 'uz'
                  ? 'bg-white text-[#0F2740] shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-[#516275] hover:text-[#0F2740] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              O‘zbekcha
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ru')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                lang === 'ru'
                  ? 'bg-white text-[#0F2740] shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-[#516275] hover:text-[#0F2740] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              Русский
            </button>
          </div>
        </div>
      </section>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">
        {/* Left Control & Concept Deck */}
        <aside className="rounded-2xl border border-[#DCE4EC] bg-white p-5 no-print">
          <h2 className="text-base font-bold text-[#0F2740]">{t.sidebar.settingsTitle}</h2>

          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="scenario-select"
                className="mb-1.5 block text-xs font-semibold text-[#324559]"
              >
                {t.sidebar.scenarioLabel}
              </label>
              <select
                id="scenario-select"
                value={activeScenario?.id ?? ''}
                onChange={(e) => onSelectScenarioId(e.target.value)}
                className="w-full rounded-lg border border-[#DCE4EC] bg-white px-3 py-2.5 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none"
              >
                {scenarios.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="difficulty-select"
                className="mb-1.5 block text-xs font-semibold text-[#324559]"
              >
                {t.sidebar.difficultyLabel}
              </label>
              <select
                id="difficulty-select"
                value={difficulty}
                onChange={(e) => onChangeDifficulty(e.target.value as Difficulty)}
                className="w-full rounded-lg border border-[#DCE4EC] bg-white px-3 py-2.5 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none"
              >
                {(['beginner', 'intermediate', 'high'] as Difficulty[]).map((d) => (
                  <option key={d} value={d}>
                    {t.difficulties[d].label}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-[#617386]">{t.difficulties[difficulty].desc}</p>
            </div>

            <div>
              <label
                htmlFor="goal-select"
                className="mb-1.5 block text-xs font-semibold text-[#324559]"
              >
                {t.sidebar.goalLabel}
              </label>
              <select
                id="goal-select"
                value={goal}
                onChange={(e) => onChangeGoal(e.target.value as TrainingGoal)}
                className="w-full rounded-lg border border-[#DCE4EC] bg-white px-3 py-2.5 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none"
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

            <div className="flex items-center justify-between rounded-lg border border-[#E5ECF2] bg-[#FAFBFD] px-3 py-2.5">
              <span className="text-xs font-semibold text-[#324559]">{t.sidebar.audioLabel}</span>
              <button
                type="button"
                onClick={() => {
                  const next = !audioEnabled;
                  setAudioEnabled(next);
                  if (!next) stopSpeech();
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  audioEnabled
                    ? 'bg-[#164E7A] text-white'
                    : 'bg-[#E5ECF2] text-[#324559] hover:bg-[#D7E1EB]'
                }`}
              >
                {audioEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                {audioEnabled ? t.sidebar.audioOn : t.sidebar.audioOff}
              </button>
            </div>

            <button
              type="button"
              onClick={() => startSession()}
              className="w-full rounded-lg bg-[#164E7A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103B5E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E7A]"
            >
              {phase === 'active' ? t.stage.restart : t.sidebar.startButton}
            </button>
          </div>

          <div className="mt-6 border-t border-[#E5ECF2] pt-5">
            <h3 className="text-xs font-bold text-[#0F2740]">{t.sidebar.evaluateTitle}</h3>
            <ul className="mt-2.5 space-y-2 text-xs text-[#4A5C6F]">
              {COMPETENCY_KEYS.map((key) => (
                <li key={key} className="flex items-baseline justify-between gap-2">
                  <span className="font-medium text-[#152332]">{t.competencies[key].label}</span>
                  <span className="font-mono text-[11px] text-[#708294]">0–2</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-[#617386]">{t.sidebar.disclaimer}</p>
          </div>
        </aside>

        {/* Right Interactive Stage */}
        <section className="min-h-[580px] rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8">
          {phase === 'welcome' && (
            <div className="space-y-7">
              <div>
                <h2 className="text-2xl font-bold text-[#0F2740]">{t.welcome.title}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4A5C6F]">
                  {t.welcome.lead}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5ECF2] bg-[#FAFBFD] p-5">
                <h3 className="text-sm font-bold text-[#0F2740]">{t.welcome.howTitle}</h3>
                <ol className="mt-3 space-y-2 text-sm text-[#324559]">
                  {t.welcome.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="font-mono text-xs font-semibold text-[#164E7A] pt-0.5 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold text-[#0F2740]">{t.welcome.featuresTitle}</h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {t.welcome.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#E5ECF2] bg-[#FAFBFD] p-4"
                    >
                      <div className="text-sm font-bold text-[#0F2740]">{feat.title}</div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#516275]">
                        {feat.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5ECF2] pt-5">
                <p className="max-w-xl text-xs text-[#617386]">{t.welcome.note}</p>
                <button
                  type="button"
                  onClick={() => startSession()}
                  className="rounded-lg bg-[#164E7A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103B5E]"
                >
                  {t.sidebar.startButton}
                </button>
              </div>
            </div>
          )}

          {phase === 'active' && activeScenario && currentStep && (
            <div className="space-y-5">
              {/* Stage metadata & Timer */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#516275]">
                  <span className="font-semibold text-[#0F2740]">
                    {t.stage.stepOf
                      .replace('{current}', String(stepIndex + 1))
                      .replace('{total}', String(activeScenario.steps.length))}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t.stage.difficultyPrefix} {t.difficulties[difficulty].label}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{t.goals[goal]}</span>
                </div>

                <div className="flex items-center gap-2">
                  {difficultyTimer !== null ? (
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums ${
                          secondsLeft !== null && secondsLeft <= 7
                            ? 'text-[#B83B3B]'
                            : 'text-[#0F2740]'
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" />
                        {paused ? t.stage.paused : `${secondsLeft ?? 0}s`}
                      </span>
                      {selectedOptId === null && !timedOut && (
                        <button
                          type="button"
                          onClick={() => setPaused((p) => !p)}
                          className="inline-flex items-center gap-1 rounded-md border border-[#DCE4EC] bg-white px-2.5 py-1 text-xs font-semibold text-[#324559] hover:bg-[#F4F7FA]"
                        >
                          {paused ? (
                            <>
                              <Play className="h-3 w-3" /> {t.stage.resumeBtn}
                            </>
                          ) : (
                            <>
                              <Pause className="h-3 w-3" /> {t.stage.pauseBtn}
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  ) : (
                    <span className="text-xs font-medium text-[#617386]">
                      {t.stage.timerLabel}: {t.stage.unlimited}
                    </span>
                  )}
                </div>
              </div>

              {/* Step Progress Bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8EEF4]">
                <div
                  className="h-full bg-[#B88B32] transition-all duration-200"
                  style={{
                    width: `${
                      ((stepIndex + (selectedOptId !== null || timedOut ? 1 : 0)) /
                        activeScenario.steps.length) *
                      100
                    }%`,
                  }}
                />
              </div>

              {/* Live Emotional Dynamics Chart */}
              <TensionCurveChart
                points={curvePoints}
                totalSteps={activeScenario.steps.length}
                lang={lang}
              />

              {/* Scenario Context */}
              <div className="rounded-xl border border-[#E5ECF2] bg-[#FAFBFD] px-4 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#0F2740]">{activeScenario.name[lang]}</h2>
                  <span className="text-xs text-[#617386]">{activeScenario.personaRole[lang]}</span>
                </div>
                <p className="mt-1 text-xs text-[#4A5C6F]">{activeScenario.description[lang]}</p>
              </div>

              {/* Collapsible Transcript History */}
              {decisions.length > 0 && (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowTranscript((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164E7A] hover:underline"
                  >
                    {showTranscript ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                    {t.stage.transcriptToggle} ({decisions.length})
                  </button>
                  {showTranscript && (
                    <div className="mt-2 space-y-2 rounded-xl border border-[#E5ECF2] bg-[#FAFBFD] p-3.5 text-xs">
                      {decisions.map((d) => (
                        <div key={d.stepId} className="space-y-1 border-b border-[#E5ECF2] pb-2 last:border-b-0 last:pb-0">
                          <p className="text-[#4A5C6F]">
                            <strong className="text-[#0F2740]">{t.stage.citizenLabel}:</strong>{' '}
                            {d.citizenLine}
                          </p>
                          <p className="text-[#152332]">
                            <strong className="text-[#164E7A]">{t.stage.officerLabel}:</strong>{' '}
                            {d.chosenText}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Citizen Utterance */}
              <div className="flex items-start gap-3.5 pt-1">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E8EEF4] text-xs font-bold text-[#0F2740]">
                  {activeScenario.avatarInitials}
                </div>
                <div className="flex-1 rounded-2xl rounded-tl-xs border border-[#DCE4EC] bg-[#F4F7FA] p-4">
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wide text-[#516275]">
                      {t.stage.citizenLabel} · {activeScenario.personaRole[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakUtterance(currentCitizenLine)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#164E7A] hover:underline"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      {isSpeaking ? t.stage.speaking : t.stage.speakBtn}
                    </button>
                  </div>
                  <p className="text-base font-medium leading-relaxed text-[#152332]">
                    {currentCitizenLine}
                  </p>
                </div>
              </div>

              {/* Prompt + Optional Hint & Draft Sandbox Toggles */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <h3 className="text-sm font-bold text-[#0F2740]">{t.stage.yourTurn}</h3>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowDraftPad((v) => !v);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4EC] bg-white px-3 py-1.5 text-xs font-semibold text-[#324559] hover:bg-[#F4F7FA]"
                  >
                    <MessageSquareText className="h-3.5 w-3.5 text-[#164E7A]" />
                    {lang === 'uz' ? 'O‘z javobini mashq qilish' : 'Потренировать свой ответ'}
                  </button>

                  {selectedOptId === null && !timedOut && (
                    <button
                      type="button"
                      onClick={() => {
                        if (!showHint) {
                          setShowHint(true);
                          if (!hintUsedThisStep) {
                            setHintUsedThisStep(true);
                            setHintsUsedTotal((c) => c + 1);
                          }
                        } else {
                          setShowHint(false);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4EC] bg-white px-3 py-1.5 text-xs font-semibold text-[#324559] hover:bg-[#F4F7FA]"
                    >
                      <HelpCircle className="h-3.5 w-3.5 text-[#B88B32]" />
                      {t.stage.hintBtn}
                    </button>
                  )}
                </div>
              </div>

              {/* Psychological Hint Panel */}
              {showHint && (
                <div className="rounded-xl border border-[#EAD59E] bg-[#FEF9EE] p-3.5 text-xs text-[#4C3812]">
                  <div className="font-bold">{t.stage.hintTitle}</div>
                  <p className="mt-1 leading-relaxed">{currentStep.hint[lang]}</p>
                </div>
              )}

              {/* Optional Free-Text Phrasing Sandbox */}
              {showDraftPad && (
                <div className="rounded-xl border border-[#DCE4EC] bg-[#FAFBFD] p-4 space-y-2.5">
                  <label
                    htmlFor="draft-response"
                    className="block text-xs font-semibold text-[#0F2740]"
                  >
                    {lang === 'uz'
                      ? 'Javob variantini tanlashdan oldin o‘z jumlangizni yozib tekshiring:'
                      : 'Сформулируйте свой вариант ответа и проверьте тональность перед выбором:'}
                  </label>
                  <textarea
                    id="draft-response"
                    rows={2}
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    placeholder={
                      lang === 'uz'
                        ? 'Masalan: Sizni tushunyapman, keling masalani birga aniqlashtiraylik...'
                        : 'Например: Понимаю ваше беспокойство, давайте спокойно проверим...'
                    }
                    className="w-full rounded-lg border border-[#DCE4EC] bg-white px-3 py-2 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={draftText.trim().length < 4}
                      onClick={() => setDraftCheck(analyzeDraftTone(draftText, lang))}
                      className="rounded-lg bg-[#164E7A] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#103B5E] disabled:opacity-45"
                    >
                      {lang === 'uz' ? 'Ohangni tekshirish' : 'Проверить тон'}
                    </button>
                    {draftCheck && (
                      <span className={`text-xs font-semibold ${draftCheck.toneClass}`}>
                        {draftCheck.scoreLabel}
                      </span>
                    )}
                  </div>
                  {draftCheck && (
                    <ul className="list-disc space-y-1 pl-4 text-xs text-[#4A5C6F]">
                      {draftCheck.notes.map((n, idx) => (
                        <li key={idx}>{n}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* Options List */}
              <div className="grid gap-2.5">
                {shuffledOpts.map((opt, idx) => {
                  const isLocked = selectedOptId !== null || timedOut;
                  const isChosen = selectedOptId === opt.id;
                  const isOptimal = opt.quality === 'optimal';

                  let cardStyle =
                    'border-[#DCE4EC] bg-white text-[#152332] hover:border-[#164E7A] hover:bg-[#F5F9FD]';
                  if (isLocked) {
                    if (isChosen && opt.quality === 'optimal') {
                      cardStyle = 'border-[#1E7E58] bg-[#F4FAF7] text-[#152332]';
                    } else if (isChosen && opt.quality === 'partial') {
                      cardStyle = 'border-[#B88B32] bg-[#FEF9EE] text-[#152332]';
                    } else if (isChosen && opt.quality === 'escalating') {
                      cardStyle = 'border-[#B83B3B] bg-[#FDF4F4] text-[#152332]';
                    } else if (isOptimal) {
                      cardStyle = 'border-[#BEE0CE] bg-[#F8FCFA] text-[#152332]';
                    } else {
                      cardStyle = 'border-[#E5ECF2] bg-[#FAFBFD] text-[#708294] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isLocked}
                      onClick={() => recordDecision(opt, false)}
                      className={`flex items-start gap-3 rounded-xl border p-4 text-left text-sm transition-colors duration-150 ${cardStyle}`}
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#5C6E82] tabular-nums">
                        {idx + 1}.
                      </span>
                      <span className="flex-1 leading-relaxed">{opt.text[lang]}</span>
                      {isLocked && isOptimal && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E7E58]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#708294]">{t.stage.keyboardTip}</p>

              {/* Feedback Panel */}
              {currentDecision && (
                <div
                  aria-live="polite"
                  className={`rounded-xl border p-4 ${
                    currentDecision.quality === 'optimal'
                      ? 'border-[#BEE0CE] bg-[#F4FAF7]'
                      : currentDecision.quality === 'partial'
                        ? 'border-[#EAD59E] bg-[#FEF9EE]'
                        : 'border-[#ECC2C2] bg-[#FDF4F4]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0F2740]">
                      {currentDecision.quality === 'optimal' ? (
                        <CheckCircle2 className="h-4 w-4 text-[#1E7E58]" />
                      ) : currentDecision.quality === 'partial' ? (
                        <Info className="h-4 w-4 text-[#A36A16]" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-[#B83B3B]" />
                      )}
                      <span>
                        {currentDecision.quality === 'optimal'
                          ? t.stage.qualities.optimal
                          : currentDecision.quality === 'partial'
                            ? t.stage.qualities.partial
                            : t.stage.qualities.escalating}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#324559]">
                      {t.stage.tensionLabel}: {currentDecision.tensionAfter}% ·{' '}
                      {t.stage.trustLabel}: {currentDecision.trustAfter}%
                    </span>
                  </div>

                  {currentDecision.timedOut && (
                    <p className="mt-2 text-xs font-semibold text-[#B83B3B]">
                      {t.stage.timeoutNotice}
                    </p>
                  )}

                  <p className="mt-2 text-xs font-semibold text-[#324559]">
                    {t.stage.techniquePrefix} {currentDecision.technique}
                  </p>
                  <p className="mt-1 text-sm text-[#152332]">{currentDecision.rationale}</p>
                </div>
              )}

              {/* Bottom Stage Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {(selectedOptId !== null || timedOut) && (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="rounded-lg bg-[#164E7A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103B5E]"
                  >
                    {stepIndex === activeScenario.steps.length - 1
                      ? t.stage.viewResults
                      : t.stage.nextStep}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startSession()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#324559] transition-colors hover:bg-[#F4F7FA]"
                >
                  <RotateCcw className="h-4 w-4" />
                  {t.stage.restart}
                </button>
              </div>
            </div>
          )}

          {phase === 'results' && completedSession && (
            <ResultsView
              session={completedSession}
              lang={lang}
              onRetry={() => startSession()}
              onNewTraining={() => setPhase('welcome')}
            />
          )}
        </section>
      </div>
    </div>
  );
}
