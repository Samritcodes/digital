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
  const curveV = proc.querySelector('[data-curve-v]');
  const stages = [...proc.querySelectorAll('[data-stage]')];
  const inDeck = !!proc.closest('[data-deck]');

  let curveLen = 0;
  let curveVLen = 0;
  const measureCurve = () => {
    if (curve) {
      curveLen = curve.getTotalLength();
      curve.style.strokeDasharray = `${curveLen}`;
    }
    if (curveV) {
      curveVLen = curveV.getTotalLength();
      curveV.style.strokeDasharray = `${curveVLen}`;
    }
  };
  measureCurve();

  let raf = 0;
  const paint = () => {
    raf = 0;
    const raw = inDeck ? parseFloat(proc.style.getPropertyValue('--story')) : 1;
    const p = isNaN(raw) ? 0 : clamp(raw);
    const drawP = clamp(p / 0.85);
    if (curve) {
      curve.style.strokeDashoffset = `${(curveLen * (1 - drawP)).toFixed(2)}`;
    }
    if (curveV) {
      curveV.style.strokeDashoffset = `${(curveVLen * (1 - drawP)).toFixed(2)}`;
    }
    stages.forEach((el, i) => {
      const start = i * 0.18;
      const q = easeOutCubic(clamp((p - start) / 0.3));
      el.style.opacity = q.toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - q) * 20).toFixed(1)}px, 0) scale(${(0.94 + 0.06 * q).toFixed(4)})`;
    });
  };

  const wake = () => { if (!raf) raf = requestAnimationFrame(paint); };
  proc.addEventListener('story', wake);
  addEventListener('resize', () => { measureCurve(); wake(); }, { passive: true });
  wake();
}
