import React from 'react';
import { ArrowRight, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/fariha';

interface QualitiesPanelProps {
  onNext: () => void;
}

export const QualitiesPanel: React.FC<QualitiesPanelProps> = ({ onNext }) => {
  const icons = [
    <HeartHandshake key="1" className="h-5 w-5 text-[#FF94A8]" />,
    <Sparkles key="2" className="h-5 w-5 text-[#F7C86A]" />,
    <ShieldCheck key="3" className="h-5 w-5 text-[#5EEAD4]" />,
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#F7C86A]">
            02 · Why You Matter, Bro
          </span>
          <span className="rounded-full border border-[rgba(255,148,168,0.3)] bg-[#FF94A8]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#FFC2CE]">
            One of One
          </span>
        </div>

        {/* 3 Luxury Keepsake Cards */}
        <div className="grid gap-3.5 sm:grid-cols-3">
          {BIRTHDAY_CONFIG.qualities.map((q, idx) => (
            <div
              key={q.index}
              className="flex flex-col justify-between rounded-2xl border border-[rgba(247,200,106,0.16)] bg-[#140C1C]/75 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(247,200,106,0.45)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2A1D36]">
                    {icons[idx]}
                  </div>
                  <span className="font-mono text-[10px] text-[#FDF8F0]/40">/{q.index}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#FDF8F0]">
                  {q.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#F7C86A]/85">{q.tagline}</p>
                <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#FDF8F0]/72">
                  {q.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-end border-t border-[rgba(247,200,106,0.14)] pt-4">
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
