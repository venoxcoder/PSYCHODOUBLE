import React, { useEffect, useState } from 'react';
import { Mic, Video, Volume2, ShieldAlert } from 'lucide-react';
import { Language } from '../types/simulator';

interface VirtualAvatarProps {
  name: string;
  role: string;
  tension: number;
  isSpeaking: boolean;
  lang: Language;
}

export function VirtualAvatar({ name, role, tension, isSpeaking, lang }: VirtualAvatarProps) {
  const [blink, setBlink] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(false);

  // Blinking effect
  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 180);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  // Lip sync animation when speaking
  useEffect(() => {
    if (!isSpeaking) {
      setMouthOpen(false);
      return;
    }
    const interval = setInterval(() => {
      setMouthOpen((prev) => !prev);
    }, 150);
    return () => clearInterval(interval);
  }, [isSpeaking]);

  const moodColor =
    tension >= 70
      ? 'border-[#B83B3B] bg-[#FDF4F4]'
      : tension >= 45
        ? 'border-[#B88B32] bg-[#FEF9EE]'
        : 'border-[#1E7E58] bg-[#F4FAF7]';

  const moodText =
    tension >= 70
      ? lang === 'uz' ? 'Jahli chiqqan / Keskin' : lang === 'ru' ? 'Раздражен / Напряжен' : 'Agitated / Tense'
      : tension >= 45
        ? lang === 'uz' ? 'Ehtiyotkor / Shubhali' : lang === 'ru' ? 'Насторожен' : 'Guarded'
        : lang === 'uz' ? 'Hamkorlikka ochiq' : lang === 'ru' ? 'Спокоен' : 'Cooperative';

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-[#DCE4EC] bg-[#0A1D30] aspect-[4/3] flex flex-col items-center justify-center p-6 text-white shadow-xl">
      {/* Video Call UI Overlays */}
      <div className="absolute top-4 left-4 flex items-center gap-2 rounded-lg bg-black/40 px-3 py-1.5 backdrop-blur-md text-xs font-semibold">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />
        <span>REC · LIVE FEED</span>
      </div>

      <div className={`absolute top-4 right-4 rounded-lg px-3 py-1 text-xs font-bold border ${moodColor} text-[#152332] shadow-sm`}>
        {moodText} ({tension}%)
      </div>

      {/* Animated Persona Avatar Graphic */}
      <div className="relative my-auto flex flex-col items-center">
        {/* Head Circle with Expression */}
        <div className={`relative h-36 w-36 rounded-full border-4 ${tension >= 70 ? 'border-[#B83B3B]' : tension >= 45 ? 'border-[#B88B32]' : 'border-[#1E7E58]'} bg-gradient-to-b from-[#244263] to-[#132A42] shadow-2xl flex flex-col items-center justify-center transition-all duration-300`}>
          
          {/* Eyes */}
          <div className="flex gap-6 mb-3">
            <div className={`h-3 w-5 rounded-full bg-white transition-all ${blink ? 'scale-y-10' : ''}`} />
            <div className={`h-3 w-5 rounded-full bg-white transition-all ${blink ? 'scale-y-10' : ''}`} />
          </div>

          {/* Eyebrows (angry vs calm) */}
          <div className="absolute top-10 flex gap-8">
            <div className={`h-1.5 w-6 bg-white/80 rounded-full transition-transform ${tension >= 70 ? '-rotate-12 translate-y-1' : ''}`} />
            <div className={`h-1.5 w-6 bg-white/80 rounded-full transition-transform ${tension >= 70 ? 'rotate-12 translate-y-1' : ''}`} />
          </div>

          {/* Mouth */}
          <div className={`mt-2 transition-all ${mouthOpen ? 'h-5 w-8 rounded-b-full bg-white/95' : tension >= 70 ? 'h-1.5 w-8 rounded-full bg-white/90 rotate-6' : 'h-2 w-7 rounded-full bg-white/90'}`} />

          {/* Audio wave pulse ring when speaking */}
          {isSpeaking && (
            <div className="absolute inset-0 rounded-full border-2 border-[#B88B32] animate-ping opacity-75 pointer-events-none" />
          )}
        </div>

        <div className="mt-4 text-center">
          <h3 className="text-lg font-bold tracking-wide">{name}</h3>
          <p className="text-xs text-white/70">{role}</p>
        </div>
      </div>

      {/* Bottom Video Controls Bar */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between rounded-xl bg-black/50 px-4 py-2.5 backdrop-blur-md text-xs">
        <div className="flex items-center gap-2">
          <Video className="h-4 w-4 text-[#B88B32]" />
          <span>HD 1080p · 60fps</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <Mic className="h-3.5 w-3.5" /> Audio active
          </span>
          {isSpeaking && (
            <span className="inline-flex items-center gap-1 text-[#B88B32] font-bold">
              <Volume2 className="h-3.5 w-3.5 animate-bounce" /> Speaking...
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
