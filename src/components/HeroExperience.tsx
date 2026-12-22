import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Cake, Gift, Heart, Mail, MessageCircle, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../data/fariha';
import { soundEngine } from '../utils/sound';
import { OriginPanel } from './stage/OriginPanel';
import { QualitiesPanel } from './stage/QualitiesPanel';
import { CakePanel } from './stage/CakePanel';
import { LetterPanel } from './stage/LetterPanel';
import { OpenWhenPanel } from './stage/OpenWhenPanel';
import { GiftBoxPanel } from './stage/GiftBoxPanel';

export type HeroTab = 'origin' | 'qualities' | 'cake' | 'letter' | 'openwhen' | 'gift';

interface HeroExperienceProps {
  entered: boolean;
}

const TABS: Array<{ id: HeroTab; code: string; label: string; icon: React.ReactNode }> = [
  { id: 'origin', code: '01', label: 'Our Story', icon: <MessageCircle className="h-3.5 w-3.5" /> },
  { id: 'qualities', code: '02', label: 'Why You', icon: <Heart className="h-3.5 w-3.5" /> },
  { id: 'cake', code: '03', label: 'Birthday Cake', icon: <Cake className="h-3.5 w-3.5" /> },
  { id: 'letter', code: '04', label: 'Your Letter', icon: <Mail className="h-3.5 w-3.5" /> },
  { id: 'openwhen', code: '05', label: 'Open When', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: 'gift', code: '06', label: 'Gift Box', icon: <Gift className="h-3.5 w-3.5" /> },
];

export const HeroExperience: React.FC<HeroExperienceProps> = ({ entered }) => {
  const containerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const stageShellRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<HeroTab>('origin');
  const [ritualCompleted, setRitualCompleted] = useState(false);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageShellRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = stageShellRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    stageShellRef.current.style.setProperty('--mx', `${x}px`);
    stageShellRef.current.style.setProperty('--my', `${y}px`);
    stageShellRef.current.style.setProperty('--glow-opacity', '1');
  };

  const handleStagePointerLeave = () => {
    if (!stageShellRef.current) return;
    stageShellRef.current.style.setProperty('--glow-opacity', '0');
  };

  useEffect(() => {
    if (!entered) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.fromTo(
        '.hero-line-inner',
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.95, clearProps: 'transform,opacity' }
      )
        .fromTo(
          '.hero-tab-btn',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.04, duration: 0.45, clearProps: 'transform,opacity' },
          '-=0.5'
        )
        .fromTo(
          '.hero-stage-card',
          { y: 24, opacity: 0, scale: 0.985 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, clearProps: 'transform,opacity' },
          '-=0.45'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [entered]);

  useEffect(() => {
    if (!panelRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      panelRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.48, ease: 'expo.out', clearProps: 'transform,opacity' }
    );
  }, [activeTab]);

  const switchTab = (next: HeroTab) => {
    if (next === activeTab) return;
    soundEngine.playSoftPop(580);
    setActiveTab(next);
  };

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden px-5 pt-16 pb-8 sm:px-10"
    >
      {/* Warm Birthday Radial Glow */}
      <div
        className="pointer-events-none absolute -top-20 left-1/2 h-[520px] w-[840px] -translate-x-1/2 rounded-full opacity-35 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(247,200,106,0.48) 0%, rgba(255,148,168,0.22) 52%, transparent 76%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center text-center">
        {/* Wide Single-Line Monumental Display Title */}
        <h1 className="w-full font-display tracking-[-0.035em] leading-[1.24]">
          <span className="reveal-mask block w-full py-2">
            <span className="hero-line-inner text-gold-foil inline-block px-3 py-2 text-[clamp(2.75rem,5.8vw,6.15rem)] font-bold italic md:whitespace-nowrap">
              {BIRTHDAY_CONFIG.hero.headlineTop} {BIRTHDAY_CONFIG.hero.headlineName}
            </span>
          </span>
        </h1>

        {/* Centered 6-Tab Keepsake Switcher */}
        <nav
          aria-label="Birthday keepsakes"
          className="mt-4 flex flex-wrap items-center justify-center gap-2"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                aria-current={active ? 'step' : undefined}
                className={`hero-tab-btn inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold tracking-tight transition-colors duration-300 cursor-pointer ${
                  active
                    ? 'border-[#F7C86A] bg-gradient-to-r from-[#F7C86A]/22 to-[#FF94A8]/16 text-[#FDF8F0] shadow-[0_10px_28px_-10px_rgba(247,200,106,0.45)]'
                    : 'border-[rgba(247,200,106,0.18)] bg-[#1F1529]/80 text-[#FDF8F0]/72 hover:border-[rgba(247,200,106,0.5)] hover:text-[#FDF8F0]'
                }`}
              >
                <span className={active ? 'text-[#F7C86A]' : 'text-[#FDF8F0]/50'}>{tab.icon}</span>
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? 'text-[#F7C86A]' : 'text-[#FDF8F0]/40'
                  }`}
                >
                  {tab.code}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Centered Luxury Keepsake Stage */}
        <div className="hero-stage-card mt-5 w-full max-w-3xl text-left">
          <div
            ref={stageShellRef}
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            className="relative flex min-h-[405px] flex-col justify-between overflow-hidden rounded-[2rem] border border-[rgba(247,200,106,0.28)] bg-gradient-to-b from-[#241731]/94 via-[#1B1126]/95 to-[#150D1E]/95 p-6 sm:p-7 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.8),0_0_55px_-16px_rgba(247,200,106,0.2)] backdrop-blur-2xl"
          >
            {/* Moving Specular Gold Rim-Light following pointer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: 'var(--glow-opacity, 0)',
                background:
                  'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(247,200,106,0.14), rgba(255,148,168,0.05) 35%, transparent 65%)',
              }}
            />
            <div className="pointer-events-none absolute inset-2.5 rounded-[1.5rem] border border-[rgba(247,200,106,0.09)]" />

            <div ref={panelRef} className="relative z-10 flex h-full flex-1 flex-col">
              {activeTab === 'origin' && <OriginPanel onNext={() => switchTab('qualities')} />}
              {activeTab === 'qualities' && <QualitiesPanel onNext={() => switchTab('cake')} />}
              {activeTab === 'cake' && (
                <CakePanel
                  ritualCompleted={ritualCompleted}
                  onWishCompleted={() => setRitualCompleted(true)}
                  onNext={() => switchTab('letter')}
                />
              )}
              {activeTab === 'letter' && (
                <LetterPanel
                  ritualCompleted={ritualCompleted}
                  onNext={() => switchTab('openwhen')}
                />
              )}
              {activeTab === 'openwhen' && <OpenWhenPanel onNext={() => switchTab('gift')} />}
              {activeTab === 'gift' && <GiftBoxPanel />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
