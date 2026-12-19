/* ==========================================================================
   SARGNEXUS Digital — Deck Panel 1 · Capabilities (6 Core Disciplines)
   Reuses shared observeReveal & rise from ./reveal.js.
   ========================================================================== */

import { observeReveal, rise } from './reveal.js';

export function initServices() {
  const cap = document.querySelector('[data-services]');
  if (!cap) return;

  const cards = cap.querySelectorAll('.cap-card');
  const play = () => rise(cards, { distance: 26, duration: 880, stagger: 70 });

  observeReveal(cap, play, { threshold: 0.12 });
}
