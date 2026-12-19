/* ==========================================================================
   SAN Media Solution — Deck Slide 1 · Services (11 items)
   Reuses EASINGS, calmQuery, and observeReveal from ./reveal.js.
   ========================================================================== */

import { EASINGS, calmQuery, observeReveal } from './reveal.js';

export function initServices() {
  const svc = document.querySelector('[data-services]');
  if (!svc) return;

  const query = new URLSearchParams(location.search);
  const FROZEN = query.has('entry') ? +query.get('entry') : null;
  if (calmQuery.matches || (FROZEN === null && query.has('still'))) return;

  let s = 1;
  const readUnit = () => { s = svc.clientWidth / 1536; };
  readUnit();

  const groups = [];
  const group = (block, enter) => {
    const g = { block, enter, list: [], played: false };
    groups.push(g);
    return g;
  };
  const add = (g, el, from, to, opts) => el && g.list.push({ el, from, to, opts, anim: null });

  const top = group(svc.querySelector('.svc__top'), 0.16);
  add(top, svc.querySelector('[data-reveal-up]'),
    () => ({ transform: 'translate3d(0,100%,0) scale(1.06)' }),
    { transform: 'translate3d(0,0,0) scale(1)' },
    { duration: 1900, easing: EASINGS.GLIDE });

  [...svc.querySelectorAll('[data-copy] [data-in]')].forEach((el, i) => add(top, el,
    () => ({ transform: `translate3d(${(64 * s).toFixed(2)}px,0,0)`, opacity: 0 }),
    { transform: 'translate3d(0,0,0)', opacity: 1 },
    { duration: 1400, delay: 120 + i * 85, easing: EASINGS.EXPO }));

  [...svc.querySelectorAll('[data-rail] [data-in]')].forEach((el, i) => add(top, el,
    () => ({ transform: `translate3d(${(44 * s).toFixed(2)}px,0,0)`, opacity: 0 }),
    { transform: 'translate3d(0,0,0)', opacity: 1 },
    { duration: 1300, delay: 420 + i * 70, easing: EASINGS.EXPO }));

  const cards = group(svc.querySelector('[data-cards]'), 0.14);
  [...svc.querySelectorAll('[data-slide]')].forEach((el, i) => add(cards, el,
    () => ({ transform: 'translate3d(100%,0,0) scale(1.06)' }),
    { transform: 'translate3d(0,0,0) scale(1)' },
    { duration: 1100, delay: i * 70, easing: EASINGS.EXPO }));

  const total = groups.reduce((n, g) => n + g.list.length, 0);
  let landed = 0;

  const hold = a => {
    if (a.anim) return;
    const f = a.from();
    a.el.style.transform = f.transform;
    a.el.style.opacity = f.opacity ?? '';
  };

  function play(a) {
    if (a.anim) return;
    const el = a.el;
    el.style.willChange = 'transform, opacity';
    a.anim = el.animate([a.from(), a.to], { fill: 'both', ...a.opts });
    a.anim.finished.then(() => {
      el.style.transform = '';
      el.style.opacity = '';
      el.style.willChange = '';
      a.anim.cancel();
      if (++landed === total) svc.classList.remove('is-live');
    }).catch(() => {});
  }

  function arm(g) {
    if (!g.block || !g.list.length) return;
    const go = () => {
      if (g.played) return;
      g.played = true;
      g.list.forEach(play);
    };
    const r = g.block.getBoundingClientRect();
    if (r.top < innerHeight * (1 - g.enter) && r.bottom > 0) return go();
    observeReveal(g.block, go, {
      rootMargin: `0px 0px -${Math.round(g.enter * 100)}% 0px`,
      threshold: 0
    });
  }

  groups.forEach(g => g.list.forEach(hold));
  svc.classList.add('is-live');

  if (FROZEN !== null) {
    for (const g of groups) {
      const span = Math.max(...g.list.map(a => (a.opts.delay || 0) + a.opts.duration));
      g.list.forEach(a => {
        play(a);
        a.anim.pause();
        a.anim.currentTime = FROZEN * span;
      });
    }
    return;
  }

  const deck = svc.closest('[data-deck]');
  const slide = svc.closest('[data-deck-slide]');
  const index = deck && slide ? [...deck.querySelectorAll('[data-deck-slide]')].indexOf(slide) : 0;
  if (deck && index > 0) {
    deck.addEventListener('deck:activate', e => { if (e.detail === index) groups.forEach(arm); });
  } else {
    groups.forEach(arm);
  }

  let rt = 0;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      readUnit();
      groups.forEach(g => g.list.forEach(hold));
    }, 120);
  });
}
