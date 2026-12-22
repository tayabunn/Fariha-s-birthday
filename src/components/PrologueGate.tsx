import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Gift, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../data/fariha';
import { MagneticButton } from './MagneticButton';
import { soundEngine } from '../utils/sound';
import { launchSpark } from '../utils/celebration';
import { triggerSkyFireworks } from './CelebrationBackdrop';

interface PrologueGateProps {
  onEnter: () => void;
}

export const PrologueGate: React.FC<PrologueGateProps> = ({ onEnter }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const [typingDone, setTypingDone] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setTypingDone(true), 680);

    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 32,
        opacity: 0,
        scale: 0.96,
        duration: 0.95,
        ease: 'expo.out',
      });
    }, containerRef);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (exiting) return;
    setExiting(true);
    soundEngine.playPing();

    const rect = e.currentTarget.getBoundingClientRect();
    launchSpark(
      (rect.left + rect.width / 2) / window.innerWidth,
      (rect.top + rect.height / 2) / window.innerHeight
    );
    triggerSkyFireworks(3);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onEnter();
      return;
    }

    const tl = gsap.timeline({
      onComplete: onEnter,
    });

    tl.to(cardRef.current, {
      y: -24,
      opacity: 0,
      scale: 0.96,
      duration: 0.38,
      ease: 'power3.in',
    })
      .to(
        leftCurtainRef.current,
        {
          xPercent: -102,
          duration: 0.85,
          ease: 'expo.inOut',
        },
        '-=0.08'
      )
      .to(
        rightCurtainRef.current,
        {
          xPercent: 102,
          duration: 0.85,
          ease: 'expo.inOut',
        },
        '<'
      );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-transparent px-5 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Birthday keepsake invitation for Fariha"
    >
      {/* Parting Velvet & Gold Satin Ribbon Curtains */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#F7C86A]/35 bg-gradient-to-r from-[#130B1B]/72 to-[#1D1128]/58 backdrop-blur-[2px]"
      >
        <div className="absolute inset-y-0 right-1.5 w-[2px] bg-gradient-to-b from-transparent via-[#F7C86A]/45 to-transparent" />
      </div>

      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#F7C86A]/35 bg-gradient-to-l from-[#130B1B]/72 to-[#1D1128]/58 backdrop-blur-[2px]"
      >
        <div className="absolute inset-y-0 left-1.5 w-[2px] bg-gradient-to-b from-transparent via-[#F7C86A]/45 to-transparent" />
      </div>

      {/* Luxury Keepsake Invitation Card */}
      <div
        ref={cardRef}
        className="relative z-10 w-full max-w-lg rounded-[2rem] border border-[rgba(247,200,106,0.3)] bg-gradient-to-b from-[#231630]/95 via-[#1B1126]/95 to-[#150D1E]/95 p-7 sm:p-10 shadow-[0_40px_90px_-18px_rgba(0,0,0,0.8),0_0_60px_-15px_rgba(247,200,106,0.22)] backdrop-blur-2xl"
      >
        {/* Inner delicate hairline frame */}
        <div className="pointer-events-none absolute inset-3 rounded-[1.4rem] border border-[rgba(247,200,106,0.12)]" />

        {/* Center Wax Crest & Invitation Copy */}
        <div className="relative mt-1 text-center">
          <div className="animate-float-slow mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#FFE7A8]/50 bg-gold-foil text-[#1A1023] shadow-[0_10px_30px_-4px_rgba(247,200,106,0.6)]">
            <Gift className="h-6 w-6" />
          </div>

          <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF94A8]">
            A Birthday Keepsake For {BIRTHDAY_CONFIG.recipientName}
          </div>

          <div className="mt-4 min-h-[78px] flex items-center justify-center">
            {!typingDone ? (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.18)] bg-[#2A1D36] px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#F7C86A]/70 animate-bounce [animation-delay:-0.25s]" />
                <span className="h-2 w-2 rounded-full bg-[#FF94A8]/70 animate-bounce [animation-delay:-0.12s]" />
                <span className="h-2 w-2 rounded-full bg-[#5EEAD4]/70 animate-bounce" />
              </div>
            ) : (
              <p className="font-display text-2xl sm:text-[28px] leading-[1.24] tracking-tight text-[#FDF8F0]">
                “{BIRTHDAY_CONFIG.prologue.teaser}”
              </p>
            )}
          </div>

          <p className="mx-auto mt-3 max-w-[38ch] text-xs sm:text-sm leading-relaxed text-[#FDF8F0]/65">
            Turn sound on for the birthday chimes—made with care for my favorite{' '}
            <span className="text-[#F7C86A] font-semibold">bro</span>.
          </p>
        </div>

        {/* Action */}
        <div className="relative mt-7 flex flex-col items-center gap-3 pt-1">
          <MagneticButton onClick={handleOpen} className="w-full sm:w-auto px-9">
            <Sparkles className="h-4 w-4" />
            <span>{BIRTHDAY_CONFIG.prologue.cta}</span>
          </MagneticButton>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FDF8F0]/40">
            Tap to celebrate · 6 interactive keepsakes inside
          </span>
        </div>
      </div>
    </div>
  );
};
