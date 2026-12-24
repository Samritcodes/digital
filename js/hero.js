/* ==========================================================================
   SARGNEXUS Digital — Section 1 / Hero Choreography
   Reuses EASINGS, clamp, lerp, expoOut, calmQuery, animate, settleAnimations,
   and observeReveal from ./reveal.js. Does not duplicate header/overture logic.
   ========================================================================== */

import {
  EASINGS,
  clamp,
  lerp,
  expoOut,
  calmQuery,
  settleAnimations,
  observeReveal
} from './reveal.js';

const PLANES = [
  { sel: '.plane--back',   d0: -188, par: 0.30 },
  { sel: '.plane--san',    d0: -112, par: 0.54 },
  { sel: '.plane--ink',    d0:  -94, par: 0.70 },
  { sel: '.plane--team',   d0:  -54, par: 1.00 },
  { sel: '.plane--fronds', d0:   66, par: 1.80 }
];

const PERSPECTIVE = 1400;
const PUSH_MS = 1950;
const POINTER_AMP = 11;
const BEAT = { push: 2440, hero: 2520 };
const COUNT_MS = 760;

function decoded(img) {
  if (!img) return Promise.resolve();
  if (img.complete && img.naturalWidth) return img.decode().catch(() => {});
  return new Promise(r => {
    img.addEventListener('load', () => r(), { once: true });
    img.addEventListener('error', () => r(), { once: true });
  });
}

