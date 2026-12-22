import React, { useEffect, useRef } from 'react';

interface StarParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  alphaDir: number;
  color: string;
  isStar: boolean;
}

interface Lantern {
  x: number;
  y: number;
  width: number;
  height: number;
  vy: number;
  swayOffset: number;
  swaySpeed: number;
  alpha: number;
}

interface Stardust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

const COLORS = ['#F7C86A', '#FFF1C9', '#FF94A8', '#FDBA74', '#5EEAD4'];
const FIREWORK_COLORS = ['#F7C86A', '#FFE7A8', '#FF94A8', '#FDBA74', '#FDF8F0'];

export function triggerSkyFireworks(burstCount = 3) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('birthday-firework', { detail: { burstCount } }));
}

export const CelebrationBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: -9999, y: -9999, lastX: -9999, lastY: -9999 };
    const stardust: Stardust[] = [];
    const fireworks: FireworkSpark[] = [];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;

      const dx = pointer.x - pointer.lastX;
      const dy = pointer.y - pointer.lastY;
      if (pointer.lastX > 0 && Math.hypot(dx, dy) > 8 && stardust.length < 45) {
        stardust.push({
          x: pointer.x + (Math.random() - 0.5) * 8,
          y: pointer.y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6 - 0.25,
          life: 0,
          maxLife: 28 + Math.random() * 18,
          size: Math.random() * 1.8 + 0.9,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
      pointer.lastX = pointer.x;
      pointer.lastY = pointer.y;
    };

    const spawnFireworkBurst = (originX?: number, originY?: number) => {
      const cx = originX ?? width * (0.18 + Math.random() * 0.64);
      const cy = originY ?? height * (0.14 + Math.random() * 0.34);
      const baseColor = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const count = 34;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.4 + Math.random() * 3.1;
        fireworks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.01,
          color: i % 3 === 0 ? '#FFF1C9' : baseColor,
          size: 1.5 + Math.random() * 1.6,
        });
      }
    };

    const handleFireworkEvent = (e: Event) => {
      const custom = e as CustomEvent<{ burstCount?: number }>;
      const count = custom.detail?.burstCount ?? 3;
      for (let i = 0; i < count; i++) {
        window.setTimeout(() => spawnFireworkBurst(), i * 240);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('birthday-firework', handleFireworkEvent);

    const starCount = Math.min(54, Math.max(26, Math.floor((width * height) / 32000)));
    const stars: StarParticle[] = Array.from({ length: starCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: idx % 5 === 0 ? Math.random() * 2.1 + 1.8 : Math.random() * 1.8 + 0.8,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -(Math.random() * 0.3 + 0.1),
      alpha: Math.random() * 0.55 + 0.18,
      alphaDir: (Math.random() > 0.5 ? 1 : -1) * 0.004,
      color: COLORS[idx % COLORS.length],
      isStar: idx % 4 === 0,
    }));

    const lanternCount = width < 640 ? 4 : 7;
    const lanterns: Lantern[] = Array.from({ length: lanternCount }, (_, idx) => ({
      x: (width / (lanternCount + 1)) * (idx + 1) + (Math.random() - 0.5) * 90,
      y: Math.random() * height,
      width: 18 + (idx % 3) * 7,
      height: 24 + (idx % 3) * 9,
      vy: -(0.18 + (idx % 3) * 0.07),
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.006,
      alpha: 0.14 + (idx % 3) * 0.05,
    }));

    const drawFourPointStar = (x: number, y: number, r: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.1);
      ctx.quadraticCurveTo(x, y, x + r * 2.1, y);
      ctx.quadraticCurveTo(x, y, x, y + r * 2.1);
      ctx.quadraticCurveTo(x, y, x - r * 2.1, y);
      ctx.quadraticCurveTo(x, y, x, y - r * 2.1);
      ctx.fill();
      ctx.restore();
    };

    const drawLantern = (l: Lantern, frameTime: number) => {
      const swayX = Math.sin(frameTime * l.swaySpeed + l.swayOffset) * 10;
      const lx = l.x + swayX;
      const ly = l.y;

      ctx.save();
      ctx.globalAlpha = l.alpha;

      // Outer warm glow
      const halo = ctx.createRadialGradient(lx, ly, 2, lx, ly, l.width * 1.9);
      halo.addColorStop(0, 'rgba(247, 200, 106, 0.45)');
      halo.addColorStop(0.55, 'rgba(255, 148, 168, 0.12)');
      halo.addColorStop(1, 'rgba(247, 200, 106, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(lx, ly, l.width * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Paper lantern body
      const bodyGrad = ctx.createLinearGradient(lx, ly - l.height / 2, lx, ly + l.height / 2);
      bodyGrad.addColorStop(0, 'rgba(255, 148, 168, 0.55)');
      bodyGrad.addColorStop(0.6, 'rgba(247, 200, 106, 0.72)');
      bodyGrad.addColorStop(1, 'rgba(255, 241, 201, 0.9)');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.roundRect(lx - l.width / 2, ly - l.height / 2, l.width, l.height, 6);
      ctx.fill();

      ctx.restore();
    };

    let frame = 0;
    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Distant floating sky lanterns
      for (const l of lanterns) {
        l.y += l.vy;
        if (l.y < -60) {
          l.y = height + 60;
          l.x = Math.random() * width;
        }
        drawLantern(l, frame);
      }

      // 2. Twinkling stars + interactive constellation threads
      for (const p of stars) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.alphaDir;

        if (p.alpha <= 0.12 || p.alpha >= 0.74) p.alphaDir *= -1;
        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        // Constellation line to pointer
        const dist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (dist < 135) {
          ctx.save();
          ctx.strokeStyle = `rgba(247, 200, 106, ${(1 - dist / 135) * 0.24})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
          ctx.restore();
        }

        if (p.isStar) {
          drawFourPointStar(p.x, p.y, p.radius, p.color, p.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha * 0.75;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 3. Stardust cursor trail
      for (let i = stardust.length - 1; i >= 0; i--) {
        const d = stardust[i];
        d.x += d.vx;
        d.y += d.vy;
        d.life += 1;
        const progress = d.life / d.maxLife;
        if (progress >= 1) {
          stardust.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = (1 - progress) * 0.65;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size * (1 - progress * 0.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 4. Midnight sky fireworks
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const f = fireworks[i];
        f.vx *= 0.975;
        f.vy = f.vy * 0.975 + 0.035;
        f.x += f.vx;
        f.y += f.vy;
        f.alpha -= f.decay;

        if (f.alpha <= 0) {
          fireworks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = f.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(tick);
    };

    animationId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('birthday-firework', handleFireworkEvent);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Drifting Velvet Aurora Waves */}
      <div
        className="aurora-one absolute -top-[18%] -left-[12%] h-[62vh] w-[72vw] rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(139,58,128,0.45) 0%, rgba(247,200,106,0.16) 52%, transparent 75%)',
        }}
      />
      <div
        className="aurora-two absolute -bottom-[16%] -right-[10%] h-[58vh] w-[68vw] rounded-full opacity-30 blur-[140px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,148,168,0.34) 0%, rgba(94,234,212,0.14) 54%, transparent 78%)',
        }}
      />

      {/* Interactive Stars, Lanterns, Constellations & Fireworks Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-95" />
    </div>
  );
};
