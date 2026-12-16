import confetti from 'canvas-confetti';

const CURATED_PALETTE = ['#F7C86A', '#FFF1C9', '#FF94A8', '#5EEAD4', '#EF9B45'];

export function launchBirthdayCelebration() {
  if (typeof window === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  // Center warm burst
  confetti({
    particleCount: 70,
    spread: 80,
    origin: { y: 0.62 },
    colors: CURATED_PALETTE,
    ticks: 260,
    gravity: 0.9,
    scalar: 1.05,
  });

  // Side dual cannons
  const end = Date.now() + 1400;
  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.72 },
      colors: CURATED_PALETTE,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.72 },
      colors: CURATED_PALETTE,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  requestAnimationFrame(frame);
}

export function launchSpark(xRatio = 0.5, yRatio = 0.5) {
  if (typeof window === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  confetti({
    particleCount: 22,
    spread: 50,
    startVelocity: 24,
    origin: { x: xRatio, y: yRatio },
    colors: ['#F5A623', '#FDE68A', '#F4EFE6'],
    scalar: 0.75,
    ticks: 130,
  });
}
