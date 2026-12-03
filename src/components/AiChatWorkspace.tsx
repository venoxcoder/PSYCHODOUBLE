import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Sparkles, Volume2, VolumeX, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { ChatMessageItem, CompetencyScores, Language, Scenario, SessionRecord, TrainingGoal } from '../types/simulator';
import { TRANSLATIONS } from '../data/translations';
import { TensionCurveChart } from './TensionCurveChart';
import { ResultsView } from './ResultsView';

interface AiChatWorkspaceProps {
  lang: Language;
  scenario: Scenario;
  goal: TrainingGoal;
  onSessionComplete: (record: SessionRecord) => void;
}

export function AiChatWorkspace({ lang, scenario, goal, onSessionComplete }: AiChatWorkspaceProps) {
  const t = TRANSLATIONS[lang];

  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [tension, setTension] = useState(scenario.initialTension);
  const [trust, setTrust] = useState(scenario.initialTrust);
  const [curvePoints, setCurvePoints] = useState<{ step: number; tension: number; trust: number }[]>([
    { step: 0, tension: scenario.initialTension, trust: scenario.initialTrust },
  ]);
  const [turnCount, setTurnCount] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [completedSession, setCompletedSession] = useState<SessionRecord | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakText = useCallback(
    (text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !audioEnabled) return;
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'uz-UZ';
      utt.onstart = () => setIsSpeaking(true);
      utt.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utt);
    },
    [audioEnabled, lang]
  );

  // Initial persona greeting
  useEffect(() => {
    const greeting =
      lang === 'uz'
        ? `Salom! Men ${scenario.name[uzSafe(lang)]} vaziyatidaman. Siz bilan gaplashishga tayyorman, ammo muammom hal bo‘lmasa tinchlanmayman.`
        : lang === 'ru'
          ? `Здравствуйте! Я нахожусь в ситуации «${scenario.name.ru}». Готов обсудить вопрос, но настроен решительно.`
          : `Hello! I am in the "${scenario.name.en}" situation. Ready to speak, but I expect real solutions.`;

    setMessages([{ sender: 'persona', text: greeting, timestamp: new Date().toLocaleTimeString() }]);
    speakText(greeting);
    return () => stopSpeech();
  }, [scenario, lang, speakText, stopSpeech]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  function uzSafe(l: Language): 'uz' | 'ru' | 'en' {
    return l;
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;

    const userMsgText = inputText.trim();
    setInputText('');
    const userMsg: ChatMessageItem = {
      sender: 'user',
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          personaName: scenario.name[lang],
          personaRole: scenario.personaRole[lang],
          personaCharacter: scenario.characterBio ? scenario.characterBio[lang] : scenario.description[lang],
          userMessage: userMsgText,
          conversationHistory: nextMessages,
          language: lang,
        }),
      });

      if (!res.ok) {
        throw new Error('AI API unavailable');
      }

      const data = await res.json();
      const reply = data.reply;

      // Calculate dynamic tension shift based on empathy keywords in user message
      const lower = userMsgText.toLowerCase();
      const hasEmpathy =
        lower.includes('tushun') ||
        lower.includes('понима') ||
        lower.includes('understand') ||
        lower.includes('birga') ||
        lower.includes('вместе');

      const tensionDelta = hasEmpathy ? -12 : 4;
      const trustDelta = hasEmpathy ? 15 : -4;

      const newTension = Math.max(10, Math.min(100, tension + tensionDelta));
      const newTrust = Math.max(0, Math.min(100, trust + trustDelta));
      const nextTurn = turnCount + 1;

      setTension(newTension);
      setTrust(newTrust);
      setTurnCount(nextTurn);
      setCurvePoints((prev) => [...prev, { step: nextTurn, tension: newTension, trust: newTrust }]);

      const personaMsg: ChatMessageItem = {
        sender: 'persona',
        text: reply,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages([...nextMessages, personaMsg]);
      speakText(reply);
    } catch {
      // Fallback demo response if AI API is not configured or fails
      const fallbackReply =
        lang === 'uz'
          ? 'Tushunishga harakat qilyapman, lekin menga aniq muddat va qanday yordam bera olishingizni ayting.'
          : lang === 'ru'
            ? 'Я стараюсь вас услышать, но назовите мне точные сроки и план.'
            : 'I am trying to hear you, but please give me exact timelines and a clear plan.';

      const newTension = Math.max(10, Math.min(100, tension - 5));
      const newTrust = Math.min(100, trust + 8);
      const nextTurn = turnCount + 1;

      setTension(newTension);
      setTrust(newTrust);
      setTurnCount(nextTurn);
      setCurvePoints((prev) => [...prev, { step: nextTurn, tension: newTension, trust: newTrust }]);

      const personaMsg: ChatMessageItem = {
        sender: 'persona',
        text: fallbackReply,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages([...nextMessages, personaMsg]);
      speakText(fallbackReply);
    } finally {
      setLoading(false);
    }
  };

  const handleFinishChat = () => {
    stopSpeech();
    const competencyVal = Math.min(100, Math.max(45, 100 - tension + Math.round(trust / 2)));
    const competenciesPct: CompetencyScores = {
      respect: competencyVal,
      listening: Math.min(100, competencyVal + 5),
      empathy: Math.min(100, competencyVal + 2),
      clarification: competencyVal,
      deescalation: Math.min(100, competencyVal + 4),
    };

    const overallPct = Math.round(
      (competenciesPct.respect +
        competenciesPct.listening +
        competenciesPct.empathy +
        competenciesPct.clarification +
        competenciesPct.deescalation) /
        5
    );

    const record: SessionRecord = {
      id: `ai_sess_${Date.now()}`,
      completedAt: new Date().toISOString(),
      scenarioId: scenario.id,
      scenarioName: scenario.name,
      difficulty: 'intermediate',
      goal,
      overallPct,
      competenciesPct,
      avgResponseTimeSec: 12,
      finalTension: tension,
      finalTrust: trust,
      hintsUsed: 0,
      mode: 'ai_chat',
      decisions: messages.map((m, i) => ({
        stepIndex: i,
        stepId: `msg_${i}`,
        citizenLine: m.sender === 'persona' ? m.text : '',
        chosenOptionId: 'free_text',
        chosenText: m.sender === 'user' ? m.text : '',
        optimalText: 'AI Real-time dialogue response',
        quality: 'optimal',
        technique: 'Free dialogue AI interaction',
        rationale: 'Generated live via AI virtual persona simulation.',
        tensionAfter: tension,
        trustAfter: trust,
        responseTimeSec: 10,
        usedHint: false,
        timedOut: false,
        scores: competenciesPct,
      })),
    };

    setCompletedSession(record);
    onSessionComplete(record);
  };

  if (completedSession) {
    return (
      <div className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 dark:border-slate-800 dark:bg-slate-900">
        <ResultsView
          session={completedSession}
          lang={lang}
          onRetry={() => {
            setCompletedSession(null);
            setMessages([]);
            setTension(scenario.initialTension);
            setTrust(scenario.initialTrust);
            setTurnCount(0);
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DCE4EC] bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164E7A] dark:text-amber-400">
            <Sparkles className="h-4 w-4 text-[#B88B32]" />
            {t.aiChat.title}
          </div>
          <h1 className="mt-1 text-xl font-bold text-[#0F2740] dark:text-white">{scenario.name[lang]}</h1>
          <p className="mt-1 text-xs text-[#4A5C6F] dark:text-slate-300">{t.aiChat.subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              const next = !audioEnabled;
              setAudioEnabled(next);
              if (!next) stopSpeech();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4EC] bg-white px-3.5 py-2 text-xs font-semibold text-[#324559] hover:bg-[#F4F7FA] dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {audioEnabled ? t.sidebar.audioOn : t.sidebar.audioOff}
          </button>
          <button
            type="button"
            onClick={handleFinishChat}
            className="rounded-lg bg-[#164E7A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103B5E] dark:bg-[#164E7A] dark:hover:bg-[#1E6299]"
          >
            {t.aiChat.endChatBtn}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* Left Stats & Tension Chart */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#DCE4EC] bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 text-xs font-bold text-[#0F2740] dark:text-white">{t.stage.tensionLabel} & {t.stage.trustLabel}</h3>
            <TensionCurveChart points={curvePoints} totalSteps={Math.max(5, turnCount)} lang={lang} />
          </div>

          <div className="rounded-2xl border border-[#EAD59E] bg-[#FEF9EE] p-4 text-xs text-[#4C3812] dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200">
            <div className="font-bold mb-1">💡 {lang === 'uz' ? 'Tavsiya' : lang === 'ru' ? 'Совет' : 'Tip'}</div>
            <p>{t.aiChat.hintPrompt}</p>
          </div>
        </div>

        {/* Right Chat Box */}
        <div className="flex flex-col rounded-2xl border border-[#DCE4EC] bg-white overflow-hidden min-h-[500px] dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-[#EAEFF5] bg-[#FAFBFD] px-6 py-3.5 flex items-center justify-between text-xs dark:border-slate-800 dark:bg-slate-800/80">
            <span className="font-semibold text-[#0F2740] dark:text-white">{scenario.personaRole[lang]}</span>
            <span className="inline-flex items-center gap-1.5 text-[#1E7E58] font-medium dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.aiChat.statusConnected}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[460px]">
            {messages.map((m, idx) => {
              const isUser = m.sender === 'user';
              return (
                <div
                  key={idx}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                      isUser
                        ? 'rounded-tr-xs bg-[#164E7A] text-white'
                        : 'rounded-tl-xs border border-[#DCE4EC] bg-[#F4F7FA] text-[#152332] dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <div className="mb-1 text-[10px] opacity-75 font-mono">
                      {isUser ? t.stage.officerLabel : scenario.name[lang]} · {m.timestamp}
                    </div>
                    <p>{m.text}</p>
                  </div>
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-tl-xs border border-[#DCE4EC] bg-[#F4F7FA] p-4 text-xs text-[#5C6E82] animate-pulse dark:border-slate-800 dark:bg-slate-800 dark:text-slate-400">
                  {t.aiChat.evaluating}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="border-t border-[#EAEFF5] bg-[#FAFBFD] p-4 flex gap-3 dark:border-slate-800 dark:bg-slate-800/80">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.aiChat.placeholder}
              className="flex-1 rounded-xl border border-[#DCE4EC] bg-white px-4 py-3 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-amber-400"
            />
            <button
              type="submit"
              disabled={loading || !inputText.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#164E7A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#103B5E] disabled:opacity-45 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              <Send className="h-4 w-4" />
              {t.aiChat.sendBtn}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
