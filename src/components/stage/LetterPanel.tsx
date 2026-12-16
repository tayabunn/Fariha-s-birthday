import React, { useState } from 'react';
import { Check, Copy, LockOpen, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/fariha';
import { soundEngine } from '../../utils/sound';
import { launchSpark } from '../../utils/celebration';

interface LetterPanelProps {
  ritualCompleted: boolean;
}

export const LetterPanel: React.FC<LetterPanelProps> = ({ ritualCompleted }) => {
  const [opened, setOpened] = useState(ritualCompleted);
  const [copied, setCopied] = useState(false);

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playPing();
    const rect = e.currentTarget.getBoundingClientRect();
    launchSpark(
      (rect.left + rect.width / 2) / window.innerWidth,
      (rect.top + rect.height / 2) / window.innerHeight
    );
    setOpened(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard may be restricted
    }
    soundEngine.playSoftPop(620);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (!opened) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-8 text-center">
        <div className="animate-float-slow flex h-16 w-16 items-center justify-center rounded-full border border-[#FFE7A8]/55 bg-gold-foil text-[#1A1023] shadow-[0_12px_32px_-6px_rgba(247,200,106,0.6)]">
          <span className="font-display text-xl font-bold italic">F·23</span>
        </div>

        <h2 className="mt-5 font-display text-2xl sm:text-3xl text-[#FDF8F0]">
          {ritualCompleted ? 'Seal broken. Ready to read.' : 'A sealed letter for Fariha'}
        </h2>
        <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-[#FDF8F0]/68">
          {ritualCompleted
            ? 'Your birthday candles are out—open your letter below.'
            : 'Blow out your birthday candles first, or break the wax seal right now.'}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold-foil px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#1A1023] shadow-lg transition-transform hover:scale-[1.03] cursor-pointer"
        >
          <LockOpen className="h-3.5 w-3.5" />
          <span>Unseal the letter</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="relative rounded-2xl border border-[#E5C98B]/45 bg-[#FBF6EE] p-5 sm:p-6 text-[#1C1423] shadow-inner">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(28,20,35,0.1)] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#B4691E]">
            DEC 23 // FOREVER PACT
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F7C86A]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#8A4F12]">
            <Sparkles className="h-3 w-3" />
            <span>Friends Forever</span>
          </span>
        </div>

        <p className="mt-4 font-display text-xl italic text-[#1C1423]">
          {BIRTHDAY_CONFIG.letter.salutation}
        </p>

        <div className="mt-3 max-h-[245px] space-y-3 overflow-y-auto pr-1 text-[13.5px] sm:text-sm leading-[1.68] text-[#1C1423]/84">
          {BIRTHDAY_CONFIG.letter.paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-2 border-t border-[rgba(28,20,35,0.1)] pt-3">
          <div>
            <div className="text-xs text-[#1C1423]/60">{BIRTHDAY_CONFIG.letter.signOff}</div>
            <div className="font-display text-lg font-semibold text-[#1C1423]">
              {BIRTHDAY_CONFIG.letter.senderName}
            </div>
          </div>
          <span className="font-mono text-[10px] text-[#B4691E]">{BIRTHDAY_CONFIG.letter.ps}</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[rgba(247,200,106,0.14)] pt-3">
        <span className="font-mono text-[11px] text-[#FDF8F0]/60">
          Here’s to forever, bro.
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.28)] px-3.5 py-1.5 font-mono text-[11px] text-[#FFE7A8] hover:bg-[#F7C86A]/15 cursor-pointer"
        >
          {copied ? <Check className="h-3 w-3 text-[#5EEAD4]" /> : <Copy className="h-3 w-3" />}
          <span>{copied ? 'Link copied' : 'Copy link'}</span>
        </button>
      </div>
    </div>
  );
};
