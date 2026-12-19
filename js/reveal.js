/* ==========================================================================
   SARGNEXUS Digital — Shared Reveal Utility (IntersectionObserver + WAAPI)
   Reusable across future sections. Zero dependencies.
   ========================================================================== */

export const EASINGS = {
  EXPO: 'cubic-bezier(.16,1,.3,1)',
  SOFT: 'cubic-bezier(.22,.61,.18,1)',
  GLIDE: 'cubic-bezier(.32,.72,.16,1)',
  CAMERA: 'cubic-bezier(.45,.05,.22,1)'
};

export const calmQuery = matchMedia('(prefers-reduced-motion: reduce)');
export const isReducedMotion = () => calmQuery.matches;

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const expoOut = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Commit final styles and release WAAPI animations so elements don't retain
 * unnecessary compositor layers after settling.
 */
export function settleAnimations(anims) {
  return Promise.allSettled(anims.filter(Boolean).map(a => a.finished)).then(() => {
    for (const a of anims) {
      if (!a) continue;
      try { a.commitStyles(); } catch { /* element may be hidden at breakpoint */ }
      try { a.cancel(); } catch { /* already released */ }
    }
  });
}

/**
 * Animate a single element with WAAPI and sensible defaults.
 */
export function animate(el, frames, opts = {}) {
  if (!el || isReducedMotion()) return null;
  return el.animate(frames, {
    duration: 980,
    easing: EASINGS.EXPO,
    fill: 'both',
    ...opts
  });
}

/**
 * Animate a staggered list of elements with WAAPI.
 */
export function revealSequence(nodes, frames, opts = {}) {
  const { stagger = 80, delay = 0, ...rest } = opts;
  const list = [...nodes].filter(Boolean);
  if (!list.length) return [];
  if (isReducedMotion()) {
    list.forEach(el => {
      el.style.opacity = '';
      el.style.transform = '';
      el.style.filter = '';
    });
    return [];
  }
  const anims = list.map((el, i) =>
    animate(el, frames, { ...rest, delay: delay + i * stagger })
  );
  settleAnimations(anims);
  return anims;
}

/**
 * Convenience preset: directional rise + fade reveal for a list of elements.
 */
export function rise(nodes, { distance = 24, duration = 980, stagger = 90, delay = 0, easing = EASINGS.EXPO } = {}) {
  return revealSequence(
    nodes,
    [
      { opacity: 0, transform: `translate3d(0, ${distance}px, 0)` },
      { opacity: 1, transform: 'translate3d(0, 0, 0)' }
    ],
    { duration, stagger, delay, easing }
  );
}

/**
 * Observe a container or elements and run a one-shot WAAPI reveal on entry.
 * Returns a disconnect function.
 */
export function observeReveal(target, onEnter, { threshold = 0.18, rootMargin = '0px' } = {}) {
  const els = typeof target === 'string'
    ? [...document.querySelectorAll(target)]
    : (target instanceof Element ? [target] : [...(target || [])]);

  if (!els.length) return () => {};

  if (isReducedMotion() || !('IntersectionObserver' in window)) {
    els.forEach(el => onEnter(el));
    return () => {};
  }

  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      io.unobserve(entry.target);
      onEnter(entry.target);
    }
  }, { threshold, rootMargin });

  els.forEach(el => io.observe(el));
  return () => io.disconnect();
}

/**
 * Declarative helper: hides `[data-reveal-item]` elements within each root
 * until the root enters view, then plays a staggered rise via WAAPI.
 */
export function initReveals(rootSelector = '[data-reveal-root]') {
  const roots = [...document.querySelectorAll(rootSelector)];
  if (!roots.length) return;

  if (isReducedMotion()) return;

  for (const root of roots) {
    const items = [...root.querySelectorAll('[data-reveal-item]')];
    if (!items.length) continue;
    const distance = Number(root.dataset.revealDistance || 24);
    items.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = `translate3d(0, ${distance}px, 0)`;
    });
    observeReveal(root, () => {
      rise(items, {
        distance,
        duration: Number(root.dataset.revealDuration || 980),
        stagger: Number(root.dataset.revealStagger || 90)
      });
    }, { threshold: Number(root.dataset.revealThreshold || 0.18) });
  }
}