export function initHero() {
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;

  const stage = hero.querySelector('[data-stage]');
  const ui = hero.querySelector('.ui');
  if (!stage || !ui) return;

  const planes = PLANES
    .map(p => ({ el: hero.querySelector(p.sel), ...p }))
    .filter(p => p.el)
    .map(p => ({ ...p, d1: parseFloat(getComputedStyle(p.el).getPropertyValue('--d')) || 0 }));

  let unit = 1;
  const readUnit = () => {
    unit = parseFloat(getComputedStyle(hero).getPropertyValue('--u')) ||
           Math.min(innerWidth / 1536, innerHeight / 1024);
  };
  readUnit();

  const stacked = matchMedia('(max-width: 1080px)');
  const phone = matchMedia('(max-width: 720px)');
  const plate = hero.querySelector('[data-team]');
  const inkGrow = hero.querySelector('[data-ink="grow"]');
  const mobileWm = hero.querySelector('[data-mobile-wm]');
  const mobileCards = [...hero.querySelectorAll('[data-mobile-card]')];
  const shown = el => el && getComputedStyle(el).display !== 'none';

  function fitStack() {
    hero.style.removeProperty('--hero-min');
    if (!stacked.matches || !plate) return;
    const top = hero.getBoundingClientRect().top;
    const copy = ['.lede', '.rail'].map(s => hero.querySelector(s)).filter(shown);
    if (!copy.length) return;
    const foot = Math.max(...copy.map(el => el.getBoundingClientRect().bottom - top));
    const pr = plate.getBoundingClientRect();
    const plateTop = pr.top - top;
    const room = Math.max(14, innerHeight * 0.022);
    let want = foot + room - pr.height * 0.06;
    if (shown(inkGrow)) {
      const ir = inkGrow.getBoundingClientRect();
      if (phone.matches) want = foot + room + ir.height * 0.96;
      else want = Math.max(want, ir.bottom - top - pr.height * 0.04);
    }
    if (plateTop >= want) return;
    hero.style.setProperty('--hero-min', `${Math.ceil(hero.offsetHeight + want - plateTop)}px`);
  }
  fitStack();

  const cast = [];
  const state = { push: 0, px: 0, py: 0, cx: 0, cy: 0, scroll: 0, live: false };

  function paint() {
    const amp = POINTER_AMP * unit;
    for (const p of planes) {
      const d = lerp(p.d0, p.d1, state.push) * unit;
      const k = (PERSPECTIVE - lerp(p.d0, p.d1, state.push)) / PERSPECTIVE;
      const x = state.cx * amp * p.par;
      const y = state.cy * amp * p.par * 0.62;
      p.el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${d.toFixed(2)}px) scale(${k.toFixed(4)})`;
    }
    ui.style.transform = `translate3d(${(state.cx * amp * 0.78).toFixed(2)}px,${(state.cy * amp * 0.48).toFixed(2)}px,0)`;

    const s = state.scroll;
    if (stacked.matches) {
      if (mobileWm) {
        mobileWm.style.transform = s ? `translate3d(0,${(28 * s).toFixed(1)}px,0)` : '';
      }
      mobileCards.forEach(card => {
        const order = Number(card.dataset.mobileCard || 0);
        const factor = order === 0 ? -24 : order === 1 ? -14 : -18;
        card.style.transform = s ? `translate3d(0,${(factor * s).toFixed(1)}px,0)` : '';
      });
    } else {
      stage.style.transform = s ? `translate3d(0,${(-7 * s).toFixed(2)}%,0) scale(${(1 - 0.05 * s).toFixed(4)})` : '';
      stage.style.opacity = s ? String(1 - 0.42 * s) : '';
    }
  }

  let raf = 0;
  const tick = () => {
    state.cx = lerp(state.cx, state.px, 0.075);
    state.cy = lerp(state.cy, state.py, 0.075);
    paint();
    const settled = Math.abs(state.cx - state.px) < 1e-4 && Math.abs(state.cy - state.py) < 1e-4;
    raf = settled && !state.live ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

  const query = new URLSearchParams(location.search);
  const still = query.has('still');
  const ready = Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    ...[...hero.querySelectorAll('[data-team] img')].map(decoded)
  ]);
  const failsafe = new Promise(r => setTimeout(r, 2600));
  const onscreen = () => document.hidden
    ? new Promise(r => document.addEventListener('visibilitychange', function seen() {
        if (document.hidden) return;
        document.removeEventListener('visibilitychange', seen);
        r();
      }))
    : Promise.resolve();

  function settle() {
    for (const a of cast) {
      try { a.cancel(); } catch { /* already finished */ }
    }
    cast.length = 0;
    state.push = 1;
    state.live = false;
    paint();
    if (mobileWm) { mobileWm.style.opacity = ''; mobileWm.style.transform = ''; }
    for (const card of mobileCards) { card.style.opacity = ''; card.style.transform = ''; }
    hero.classList.add('is-ready', 'is-landed', 'is-done', 'is-settled');
    hero.classList.remove('is-playing');
    bindScroll();
  }
  addEventListener('overture:skip', settle, { once: true });

  function writeInk(box, delay, duration) {
    if (!box) return;
    const art = box.querySelector('[data-mask]');
    const pens = [...box.querySelectorAll('.pen')];
    if (!art || !pens.length) return;

    art.setAttribute('mask', `url(#${art.dataset.mask})`);
    const lens = pens.map(p => p.getTotalLength());
    const total = lens.reduce((a, b) => a + b, 0);
    let run = 0;
    pens.forEach((p, i) => {
      p.style.strokeDasharray = `${lens[i] + 1}`;
      p.style.strokeDashoffset = `${lens[i] + 1}`;
      cast.push(p.animate([{ strokeDashoffset: lens[i] + 1 }, { strokeDashoffset: 0 }], {
        duration: Math.max((lens[i] / total) * duration, 34),
        delay: delay + (run / total) * duration,
        fill: 'both',
        easing: 'linear'
      }));
      run += lens[i];
    });
    cast.push(box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 110, delay, fill: 'both' }));
    setTimeout(() => art.removeAttribute('mask'), delay + duration + 90);
  }

  function tallies(at) {
    hero.querySelectorAll('[data-count]').forEach((el, i) => {
      const to = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const t = clamp((at - i * 80) / COUNT_MS);
      el.textContent = Math.round(lerp(0, to, expoOut(t))) + suffix;
    });
  }
  function counters(delay) {
    const start = performance.now() + delay;
    tallies(0);
    const step = now => {
      const at = now - start;
      tallies(at);
      if (at < COUNT_MS + 400) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function play() {
    hero.classList.add('is-playing');
    state.live = true;
    wake();

    const A = (el, frames, opts) => {
      if (!el) return null;
      const a = el.animate(frames, { fill: 'both', easing: EASINGS.EXPO, ...opts });
      cast.push(a);
      return a;
    };
    const all = (nodes, frames, opts, stagger = 0, from = 0) =>
      [...nodes].forEach((el, i) => A(el, frames, { ...opts, delay: from + i * stagger }));

    const U = n => `${n * unit}px`;
    const H = BEAT.hero;

    // 5-plane camera depth push
    const t0 = performance.now() + BEAT.push;
    (function push(now) {
      const t = clamp((now - t0) / PUSH_MS);
      state.push = expoOut(t);
      if (t < 1) requestAnimationFrame(push);
      else {
        state.push = 1;
        state.live = false;
        hero.classList.add('is-done');
        hero.classList.remove('is-playing');
      }
    })(performance.now());

    // Team plate blur-rise (desktop) + mobile poster stack depth-rise
    const people = [...hero.querySelectorAll('[data-person]')];
    people.forEach((layer, i) => {
      const order = layer.dataset.order !== undefined ? +layer.dataset.order : i;
      A(layer, [
        { opacity: 0, transform: `translateY(${U(84)}) scale(1.018)`, filter: `blur(${U(14)})` },
        { opacity: 0.5, filter: `blur(${U(6)})`, offset: 0.34 },
        { opacity: 1, transform: 'translateY(0) scale(1)', filter: 'blur(0px)' }
      ], { duration: 2700, delay: H + 40 + order * 110, easing: EASINGS.GLIDE });
    });

    if (mobileWm) {
      A(mobileWm, [
        { opacity: 0, transform: 'translate3d(0,36px,0) scale(1.05)' },
        { opacity: 0.08, transform: 'translate3d(0,0,0) scale(1)' }
      ], { duration: 1200, delay: H + 260, easing: EASINGS.GLIDE });
    }
    mobileCards.forEach((card, i) => {
      const order = Number(card.dataset.mobileCard !== undefined ? card.dataset.mobileCard : i);
      A(card, [
        { opacity: 0, transform: 'translate3d(0,44px,0) scale(1.04)' },
        { opacity: 1, transform: 'translate3d(0,0,0) scale(1)' }
      ], { duration: 1100, delay: H + 120 + order * 110, easing: EASINGS.GLIDE });
    });

    // Masked light sweep across team cutout
    const light = hero.querySelector('[data-light]');
    const sweep = (delay = 0, ms = 2300) => {
      if (!light || !light.firstElementChild) return [];
      const glow = light.animate(
        [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.82 }, { opacity: 0 }],
        { duration: ms, delay, easing: 'linear', fill: 'both' }
      );
      const band = light.firstElementChild.animate(
        [{ transform: 'translate3d(-140%,0,0) skewX(-14deg)' }, { transform: 'translate3d(340%,0,0) skewX(-14deg)' }],
        { duration: ms, delay, easing: 'cubic-bezier(.42,.04,.46,.98)', fill: 'both' }
      );
      Promise.allSettled([glow.finished, band.finished]).then(() => {
        for (const a of [glow, band]) { try { a.cancel(); } catch { /* released */ } }
      });
      return [glow, band];
    };
    sweep(H + 40 + 1750);
    if (light) {
      let over = false;
      let last = 0;
      hero.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse' || !hero.classList.contains('is-settled')) return;
        const r = light.getBoundingClientRect();
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (inside && !over && performance.now() - last > 6000) {
          last = performance.now();
          sweep(0, 1900);
        }
        over = inside;
      });
    }

    // Giant SARGNEXUS watermark rise (capped at subtle .07 opacity behind content)
    const sanType = hero.querySelector('[data-san] span');
    A(sanType, [
      { opacity: 0, transform: `translateY(${U(72)}) scale(1.04)` },
      { opacity: 0.07, transform: 'translateY(0) scale(1)' }
    ], { duration: 1500, delay: H + 280, easing: EASINGS.GLIDE });

    // Backdrop arc & lime frame card
    all(hero.querySelectorAll('.arc, .frame-card'),
      [{ opacity: 0, transform: `translateX(${U(-22)})` }, { opacity: 1, transform: 'none' }],
      { duration: 1400 }, 110, H + 60);

    // Headline lines clipped + lifted + tracking tighten
    [...hero.querySelectorAll('.h1 .line')].forEach((line, i) => {
      const inner = line.querySelector('.line__in');
      const delay = H + 180 + i * 105;
      A(inner, [{ transform: 'translate3d(0,105%,0)' }, { transform: 'translate3d(0,0,0)' }],
        { duration: 1180, delay });
      A(inner, [{ opacity: 0 }, { opacity: 1 }],
        { duration: 900, delay, easing: EASINGS.SOFT });
      const track = getComputedStyle(line).letterSpacing;
      A(inner, [{ letterSpacing: `${parseFloat(track) - 2.2}px` }, { letterSpacing: track }],
        { duration: 1300, delay, easing: EASINGS.SOFT, fill: 'backwards' });
    });

    // Lede & right rail
    const rise = (sel, delay, stagger, dy, duration = 980) =>
      all(hero.querySelectorAll(sel),
        [{ opacity: 0, transform: `translate3d(0,${U(dy)},0)` }, { opacity: 1, transform: 'translate3d(0,0,0)' }],
        { duration, easing: EASINGS.EXPO }, stagger, delay);

    rise('[data-reveal="lede"]', H + 320, 90, 22);
    all(hero.querySelectorAll('[data-reveal="rail"]'),
      [{ opacity: 0, transform: `translate3d(${U(46)},0,0)` }, { opacity: 1, transform: 'translate3d(0,0,0)' }],
      { duration: 1180, easing: EASINGS.EXPO }, 96, H + 630);

    // Stats row (immediate if in view, otherwise via shared observeReveal)
    const stats = [...hero.querySelectorAll('[data-reveal="stat"]')];
    if (stats.length) {
      const box = stats[0].getBoundingClientRect();
      if (box.top + box.height * 0.5 < innerHeight) {
        rise('[data-reveal="stat"]', H + 1120, 150, 30, 1240);
      } else {
        stats.forEach(el => { el.style.opacity = '0'; });
        observeReveal(stats[0], () => {
          rise('[data-reveal="stat"]', 0, 150, 30, 1240);
          settleAnimations(stats.flatMap(el => el.getAnimations())).then(() => {
            stats.forEach(el => { el.style.opacity = ''; });
          });
        }, { threshold: 0.25 });
      }
    }

    // Hairlines draw
    const draw = (sel, delay, dur = 740) =>
      A(hero.querySelector(sel), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration: dur, delay, easing: EASINGS.EXPO });
    draw('.eyebrow i', H + 400);
    draw('.rail__list i', H + 860);
    draw('.pull__rule', H + 1360, 680);
    all(hero.querySelectorAll('.rule-v'),
      [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }],
      { duration: 600, easing: EASINGS.EXPO }, 64, H + 1260);

    // SVG handwriting masks
    writeInk(hero.querySelector('[data-ink="grow"]'), H + 800, 1720);
    writeInk(hero.querySelector('[data-ink="quote"]'), H + 1420, 1280);

    // Foreground fronds
    all(hero.querySelectorAll('.frond'),
      [{ opacity: 0, transform: `translate3d(0,${U(30)},0) scale(1.06)` }, { opacity: 1, transform: 'none' }],
      { duration: 1500, easing: EASINGS.GLIDE }, 120, H + 1340);

    counters(H + 1160);
    setTimeout(bindScroll, 400);

    settleAnimations(cast).then(() => {
      if (sanType) sanType.style.filter = '';
      for (const layer of people) {
        layer.style.filter = '';
        layer.style.transform = '';
      }
      if (mobileWm) {
        mobileWm.style.opacity = '';
        mobileWm.style.transform = '';
      }
      for (const card of mobileCards) {
        card.style.opacity = '';
        card.style.transform = '';
      }
      hero.classList.add('is-settled');
    });
  }

  // Pointer parallax on fine pointers
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  if (fine.matches) {
    addEventListener('pointermove', e => {
      if (calmQuery.matches) return;
      state.px = clamp((e.clientX / innerWidth) * 2 - 1, -1, 1);
      state.py = clamp((e.clientY / innerHeight) * 2 - 1, -1, 1);
      wake();
    }, { passive: true });
    addEventListener('pointerleave', () => {
      state.px = state.py = 0;
      wake();
    }, { passive: true });
  }

  // Scroll hand-off
  let scrollBound = false;
  function bindScroll() {
    if (scrollBound) return;
    scrollBound = true;
    let queued = false;
    const read = () => {
      queued = false;
      const h = hero.offsetHeight || 1;
      state.scroll = clamp(scrollY / h);
      if (!fine.matches && !calmQuery.matches) state.py = state.scroll * 0.9;
      wake();
    };
    addEventListener('scroll', () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(read);
      }
    }, { passive: true });
    read();
  }

  if (calmQuery.matches || still || Boolean(location.hash) || window.scrollY > 8) {
    settle();
  } else {
    Promise.race([ready, failsafe]).then(() => {
      fitStack();
      const plateImg = hero.querySelector('[data-team] img');
      const lightEl = hero.querySelector('[data-light]');
      if (plateImg && lightEl) {
        const u = `url("${plateImg.currentSrc || plateImg.src}")`;
        lightEl.style.webkitMaskImage = u;
        lightEl.style.maskImage = u;
      }
      bindScroll();
      return onscreen();
    }).then(() => {
      if (hero.classList.contains('is-settled')) return;
      hero.classList.add('is-ready');
      requestAnimationFrame(() => {
        if (calmQuery.matches || still || Boolean(location.hash) || window.scrollY > 8 || hero.classList.contains('is-settled')) return settle();
        play();
      });
    });
  }

  let rz;
  addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      readUnit();
      fitStack();
      wake();
    }, 90);
  }, { passive: true });

  calmQuery.addEventListener('change', e => { if (e.matches) settle(); });
}
