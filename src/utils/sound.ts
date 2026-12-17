// Synthesized Web Audio API chimes (zero external audio dependencies)
class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
  }

  public playSoftPop(pitch = 520) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.45, now + 0.06);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  public playPing() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [659.25, 880]; // E5 -> A5 warm notification interval

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.08, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.48);
    });
  }

  public playCandleExtinguish() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Gentle filtered air puff
    const bufferSize = ctx.sampleRate * 0.25;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.06));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, now);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  public playBirthdayMelody() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Warm music-box cadence inspired by Happy Birthday (C major pentatonic/diatonic glow)
    const melody: Array<{ freq: number; time: number; dur: number }> = [
      { freq: 392.0, time: 0.0, dur: 0.22 }, // G4
      { freq: 392.0, time: 0.24, dur: 0.18 }, // G4
      { freq: 440.0, time: 0.46, dur: 0.42 }, // A4
      { freq: 392.0, time: 0.92, dur: 0.42 }, // G4
      { freq: 523.25, time: 1.38, dur: 0.44 }, // C5
      { freq: 493.88, time: 1.86, dur: 0.85 }, // B4
    ];

    melody.forEach(({ freq, time, dur }) => {
      const start = now + time;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, start);

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.015, start);
      harmonicGain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.085, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.25);

      osc.connect(gain);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      harmonic.start(start);
      osc.stop(start + dur + 0.3);
      harmonic.stop(start + dur + 0.3);
    });
  }

  public playGiftTap(step: number) {
    const pitch = 420 + step * 130;
    this.playSoftPop(pitch);
  }

  public playFistBump() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [261.63, 329.63, 392.0, 523.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.035);

      gain.gain.setValueAtTime(0.001, now + idx * 0.035);
      gain.gain.linearRampToValueAtTime(0.075, now + idx * 0.035 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.035 + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.035);
      osc.stop(now + idx * 0.035 + 0.6);
    });
  }

  public playFullBirthdaySong() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes: Array<{ freq: number; time: number; dur: number }> = [
      // Happy birthday to you
      { freq: 392.0, time: 0.0, dur: 0.22 },
      { freq: 392.0, time: 0.25, dur: 0.18 },
      { freq: 440.0, time: 0.48, dur: 0.4 },
      { freq: 392.0, time: 0.92, dur: 0.4 },
      { freq: 523.25, time: 1.36, dur: 0.4 },
      { freq: 493.88, time: 1.8, dur: 0.72 },
      // Happy birthday to you
      { freq: 392.0, time: 2.65, dur: 0.22 },
      { freq: 392.0, time: 2.9, dur: 0.18 },
      { freq: 440.0, time: 3.13, dur: 0.4 },
      { freq: 392.0, time: 3.57, dur: 0.4 },
      { freq: 587.33, time: 4.01, dur: 0.4 },
      { freq: 523.25, time: 4.45, dur: 0.75 },
    ];

    notes.forEach(({ freq, time, dur }) => {
      const start = now + time;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.075, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.24);
    });
  }
}

export const soundEngine = new SoundEngine();
