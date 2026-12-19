/* ==========================================================================
   SARGNEXUS Digital — Section 2 · Who We Are (About)
   Reuses shared observeReveal & rise from ./reveal.js.
   ========================================================================== */

import { observeReveal, rise, isReducedMotion } from './reveal.js';

export function initAbout() {
  const about = document.querySelector('[data-about]');
  if (!about) return;

  const topItems = [...about.querySelectorAll('[data-about-in]')];
  const pillars = [...about.querySelectorAll('[data-pillar]')];

  if (!isReducedMotion()) {
    topItems.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translate3d(0, 26px, 0)'; });
    pillars.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translate3d(0, 28px, 0)'; });
  }

  observeReveal(about, () => {
    rise(topItems, { distance: 26, duration: 920, stagger: 80 });
  }, { threshold: 0.14 });

  const pillarWrap = about.querySelector('.about__pillars');
  if (pillarWrap && pillars.length) {
    observeReveal(pillarWrap, () => {
      rise(pillars, { distance: 28, duration: 960, stagger: 95 });
    }, { threshold: 0.12 });
  }
}
