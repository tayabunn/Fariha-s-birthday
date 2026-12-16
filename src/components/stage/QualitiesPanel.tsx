import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, HeartHandshake, Play, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/fariha';
import { soundEngine } from '../../utils/sound';
import { launchSpark } from '../../utils/celebration';

interface QualitiesPanelProps {
  onNext: () => void;
}

export const QualitiesPanel: React.FC<QualitiesPanelProps> = ({ onNext }) => {
  const [running, setRunning] = useState(false);
  const [checkCount, setCheckCount] = useState(0);
  const [done, setDone] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => timersRef.current.forEach((id) => window.clearTimeout(id));
  }, []);

  const handleRun = (e: React.MouseEvent<HTMLButtonElement>) => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    soundEngine.playSoftPop(580);
    setRunning(true);
    setDone(false);
    setCheckCount(0);

    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (rect.left + rect.width / 2) / window.innerWidth;
    const yRatio = (rect.top + rect.height / 2) / window.innerHeight;

    BIRTHDAY_CONFIG.codeCard.checks.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setCheckCount(idx + 1);
        soundEngine.playSoftPop(520 + idx * 80);
        if (idx === BIRTHDAY_CONFIG.codeCard.checks.length - 1) {
          setRunning(false);
          setDone(true);
          launchSpark(xRatio, yRatio);
        }
      }, 300 * (idx + 1));
      timersRef.current.push(id);
    });
  };

  const icons = [
    <HeartHandshake key="1" className="h-4 w-4 text-[#FF94A8]" />,
    <Sparkles key="2" className="h-4 w-4 text-[#F7C86A]" />,
    <ShieldCheck key="3" className="h-4 w-4 text-[#5EEAD4]" />,
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#F7C86A]">
            02 · Why You Matter, Bro
          </span>
          <span className="rounded-full border border-[rgba(255,148,168,0.3)] bg-[#FF94A8]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#FFC2CE]">
            One of One
          </span>
        </div>

        {/* 3 Luxury Keepsake Cards */}
        <div className="grid gap-2.5 sm:grid-cols-3">
          {BIRTHDAY_CONFIG.qualities.map((q, idx) => (
            <div
              key={q.index}
              className="rounded-2xl border border-[rgba(247,200,106,0.16)] bg-[#140C1C]/75 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(247,200,106,0.45)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2A1D36]">
                  {icons[idx]}
                </div>
                <span className="font-mono text-[10px] text-[#FDF8F0]/40">/{q.index}</span>
              </div>
              <h3 className="mt-2.5 font-display text-base font-semibold text-[#FDF8F0]">
                {q.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#FDF8F0]/68">{q.description}</p>
            </div>
          ))}
        </div>

        {/* Warm Champagne Coder Tribute */}
        <div className="rounded-2xl border border-[rgba(247,200,106,0.18)] bg-[#140C1C]/90 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(247,200,106,0.12)] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF94A8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F7C86A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#5EEAD4]" />
              <span className="ml-2 font-mono text-[11px] text-[#FDF8F0]/60">
                {BIRTHDAY_CONFIG.codeCard.filename}
              </span>
            </div>

            <button
              type="button"
              onClick={handleRun}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-foil px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1A1023] transition-transform hover:scale-[1.03] disabled:opacity-60 cursor-pointer"
            >
              {done ? (
                <>
                  <RotateCcw className="h-3 w-3" />
                  <span>Re-run</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-current" />
                  <span>{running ? 'Running...' : 'Run wish.exe'}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <pre className="overflow-x-auto font-mono text-[11px] leading-[1.6] text-[#FFE7A8]/88">
              <code>
                {`const bro = {\n  name: "Fariha",\n  alias: ["Bro", "Buddy"],\n  metIn: "unexpected gc",\n  expiry: null // forever\n};`}
              </code>
            </pre>

            <div className="space-y-1 font-mono text-[11px]">
              {checkCount === 0 && !running && (
                <div className="text-[#FDF8F0]/45 italic">// Tap Run wish.exe to celebrate →</div>
              )}
              {BIRTHDAY_CONFIG.codeCard.checks.slice(0, checkCount).map((line, i) => (
                <div
                  key={i}
                  className="flex items-start gap-1.5 text-[#F7C86A] animate-[revealUp_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards]"
                >
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#5EEAD4]" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end border-t border-[rgba(247,200,106,0.14)] pt-3.5">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 rounded-full bg-gold-foil px-5 py-2 text-xs font-semibold text-[#1A1023] shadow-md transition-transform hover:scale-[1.03] cursor-pointer"
        >
          <span>Light your birthday cake</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
