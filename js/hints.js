/* ==========================================================================
   SARGNEXUS Digital — Back-to-Top Floating Pill
   Matches the original hints.js upward pill behavior exactly.
   ========================================================================== */

import { calmQuery } from './reveal.js';

const ARROW_UP = '<svg viewBox="0 0 12 14" aria-hidden="true"><path d="M6 13V2M2 6l4-4 4 4"/></svg>';

export function initBackToTop() {
  const query = new URLSearchParams(location.search);
  if (query.has('still') || query.has('entry') || query.has('solo')) return;

  const coarse = matchMedia('(pointer: coarse)');
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'hint hint--up';
  el.setAttribute('aria-label', 'Back to top');
  el.innerHTML = `<span class="hint__text">${coarse.matches ? 'Swipe up' : 'Back to top'}</span><i class="hint__arrow hint__arrow--up">${ARROW_UP}</i>`;
  document.body.appendChild(el);

  let on = false;
  let last = scrollY;
  let raf = 0;
  let going = false;

  const set = v => {
    if (v === on) return;
    on = v;
    el.classList.toggle('is-on', v);
    el.tabIndex = v ? 0 : -1;
    el.setAttribute('aria-hidden', String(!v));
  };
  set(false);

  const judge = () => {
    raf = 0;
    const y = scrollY;
    const dy = y - last;
    last = y;
    const foot = document.querySelector('footer');
    const inFooter = foot ? foot.getBoundingClientRect().top < innerHeight - 20 : false;
    const inHero = y < Math.min(260, innerHeight * 0.35);
    const brands = document.getElementById('brands');
    const br = brands ? brands.getBoundingClientRect() : null;
    const inBrands = br ? (br.top < innerHeight * 0.85 && br.bottom > innerHeight * 0.15) : false;
    document.documentElement.classList.toggle('is-wa-hidden', inHero || inFooter || inBrands);
    if (going) {
      if (y < 8) going = false;
      return;
    }
    const far = y > innerHeight * 1.2;
    const end = y + innerHeight > document.documentElement.scrollHeight - 220;
    if (!far || end || inFooter || inBrands || dy < -2) set(false);
    else if (dy > 2) set(true);
  };
  judge();

  addEventListener('scroll', () => {
    if (!raf) raf = requestAnimationFrame(judge);
  }, { passive: true });

  el.addEventListener('click', () => {
    going = true;
    set(false);
    scrollTo({ top: 0, behavior: calmQuery.matches ? 'auto' : 'smooth' });
    setTimeout(() => { going = false; }, 1600);
  });
}
