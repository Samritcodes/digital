/* ==========================================================================
   SAN Media Solution — Deck Slide 3 · Growth System / Our Approach (6 steps)
   Scroll-scrubbed timeline driven by `--story` (from deck.js on desktop) or
   per-element arrival (on mobile <= 1080px). Reuses clamp & calmQuery.
   ========================================================================== */

import { clamp, calmQuery } from './reveal.js';

const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function initGrow() {
  const grow = document.querySelector('[data-grow]');
  if (!grow || calmQuery.matches) return;

  const query = new URLSearchParams(location.search);
  const FROZEN = query.has('entry') ? +query.get('entry') : null;
  const still = query.has('still') && FROZEN === null;
  const narrow = matchMedia('(max-width: 1080px)');
  const inDeck = !!grow.closest('[data-deck]');

  let g = 1;
  const readUnit = () => {
    g = grow.querySelector('.grow__art').getBoundingClientRect().width / 1536;
  };
  readUnit();

  const parts = [];
  const part = (el, from, to, paint, ease = easeOutCubic) =>
    el && parts.push({ el, from, to, paint, ease, cur: -1 });

  [...grow.querySelectorAll('[data-copy] [data-in]')].forEach((el, i) =>
    part(el, 0.0 + i * 0.02, 0.12 + i * 0.02, q => {
      el.style.transform = `translate3d(${(-(1 - q) * 70 * g).toFixed(2)}px,0,0)`;
      el.style.opacity = q.toFixed(3);
    }));

  const mtn = grow.querySelector('[data-mtn]');
  part(mtn, 0.02, 0.24, q => {
    mtn.style.transform = `translate3d(0,${((1 - q) * 46).toFixed(2)}%,0)`;
    mtn.style.opacity = clamp(q * 2.2).toFixed(3);
  });

  const draw = grow.querySelector('[data-draw]');
  let drawLen = 0;
  const measureDraw = () => {
    if (draw) {
      drawLen = draw.getTotalLength();
      draw.style.strokeDasharray = `${drawLen}`;
    }
  };
  measureDraw();
  part(draw, 0.20, 0.44, q => {
    draw.style.strokeDashoffset = `${(drawLen * (1 - q)).toFixed(2)}`;
  }, easeInOutCubic);

  const man = grow.querySelector('[data-man]');
  part(man, 0.36, 0.46, q => {
    man.style.transform = `translate3d(0,${((1 - q) * 16 * g).toFixed(2)}px,0) scale(${(0.96 + 0.04 * q).toFixed(4)})`;
    man.style.opacity = q.toFixed(3);
  });

  const curve = grow.querySelector('[data-curve]');
  let curveLen = 0;
  const measureCurve = () => {
    if (curve) {
      curveLen = curve.getTotalLength();
      curve.style.strokeDasharray = `${curveLen}`;
    }
  };
  measureCurve();
  part(curve, 0.44, 0.82, q => {
    curve.style.strokeDashoffset = `${(curveLen * (1 - q)).toFixed(2)}`;
  }, t => t);

  [...grow.querySelectorAll('[data-stage]')].forEach((stage, i) => {
    const from = 0.44 + i * 0.065;
    [...stage.querySelectorAll('[data-pop]')].forEach((el, j) =>
      part(el, from + j * 0.008, from + 0.06 + j * 0.008, q => {
        el.style.transform = `scale(${(0.62 + 0.38 * q).toFixed(4)})`;
        el.style.opacity = q.toFixed(3);
      }));
  });

  [...grow.querySelectorAll('[data-side] [data-in]')].forEach((el, i) =>
    part(el, 0.80 + i * 0.02, 0.88 + i * 0.02, q => {
      el.style.transform = `translate3d(${((1 - q) * 36 * g).toFixed(2)}px,0,0)`;
      el.style.opacity = q.toFixed(3);
    }));

  [...grow.querySelectorAll('[data-kpi] [data-in]')].forEach((el, i) =>
    part(el, 0.84 + i * 0.015, 0.92 + i * 0.015, q => {
      el.style.transform = `translate3d(0,${((1 - q) * 18 * g).toFixed(2)}px,0)`;
      el.style.opacity = q.toFixed(3);
    }));

  [...grow.querySelectorAll('[data-stat]')].forEach((el, i) =>
    part(el, 0.88 + i * 0.025, 0.95 + i * 0.025, q => {
      el.style.transform = `translate3d(0,${(-(1 - q) * 28 * g).toFixed(2)}px,0)`;
      el.style.opacity = q.toFixed(3);
    }));

  [...grow.querySelectorAll('[data-late]')].forEach((el, i) =>
    part(el, 0.9 + i * 0.02, 1.0, q => { el.style.opacity = q.toFixed(3); }));

  let stacked = false;
  let secTop = 0;
  let secH = 0;
  const state = parts.map(() => 0);
  const curveIndex = parts.findIndex(p => p.el === curve);

  function measure() {
    readUnit();
    for (const p of parts) { p.el.style.transform = ''; p.el.style.opacity = ''; }
    if (draw) draw.style.strokeDashoffset = '';
    if (curve) curve.style.strokeDashoffset = '';
    const r = grow.getBoundingClientRect();
    secTop = r.top + scrollY;
    secH = r.height;
    stacked = narrow.matches;
    for (const p of parts) {
      p.anchor = p.el === curve ? grow.querySelector('.grow__stages') : p.el === draw ? mtn : p.el;
    }
    measureDraw();
    measureCurve();
    parts.forEach((p, i) => { p.cur = state[i]; p.paint(p.ease(state[i])); });
    if (stacked && curveIndex >= 0) {
      grow.querySelector('.grow__stages').style.setProperty('--line', state[curveIndex].toFixed(3));
    }
  }

  function progress() {
    if (FROZEN !== null) return FROZEN;
    if (still) return 1;
    if (inDeck) {
      const v = parseFloat(grow.style.getPropertyValue('--story'));
      return isNaN(v) ? 0 : clamp(v);
    }
    return clamp((scrollY - secTop) / Math.max(secH - innerHeight, 1));
  }

  function targetFor(p) {
    if (still) return 1;
    if (FROZEN !== null && stacked) return clamp((FROZEN - p.from) / (p.to - p.from));
    if (stacked) {
      const vh = innerHeight;
      const span = p.el === draw || p.el === curve ? 0.8 : 0.55;
      const top = p.anchor.getBoundingClientRect().top;
      return clamp((vh - top - vh * 0.08) / (vh * span));
    }
    return clamp((progress() - p.from) / (p.to - p.from));
  }

  let raf = 0;
  let last = 0;
  let live = false;

  function frame(now) {
    const dt = Math.min(48, now - (last || now));
    last = now;
    const k = still || FROZEN !== null ? 1 : 1 - Math.exp(-dt / 90);
    let moving = false;
    parts.forEach((p, i) => {
      const t = targetFor(p);
      let c = state[i];
      c += (t - c) * k;
      if (Math.abs(t - c) < 0.0005) c = t;
      else moving = true;
      state[i] = c;
      if (c !== p.cur) {
        p.cur = c;
        p.paint(p.ease(c));
      }
    });
    if (stacked && curveIndex >= 0) {
      grow.querySelector('.grow__stages').style.setProperty('--line', state[curveIndex].toFixed(3));
    }
    if (moving) raf = requestAnimationFrame(frame);
    else {
      raf = 0;
      last = 0;
    }
  }

  function wake() {
    if (!live) {
      grow.classList.add('is-live');
      live = true;
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }

  measure();
  parts.forEach((p, i) => {
    state[i] = targetFor(p);
    p.cur = state[i];
    p.paint(p.ease(state[i]));
  });
  if (FROZEN !== null || still) return;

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
  }, { rootMargin: '30% 0px 30% 0px' });
  io.observe(grow);
  grow.addEventListener('story', wake);

  let rt = 0;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { measure(); wake(); }, 120);
  });
  const rock = grow.querySelector('.grow__rock');
  if (rock && !rock.complete) rock.addEventListener('load', () => { measure(); wake(); }, { once: true });
  if (document.fonts) document.fonts.ready.then(() => { measure(); wake(); });
}
