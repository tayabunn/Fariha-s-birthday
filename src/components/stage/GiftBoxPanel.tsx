import React, { useState } from 'react';
import { Check, Gift, RotateCcw, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/fariha';
import { soundEngine } from '../../utils/sound';
import { launchBirthdayCelebration, launchSpark } from '../../utils/celebration';
import { triggerSkyFireworks } from '../CelebrationBackdrop';

export const GiftBoxPanel: React.FC = () => {
  const [taps, setTaps] = useState(0);
  const [shaking, setShaking] = useState(false);

  const unlocked = taps >= 3;

  const handleTapGift = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (unlocked) return;
    const next = taps + 1;
    setTaps(next);
    setShaking(true);
    window.setTimeout(() => setShaking(false), 320);

    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (rect.left + rect.width / 2) / window.innerWidth;
    const yRatio = (rect.top + rect.height / 2) / window.innerHeight;

    if (next < 3) {
      soundEngine.playGiftTap(next);
      launchSpark(xRatio, yRatio);
    } else {
      soundEngine.playFistBump();
      launchBirthdayCelebration();
      triggerSkyFireworks(4);
    }
  };

  const handleRewrap = () => {
    soundEngine.playSoftPop(520);
    setTaps(0);
  };

  const tapPrompts = [
    'Tap the gift box 3 times to unwrap',
    'Ooh, it rattled! 2 more taps...',
    'Ribbon’s loose! 1 final tap...',
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#F7C86A]">
          06 · Birthday Gift
        </span>
        <span className="rounded-full border border-[rgba(247,200,106,0.25)] bg-[#F7C86A]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#FFE7A8]">
          {unlocked ? 'Voucher Unlocked' : `${taps}/3 Taps`}
        </span>
      </div>

      {!unlocked ? (
        <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
          <button
            type="button"
            onClick={handleTapGift}
            aria-label="Tap to unwrap birthday gift"
            className={`group relative flex h-28 w-28 items-center justify-center rounded-3xl border border-[#FFE7A8]/55 bg-gold-foil text-[#1A1023] shadow-[0_20px_50px_-10px_rgba(247,200,106,0.65)] transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
              shaking ? 'rotate-6 scale-110' : 'animate-float-slow'
            }`}
          >
            {/* Cross Ribbon Accent */}
            <span className="pointer-events-none absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-[#FF94A8]/55" />
            <span className="pointer-events-none absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-[#FF94A8]/55" />
            <Gift className="relative z-10 h-11 w-11 stroke-[1.8]" />
          </button>

          <h2 className="mt-6 font-display text-2xl sm:text-3xl text-[#FDF8F0]">
            One extra surprise for Dec 23
          </h2>
          <p className="mt-2 font-mono text-xs text-[#F7C86A]">{tapPrompts[taps]}</p>

          <div className="mt-5 flex items-center gap-2">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`h-2 w-8 rounded-full transition-colors duration-300 ${
                  i < taps ? 'bg-[#F7C86A]' : 'bg-[#2A1D36]'
                }`}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-center">
          <div className="relative overflow-hidden rounded-2xl border border-[#F7C86A]/55 bg-gradient-to-br from-[#2B1B3B] via-[#1B1126] to-[#140C1C] p-6 shadow-[0_24px_60px_-16px_rgba(247,200,106,0.3)] animate-[revealUp_0.4s_cubic-bezier(0.16,1,0.3,1)_forwards]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(247,200,106,0.2)] pb-3">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#F7C86A]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Golden Buddy Pass</span>
              </div>
              <span className="font-mono text-[10px] tracking-widest text-[#FDF8F0]/55">
                {BIRTHDAY_CONFIG.giftBox.serial}
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl sm:text-3xl italic text-gold-foil">
              {BIRTHDAY_CONFIG.giftBox.voucherTitle}
            </h2>
            <p className="mt-1 text-xs font-mono text-[#FF94A8]">
              {BIRTHDAY_CONFIG.giftBox.voucherSubtitle}
            </p>

            <ul className="mt-5 space-y-2.5">
              {BIRTHDAY_CONFIG.giftBox.perks.map((perk, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2.5 rounded-xl border border-[rgba(247,200,106,0.14)] bg-[#140C1C]/75 px-3.5 py-2.5 text-sm text-[#FDF8F0]/90"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5EEAD4]/18 text-[#5EEAD4]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-[rgba(247,200,106,0.14)] pt-3.5">
        <span className="font-mono text-[11px] text-[#FDF8F0]/55">
          {unlocked ? 'Screenshot & redeem anytime, bro.' : 'Interactive gift inside'}
        </span>
        {unlocked && (
          <button
            type="button"
            onClick={handleRewrap}
            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.25)] px-3.5 py-1.5 font-mono text-[11px] text-[#FDF8F0]/80 hover:border-[#F7C86A] hover:text-[#F7C86A] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Re-wrap gift</span>
          </button>
        )}
      </div>
    </div>
  );
};
