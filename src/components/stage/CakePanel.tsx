import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mic, MicOff, RotateCcw, Sparkles, Utensils, Wind } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../data/fariha';
import { soundEngine } from '../../utils/sound';
import { launchBirthdayCelebration, launchSpark } from '../../utils/celebration';
import { triggerSkyFireworks } from '../CelebrationBackdrop';

interface CakePanelProps {
  ritualCompleted: boolean;
  onWishCompleted: () => void;
  onNext: () => void;
}

export const CakePanel: React.FC<CakePanelProps> = ({
  ritualCompleted,
  onWishCompleted,
  onNext,
}) => {
  const [litCandles, setLitCandles] = useState<Record<string, boolean>>({
    'candle-empathy': !ritualCompleted,
    'candle-kindness': !ritualCompleted,
    'candle-forever': !ritualCompleted,
  });
  const [smokedCandles, setSmokedCandles] = useState<Record<string, boolean>>({});
  const [celebrated, setCelebrated] = useState(ritualCompleted);
  const [sliceCut, setSliceCut] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [micActive, setMicActive] = useState(false);
  const [micUnsupported, setMicUnsupported] = useState(false);

  const holdTimerRef = useRef<number | null>(null);
  const holdTriggeredRef = useRef(false);
  const micStreamRef = useRef<MediaStream | null>(null);
  const micRafRef = useRef<number>(0);

  const litCount = Object.values(litCandles).filter(Boolean).length;
  const allOut = litCount === 0;

  useEffect(() => {
    if (allOut && !celebrated) {
      setCelebrated(true);
      launchBirthdayCelebration();
      triggerSkyFireworks(4);
      soundEngine.playFullBirthdaySong();
      onWishCompleted();
    }
  }, [allOut, celebrated, onWishCompleted]);

  const stopMic = () => {
    if (micRafRef.current) cancelAnimationFrame(micRafRef.current);
    micStreamRef.current?.getTracks().forEach((t) => t.stop());
    micStreamRef.current = null;
    setMicActive(false);
  };

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) window.clearInterval(holdTimerRef.current);
      stopMic();
    };
  }, []);

  const extinguish = (id: string, xRatio = 0.65, yRatio = 0.5) => {
    setLitCandles((prev) => (prev[id] ? { ...prev, [id]: false } : prev));
    setSmokedCandles((prev) => ({ ...prev, [id]: true }));
    soundEngine.playCandleExtinguish();
    launchSpark(xRatio, yRatio);
  };

  const toggleCandle = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (rect.left + rect.width / 2) / window.innerWidth;
    const yRatio = rect.top / window.innerHeight;

    if (litCandles[id]) {
      extinguish(id, xRatio, yRatio);
    } else {
      setLitCandles((prev) => ({ ...prev, [id]: true }));
      setSmokedCandles((prev) => ({ ...prev, [id]: false }));
      setCelebrated(false);
      setSliceCut(false);
      soundEngine.playSoftPop(640);
    }
  };

  const blowAll = () => {
    stopMic();
    const remaining = BIRTHDAY_CONFIG.candles.filter((c) => litCandles[c.id]);
    remaining.forEach((c, idx) => {
      window.setTimeout(() => extinguish(c.id, 0.44 + idx * 0.06, 0.48), idx * 150);
    });
  };

  const startHold = () => {
    if (allOut) return;
    holdTriggeredRef.current = false;
    if (holdTimerRef.current) window.clearInterval(holdTimerRef.current);

    const start = performance.now();
    const duration = 550;
    holdTimerRef.current = window.setInterval(() => {
      const pct = Math.min(100, ((performance.now() - start) / duration) * 100);
      setHoldProgress(pct);
      if (pct >= 100) {
        holdTriggeredRef.current = true;
        if (holdTimerRef.current) window.clearInterval(holdTimerRef.current);
        holdTimerRef.current = null;
        setHoldProgress(0);
        blowAll();
      }
    }, 16);
  };

  const endHold = () => {
    if (holdTimerRef.current) {
      window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setHoldProgress(0);
  };

  const handleToggleMic = async () => {
    if (micActive) {
      stopMic();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicUnsupported(true);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      setMicActive(true);
      setMicUnsupported(false);

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      const detect = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 42) {
          void ctx.close();
          blowAll();
          return;
        }
        micRafRef.current = requestAnimationFrame(detect);
      };
      micRafRef.current = requestAnimationFrame(detect);
    } catch {
      setMicUnsupported(true);
      stopMic();
    }
  };

  const handleCutSlice = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (sliceCut) return;
    setSliceCut(true);
    soundEngine.playFistBump();
    const rect = e.currentTarget.getBoundingClientRect();
    launchSpark(
      (rect.left + rect.width / 2) / window.innerWidth,
      (rect.top + rect.height / 2) / window.innerHeight
    );
  };

  const relight = () => {
    soundEngine.playSoftPop(680);
    setLitCandles({
      'candle-empathy': true,
      'candle-kindness': true,
      'candle-forever': true,
    });
    setSmokedCandles({});
    setCelebrated(false);
    setSliceCut(false);
  };

  const glowIntensity = litCount / BIRTHDAY_CONFIG.candles.length;

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="text-center">
        <div className="flex items-center justify-between text-left">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#F7C86A]">
            03 · Make a Wish
          </span>
          <span className="rounded-full border border-[rgba(247,200,106,0.25)] bg-[#F7C86A]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#FFE7A8]">
            {allOut ? (sliceCut ? 'Slice Served' : 'Wishes Unlocked') : `${litCount} Candles Lit`}
          </span>
        </div>

        {/* Candlelit Luxury Cake */}
        <div className="relative mx-auto mt-3 max-w-[300px] px-4 pt-6 pb-3">
          <div
            className="pointer-events-none absolute left-1/2 top-6 h-36 w-52 -translate-x-1/2 rounded-full blur-2xl transition-opacity duration-500"
            style={{
              opacity: 0.12 + glowIntensity * 0.42,
              background: 'radial-gradient(circle, rgba(247,200,106,0.8) 0%, transparent 72%)',
            }}
          />

          <div className="relative z-10 mx-auto flex max-w-[225px] items-end justify-around">
            {BIRTHDAY_CONFIG.candles.map((candle, idx) => {
              const isLit = litCandles[candle.id];
              const hasSmoke = smokedCandles[candle.id];
              return (
                <button
                  key={candle.id}
                  type="button"
                  onClick={(e) => toggleCandle(candle.id, e)}
                  aria-label={`${candle.label} candle`}
                  className="group relative flex flex-col items-center cursor-pointer"
                >
                  <div className="relative h-9 w-8">
                    {isLit && (
                      <>
                        <span className="absolute left-1/2 top-1 h-8 w-8 -translate-x-1/2 rounded-full bg-[#F7C86A]/45 blur-md" />
                        <span
                          className="animate-flame absolute bottom-0.5 left-1/2 block h-7 w-3.5 rounded-t-full rounded-b-[45%] bg-gradient-to-t from-[#EF9B45] via-[#F7C86A] to-[#FFFBEB] shadow-[0_0_16px_rgba(247,200,106,0.95)] transition-transform duration-150"
                          style={{
                            animationDelay: `${idx * 0.22}s`,
                            transform:
                              holdProgress > 0
                                ? `translateX(-50%) skewX(${Math.round(holdProgress * 0.22)}deg) scaleY(${1 - holdProgress * 0.003})`
                                : undefined,
                          }}
                        >
                          <span className="absolute bottom-1 left-1/2 h-3.5 w-1.5 -translate-x-1/2 rounded-full bg-[#FFFFFF]" />
                        </span>
                      </>
                    )}
                    {!isLit && hasSmoke && (
                      <span className="animate-smoke pointer-events-none absolute bottom-1 left-1/2 h-5 w-2.5 rounded-full bg-[#FDF8F0]/40 blur-[3px]" />
                    )}
                  </div>
                  <span className="h-2 w-[2px] rounded-full bg-[#6B7280]" />
                  <span
                    className={`block h-11 w-4 rounded-t-md border-t border-white/40 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                      idx === 0
                        ? 'bg-gradient-to-b from-[#FF94A8] to-[#E11D48]'
                        : idx === 1
                        ? 'bg-gradient-to-b from-[#FFE7A8] to-[#DF8F36]'
                        : 'bg-gradient-to-b from-[#5EEAD4] to-[#0D9488]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="relative z-10 -mt-1 mx-auto w-full max-w-[240px]">
            <div className="relative mx-auto h-8 w-[80%] rounded-t-2xl bg-gradient-to-b from-[#FFFDF9] to-[#F5E6D0] shadow-sm">
              <div className="absolute -bottom-2 inset-x-0 flex justify-around px-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span
                    key={i}
                    className={`block w-5 rounded-b-full bg-[#F5E6D0] ${i % 2 === 0 ? 'h-3' : 'h-2'}`}
                  />
                ))}
              </div>
              <div className="flex justify-around pt-2 px-4">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF94A8]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#F7C86A]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#5EEAD4]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#F7C86A]" />
              </div>
            </div>
            <div className="mx-auto h-9 w-[88%] rounded-b-lg bg-gradient-to-r from-[#5E3048] via-[#7A3E5D] to-[#4F263B] pt-2.5">
              <div className="mx-auto h-1.5 w-[90%] rounded-full bg-[#F7C86A]/55" />
            </div>
            <div className="mx-auto -mt-1 flex h-10 w-[96%] items-center justify-center rounded-t-lg rounded-b-xl bg-gradient-to-r from-[#3D1D2F] via-[#542840] to-[#341828]">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFE7A8]">
                {sliceCut ? 'FIRST SLICE · FOR FARIHA' : 'DEC 23 · FARIHA'}
              </span>
            </div>
            <div className="mx-auto mt-1 h-2 w-full rounded-full bg-gradient-to-r from-[#8D6428] via-[#F7C86A] to-[#8D6428]" />
          </div>
        </div>

        {/* Wish Cards */}
        <div className="mt-3 grid gap-2 sm:grid-cols-3 text-left">
          {BIRTHDAY_CONFIG.candles.map((c) => {
            const unlocked = !litCandles[c.id];
            return (
              <div
                key={c.id}
                className={`rounded-xl border p-2.5 transition-all duration-500 ${
                  unlocked
                    ? 'border-[#F7C86A]/45 bg-[#140C1C]/85 opacity-100'
                    : 'border-[rgba(247,200,106,0.1)] bg-[#140C1C]/40 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-[#F7C86A]">
                  <span>{c.label}</span>
                  {unlocked && <Sparkles className="h-3 w-3" />}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[#FDF8F0]/80">
                  {unlocked ? c.wish : 'Blow out to reveal'}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[rgba(247,200,106,0.14)] pt-3.5">
        {!allOut ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onMouseDown={startHold}
              onMouseUp={endHold}
              onMouseLeave={endHold}
              onTouchStart={startHold}
              onTouchEnd={endHold}
              onClick={() => {
                if (!holdTriggeredRef.current) blowAll();
              }}
              className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gold-foil px-5 py-2.5 text-xs font-semibold text-[#1A1023] shadow-lg transition-transform hover:scale-[1.03] cursor-pointer"
            >
              <span
                className="pointer-events-none absolute inset-y-0 left-0 bg-white/35 transition-[width] duration-75"
                style={{ width: `${holdProgress}%` }}
              />
              <Wind className="relative h-3.5 w-3.5" />
              <span className="relative">Tap or hold to blow</span>
            </button>

            {!micUnsupported && (
              <button
                type="button"
                onClick={handleToggleMic}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[11px] transition-colors cursor-pointer ${
                  micActive
                    ? 'border-[#5EEAD4] bg-[#5EEAD4]/15 text-[#5EEAD4]'
                    : 'border-[rgba(247,200,106,0.25)] text-[#FDF8F0]/75 hover:border-[#F7C86A]'
                }`}
              >
                {micActive ? <Mic className="h-3.5 w-3.5" /> : <MicOff className="h-3.5 w-3.5" />}
                <span>{micActive ? 'Listening... blow!' : 'Use mic'}</span>
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCutSlice}
              disabled={sliceCut}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                sliceCut
                  ? 'border border-[#5EEAD4]/45 bg-[#5EEAD4]/15 text-[#5EEAD4]'
                  : 'bg-gold-foil text-[#1A1023] shadow-md hover:scale-[1.03]'
              }`}
            >
              <Utensils className="h-3.5 w-3.5" />
              <span>{sliceCut ? 'First slice is yours, bro!' : 'Cut a slice'}</span>
            </button>

            <button
              type="button"
              onClick={relight}
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.25)] px-3.5 py-2 text-xs font-mono text-[#FDF8F0]/85 hover:border-[#F7C86A] hover:text-[#F7C86A] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Relight</span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#2A1D36] px-4 py-2 text-xs font-semibold text-[#FDF8F0] transition-colors hover:bg-[#FF94A8] hover:text-[#1A1023] cursor-pointer"
        >
          <span>Open your letter</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
