/* ==========================================================================
   SARGNEXUS Digital — Creative Showcase Interactive Module
   Single editable ordering list (SHOWCASE_ITEMS) · Image-only masonry cards
   Posters lightbox (natural aspect ratio + Arrow/Esc keys) · Lazy Drive video modal
   ========================================================================== */

/* HOW TO ADD A POSTER:
   Append one object to POSTERS[] below and add { kind: 'poster', index: <idx> } to SHOWCASE_ITEMS. */
const POSTERS = [
  {
    id: 'poster-01',
    src: 'public/brand/portfolio/poster-01.jpg',
    width: 1600,
    height: 2000,
    driveUrl: '', // TODO(owner): Add Google Drive file URL if available
    alt: 'Architectural wireframe unrolled into a finished bedroom render'
  },
  {
    id: 'poster-02',
    src: 'public/brand/portfolio/poster-02.jpg',
    width: 1280,
    height: 1600,
    driveUrl: '',
    alt: 'Lit modular kitchen served under a gold cloche'
  },
  {
    id: 'poster-03',
    src: 'public/brand/portfolio/poster-03.jpg',
    width: 1280,
    height: 1600,
    driveUrl: '',
    alt: 'Styled green-and-tan bedroom interior framed on white backdrop'
  },
  {
    id: 'poster-04',
    src: 'public/brand/portfolio/poster-04.jpg',
    width: 1280,
    height: 1600,
    driveUrl: '',
    alt: 'Illustrated cyclist holding The Times of Bhubaneswar broadsheet'
  },
  {
    id: 'poster-05',
    src: 'public/brand/portfolio/poster-05.jpg',
    width: 1280,
    height: 1600,
    driveUrl: '',
    alt: 'Interior showcase displaying a framed living room cutaway and pendant lights'
  }
];

/* HOW TO ADD A VIDEO:
   Append one object to VIDEOS[] below and add { kind: 'video', index: <idx> } to SHOWCASE_ITEMS. */
