/* ==========================================================================
   SARGNEXUS Digital — Deck Panel 2 · Why SARGNEXUS
   Triggers on deck:activate (slide 1) or scroll on mobile <= 1080px.
   ========================================================================== */

import { observeReveal, rise } from './reveal.js';

export function initWhy() {
  const why = document.querySelector('[data-why]');
  if (!why) return;

  const cards = why.querySelectorAll('.why-card, .why__diff');
  let played = false;
  const play = () => {
    if (played) return;
    played = true;
    rise(cards, { distance: 24, duration: 860, stagger: 80 });
  };

  const deck = why.closest('[data-deck]');
  if (deck && !matchMedia('(max-width: 1080px)').matches) {
    deck.addEventListener('deck:activate', e => {
      if (e.detail === 1) play();
    });
  } else {
    observeReveal(why, play, { threshold: 0.14 });
  }
}
