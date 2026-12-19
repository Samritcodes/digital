/* ==========================================================================
   SAN Media Solution — Section 4 · Pinned Horizontal Deck
   Three slides: Services → AI Snake Marketing → Our Approach / Growth System.
   Scroll-scrubbed via requestAnimationFrame + CSS custom properties (--story).
   Toggles `is-deck-pinned` on <html> while pinned so WhatsApp & Back-to-Top
   step aside cleanly.
   ========================================================================== */

import { clamp, calmQuery } from './reveal.js';

const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function initDeck() {
  const deck = document.querySelector('[data-deck]');
  if (!deck) return;

  const slides = [...deck.querySelectorAll('[data-deck-slide]')];
  const story = deck.querySelector('[data-grow]');
  const narrow = matchMedia('(max-width: 1080px)');
  const root = document.documentElement;

  const HOLD = 0.35;
  const MOVE = 1.0;
  const STORY = 2.4;

  let vh = innerHeight;
  let top = 0;
  let total = 0;
  let segs = [];

  function layout() {
    vh = innerHeight;
    const stacked = narrow.matches;
    segs = [];
    let pos = 0;
    const seg = (type, len, data = {}) => {
      if (len > 0) segs.push({ type, start: pos, len, ...data });
      pos += Math.max(0, len);
    };
    slides.forEach((s, i) => {
      const travel = Math.max(0, s.scrollHeight - vh);
      seg('travel', travel, { i });
      if (i < slides.length - 1) {
        seg('hold', HOLD * vh);
        seg('move', MOVE * vh, { from: i, to: i + 1 });
      }
    });
    if (!stacked) {
      const move = segs[segs.length - 1];
      const start = move.start + move.len * 0.15;
      segs.push({ type: 'story', start, len: STORY * vh });
      pos = start + STORY * vh;
    }
    total = pos;
    deck.style.height = `${Math.round(vh + total)}px`;
    top = deck.getBoundingClientRect().top + scrollY;
  }

  let pinned = false;
  function updatePin() {
    const now = !narrow.matches && scrollY > top - vh * 0.5 && scrollY < top + total + vh * 0.5;
    if (now !== pinned) {
      pinned = now;
      root.classList.toggle('is-deck-pinned', now);
    }
  }

  function targets() {
    updatePin();
    const s = clamp(scrollY - top, 0, total);
    const travel = slides.map(() => 0);
    const move = [0, 0];
    let st = 0;
    for (const g of segs) {
      const q = clamp((s - g.start) / g.len);
      if (g.type === 'travel') travel[g.i] = q * g.len;
      else if (g.type === 'move') move[g.from] = q;
      else if (g.type === 'story') st = q;
    }
    return { travel, move, story: st };
  }

  const cur = { travel: slides.map(() => 0), move: [0, 0], story: 0 };
  const activated = slides.map(() => false);

  function paint() {
    const W = deck.clientWidth;
    slides.forEach((slide, i) => {
      const out = i < 2 ? easeInOutCubic(cur.move[i]) : 0;
      const inn = i > 0 ? easeInOutCubic(cur.move[i - 1]) : 1;
      const x = (1 - inn) * W - out * 0.38 * W;
      const y = -cur.travel[i];
      const scale = 1 - 0.06 * out;
      const opacity = clamp(0.3 + 0.7 * clamp(inn / 0.6)) * (1 - 0.7 * out);
      slide.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${scale.toFixed(4)})`;
      slide.style.opacity = opacity.toFixed(3);
      slide.style.visibility = inn <= 0 ? 'hidden' : '';
      if (!activated[i] && inn >= 0.08) {
        activated[i] = true;
        deck.dispatchEvent(new CustomEvent('deck:activate', { detail: i }));
      }
    });
    if (story) {
      story.style.setProperty('--story', cur.story.toFixed(4));
      story.dispatchEvent(new Event('story'));
    }
  }

  let raf = 0;
  let last = 0;
  function frame(now) {
    const dt = Math.min(48, now - (last || now));
    last = now;
    const t = targets();
    const kTravel = calmQuery.matches ? 1 : 1 - Math.exp(-dt / 28);
    const kMove = calmQuery.matches ? 1 : 1 - Math.exp(-dt / 85);
    let moving = false;
    const follow = (a, b, k, eps) => {
      const c = a + (b - a) * k;
      if (Math.abs(b - c) < eps) return b;
      moving = true;
      return c;
    };
    cur.travel = cur.travel.map((v, i) => follow(v, t.travel[i], kTravel, 0.05));
    cur.move = cur.move.map((v, i) => follow(v, t.move[i], kMove, 0.0005));
    cur.story = follow(cur.story, t.story, kMove, 0.0005);
    paint();
    if (moving) raf = requestAnimationFrame(frame);
    else {
      raf = 0;
      last = 0;
    }
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };

  layout();
  Object.assign(cur, targets());
  paint();
  addEventListener('scroll', wake, { passive: true });

  let rt = 0;
  const relayout = () => {
    clearTimeout(rt);
    rt = setTimeout(() => { layout(); wake(); }, 120);
  };
  addEventListener('resize', relayout);
  if (document.fonts) document.fonts.ready.then(relayout);
  for (const img of deck.querySelectorAll('img')) {
    if (!img.complete) img.addEventListener('load', relayout, { once: true });
  }
  const ro = new ResizeObserver(relayout);
  slides.forEach(s => ro.observe(s));
}
