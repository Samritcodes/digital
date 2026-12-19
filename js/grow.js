/* ==========================================================================
   SARGNEXUS Digital — Deck Panel 3 · Process (4 Steps)
   Scroll-scrubbed SVG curve + 4 stage pops driven by `--story` (from deck.js)
   on desktop, or per-element arrival on mobile <= 1080px.
   ========================================================================== */

import { clamp, calmQuery } from './reveal.js';

const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

export function initGrow() {
  const proc = document.querySelector('[data-grow]');
  if (!proc || calmQuery.matches) return;

  const curve = proc.querySelector('[data-curve]');
  const stages = [...proc.querySelectorAll('[data-stage]')];
  const narrow = matchMedia('(max-width: 1080px)');
  const inDeck = !!proc.closest('[data-deck]');

  let curveLen = 0;
  const measureCurve = () => {
    if (curve) {
      curveLen = curve.getTotalLength();
      curve.style.strokeDasharray = `${curveLen}`;
    }
  };
  measureCurve();

  let raf = 0;
  const paint = () => {
    raf = 0;
    let p = 0;
    if (narrow.matches) {
      const r = proc.getBoundingClientRect();
      const startY = innerHeight * 0.88;
      const endY = innerHeight * 0.12 - r.height * 0.35;
      p = clamp((startY - r.top) / Math.max(1, startY - endY));
    } else {
      const raw = inDeck ? parseFloat(proc.style.getPropertyValue('--story')) : 1;
      p = isNaN(raw) ? 0 : clamp(raw);
    }
    const drawP = clamp(p / 0.85);
    if (curve) {
      curve.style.strokeDashoffset = `${(curveLen * (1 - drawP)).toFixed(2)}`;
    }
    stages.forEach((el, i) => {
      const start = i * 0.18;
      const q = easeOutCubic(clamp((p - start) / 0.3));
      el.style.opacity = q.toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - q) * 22).toFixed(1)}px, 0) scale(${(0.94 + 0.06 * q).toFixed(4)})`;
    });
  };

  const wake = () => { if (!raf) raf = requestAnimationFrame(paint); };
  proc.addEventListener('story', wake);
  addEventListener('scroll', () => { if (narrow.matches) wake(); }, { passive: true });
  addEventListener('resize', () => { measureCurve(); wake(); }, { passive: true });
  wake();
}
