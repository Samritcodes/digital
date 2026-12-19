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
    if (narrow.matches) {
      if (curve) curve.style.strokeDashoffset = '0';
      stages.forEach(s => { s.style.opacity = ''; s.style.transform = ''; });
      return;
    }
    const raw = inDeck ? parseFloat(proc.style.getPropertyValue('--story')) : 1;
    const p = isNaN(raw) ? 0 : clamp(raw);
    const drawP = clamp(p / 0.85);
    if (curve) {
      curve.style.strokeDashoffset = `${(curveLen * (1 - drawP)).toFixed(2)}`;
    }
    stages.forEach((el, i) => {
      const start = i * 0.2;
      const q = easeOutCubic(clamp((p - start) / 0.26));
      el.style.opacity = q.toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - q) * 22).toFixed(1)}px, 0) scale(${(0.92 + 0.08 * q).toFixed(4)})`;
    });
  };

  const wake = () => { if (!raf) raf = requestAnimationFrame(paint); };
  proc.addEventListener('story', wake);
  addEventListener('resize', () => { measureCurve(); wake(); }, { passive: true });
  wake();
}
