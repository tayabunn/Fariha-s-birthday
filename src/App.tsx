import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles, Volume2, VolumeX, Wand2 } from 'lucide-react';
import { CelebrationBackdrop, triggerSkyFireworks } from './components/CelebrationBackdrop';
import { PrologueGate } from './components/PrologueGate';
import { HeroExperience } from './components/HeroExperience';
import { soundEngine } from './utils/sound';
import { launchBirthdayCelebration } from './utils/celebration';

export function App() {
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [gateKey, setGateKey] = useState(0);
  const midnightFiredRef = useRef(false);

  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [entered]);

  // Silent background timer: launches golden fireworks + confetti right at 00:00 on Dec 23
  useEffect(() => {
    const checkMidnight = () => {
      if (midnightFiredRef.current) return;
      const now = new Date();
      const isMidnightDec23 =
        now.getMonth() === 11 &&
        now.getDate() === 23 &&
        now.getHours() === 0 &&
        now.getMinutes() === 0;

      if (isMidnightDec23) {
        midnightFiredRef.current = true;
        triggerSkyFireworks(6);
        launchBirthdayCelebration();
        soundEngine.playFullBirthdaySong();
      }
    };

    checkMidnight();
    const timer = window.setInterval(checkMidnight, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
    if (next) soundEngine.playSoftPop(640);
  };

  const handleReplay = () => {
    setEntered(false);
    setGateKey((k) => k + 1);
  };

  return (
    <div className="relative min-h-dvh text-[#FDF8F0]">
      {/* Live Ambient Birthday Bokeh & Starlight */}
      <CelebrationBackdrop />
      <div className="film-grain" aria-hidden="true" />

      {!entered && <PrologueGate key={gateKey} onEnter={() => setEntered(true)} />}

      {entered && (
        <>
          {/* Minimal Top Bar */}
          <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 sm:px-10 lg:px-14">
            <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[rgba(247,200,106,0.24)] bg-[#1B1126]/80 px-4 py-1.5 font-mono text-xs tracking-widest text-[#FDF8F0]/90 backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#F7C86A]" />
              <span>FARIHA · DEC 23</span>
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playPing();
                  triggerSkyFireworks(4);
                }}
                aria-label="Launch sky fireworks"
                className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.28)] bg-[#1B1126]/80 px-3 py-1.5 font-mono text-xs text-[#FFE7A8] backdrop-blur-md transition-colors hover:border-[#F7C86A] hover:bg-[#F7C86A]/15 cursor-pointer"
              >
                <Wand2 className="h-3 w-3 text-[#F7C86A]" />
                <span className="hidden sm:inline">Fireworks</span>
              </button>

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay opening invitation"
                className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.2)] bg-[#1B1126]/80 px-3 py-1.5 font-mono text-xs text-[#FDF8F0]/75 backdrop-blur-md transition-colors hover:border-[#F7C86A] hover:text-[#F7C86A] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span className="hidden sm:inline">Replay</span>
              </button>

              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
                className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(247,200,106,0.2)] bg-[#1B1126]/80 px-3.5 py-1.5 font-mono text-xs text-[#FDF8F0]/85 backdrop-blur-md transition-colors hover:border-[#F7C86A] hover:text-[#F7C86A] cursor-pointer"
              >
                {soundOn ? (
                  <Volume2 className="h-3.5 w-3.5 text-[#F7C86A]" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5 text-[#FF94A8]" />
                )}
                <span className="hidden sm:inline">{soundOn ? 'Sound On' : 'Muted'}</span>
              </button>
            </div>
          </header>

          <main className="relative z-10">
            <HeroExperience entered={entered} />
          </main>
        </>
      )}
    </div>
  );
}

export default App;
