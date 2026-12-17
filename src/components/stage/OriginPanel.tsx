import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle, Pause, Play, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/fariha';
import { soundEngine } from '../../utils/sound';

interface OriginPanelProps {
  onNext: () => void;
}

export const OriginPanel: React.FC<OriginPanelProps> = ({ onNext }) => {
  const [beatIdx, setBeatIdx] = useState(0);
  const [playingVoice, setPlayingVoice] = useState(false);
  const timerRef = useRef<number | null>(null);
  const beat = BIRTHDAY_CONFIG.originStory[beatIdx];

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSelectBeat = (idx: number) => {
    soundEngine.playSoftPop(520 + idx * 60);
    setBeatIdx(idx);
  };

  const handleToggleVoiceNote = () => {
    if (playingVoice) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setPlayingVoice(false);
      return;
    }
    setPlayingVoice(true);
    soundEngine.playFullBirthdaySong();
    timerRef.current = window.setTimeout(() => setPlayingVoice(false), 5400);
  };

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(94,234,212,0.28)] bg-[rgba(94,234,212,0.09)] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#5EEAD4]">
            <MessageCircle className="h-3 w-3" />
            <span>{beat.tag}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {BIRTHDAY_CONFIG.originStory.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectBeat(idx)}
                className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                  idx === beatIdx
                    ? 'bg-gold-foil text-[#1A1023] font-semibold shadow-sm'
                    : 'bg-[#2A1D36] text-[#FDF8F0]/60 hover:text-[#FDF8F0]'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <div className="font-mono text-[11px] uppercase tracking-widest text-[#F7C86A]">
            {beat.chapter} · {beat.timestamp}
          </div>
          <h2 className="mt-2 font-display text-2xl sm:text-[28px] leading-[1.16] tracking-tight text-[#FDF8F0]">
            {beat.title}
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-[1.68] text-[#FDF8F0]/74">
            {beat.body}
          </p>
        </div>

        {/* Chat Preview + Mini Voice Note */}
        <div className="mt-5 rounded-2xl border border-[rgba(247,200,106,0.16)] bg-[#140C1C]/85 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#5EEAD4]">
              <Sparkles className="h-3 w-3 text-[#F7C86A]" />
              <span>{beat.chatPreview.sender}</span>
            </div>

            <button
              type="button"
              onClick={handleToggleVoiceNote}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(247,200,106,0.28)] bg-[#231630] px-3 py-1 font-mono text-[10px] text-[#FFE7A8] transition-colors hover:border-[#F7C86A] cursor-pointer"
            >
              {playingVoice ? (
                <Pause className="h-2.5 w-2.5 text-[#F7C86A]" />
              ) : (
                <Play className="h-2.5 w-2.5 fill-current text-[#F7C86A]" />
              )}
              <span>{playingVoice ? 'Playing chime...' : '0:06 Birthday chime'}</span>
              <span className="flex items-end gap-0.5 h-2.5">
                {[0.5, 1, 0.7, 0.9, 0.45].map((h, i) => (
                  <span
                    key={i}
                    className={`w-0.5 rounded-full bg-[#F7C86A] transition-all duration-300 ${
                      playingVoice ? 'animate-pulse' : ''
                    }`}
                    style={{
                      height: playingVoice ? `${Math.round((i % 2 === 0 ? 1 : 0.6) * 10)}px` : `${Math.round(h * 8)}px`,
                    }}
                  />
                ))}
              </span>
            </button>
          </div>

          <div className="mt-3 space-y-2 text-xs sm:text-sm">
            <div className="inline-block max-w-[85%] rounded-2xl rounded-tl-sm bg-[#2A1D36] px-3.5 py-2 text-[#FDF8F0]/90">
              {beat.chatPreview.message}
            </div>
            <div className="flex justify-end">
              <div className="inline-block max-w-[85%] rounded-2xl rounded-tr-sm border border-[#F7C86A]/35 bg-[#F7C86A]/14 px-3.5 py-2 text-[#FFE7A8]">
                {beat.chatPreview.reply}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[rgba(247,200,106,0.14)] pt-4">
        <div className="flex gap-2">
          {beatIdx < BIRTHDAY_CONFIG.originStory.length - 1 ? (
            <button
              type="button"
              onClick={() => handleSelectBeat(beatIdx + 1)}
              className="text-xs font-mono text-[#FDF8F0]/75 hover:text-[#F7C86A] transition-colors cursor-pointer"
            >
              Next chapter beat →
            </button>
          ) : (
            <span className="text-xs font-mono text-[#5EEAD4]">Strangers → Forever locked</span>
          )}
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 rounded-full bg-gold-foil px-4 py-2 text-xs font-semibold text-[#1A1023] shadow-md transition-transform hover:scale-[1.03] cursor-pointer"
        >
          <span>Why you’re bro</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