// Move reviews to the front of SHOWCASE_ITEMS to feature them.
const SHOW_COMPILATIONS = true;
const VIDEOS = [
  { num: '01', group: 'review', cover: 'public/brand/portfolio/new-01.jpg', width: 900, height: 1600, driveId: '123676b2Ucp0Od6GCuLN5nlAqew_Y_4DP', alt: 'Client review video for Pure Space Studio' },
  { num: '02', group: 'review', cover: 'public/brand/portfolio/new-05.jpg', width: 720, height: 1280, driveId: '1L4Y8myY1zeMbaV62Og8M24nf9hlWz0-r', alt: 'Homeowner client review video for a residential interior project' },
  { num: '03', group: 'creative-edit', cover: 'public/brand/portfolio/new-02.jpg', width: 900, height: 1600, driveId: '1V1WZK7iTCRe8u3ZtVm5aGdDDLKyED-m_', alt: 'BTali equipment retail promotional reel' },
  { num: '04', group: 'creative-edit', cover: 'public/brand/portfolio/new-03.jpg', width: 900, height: 1600, driveId: '1_TJjCinm7rHFhpFYCHELxhzrd9dI7TQ0', alt: 'Pressure washer range product showcase reel' },
  { num: '05', group: 'creative-edit', cover: 'public/brand/portfolio/new-04.jpg', width: 720, height: 1280, driveId: '1uxdMgUIILjWioQv6aUj5PLh35wOL1s8S', alt: 'Healthcare facility patient ward walkthrough reel' },
  { num: '06', group: 'creative-edit', cover: 'public/brand/portfolio/new-06.jpg', width: 900, height: 1600, driveId: '1S_QYm-pKI051rs3avkoJRnOlgrlhUkG7', alt: 'Back pain awareness healthcare advertising reel' },
  { num: '07', group: 'creative-edit', cover: 'public/brand/portfolio/new-07.jpg', designedCover: true, width: 900, height: 1600, driveId: '1Pq1xXqPZx47JtYUwOG0urZlpHreXOFKe', alt: 'Modular kitchen interior promotional reel' },
  { num: '08', group: 'reel', cover: 'public/brand/portfolio/video-01.jpg', width: 1080, height: 1920, driveId: '1kszHgjICS4rBsm5jeo8cYhqETERSEfwt', alt: 'Sculpted entryway reveal reel' },
  { num: '09', group: 'reel', cover: 'public/brand/portfolio/video-02.jpg', width: 1080, height: 1920, driveId: '1r7_mHPkSl-SmPIeFCRc5Ngvgxf_YMT6T', alt: 'Ceiling and lighting interior reel' },
  { num: '10', group: 'reel', cover: 'public/brand/portfolio/video-03.jpg', width: 1080, height: 1920, driveId: '1csWEETWRDjf2EE1bTQeFcwLajwfvv66y', alt: 'Geometric LED walkthrough reel' },
  { num: '11', group: 'reel', cover: 'public/brand/portfolio/video-04.jpg', width: 1080, height: 1920, driveId: '17TuopZefywOtKI2AAUq6Vq1t9xgu97jL', alt: 'Site progress transition short-form reel' },
  { num: '12', group: 'reel', cover: 'public/brand/portfolio/video-05.jpg', width: 1080, height: 1920, driveId: '1UqtC3b74eiOCQ7_62SPjLLIyNQDJUEU5', alt: 'Clinic elevation feature reel' },
  { num: '13', group: 'reel', cover: 'public/brand/portfolio/video-06.jpg', width: 1080, height: 1920, driveId: '1CF1i07JP6fpd1IgLbT55lYxAO2F_MR9a', alt: 'Animated storyboard film reel' },
  { num: '14', group: 'reel', cover: 'public/brand/portfolio/video-07.jpg', width: 1080, height: 1920, driveId: '1Fljj5Eei-wHMjPhNnAc5CqdbgQqznKAN', alt: 'Interior before and after reel' },
  { num: '15', group: 'reel', cover: 'public/brand/portfolio/video-08.jpg', width: 1080, height: 1920, driveId: '1FspFos1zr5BHfkfIVkU94hDqTIySbwGc', alt: 'Exterior approach promotional video' },
  { num: '16', group: 'reel', cover: 'public/brand/portfolio/video-09.jpg', width: 1080, height: 1920, driveId: '13Ec41MHoJ5qyRBbzS1gymVmA_4A99ofn', alt: 'Lounge lighting reveal cinematic edit' },
  { num: '17', group: 'reel', cover: 'public/brand/portfolio/video-10.jpg', width: 1080, height: 1920, driveId: '1Yx22K3bNOLc48F3tAhSgrTf83kP-fbtX', alt: 'Modern suite reveal reel' },
  { num: '18', group: 'reel', cover: 'public/brand/portfolio/video-11.jpg', width: 1080, height: 1920, driveId: '15MwRreBnPgEXigYBf2Omr1JOBmQfKFn9', alt: 'Corporate identity reel for KD Infratech' }
];

/* HOW TO ADD A WEBSITE:
   Append { cover, width, height, url, alt } to WEBSITES[] below.
   The "Websites" filter chip appears automatically once WEBSITES[] has at least 1 entry. */
const WEBSITES = [];

/* SINGLE EDITABLE SHOWCASE ORDER:
   Balanced mix alternating between posters, client reviews, creative edits, and reels across clients. */
