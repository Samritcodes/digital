/* ==========================================================================
   SARGNEXUS Digital — Header, Overture Intro, Scroll-Spy & Mobile Drawer
   Mirrors the original hero.js overture + navigation choreography exactly.
   ========================================================================== */

import { EASINGS, clamp, lerp, expoOut, calmQuery, settleAnimations } from './reveal.js';

const BEAT = {
  logo: 180,   // 1  mark resolves out of the white
  word: 700,   // 2  wordmark slides out from behind it
  held: 1280,  // 3  lockup holds
  morph: 1380, // 4  pause becomes play
  fly: 1900,   // 5  lockup arcs into its place in the header
  nav: 2320    // 6  navigation arrives while the lockup settles
};

const NUM = /-?\d+(?:\.\d+)?/g;

export function initHeader() {
  const bar = document.querySelector('[data-bar]');
  const hero = document.querySelector('[data-hero]');
  const brand = document.querySelector('[data-brand]');
  const mark = brand && brand.querySelector('[data-mark]');
  const word = document.querySelector('[data-brand-text]');
  const sym = brand && brand.querySelector('[data-sym]');
  const ulRule = document.querySelector('[data-ul]');
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const burger = document.querySelector('[data-burger]');
  const nav = document.querySelector('.nav');

  const query = new URLSearchParams(location.search);
  const still = query.has('still');
  const cast = [];

  /* ── pause → play SVG path morph setup ─────────────────────────────── */
  const SYM = sym ? { play: sym.dataset.play, pause: sym.dataset.pause } : null;
  if (SYM) {
    SYM.a = SYM.pause.match(NUM).map(Number);
    SYM.b = SYM.play.match(NUM).map(Number);
  }
  function morphSym(t) {
    if (!SYM) return;
    let i = 0;
    sym.setAttribute('d', SYM.pause.replace(NUM, () => lerp(SYM.a[i], SYM.b[i++], t).toFixed(2)));
  }
  function morphRun(delay, duration) {
    const start = performance.now() + delay;
    const step = now => {
      const t = clamp((now - start) / duration);
      morphSym(t * t * (3 - 2 * t));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ── nav bob (once on pointer hover / tap / focus) ─────────────────── */
  navLinks.forEach(a => {
    const bob = () => { if (!a.classList.contains('is-bob')) a.classList.add('is-bob'); };
    a.addEventListener('animationend', () => a.classList.remove('is-bob'));
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') bob(); });
    a.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') bob(); });
    a.addEventListener('focus', bob);
  });

  /* ── sliding lime underline indicator ──────────────────────────────── */
  function markCurrent(link) {
    if (!link) return;
    navLinks.forEach(a => {
      const on = a === link;
      a.classList.toggle('is-current', on);
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (!ulRule) return;
    const navRect = ulRule.parentElement.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    const base = parseFloat(getComputedStyle(ulRule).width) || 1;
    const w = box.width * 0.46;
    ulRule.style.setProperty('--ul-x', `${box.left - navRect.left + (box.width - w) / 2}px`);
    ulRule.style.setProperty('--ul-w', `${w / base}`);
  }

  /* ── eased section scroll ──────────────────────────────────────────── */
  function glideTo(el) {
    const start = scrollY;
    const end = Math.max(0, el.getBoundingClientRect().top + start);
    const span = end - start;
    if (Math.abs(span) < 2) return;
    const ms = clamp(Math.abs(span) / 1.7, 520, 1250);
    const t0 = performance.now();
    const step = now => {
      const t = clamp((now - t0) / ms);
      scrollTo(0, start + span * expoOut(t));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  document.querySelectorAll('.bar a[href^="#"], .foot a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (calmQuery.matches) target.scrollIntoView();
      else glideTo(target);
      if (navLinks.includes(a)) markCurrent(a);
    });
  });

  /* ── scroll-spy & sticky header state ──────────────────────────────── */
  const targets = navLinks
    .map(a => ({ a, el: document.querySelector(a.getAttribute('href')) }))
    .filter(t => t.el);

  let scrollQueued = false;
  function readScroll() {
    scrollQueued = false;
    const h = (hero && hero.offsetHeight) || innerHeight || 1;
    if (bar) bar.classList.toggle('is-stuck', scrollY > (innerWidth <= 1080 ? 24 : h * 0.5));

    if (targets.length >= 2) {
      const line = innerHeight * 0.34;
      let best = targets[0];
      for (const t of targets) {
        if (t.el.getBoundingClientRect().top <= line) best = t;
      }
      if (!best.a.classList.contains('is-current')) markCurrent(best.a);
    }
  }
  addEventListener('scroll', () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(readScroll);
    }
  }, { passive: true });

  /* ── mobile drawer ─────────────────────────────────────────────────── */
  if (burger && nav) {
    const setOpen = v => {
      burger.setAttribute('aria-expanded', String(v));
      nav.classList.toggle('is-open', v);
      document.documentElement.style.overflow = v ? 'hidden' : '';
    };
    burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  }

  /* ── overture intro flight ─────────────────────────────────────────── */
  let flight = null;
  const readUnit = () =>
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u')) ||
    Math.min(innerWidth / 1536, innerHeight / 1024);

  function stageBrand() {
    if (!brand || !mark) return;
    brand.style.transform = '';
    const vw = innerWidth;
    const vh = innerHeight;
    const br = brand.getBoundingClientRect();
    const mr = mark.getBoundingClientRect();
    const scale = clamp((vw * 0.44) / Math.max(br.width, 1), 1.7, 4.2);
    const cx = vw / 2;
    const cy = vh * 0.455;
    const bcx = br.left + br.width / 2;
    const bcy = br.top + br.height / 2;
    const ox = mr.left + mr.width / 2 - bcx;
    const oy = mr.top + mr.height / 2 - bcy;
    flight = {
      scale,
      ax: cx - bcx - ox * scale,
      ay: cy - bcy - oy * scale,
      bx: cx - bcx,
      by: cy - bcy
    };
    brand.style.transformOrigin = '50% 50%';
    brand.style.transform = `translate3d(${flight.ax}px,${flight.ay}px,0) scale(${flight.scale})`;
    brand.style.opacity = '0';
    morphSym(0);
  }

  const navEntry = performance.getEntriesByType?.('navigation')?.[0];
  const isReloadOrBack = Boolean(navEntry && (navEntry.type === 'reload' || navEntry.type === 'back_forward'));
  let pendingHash = location.hash;
  if (isReloadOrBack && pendingHash) {
    // On reload or back/forward, ignore & strip any stale hash so the page always stays at the top
    history.replaceState(null, '', location.pathname + location.search);
    pendingHash = '';
  }
  const forceTop = () => {
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.style.scrollBehavior = prev;
  };
  forceTop();
  addEventListener('DOMContentLoaded', forceTop, { once: true });
  addEventListener('load', () => {
    forceTop();
    requestAnimationFrame(forceTop);
  }, { once: true });

  const shouldSkipIntro = () => calmQuery.matches || still;

  let introFinished = false;
  let introActive = false;
  let failsafeTimer = 0;
  let landedTimer = 0;
  let backdrop = null;

  function removeBackdrop() {
    if (!backdrop) return;
    backdrop.style.pointerEvents = 'none';
    backdrop.remove();
    backdrop = null;
  }

  function finishIntroInstantly({ skipHashScroll = false, cancelHero = true } = {}) {
    if (introFinished) return;
    introFinished = true;
    introActive = false;
    clearTimeout(failsafeTimer);
    clearTimeout(landedTimer);
    for (const a of cast) {
      try { a.cancel(); } catch { /* already finished */ }
    }
    cast.length = 0;
    removeBackdrop();
    document.documentElement.style.overflow = '';
    document.documentElement.classList.remove('is-overture-playing', 'js');
    if (brand) brand.style.cssText = '';
    if (word) word.style.cssText = '';
    if (mark) mark.style.cssText = '';
    if (ulRule) ulRule.style.cssText = '';
    document.querySelectorAll('[data-reveal="bar"]').forEach(el => {
      el.style.opacity = '';
      el.style.transform = '';
    });
    morphSym(1);
    document.body.classList.add('is-ready', 'is-landed', 'is-done');
    if (hero) {
      hero.classList.add('is-ready', 'is-landed', 'is-done');
      if (cancelHero) {
        hero.classList.add('is-settled');
        window.dispatchEvent(new CustomEvent('overture:skip'));
      }
    }
    markCurrent(document.querySelector('.nav a.is-current') || navLinks[0]);
    readScroll();
    if (!skipHashScroll && pendingHash && pendingHash.length > 1) {
      const target = document.getElementById(pendingHash.slice(1));
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: calmQuery.matches ? 'auto' : 'smooth', block: 'start' });
        });
      }
    }
  }

  function settle() {
    finishIntroInstantly();
  }

  function playOverture() {
    if (shouldSkipIntro() || introFinished) return finishIntroInstantly();
    forceTop();
    introActive = true;
    document.documentElement.classList.add('is-overture-playing');
    document.documentElement.style.overflow = 'hidden';

    backdrop = document.createElement('div');
    backdrop.className = 'overture-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(backdrop);

    // 8-second failsafe so the page can never stay locked or covered
    failsafeTimer = setTimeout(finishIntroInstantly, 8000);

    try {
      const unit = readUnit();
      const A = (el, frames, opts) => {
        if (!el) return null;
        const a = el.animate(frames, { fill: 'both', easing: EASINGS.EXPO, ...opts });
        cast.push(a);
        return a;
      };

      if (brand && flight) {
        const f = flight;
        const at = (x, y, s) => `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`;

        // 1 — mark resolves cleanly (capped at 8px blur, ending at filter: none)
        A(brand, [
          { opacity: 0, filter: 'blur(8px)' },
          { opacity: 1, filter: 'none' }
        ], { duration: 760, delay: BEAT.logo, easing: EASINGS.SOFT });
        A(brand, [
          { transform: at(f.ax, f.ay, f.scale * 0.88) },
          { transform: at(f.ax, f.ay, f.scale) }
        ], { duration: 940, delay: BEAT.logo });

        // 2 — wordmark slides in from behind the mark
        A(brand, [
          { transform: at(f.ax, f.ay, f.scale) },
          { transform: at(f.bx, f.by, f.scale) }
        ], { duration: 780, delay: BEAT.word });
        A(word, [
          { transform: 'translate3d(104%,0,0)' },
          { transform: 'translate3d(0,0,0)' }
        ], { duration: 840, delay: BEAT.word });

        // 3 — pause morphs into play (no expensive filter blur/shadow loop)
        morphRun(BEAT.morph, 640);

        // 4 — lockup arcs into header position with slight left overshoot
        const past = Math.max(26, Math.min(52, f.bx * 0.09));
        A(brand, [
          { transform: at(f.bx, f.by, f.scale) },
          { transform: at(f.bx * 0.40, f.by * 0.62, 1 + (f.scale - 1) * 0.40), offset: 0.40 },
          { transform: at(-past, 5, 1), offset: 0.72 },
          { transform: 'translate3d(0,0,0) scale(1)' }
        ], { duration: 1360, delay: BEAT.fly, easing: EASINGS.CAMERA });
        landedTimer = setTimeout(() => {
          document.body.classList.add('is-landed');
          if (hero) hero.classList.add('is-landed');
        }, BEAT.fly + 1360);
      }

      // 5 — nav links & header CTA arrive as lockup settles
      [...document.querySelectorAll('[data-reveal="bar"]')].forEach((el, i) => {
        A(el, [
          { opacity: 0, transform: `translate3d(0, ${(12 * unit).toFixed(1)}px, 0)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' }
        ], { duration: 980, delay: BEAT.nav + i * 68, easing: EASINGS.EXPO });
      });

      // 6 — blue active underline draws in
      A(ulRule, [
        { transform: 'scaleX(0)' },
        { transform: 'scaleX(1)' }
      ], { duration: 700, delay: BEAT.nav + 420, easing: EASINGS.EXPO });

      // Fade out backdrop overlay smoothly as lockup lands
      if (backdrop) {
        A(backdrop, [
          { opacity: 1 },
          { opacity: 0 }
        ], { duration: 480, delay: BEAT.fly + 220, easing: EASINGS.SOFT });
      }

      settleAnimations(cast).then(() => {
        if (introFinished) return;
        finishIntroInstantly({ cancelHero: false });
      });
    } catch {
      finishIntroInstantly();
    }
  }

  /* ── always start at top (including bfcache restore) ──────────────── */
  addEventListener('pageshow', e => {
    if (e.persisted) {
      if (location.hash) {
        history.replaceState(null, '', location.pathname + location.search);
      }
      pendingHash = '';
      forceTop();
      introFinished = false;
      removeBackdrop();
      if (shouldSkipIntro()) finishIntroInstantly({ skipHashScroll: true });
      else {
        stageBrand();
        playOverture();
      }
    }
  });

  /* ── gate: skip ONLY when prefers-reduced-motion or ?still ─────────── */
  if (shouldSkipIntro()) {
    finishIntroInstantly();
  } else {
    const ready = Promise.all([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      ...[mark, ...document.querySelectorAll('[data-team] img')].filter(Boolean).map(img =>
        img.complete && img.naturalWidth
          ? img.decode().catch(() => {})
          : new Promise(r => {
              img.addEventListener('load', () => img.decode().catch(() => {}).then(r), { once: true });
              img.addEventListener('error', r, { once: true });
            })
      )
    ]);
    const failsafe = new Promise(r => setTimeout(r, 2000));
    const onscreen = () => document.hidden
      ? new Promise(r => document.addEventListener('visibilitychange', function seen() {
          if (document.hidden) return;
          document.removeEventListener('visibilitychange', seen);
          r();
        }))
      : Promise.resolve();

    Promise.race([ready, failsafe]).then(() => {
      forceTop();
      markCurrent(document.querySelector('.nav a.is-current') || navLinks[0]);
      readScroll();
      return onscreen();
    }).then(() => {
      if (introFinished) return;
      forceTop();
      if (shouldSkipIntro()) return finishIntroInstantly();
      stageBrand();
      document.body.classList.add('is-ready');
      if (hero) hero.classList.add('is-ready');
      requestAnimationFrame(() => {
        if (introFinished || shouldSkipIntro()) return finishIntroInstantly();
        playOverture();
      });
    });
  }

  let rz;
  addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      markCurrent(document.querySelector('.nav a.is-current') || navLinks[0]);
      readScroll();
    }, 90);
  }, { passive: true });

  calmQuery.addEventListener('change', e => { if (e.matches) finishIntroInstantly(); });
}
