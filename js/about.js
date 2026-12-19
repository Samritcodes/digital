/* ==========================================================================
   SARGNEXUS Digital — Section 2 · Who We Are (About)
   Reuses shared observeReveal & rise from ./reveal.js.
   ========================================================================== */

import { observeReveal, rise } from './reveal.js';

export function initAbout() {
  const about = document.querySelector('[data-about]');
  if (!about) return;

  const topItems = about.querySelectorAll('[data-about-in]');
  const pillars = about.querySelectorAll('[data-pillar]');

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
