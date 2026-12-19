/* ==========================================================================
   SAN Media Solution — Deck Slide 2 · AI Snake Marketing (3 packages)
   Reuses EASINGS, calmQuery, and observeReveal from ./reveal.js.
   ========================================================================== */

import { EASINGS, calmQuery, observeReveal } from './reveal.js';

export function initSnake() {
  const snk = document.querySelector('[data-snake]');
  if (!snk) return;

  // Touch devices: tap a tier card to bring it forward
  const tierCards = [...snk.querySelectorAll('[data-card]')];
  tierCards.forEach(t => t.addEventListener('pointerup', e => {
    if (e.pointerType === 'mouse') return;
    const on = !t.classList.contains('is-active');
    tierCards.forEach(x => x.classList.remove('is-active'));
    if (on) t.classList.add('is-active');
  }));

  const query = new URLSearchParams(location.search);
  const FROZEN = query.has('entry') ? +query.get('entry') : null;
  if (calmQuery.matches || (FROZEN === null && query.has('still'))) return;

  let k = 1;
  const readUnit = () => { k = snk.clientWidth / 1536; };
  readUnit();

  const groups = [];
  const group = (block, enter) => {
    const g = { block, enter, list: [], played: false };
    groups.push(g);
    return g;
  };
  const add = (g, el, from, to, opts) => el && g.list.push({ el, from, to, opts, anim: null });

  const top = group(snk, 0.16);
  [...snk.querySelectorAll('[data-copy] [data-in]')].forEach((el, i) => add(top, el,
    () => ({ transform: `translate3d(${(-64 * k).toFixed(2)}px,0,0)`, opacity: 0 }),
    { transform: 'translate3d(0,0,0)', opacity: 1 },
    { duration: 1700, delay: i * 95, easing: EASINGS.EXPO }));

  add(top, snk.querySelector('[data-steps]'),
    () => ({ transform: `translate3d(0,${(-14 * k).toFixed(2)}px,0)`, opacity: 0 }),
    { transform: 'translate3d(0,0,0)', opacity: 1 },
    { duration: 1400, delay: 500, easing: EASINGS.EXPO });

  add(top, snk.querySelector('[data-snakes]'),
    () => ({ transform: `translate3d(0,${(26 * k).toFixed(2)}px,${(-460 * k).toFixed(2)}px) scale(.9)`, opacity: 0.2, filter: `blur(${(7 * k).toFixed(2)}px)` }),
    { transform: 'translate3d(0,0,0) scale(1)', opacity: 1, filter: 'blur(0px)' },
    { duration: 2500, delay: 180, easing: EASINGS.GLIDE });

  [...snk.querySelectorAll('[data-side] [data-in]')].forEach((el, i) => add(top, el,
    () => ({ transform: `translate3d(${(44 * k).toFixed(2)}px,0,0)`, opacity: 0 }),
    { transform: 'translate3d(0,0,0)', opacity: 1 },
    { duration: 1400, delay: 320 + i * 80, easing: EASINGS.EXPO }));

  const tiers = group(snk.querySelector('[data-tiers]'), 0.14);
  tierCards.forEach((el, i) => add(tiers, el,
    () => ({ transform: `translate3d(0,${(-72 * k).toFixed(2)}px,${(-140 * k).toFixed(2)}px) rotateX(-12deg)`, opacity: 0, transformOrigin: '50% 0' }),
    { transform: 'translate3d(0,0,0) rotateX(0deg)', opacity: 1, transformOrigin: '50% 0' },
    { duration: 1700, delay: 260 + i * 160, easing: EASINGS.EXPO }));

  const stats = group(snk.querySelector('[data-stats]'), 0.1);
  [...snk.querySelectorAll('[data-stat]')].forEach((el, i) => add(stats, el,
    () => ({ transform: `translate3d(0,${(28 * k).toFixed(2)}px,0)`, opacity: 0 }),
    { transform: 'translate3d(0,0,0)', opacity: 1 },
    { duration: 1200, delay: 200 + i * 130, easing: EASINGS.EXPO }));

  const total = groups.reduce((n, g) => n + g.list.length, 0);
  let landed = 0;

  const hold = a => {
    if (a.anim) return;
    const f = a.from();
    a.el.style.transform = f.transform;
    a.el.style.opacity = f.opacity ?? '';
    a.el.style.filter = f.filter ?? '';
  };

  function play(a) {
    if (a.anim) return;
    const el = a.el;
    el.style.willChange = 'transform, opacity';
    a.anim = el.animate([a.from(), a.to], { fill: 'both', ...a.opts });
    a.anim.finished.then(() => {
      el.style.transform = '';
      el.style.opacity = '';
      el.style.filter = '';
      el.style.willChange = '';
      a.anim.cancel();
      if (++landed === total) snk.classList.remove('is-live');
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
  snk.classList.add('is-live');

  if (FROZEN !== null) {
    const span = Math.max(...groups.flatMap(g => g.list.map(a => (a.opts.delay || 0) + a.opts.duration)));
    groups.forEach(g => g.list.forEach(a => {
      play(a);
      a.anim.pause();
      a.anim.currentTime = FROZEN * span;
    }));
    return;
  }

  const deck = snk.closest('[data-deck]');
  const slide = snk.closest('[data-deck-slide]');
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