const SHOWCASE_ITEMS = [
  { kind: 'video', index: 0 },   // Client Review 01 (Pure Space Studio)
  { kind: 'poster', index: 0 },  // Poster 01 (PureSpace)
  { kind: 'video', index: 1 },   // Client Review 02 (Residential Interior)
  { kind: 'video', index: 17 },  // KD Infratech Reel
  { kind: 'poster', index: 3 },  // Poster 04 (PureSpace)
  { kind: 'video', index: 2 },   // Creative Edit: BTali Equipment
  { kind: 'video', index: 11 },  // Sunita's Clinic Reel
  { kind: 'poster', index: 1 },  // Poster 02 (PureSpace)
  { kind: 'video', index: 7 },   // Iconic Interiors Reel
  { kind: 'video', index: 4 },   // Creative Edit: Patient Ward
  { kind: 'poster', index: 2 },  // Poster 03 (PureSpace)
  { kind: 'video', index: 6 },   // Creative Edit: Modular Kitchen
  { kind: 'video', index: 12 },  // Iconic Interiors Animated
  { kind: 'poster', index: 4 },  // Poster 05 (PureSpace)
  { kind: 'video', index: 3 },   // Creative Edit: Pressure Washer
  { kind: 'video', index: 8 },   // Ceiling & Lighting Reel
  { kind: 'video', index: 5 },   // Creative Edit: Back Pain Awareness
  { kind: 'video', index: 9 },   // Geometric LED Reel
  { kind: 'video', index: 10 },  // Site Progress Reel
  { kind: 'video', index: 13 },  // Before / After Reel
  { kind: 'video', index: 14 },  // Exterior Approach Reel
  { kind: 'video', index: 15 },  // Lounge Lighting Reel
  { kind: 'video', index: 16 }   // Modern Suite Reel
];

/* 4-badge window marquee config (loops when BRANDS.length > visible count) */
const BRANDS_VISIBLE_DESKTOP = 4;
const BRANDS_VISIBLE_MOBILE = 2;
const BRANDS_SEC_PER_BADGE = 7;

/* HOW TO ADD A BRAND:
   1. Save trimmed logo image (<=600px wide) to public/brand/clients/<slug>.(png|jpg|webp|svg)
   2. Append { name, sector, logo, width, height, bg? } to BRANDS[] below. */
const BRANDS = [
  // sampled from the logo file; update if the logo changes
  { name: 'Iconic Interiors', sector: 'Interior Design', logo: 'public/brand/clients/iconic-interiors.jpg', width: 514, height: 501, bg: '#0A0A0A' },
  // sampled from the logo file; update if the logo changes
  { name: 'KD Infratech', sector: 'Infrastructure', logo: 'public/brand/clients/kd-infratech.jpg', width: 600, height: 319, bg: '#181B24' },
  { name: "Sunita's Physiotherapy Clinic & Rehabilitation Center", sector: 'Healthcare', logo: 'public/brand/clients/sunitas-clinic.png', width: 600, height: 489 },
  { name: 'Patel Machine Tools', sector: 'Machine Tools', logo: 'public/brand/clients/patel-machine-tools.png', width: 596, height: 242 },
  // PureSpace Studio sector intentionally left blank until owner confirms
  { name: 'PureSpace Studio', sector: '', logo: 'public/brand/clients/purespace-studio.png', width: 600, height: 464 }
];

function initialsOf(name) {
  return String(name || '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

function renderBrandBadge(b, { clone = false } = {}) {
  const isDark = Boolean(b.bg);
  const circleCls = isDark ? 'brand-badge__circle brand-badge__circle--dark' : 'brand-badge__circle';
  const circleStyle = isDark ? ` style="background:${b.bg}"` : '';
  const ratio = b.width && b.height ? b.width / b.height : 1;
  const imgCls = ratio >= 1.6 ? 'brand-badge__img brand-badge__img--wide' : 'brand-badge__img brand-badge__img--square';
  const featherCls = isDark ? ' brand-badge__img--feather' : '';
  const inner = b.logo
    ? `<img class="${imgCls}${featherCls}" src="${b.logo}" width="${b.width}" height="${b.height}" alt="${clone ? '' : b.name}" loading="lazy" decoding="async">`
    : `<span class="brand-badge__initials">${initialsOf(b.name)}</span>`;
  // Note: `sector` is intentionally hidden — brand name stays only in alt / aria-label
  const aria = clone ? 'aria-hidden="true" tabindex="-1"' : `tabindex="0" aria-label="${b.name}"`;
  return `
    <div class="brand-badge"${clone ? '' : ' data-reveal-item'} ${aria}>
      <div class="${circleCls}"${circleStyle}>${inner}</div>
    </div>`;
}

function getFocusable(root) {
  return [...root.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter(el => el.offsetParent !== null);
}

function bindModalA11y(modal, { onClose, onKey } = {}) {
  let prevFocus = null;
  const open = trigger => {
    prevFocus = trigger || document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  };
  const close = () => {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (onClose) onClose();
    if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus({ preventScroll: true });
  };

  modal.querySelectorAll('[data-modal-close]').forEach(btn => btn.addEventListener('click', close));
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (onKey) onKey(e);
    if (e.key === 'Tab') {
      const nodes = getFocusable(modal);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus({ preventScroll: true }); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus({ preventScroll: true }); }
    }
  });
  return { open, close };
}

