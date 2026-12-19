/* ==========================================================================
   SAN Media Solution — Section 2 · The Founder & The Group
   Uses EASINGS, clamp, calmQuery, and observeReveal from ./reveal.js.
   Mixes one-shot WAAPI entrances (photo + 4 venture cards) with scroll-driven
   inertial reveals (founder copy, quote, rail, group copy).
   ========================================================================== */

import { EASINGS, clamp, calmQuery, observeReveal } from './reveal.js';

const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

export function initAbout() {
  const about = document.querySelector('[data-about]');
  if (!about) return;

  const query = new URLSearchParams(location.search);
  const FROZEN = query.has('entry') ? +query.get('entry') : null;
  if (calmQuery.matches || (query.has('still') && FROZEN === null)) return;

  let v = 1;
  const readUnit = () => {
    v = parseFloat(getComputedStyle(about).getPropertyValue('--v')) || about.clientWidth / 1672;
  };

  const photo = about.querySelector('[data-photo]');
  const copy = [...about.querySelectorAll('[data-copy] [data-in]')];
  const quote = about.querySelector('[data-quote]');
  const rail = about.querySelector('[data-rail]');
  const gcopy = [...about.querySelectorAll('[data-gcopy] [data-in]')];
  const cards = [...about.querySelectorAll('[data-card]')];

  // One-shot WAAPI entrances
  const autos = [];
  const auto = (el, from, to, opts) => el && autos.push({ el, from, to, opts, anim: null });

  auto(photo,
    () => ({ transform: `translate3d(0,${(96 * v).toFixed(2)}px,${(-170 * v).toFixed(2)}px) rotateX(5deg)`, opacity: 0.12 }),
    { transform: 'translate3d(0,0,0) rotateX(0deg)', opacity: 1 },
    { duration: 2600, easing: EASINGS.GLIDE });

  cards.forEach((el, i) => auto(el,
    () => ({ transform: `translate3d(${(84 * v).toFixed(2)}px,0,${(-90 * v).toFixed(2)}px)`, opacity: 0 }),
    { transform: 'translate3d(0,0,0)', opacity: 1 },
    { duration: 1700, delay: i * 150, easing: EASINGS.EXPO }));

  const hold = a => {
    if (a.anim) return;
    const f = a.from();
    a.el.style.transform = f.transform;
    a.el.style.opacity = f.opacity;
  };

  function playAuto(a) {
    if (a.anim) return;
    const el = a.el;
    el.style.willChange = 'transform, opacity';
    a.anim = el.animate([a.from(), a.to], { fill: 'both', ...a.opts });
    a.anim.finished.then(() => {
      el.style.transform = '';
      el.style.opacity = '';
      el.style.willChange = '';
      a.anim.cancel();
    }).catch(() => {});
  }

  function arm(block, list, enter) {
    if (!block || !list.length) return;
    const go = () => list.forEach(playAuto);
    const r = block.getBoundingClientRect();
    if (r.top < innerHeight * (1 - enter) && r.bottom > 0) return go();
    observeReveal(block, go, {
      rootMargin: `0px 0px -${Math.round(enter * 100)}% 0px`,
      threshold: 0
    });
  }

  // Scroll-driven inertial parts
  const parts = [];
  const part = (el, from, to, paint) => el && parts.push({ el, from, to, paint, cur: -1, top: 0 });

  copy.forEach((el, i) => part(el, 0.1 + i * 0.05, 0.62 + i * 0.05, q => {
    el.style.transform = `translate3d(${(-(1 - q) * 76 * v).toFixed(2)}px,0,0)`;
    el.style.opacity = q.toFixed(3);
  }));
  part(quote, 0.3, 0.84, q => {
    quote.style.transform = `translate3d(${((1 - q) * 54 * v).toFixed(2)}px,0,0)`;
    quote.style.opacity = q.toFixed(3);
  });
  part(rail, 0.4, 0.9, q => {
    rail.style.transform = `translate3d(${((1 - q) * 34 * v).toFixed(2)}px,0,0)`;
    rail.style.opacity = q.toFixed(3);
  });
  gcopy.forEach((el, i) => part(el, 0.44 + i * 0.05, 0.86 + i * 0.04, q => {
    el.style.transform = `translate3d(0,${((1 - q) * 30 * v).toFixed(2)}px,0)`;
    el.style.opacity = q.toFixed(3);
  }));

  let stacked = false;
  let secTop = 0;
  let secH = 0;
  const state = parts.map(() => 0);

  function measure() {
    readUnit();
    for (const p of parts) { p.el.style.transform = ''; p.el.style.opacity = ''; }
    const r = about.getBoundingClientRect();
    secTop = r.top + scrollY;
    secH = r.height;
    stacked = secH > innerHeight * 1.35;
    for (const p of parts) p.top = p.el.getBoundingClientRect().top + scrollY;
    parts.forEach((p, i) => { p.cur = state[i]; p.paint(easeOutCubic(state[i])); });
  }

  function targetFor(p) {
    const vh = innerHeight;
    if (FROZEN !== null) return clamp((FROZEN - p.from) / (p.to - p.from));
    if (stacked) return clamp((scrollY + vh - p.top) / (vh * 0.58));
    const end = Math.max(vh - secH, vh * 0.12);
    const s = clamp((vh - (secTop - scrollY)) / (vh - end));
    return clamp((s - p.from) / (p.to - p.from));
  }

  let raf = 0;
  let last = 0;
  let live = false;

  function frame(now) {
    const dt = Math.min(48, now - (last || now));
    last = now;
    const k = 1 - Math.exp(-dt / 105);
    let moving = false;
    parts.forEach((p, i) => {
      const t = targetFor(p);
      let c = state[i];
      c += (t - c) * k;
      if (Math.abs(t - c) < 0.0006) c = t;
      else moving = true;
      state[i] = c;
      if (c !== p.cur) {
        p.cur = c;
        p.paint(easeOutCubic(c));
      }
    });
    if (moving) raf = requestAnimationFrame(frame);
    else {
      raf = 0;
      last = 0;
      if (state.every(c => c >= 1)) {
        for (const p of parts) {
          p.el.style.transform = '';
          p.el.style.opacity = '';
          p.cur = -1;
        }
        about.classList.remove('is-live');
        live = false;
      }
    }
  }

  function wake() {
    if (!live) {
      about.classList.add('is-live');
      live = true;
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }

  let watching = false;
  const onScroll = () => wake();
  const io = new IntersectionObserver(es => {
    const near = es.some(e => e.isIntersecting);
    if (near && !watching) {
      addEventListener('scroll', onScroll, { passive: true });
      watching = true;
      wake();
    }
    if (!near && watching) {
      removeEventListener('scroll', onScroll);
      watching = false;
    }
  }, { rootMargin: '40% 0px 40% 0px' });

  measure();
  autos.forEach(hold);
  parts.forEach((p, i) => {
    state[i] = targetFor(p);
    p.cur = state[i];
    p.paint(easeOutCubic(state[i]));
  });

  if (FROZEN !== null) {
    const span = a => (a.el === photo ? a.opts.duration : 1700 + (cards.length - 1) * 150);
    autos.forEach(a => {
      playAuto(a);
      a.anim.pause();
      a.anim.currentTime = FROZEN * span(a);
    });
    return;
  }

  if (!state.every(c => c >= 1)) {
    about.classList.add('is-live');
    live = true;
  }
  io.observe(about);
  arm(about.querySelector('[data-founder]'), autos.filter(a => a.el === photo), 0.18);
  arm(about.querySelector('[data-group]'), autos.filter(a => a.el !== photo), 0.15);

  let rt = 0;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      measure();
      autos.forEach(hold);
      wake();
    }, 120);
  });

  const img = photo && photo.querySelector('img');
  if (img && !img.complete) img.addEventListener('load', () => { measure(); wake(); }, { once: true });
  if (document.fonts) document.fonts.ready.then(() => { measure(); wake(); });
}
