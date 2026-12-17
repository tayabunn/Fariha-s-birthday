import React, { useState } from 'react';
import { ArrowRight, Shuffle, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/fariha';
import { soundEngine } from '../../utils/sound';

interface OpenWhenPanelProps {
  onNext: () => void;
}

export const OpenWhenPanel: React.FC<OpenWhenPanelProps> = ({ onNext }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const note = BIRTHDAY_CONFIG.openWhen[selectedIdx];

  const selectNote = (idx: number) => {
    soundEngine.playSoftPop(540 + idx * 55);
    setSelectedIdx(idx);
  };

  const drawRandom = () => {
    const next = (selectedIdx + 1 + Math.floor(Math.random() * (BIRTHDAY_CONFIG.openWhen.length - 1))) %
      BIRTHDAY_CONFIG.openWhen.length;
    soundEngine.playPing();
    setSelectedIdx(next);
  };

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#F7C86A]">
            05 · Open-When Jar
          </span>
          <button
            type="button"
            onClick={drawRandom}
            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.28)] bg-[#2A1D36]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FFE7A8] transition-colors hover:border-[#F7C86A] cursor-pointer"
          >
            <Shuffle className="h-3 w-3 text-[#F7C86A]" />
            <span>Pull a random note</span>
          </button>
        </div>

        {/* 4 Prompt Pills */}
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {BIRTHDAY_CONFIG.openWhen.map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectNote(idx)}
                className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-[#F7C86A] bg-[#F7C86A]/15 text-[#FFE7A8]'
                    : 'border-[rgba(247,200,106,0.14)] bg-[#140C1C]/70 text-[#FDF8F0]/70 hover:border-[rgba(247,200,106,0.38)] hover:text-[#FDF8F0]'
                }`}
              >
                {item.prompt}
              </button>
            );
          })}
        </div>

        {/* Selected Note Card */}
        <div
          key={note.id}
          className="mt-4 rounded-2xl border border-[rgba(247,200,106,0.24)] bg-gradient-to-b from-[#1A1024] to-[#130B1B] p-5 animate-[revealUp_0.35s_cubic-bezier(0.16,1,0.3,1)_forwards]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF94A8]">
              {note.prompt}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F7C86A]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#F7C86A]">
              <Sparkles className="h-2.5 w-2.5" />
              <span>{note.tag}</span>
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl sm:text-2xl text-[#FDF8F0]">{note.title}</h3>
          <p className="mt-2 text-sm leading-[1.68] text-[#FDF8F0]/76">{note.message}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[rgba(247,200,106,0.14)] pt-3.5">
        <span className="font-mono text-[11px] text-[#FDF8F0]/50">
          Saved for any day you need it, bro.
        </span>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 rounded-full bg-gold-foil px-5 py-2 text-xs font-semibold text-[#1A1023] shadow-md transition-transform hover:scale-[1.03] cursor-pointer"
        >
          <span>Unwrap final gift</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