export function initWork() {
  const work = document.querySelector('[data-work]');
  if (!work) return;

  const grid = work.querySelector('[data-showcase-grid]');
  const webChip = work.querySelector('[data-chip-websites]');
  if (webChip) webChip.hidden = WEBSITES.length === 0;

  if (grid) {
    const cards = [];
    for (const entry of SHOWCASE_ITEMS) {
      if (entry.kind === 'poster') {
        const p = POSTERS[entry.index];
        if (!p) continue;
        cards.push(`
          <button class="sc-card sc-card--poster" type="button" data-sc-cat="posters" data-poster-idx="${entry.index}" data-reveal-item aria-label="View poster: ${p.alt}">
            <img src="${p.src}" width="${p.width}" height="${p.height}" alt="${p.alt}" loading="lazy" decoding="async">
          </button>`);
      } else if (entry.kind === 'video') {
        const v = VIDEOS[entry.index];
        if (!v || (!SHOW_COMPILATIONS && v.group === 'compilation')) continue;
        const badge = v.group === 'review' ? `<span class="sc-card__badge">Client Review</span>` : '';
        if (v.designedCover) {
          cards.push(`
            <button class="sc-card sc-card--video sc-card--designed" type="button" data-sc-cat="videos" data-video-group="${v.group}" data-video-idx="${entry.index}" data-reveal-item aria-label="Play video: ${v.alt}">
              <img class="sc-card__wm" src="public/brand/sargnexus_digital_icon.png" width="205" height="173" alt="" loading="lazy" decoding="async">
              ${badge}
              <span class="sc-card__play sc-card__play--center" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 2.5 13 8l-9 5.5z"/></svg></span>
            </button>`);
        } else {
          cards.push(`
            <button class="sc-card sc-card--video" type="button" data-sc-cat="videos" data-video-group="${v.group}" data-video-idx="${entry.index}" data-reveal-item aria-label="Play video: ${v.alt}">
              <img src="${v.cover}" width="${v.width || 1080}" height="${v.height || 1920}" alt="${v.alt}" loading="lazy" decoding="async">
              ${badge}
              <span class="sc-card__play" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 2.5 13 8l-9 5.5z"/></svg></span>
            </button>`);
        }
      } else if (entry.kind === 'website') {
        const w = WEBSITES[entry.index];
        if (!w) continue;
        cards.push(`
          <a class="sc-card sc-card--website" href="${w.url}" target="_blank" rel="noopener" data-sc-cat="websites" data-reveal-item aria-label="Visit website: ${w.alt}">
            <img src="${w.cover}" width="${w.width}" height="${w.height}" alt="${w.alt}" loading="lazy" decoding="async">
          </a>`);
      }
    }
    grid.innerHTML = cards.join('');
  }

  // ── Filter chips ──
  const chips = [...work.querySelectorAll('.wchip')];
  const allCards = [...work.querySelectorAll('[data-sc-cat]')];
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cat = chip.dataset.filter;
      chips.forEach(c => c.classList.toggle('is-active', c === chip));
      allCards.forEach(card => {
        if (cat === 'all') card.hidden = false;
        else if (cat === 'reviews') card.hidden = card.dataset.videoGroup !== 'review';
        else card.hidden = card.dataset.scCat !== cat;
      });
    });
  });

  // ── Posters Lightbox (image-only, natural aspect ratio, Arrow keys) ──
  const pModal = document.getElementById('poster-modal');
  if (pModal) {
    const pImg = pModal.querySelector('[data-p-img]');
    const pTitle = pModal.querySelector('[data-p-title]');
    const pLink = pModal.querySelector('[data-p-link]');
    let pIdx = 0;

    const showPoster = idx => {
      pIdx = (idx + POSTERS.length) % POSTERS.length;
      const item = POSTERS[pIdx];
      pImg.src = item.src;
      pImg.alt = item.alt;
      if (pTitle) pTitle.textContent = `Poster ${pIdx + 1} of ${POSTERS.length}`;
      if (item.driveUrl && /^https?:\/\//i.test(item.driveUrl)) {
        pLink.href = item.driveUrl;
        pLink.hidden = false;
      } else {
        pLink.removeAttribute('href');
        pLink.hidden = true;
      }
    };

    const pCtrl = bindModalA11y(pModal, {
      onKey: e => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); showPoster(pIdx - 1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); showPoster(pIdx + 1); }
      }
    });
    work.querySelectorAll('[data-poster-idx]').forEach(el => {
      el.addEventListener('click', () => {
        showPoster(Number(el.dataset.posterIdx));
        pCtrl.open(el);
      });
    });
    pModal.querySelector('[data-p-prev]')?.addEventListener('click', () => showPoster(pIdx - 1));
    pModal.querySelector('[data-p-next]')?.addEventListener('click', () => showPoster(pIdx + 1));
  }

  // ── Video Modal (image/video only, lazy Drive iframe destroyed on close) ──
  const vModal = document.getElementById('video-modal');
  if (vModal) {
    const vHost = vModal.querySelector('[data-v-host]');
    const vTitle = vModal.querySelector('[data-v-title]');
    const vLink = vModal.querySelector('[data-v-link]');

    const vCtrl = bindModalA11y(vModal, {
      onClose: () => { vHost.innerHTML = ''; }
    });

    work.querySelectorAll('[data-video-idx]').forEach(el => {
      el.addEventListener('click', () => {
        const item = VIDEOS[Number(el.dataset.videoIdx)];
        if (!item) return;
        if (vTitle) vTitle.textContent = item.alt;
        if (item.driveId) {
          vLink.href = `https://drive.google.com/file/d/${item.driveId}/view`;
          vLink.hidden = false;
        } else {
          vLink.removeAttribute('href');
          vLink.hidden = true;
        }
        const iframe = document.createElement('iframe');
        iframe.src = `https://drive.google.com/file/d/${item.driveId}/preview`;
        iframe.title = item.alt;
        iframe.allow = 'autoplay; fullscreen';
        iframe.allowFullscreen = true;
        vHost.innerHTML = '';
        vHost.appendChild(iframe);
        vCtrl.open(el);
      });
    });
  }

  // ── Render Brands We Work With (4-badge desktop / 2-badge mobile window loop) ──
  const brandsMount = document.querySelector('[data-brands-mount]');
  const brandsSection = document.getElementById('brands');
  if (brandsMount && BRANDS.length) {
    const isMobile = matchMedia('(max-width: 720px)').matches;
    const visible = isMobile ? BRANDS_VISIBLE_MOBILE : BRANDS_VISIBLE_DESKTOP;
    const primary = BRANDS.map(b => renderBrandBadge(b, { clone: false })).join('');
    if (BRANDS.length > visible) {
      const cloneSet = BRANDS.map(b => renderBrandBadge(b, { clone: true })).join('');
      const dur = BRANDS.length * BRANDS_SEC_PER_BADGE;
      brandsMount.innerHTML = `<div class="brands__marquee" style="--brands-dur:${dur}s"><div class="brands__track">${primary}${cloneSet}</div></div>`;
      const marquee = brandsMount.querySelector('.brands__marquee');
      if (brandsSection && marquee && 'IntersectionObserver' in window) {
        let entered = false;
        const io = new IntersectionObserver(entries => {
          for (const entry of entries) {
            marquee.classList.toggle('is-offscreen', !entry.isIntersecting);
            if (entry.isIntersecting && !entered) {
              entered = true;
              setTimeout(() => marquee.classList.add('is-loop-ready'), 900);
            }
          }
        }, { threshold: 0.05 });
        io.observe(brandsSection);
      } else if (marquee) {
        marquee.classList.add('is-loop-ready');
      }
    } else {
      brandsMount.innerHTML = `<div class="brands__row">${primary}</div>`;
    }
  }
}
