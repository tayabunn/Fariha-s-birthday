import React, { useState } from 'react';
import { ArrowRight, HeartHandshake, RotateCw, ShieldCheck, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/fariha';
import { soundEngine } from '../../utils/sound';

interface QualitiesPanelProps {
  onNext: () => void;
}

export const QualitiesPanel: React.FC<QualitiesPanelProps> = ({ onNext }) => {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const toggleFlip = (index: string) => {
    soundEngine.playSoftPop(flipped[index] ? 520 : 660);
    setFlipped((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const icons = [
    <HeartHandshake key="1" className="h-5 w-5 text-[#FF94A8]" />,
    <Sparkles key="2" className="h-5 w-5 text-[#F7C86A]" />,
    <ShieldCheck key="3" className="h-5 w-5 text-[#5EEAD4]" />,
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#F7C86A]">
            02 · Why You Matter, Bro
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#FDF8F0]/55">
            Tap any card to flip
          </span>
        </div>

        {/* 3 Interactive Tap-to-Flip Keepsake Cards */}
        <div className="grid gap-3.5 sm:grid-cols-3">
          {BIRTHDAY_CONFIG.qualities.map((q, idx) => {
            const isFlipped = !!flipped[q.index];
            return (
              <button
                key={q.index}
                type="button"
                onClick={() => toggleFlip(q.index)}
                aria-pressed={isFlipped}
                className="group relative h-[225px] w-full text-left [perspective:1000px] cursor-pointer"
              >
                <div
                  className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isFlipped ? '[transform:rotateY(180deg)]' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[rgba(247,200,106,0.18)] bg-[#140C1C]/82 p-4 [backface-visibility:hidden] transition-colors group-hover:border-[rgba(247,200,106,0.5)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2A1D36]">
                          {icons[idx]}
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#FDF8F0]/45">
                          <RotateCw className="h-2.5 w-2.5" />
                          <span>/{q.index}</span>
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold text-[#FDF8F0]">
                        {q.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-medium text-[#F7C86A]/90">
                        {q.tagline}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#FDF8F0]/72">
                        {q.description}
                      </p>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#F7C86A]/55 bg-gradient-to-b from-[#2A1D36] to-[#1A1124] p-4 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#F7C86A]">
                          Real Talk · {q.index}
                        </span>
                        <RotateCw className="h-3 w-3 text-[#F7C86A]/70" />
                      </div>
                      <p className="mt-4 font-display text-sm leading-relaxed text-[#FDF8F0]/95 italic">
                        “{q.backNote}”
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#F7C86A]/18 px-2.5 py-1 font-mono text-[10px] text-[#FFE7A8]">
                      <Sparkles className="h-2.5 w-2.5" />
                      <span>{q.badge}</span>
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Certified Bro Badges Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {BIRTHDAY_CONFIG.qualities.map((q) => (
            <span
              key={q.index}
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.2)] bg-[#140C1C]/65 px-3 py-1 font-mono text-[10px] text-[#FDF8F0]/75"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F7C86A]" />
              <span>{q.badge}</span>
            </span>
          ))}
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
