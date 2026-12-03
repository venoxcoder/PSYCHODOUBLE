import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Mic, MicOff, Video, Volume2, VolumeX, Sparkles, CheckCircle2 } from 'lucide-react';
import { ChatMessageItem, CompetencyScores, Language, Scenario, SessionRecord, TrainingGoal } from '../types/simulator';
import { TRANSLATIONS } from '../data/translations';
import { VirtualAvatar } from './VirtualAvatar';
import { TensionCurveChart } from './TensionCurveChart';
import { ResultsView } from './ResultsView';

interface AiVideoChatWorkspaceProps {
  lang: Language;
  scenario: Scenario;
  goal: TrainingGoal;
  onSessionComplete: (record: SessionRecord) => void;
}

export function AiVideoChatWorkspace({ lang, scenario, goal, onSessionComplete }: AiVideoChatWorkspaceProps) {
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
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [completedSession, setCompletedSession] = useState<SessionRecord | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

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

  // Initial greeting
  useEffect(() => {
    const greeting =
      lang === 'uz'
        ? `Assalomu alaykum! Men ${scenario.name.uz} vaziyatidaman. Video va ovoz orqali murojaat qilishingiz mumkin.`
        : lang === 'ru'
          ? `Здравствуйте! Я в ситуации «${scenario.name.ru}». Готов общаться через видео и голосовые сообщения.`
          : `Hello! I am in the "${scenario.name.en || scenario.name.uz}" situation. Ready to communicate via video and voice.`;

    setMessages([{ sender: 'persona', text: greeting, timestamp: new Date().toLocaleTimeString() }]);
    speakText(greeting);
    return () => stopSpeech();
  }, [scenario, lang, speakText, stopSpeech]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsgText = textToSend.trim();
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
          personaName: scenario.name[lang] || scenario.name.uz,
          personaRole: scenario.personaRole[lang] || scenario.personaRole.uz,
          personaCharacter: scenario.characterBio ? scenario.characterBio[lang] : scenario.description[lang],
          userMessage: userMsgText,
          conversationHistory: nextMessages,
          language: lang,
        }),
      });

      if (!res.ok) throw new Error('AI API unavailable');

      const data = await res.json();
      const reply = data.reply;

      const lower = userMsgText.toLowerCase();
      const hasEmpathy =
        lower.includes('tushun') ||
        lower.includes('понима') ||
        lower.includes('understand') ||
        lower.includes('birga') ||
        lower.includes('вместе');

      const tensionDelta = hasEmpathy ? -14 : 5;
      const trustDelta = hasEmpathy ? 18 : -5;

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
      const fallbackReply =
        lang === 'uz'
          ? 'Tushunishga harakat qilyapman. Aniq yechimni ayting.'
          : lang === 'ru'
            ? 'Я стараюсь вас услышать. Предложите конкретный вариант.'
            : 'I am trying to hear you. Please offer a concrete option.';

      const newTension = Math.max(10, Math.min(100, tension - 5));
      const newTrust = Math.min(100, trust + 10);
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

  // Web Speech API Voice Recognition
  const toggleMicrophone = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(lang === 'uz' ? 'Sizning brauzeringiz ovozni matnga o‘girishni qo‘llab-quvvatlamaydi.' : 'Speech recognition is not supported in this browser.');
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'uz-UZ';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (event: any) => {
      const speechToText = event.results[0][0].transcript;
      if (speechToText) {
        handleSendMessage(speechToText);
      }
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleFinishChat = () => {
    stopSpeech();
    const competencyVal = Math.min(100, Math.max(50, 100 - tension + Math.round(trust / 2)));
    const competenciesPct: CompetencyScores = {
      respect: competencyVal,
      listening: Math.min(100, competencyVal + 5),
      empathy: Math.min(100, competencyVal + 3),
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
      id: `ai_video_sess_${Date.now()}`,
      completedAt: new Date().toISOString(),
      scenarioId: scenario.id,
      scenarioName: scenario.name,
      difficulty: 'intermediate',
      goal,
      overallPct,
      competenciesPct,
      avgResponseTimeSec: 10,
      finalTension: tension,
      finalTrust: trust,
      hintsUsed: 0,
      mode: 'ai_chat',
      decisions: messages.map((m, i) => ({
        stepIndex: i,
        stepId: `msg_${i}`,
        citizenLine: m.sender === 'persona' ? m.text : '',
        chosenOptionId: 'voice_video',
        chosenText: m.sender === 'user' ? m.text : '',
        optimalText: 'Voice & Video AI Interaction',
        quality: 'optimal',
        technique: 'Voice/Video live simulation',
        rationale: 'Interactive voice and video virtual citizen session.',
        tensionAfter: tension,
        trustAfter: trust,
        responseTimeSec: 8,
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
      <div className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8">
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
            <Video className="h-4 w-4 text-[#B88B32]" />
            {lang === 'uz' ? 'AI Video & Ovozli Muloqot' : lang === 'ru' ? 'AI Видео и Голосовой чат' : 'AI Video & Voice Chat'}
          </div>
          <h1 className="mt-1 text-xl font-bold text-[#0F2740] dark:text-white">{scenario.name[lang] || scenario.name.uz}</h1>
          <p className="mt-1 text-xs text-[#4A5C6F] dark:text-slate-300">
            {lang === 'uz' ? 'Fuqaro bilan video orqali ko‘rib, mikrofon orqali ovozli xabar yuborib muloqot qiling.' : 'Общайтесь с виртуальным гражданином в режиме видеосвязи и голосовых сообщений.'}
          </p>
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

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Virtual Citizen Video Avatar */}
        <div className="space-y-4">
          <VirtualAvatar
            name={scenario.name[lang] || scenario.name.uz}
            role={scenario.personaRole[lang] || scenario.personaRole.uz}
            tension={tension}
            isSpeaking={isSpeaking}
            lang={lang}
          />

          <div className="rounded-2xl border border-[#DCE4EC] bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 text-xs font-bold text-[#0F2740] dark:text-white">{t.stage.tensionLabel} & {t.stage.trustLabel}</h3>
            <TensionCurveChart points={curvePoints} totalSteps={Math.max(5, turnCount)} lang={lang} />
          </div>
        </div>

        {/* Right: Voice Message & Text Chat Feed */}
        <div className="flex flex-col rounded-2xl border border-[#DCE4EC] bg-white overflow-hidden min-h-[520px] dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-[#EAEFF5] bg-[#FAFBFD] px-6 py-3.5 flex items-center justify-between text-xs dark:border-slate-800 dark:bg-slate-800/80">
            <span className="font-semibold text-[#0F2740] dark:text-white">{scenario.personaRole[lang] || scenario.personaRole.uz}</span>
            <span className="inline-flex items-center gap-1.5 text-[#1E7E58] font-medium dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.aiChat.statusConnected}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[380px]">
            {messages.map((m, idx) => {
              const isUser = m.sender === 'user';
              return (
                <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                      isUser
                        ? 'rounded-tr-xs bg-[#164E7A] text-white dark:bg-[#164E7A]'
                        : 'rounded-tl-xs border border-[#DCE4EC] bg-[#F4F7FA] text-[#152332] dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <div className="mb-1 text-[10px] opacity-75 font-mono">
                      {isUser ? t.stage.officerLabel : (scenario.name[lang] || scenario.name.uz)} · {m.timestamp}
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

          <div className="border-t border-[#EAEFF5] bg-[#FAFBFD] p-4 space-y-3 dark:border-slate-800 dark:bg-slate-800/80">
            {/* Voice record trigger */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={toggleMicrophone}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                  isRecording
                    ? 'bg-red-600 text-white animate-pulse'
                    : 'bg-[#B88B32] text-[#0F2740] hover:brightness-110'
                }`}
              >
                <Mic className="h-4 w-4" />
                {isRecording
                  ? (lang === 'uz' ? 'Ovoz yozilmoqda... To‘xtatish uchun bosing' : 'Идет запись голоса... Нажмите для остановки')
                  : (lang === 'uz' ? '🎙️ Ovozli xabar yuborish (Mikrofon)' : '🎙️ Отправить голосовое сообщение')}
              </button>
              {isRecording && (
                <span className="text-xs text-red-600 font-semibold animate-pulse dark:text-red-400">
                  🔴 {lang === 'uz' ? 'Eshitilmoqda...' : 'Слушаю...'}
                </span>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t.aiChat.placeholder}
                className="flex-1 rounded-xl border border-[#DCE4EC] bg-white px-4 py-2.5 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-amber-400"
              />
              <button
                type="submit"
                disabled={loading || !inputText.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#164E7A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#103B5E] disabled:opacity-45 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
              >
                <Send className="h-4 w-4" />
                {t.aiChat.sendBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
