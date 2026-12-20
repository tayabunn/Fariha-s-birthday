import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Download, HandHeart, LockOpen, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/fariha';
import { soundEngine } from '../../utils/sound';
import { launchSpark } from '../../utils/celebration';

interface LetterPanelProps {
  ritualCompleted: boolean;
  onNext: () => void;
}

function wrapParagraphLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function downloadKeepsakeCard() {
  const canvas = document.createElement('canvas');
  const width = 1200;
  const maxWidth = 920;

  // Measure height dynamically so all 12 paragraphs fit cleanly
  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');
  if (!mctx) return;

  const renderedBlocks: Array<{ lines: string[]; highlight?: boolean }> = [];
  let totalTextHeight = 0;

  for (const para of BIRTHDAY_CONFIG.letter.paragraphs) {
    mctx.font = para.highlight ? 'bold 22px Georgia, serif' : '21px Georgia, serif';
    const lines = wrapParagraphLines(mctx, para.text, maxWidth);
    renderedBlocks.push({ lines, highlight: para.highlight });
    totalTextHeight += lines.length * 31 + 16;
  }

  const height = Math.max(900, 320 + totalTextHeight + 130);
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Velvet background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#1D1128');
  bg.addColorStop(1, '#110B16');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Ivory keepsake sheet
  ctx.fillStyle = '#FBF6EE';
  ctx.fillRect(64, 60, width - 128, height - 120);

  // Gold border
  ctx.strokeStyle = '#E5B85C';
  ctx.lineWidth = 3;
  ctx.strokeRect(82, 78, width - 164, height - 156);

  // Header tag
  ctx.fillStyle = '#B4691E';
  ctx.font = '600 18px monospace';
  ctx.fillText('DEC 23  //  FOREVER PACT', 130, 138);

  // Salutation
  ctx.fillStyle = '#1C1423';
  ctx.font = 'italic 700 38px Georgia, serif';
  ctx.fillText(BIRTHDAY_CONFIG.letter.salutation, 130, 200);

  // Body paragraphs
  let y = 258;
  for (const block of renderedBlocks) {
    ctx.fillStyle = block.highlight ? '#1C1423' : '#2B2036';
    ctx.font = block.highlight ? 'bold 22px Georgia, serif' : '21px Georgia, serif';
    for (const line of block.lines) {
      ctx.fillText(line, 130, y);
      y += 31;
    }
    y += 16;
  }

  // Closing & signature
  ctx.fillStyle = '#1C1423';
  ctx.font = 'italic 700 26px Georgia, serif';
  ctx.fillText(BIRTHDAY_CONFIG.letter.closing, 130, y + 14);

  ctx.fillStyle = '#B4691E';
  ctx.font = '600 18px monospace';
  ctx.fillText(
    `${BIRTHDAY_CONFIG.letter.signOff} ${BIRTHDAY_CONFIG.letter.senderName}`,
    130,
    y + 58
  );

  const link = document.createElement('a');
  link.download = 'Fariha-Dec23-Keepsake.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export const LetterPanel: React.FC<LetterPanelProps> = ({ ritualCompleted, onNext }) => {
  const [opened, setOpened] = useState(ritualCompleted);
  const [copied, setCopied] = useState(false);
  const [fistBumps, setFistBumps] = useState(0);

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playPing();
    const rect = e.currentTarget.getBoundingClientRect();
    launchSpark(
      (rect.left + rect.width / 2) / window.innerWidth,
      (rect.top + rect.height / 2) / window.innerHeight
    );
    setOpened(true);
  };

  const handleFistBump = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEngine.playFistBump();
    setFistBumps((n) => n + 1);
    const rect = e.currentTarget.getBoundingClientRect();
    launchSpark(
      (rect.left + rect.width / 2) / window.innerWidth,
      (rect.top + rect.height / 2) / window.innerHeight
    );
  };

  const handleDownload = () => {
    soundEngine.playSoftPop(640);
    downloadKeepsakeCard();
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
      <div className="relative rounded-2xl border border-[#E5C98B]/45 bg-[#FBF6EE] p-5 text-[#1C1423] shadow-inner">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(28,20,35,0.1)] pb-2.5">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#B4691E]">
            DEC 23 // FOREVER PACT
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F7C86A]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#8A4F12]">
            <Sparkles className="h-3 w-3" />
            <span>Friends Forever</span>
          </span>
        </div>

        <p className="mt-3 font-display text-lg sm:text-xl italic font-semibold text-[#1C1423]">
          {BIRTHDAY_CONFIG.letter.salutation}
        </p>

        <div className="letter-scroll mt-3 max-h-[285px] sm:max-h-[310px] space-y-3 overflow-y-auto pr-3 text-[13.5px] leading-[1.66] text-[#1C1423]/86">
          {BIRTHDAY_CONFIG.letter.paragraphs.map((para, i) => (
            <p
              key={i}
              className={
                para.highlight
                  ? 'rounded-xl border-l-2 border-[#D98B2B] bg-[#F7C86A]/18 px-3.5 py-2.5 font-semibold text-[#1C1423]'
                  : undefined
              }
            >
              {para.text}
            </p>
          ))}

          <p className="pt-1 font-display text-base font-semibold italic text-[#1C1423]">
            {BIRTHDAY_CONFIG.letter.closing}
          </p>
        </div>

        <div className="mt-3.5 flex flex-wrap items-end justify-between gap-2 border-t border-[rgba(28,20,35,0.1)] pt-2.5">
          <div>
            <div className="text-[11px] text-[#1C1423]/60">{BIRTHDAY_CONFIG.letter.signOff}</div>
            <div className="font-display text-base font-semibold text-[#1C1423]">
              {BIRTHDAY_CONFIG.letter.senderName}
            </div>
          </div>
          <span className="font-mono text-[10px] text-[#B4691E]">{BIRTHDAY_CONFIG.letter.ps}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(247,200,106,0.14)] pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleFistBump}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2A1D36] px-3.5 py-1.5 font-mono text-[11px] text-[#FFE7A8] transition-colors hover:bg-[#F7C86A] hover:text-[#1A1023] cursor-pointer"
          >
            <HandHeart className="h-3.5 w-3.5" />
            <span>Fist bump{fistBumps > 0 ? ` ×${fistBumps}` : ''}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.28)] px-3.5 py-1.5 font-mono text-[11px] text-[#FFE7A8] hover:bg-[#F7C86A]/15 cursor-pointer"
          >
            <Download className="h-3 w-3" />
            <span>Save keepsake</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.2)] px-3 py-1.5 font-mono text-[11px] text-[#FDF8F0]/75 hover:border-[#F7C86A] cursor-pointer"
          >
            {copied ? <Check className="h-3 w-3 text-[#5EEAD4]" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Copied' : 'Link'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 rounded-full bg-gold-foil px-4 py-1.5 text-xs font-semibold text-[#1A1023] transition-transform hover:scale-[1.03] cursor-pointer"
        >
          <span>Open When jar</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
