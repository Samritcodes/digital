/* ==========================================================================
   SARGNEXUS Digital — Work Section Interactive Modules
   Filter chips · Posters lightbox · 11-video 9:16 slider & lazy Drive modal
   4 Campaign Case Study modal · Accessible focus trap & Esc close
   ========================================================================== */

/* HOW TO ADD A POSTER:
   Append one object to POSTERS[] below with:
   { id, src, width, height, title, brand, type, driveUrl, alt }
   The Posters grid and lightbox update automatically. */
const POSTERS = [
  {
    id: 'poster-01',
    src: 'public/brand/portfolio/poster-01.jpg',
    width: 1600,
    height: 2000,
    title: 'Blueprint Unrolled Into Reality',
    brand: 'PureSpace Studio',
    type: 'Promotional poster',
    driveUrl: '', // TODO(owner): Add Google Drive file URL from MEDIA.md for poster-01
    alt: 'Split architectural wireframe-to-finished bedroom render with PureSpace Studio branding'
  },
  {
    id: 'poster-02',
    src: 'public/brand/portfolio/poster-02.jpg',
    width: 1280,
    height: 1600,
    title: 'Culinary Cloche Metaphor',
    brand: 'PureSpace Studio',
    type: 'Ad graphic',
    driveUrl: '', // TODO(owner): Add Google Drive file URL from MEDIA.md for poster-02
    alt: 'Lit modular kitchen served under a gold cloche on a plate with PureSpace Studio logo'
  },
  {
    id: 'poster-03',
    src: 'public/brand/portfolio/poster-03.jpg',
    width: 1280,
    height: 1600,
    title: 'Bedroom Showcase Creative',
    brand: 'PureSpace Studio',
    type: 'Social creative',
    driveUrl: '', // TODO(owner): Add Google Drive file URL from MEDIA.md for poster-03
    alt: 'Styled green-and-tan bedroom interior framed on white backdrop with PureSpace Studio logo'
  },
  {
    id: 'poster-04',
    src: 'public/brand/portfolio/poster-04.jpg',
    width: 1280,
    height: 1600,
    title: 'The Times of Bhubaneswar Broadsheet',
    brand: 'PureSpace Studio',
    type: 'Promotional poster',
    driveUrl: '', // TODO(owner): Add Google Drive file URL from MEDIA.md for poster-04
    alt: 'Illustrated cyclist holding The Times of Bhubaneswar broadsheet featuring a living room photo'
  },
  {
    id: 'poster-05',
    src: 'public/brand/portfolio/poster-05.jpg',
    width: 1280,
    height: 1600,
    title: 'Living Room Cutaway Showcase',
    brand: 'PureSpace Studio',
    type: 'Promotional poster',
    driveUrl: '', // TODO(owner): Add Google Drive file URL from MEDIA.md for poster-05
    alt: 'Interior showcase displaying a framed living room cutaway and pendant lights'
  }
];

/* HOW TO ADD A VIDEO:
   Append one object to VIDEOS[] below with:
   { num, title, client, cover, driveId, group?, width?, height? }
   The horizontal reel slider, counter, and Drive embed modal update automatically. */
// Move reviews to the front of VIDEOS to feature them.
const SHOW_COMPILATIONS = true;
const VIDEOS = [
  { num: '01', title: 'Sculpted Entryway Reveal', client: 'Iconic Interiors', cover: 'public/brand/portfolio/video-01.jpg', driveId: '1kszHgjICS4rBsm5jeo8cYhqETERSEfwt' },
  { num: '02', title: 'Ceiling & Lighting Cut', client: 'Interior Reel', cover: 'public/brand/portfolio/video-02.jpg', driveId: '1r7_mHPkSl-SmPIeFCRc5Ngvgxf_YMT6T' },
  { num: '03', title: 'Geometric LED Walkthrough', client: 'Cinematic Edit', cover: 'public/brand/portfolio/video-03.jpg', driveId: '1csWEETWRDjf2EE1bTQeFcwLajwfvv66y' },
  { num: '04', title: 'Site Progress Transition', client: 'Short-Form Edit', cover: 'public/brand/portfolio/video-04.jpg', driveId: '17TuopZefywOtKI2AAUq6Vq1t9xgu97jL' },
  { num: '05', title: 'Clinic Elevation Feature', client: "Sunita's Clinic", cover: 'public/brand/portfolio/video-05.jpg', driveId: '1UqtC3b74eiOCQ7_62SPjLLIyNQDJUEU5' },
  { num: '06', title: 'Animated Storyboard Film', client: 'Iconic Interiors', cover: 'public/brand/portfolio/video-06.jpg', driveId: '1CF1i07JP6fpd1IgLbT55lYxAO2F_MR9a' },
  { num: '07', title: 'Interior Before / After', client: 'Short-Form Cut', cover: 'public/brand/portfolio/video-07.jpg', driveId: '1Fljj5Eei-wHMjPhNnAc5CqdbgQqznKAN' },
  { num: '08', title: 'Exterior Approach Cut', client: 'Promotional Video', cover: 'public/brand/portfolio/video-08.jpg', driveId: '1FspFos1zr5BHfkfIVkU94hDqTIySbwGc' },
  { num: '09', title: 'Lounge Lighting Reveal', client: 'Cinematic Edit', cover: 'public/brand/portfolio/video-09.jpg', driveId: '13Ec41MHoJ5qyRBbzS1gymVmA_4A99ofn' },
  { num: '10', title: 'Modern Suite Reveal', client: 'Instagram Reel', cover: 'public/brand/portfolio/video-10.jpg', driveId: '1Yx22K3bNOLc48F3tAhSgrTf83kP-fbtX' },
  { num: '11', title: 'Corporate Identity Reel', client: 'KD Infratech Pvt. Ltd.', cover: 'public/brand/portfolio/video-11.jpg', driveId: '15MwRreBnPgEXigYBf2Omr1JOBmQfKFn9' },
  { num: '12', title: 'Client Review 01', client: '', /* TODO(owner): add company name */ group: 'review', cover: 'public/brand/portfolio/new-01.jpg', width: 900, height: 1600, driveId: '123676b2Ucp0Od6GCuLN5nlAqew_Y_4DP' },
  { num: '13', title: 'Ad + Client Review Compilation 01', client: '', /* TODO(owner): add company name */ group: 'compilation', cover: 'public/brand/portfolio/new-02.jpg', width: 900, height: 1600, driveId: '1V1WZK7iTCRe8u3ZtVm5aGdDDLKyED-m_' },
  { num: '14', title: 'Ad + Client Review Compilation 02', client: '', /* TODO(owner): add company name */ group: 'compilation', cover: 'public/brand/portfolio/new-03.jpg', width: 900, height: 1600, driveId: '1_TJjCinm7rHFhpFYCHELxhzrd9dI7TQ0' },
  { num: '15', title: 'Ad + Client Review Compilation 03', client: '', /* TODO(owner): add company name */ group: 'compilation', cover: 'public/brand/portfolio/new-04.jpg', width: 720, height: 1280, driveId: '1uxdMgUIILjWioQv6aUj5PLh35wOL1s8S' },
  { num: '16', title: 'Client Review 02', client: '', /* TODO(owner): add company name */ group: 'review', cover: 'public/brand/portfolio/new-05.jpg', width: 720, height: 1280, driveId: '1L4Y8myY1zeMbaV62Og8M24nf9hlWz0-r' },
  { num: '17', title: 'Ad + Client Review Compilation 04', client: '', /* TODO(owner): add company name */ group: 'compilation', cover: 'public/brand/portfolio/new-06.jpg', width: 900, height: 1600, driveId: '1S_QYm-pKI051rs3avkoJRnOlgrlhUkG7' },
  { num: '18', title: 'Ad + Client Review Compilation 05', client: '', /* TODO(owner): add company name */ group: 'compilation', cover: 'public/brand/portfolio/new-07.jpg', width: 900, height: 1600, driveId: '1Pq1xXqPZx47JtYUwOG0urZlpHreXOFKe' }
];

const CAMPAIGNS = [
  {
    title: 'Blueprint Unrolled Into Reality',
    brand: 'PureSpace Studio',
    img: 'public/brand/portfolio/poster-01.jpg',
    idea: 'Visualizes end-to-end execution by unrolling architectural linework directly into a warmly lit bedroom space.',
    approach: '',     // TODO(owner): Add verified approach copy to show this section
    execution: '',    // TODO(owner): Add verified execution copy to show this section
    deliverables: '', // TODO(owner): Add verified deliverables list to show this section
    outcome: ''       // TODO(owner): Add verified outcome / metric to show this section
  },
  {
    title: 'The Times of Bhubaneswar Broadsheet',
    brand: 'PureSpace Studio',
    img: 'public/brand/portfolio/poster-04.jpg',
    idea: 'Anchors regional credibility across Odisha using a playful front-page newspaper delivery metaphor paired with finished living room work.',
    approach: '',     // TODO(owner): Add verified approach copy to show this section
    execution: '',    // TODO(owner): Add verified execution copy to show this section
    deliverables: '', // TODO(owner): Add verified deliverables list to show this section
    outcome: ''       // TODO(owner): Add verified outcome / metric to show this section
  },
  {
    title: 'Culinary Cloche Metaphor',
    brand: 'PureSpace Studio',
    img: 'public/brand/portfolio/poster-02.jpg',
    idea: 'Positions modular kitchen craft under a sculpted gold serving cloche to create an unmistakable visual hook in crowded social feeds.',
    approach: '',     // TODO(owner): Add verified approach copy to show this section
    execution: '',    // TODO(owner): Add verified execution copy to show this section
    deliverables: '', // TODO(owner): Add verified deliverables list to show this section
    outcome: ''       // TODO(owner): Add verified outcome / metric to show this section
  },
  {
    title: 'Animated Pre-Build Consultation',
    brand: 'Iconic Interiors',
    img: 'public/brand/portfolio/video-06.jpg',
    idea: 'Uses expressive animated character storytelling to communicate design collaboration before construction begins.',
    approach: '',     // TODO(owner): Add verified approach copy to show this section
    execution: '',    // TODO(owner): Add verified execution copy to show this section
    deliverables: '', // TODO(owner): Add verified deliverables list to show this section
    outcome: ''       // TODO(owner): Add verified outcome / metric to show this section
  }
];

function getFocusable(root) {
  return [...root.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter(el => el.offsetParent !== null);
}

function bindModalA11y(modal, onClose) {
  let prevFocus = null;
  const open = trigger => {
    prevFocus = trigger || document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.focus();
  };
  const close = () => {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (onClose) onClose();
    if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
  };

  modal.querySelectorAll('[data-modal-close]').forEach(btn => btn.addEventListener('click', close));
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      const nodes = getFocusable(modal);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  return { open, close };
}

export function initWork() {
  const work = document.querySelector('[data-work]');
  if (!work) return;

  const activeVideos = VIDEOS.filter(v => SHOW_COMPILATIONS || v.group !== 'compilation');

  // ── Filter chips ──
  const chips = [...work.querySelectorAll('.wchip')];
  const blocks = [...work.querySelectorAll('[data-wblock]')];

  // ── Render Posters & Videos from arrays (single source of truth) ──
  const postersGrid = work.querySelector('.posters-grid');
  if (postersGrid) {
    postersGrid.innerHTML = POSTERS.map((p, i) => `
      <article class="poster-card" tabindex="0" role="button" data-poster-idx="${i}" data-reveal-item aria-label="Open ${p.title} poster">
        <div class="poster-card__media"><img src="${p.src}" width="${p.width}" height="${p.height}" alt="${p.alt}" loading="lazy" decoding="async"></div>
        <div class="poster-card__meta"><b>${p.title}</b><span>${p.brand} · ${p.type}</span></div>
      </article>`).join('');
  }
  const reelTrack = work.querySelector('[data-reel-track]');
  if (reelTrack) {
    reelTrack.innerHTML = activeVideos.map((v, i) => {
      const badge = v.group === 'review'
        ? `<span class="reel-card__badge">Client Review</span>`
        : `<span class="reel-card__num">${v.num}</span>`;
      const clientLine = v.client && v.client.trim() ? `<span>${v.client.trim()}</span>` : '';
      return `
      <button class="reel-card" type="button" data-video-idx="${i}" data-video-group="${v.group || 'video'}"><div class="reel-card__frame"><img src="${v.cover}" width="${v.width || 1080}" height="${v.height || 1920}" alt="${v.title}" loading="lazy" decoding="async"><div class="reel-card__scrim"></div><div class="reel-card__top">${badge}<span class="reel-card__play"><svg viewBox="0 0 16 16"><path d="M4 2.5 13 8l-9 5.5z"/></svg></span></div><div class="reel-card__bottom"><h4>${v.title}</h4>${clientLine}</div></div></button>`;
    }).join('');
  }

  let updateCounter = () => {};
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cat = chip.dataset.filter;
      chips.forEach(c => c.classList.toggle('is-active', c === chip));
      if (cat === 'reviews') {
        blocks.forEach(b => { b.hidden = b.dataset.wblock !== 'videos'; });
        reelTrack?.querySelectorAll('.reel-card').forEach(card => {
          card.hidden = card.dataset.videoGroup !== 'review';
        });
      } else {
        blocks.forEach(b => {
          b.hidden = !(cat === 'all' || b.dataset.wblock === cat);
        });
        reelTrack?.querySelectorAll('.reel-card').forEach(card => {
          card.hidden = false;
        });
      }
      if (reelTrack) reelTrack.scrollLeft = 0;
      updateCounter();
    });
  });

  // ── Posters Lightbox ──
  const pModal = document.getElementById('poster-modal');
  if (pModal) {
    const pImg = pModal.querySelector('[data-p-img]');
    const pTitle = pModal.querySelector('[data-p-title]');
    const pSub = pModal.querySelector('[data-p-sub]');
    const pLink = pModal.querySelector('[data-p-link]');
    let pIdx = 0;

    const showPoster = idx => {
      pIdx = (idx + POSTERS.length) % POSTERS.length;
      const item = POSTERS[pIdx];
      pImg.src = item.src;
      pImg.alt = item.alt;
      pTitle.textContent = item.title;
      pSub.textContent = `${item.brand} · ${item.type} (${pIdx + 1}/${POSTERS.length})`;
      if (item.driveUrl && /^https?:\/\//i.test(item.driveUrl)) {
        pLink.href = item.driveUrl;
        pLink.textContent = 'Open full file ↗';
        pLink.hidden = false;
      } else {
        pLink.removeAttribute('href');
        pLink.hidden = true;
      }
    };

    const pCtrl = bindModalA11y(pModal);
    work.querySelectorAll('[data-poster-idx]').forEach(el => {
      el.addEventListener('click', () => {
        showPoster(Number(el.dataset.posterIdx));
        pCtrl.open(el);
      });
    });
    pModal.querySelector('[data-p-prev]')?.addEventListener('click', () => showPoster(pIdx - 1));
    pModal.querySelector('[data-p-next]')?.addEventListener('click', () => showPoster(pIdx + 1));
  }

  // ── Videos Horizontal Reel Slider & Lazy Drive Modal ──
  const track = work.querySelector('[data-reel-track]');
  const counter = work.querySelector('[data-reel-count]');
  const prevBtn = work.querySelector('[data-reel-prev]');
  const nextBtn = work.querySelector('[data-reel-next]');
  if (track && counter) {
    updateCounter = () => {
      const visible = [...track.querySelectorAll('.reel-card')].filter(el => !el.hidden);
      const total = visible.length;
      if (!total) {
        counter.textContent = '00/00';
        return;
      }
      const card = visible[0];
      const step = card ? card.offsetWidth + 16 : 264;
      const idx = Math.min(total, Math.max(1, Math.round(track.scrollLeft / step) + 1));
      counter.textContent = `${String(idx).padStart(2, '0')}/${String(total).padStart(2, '0')}`;
    };
    track.addEventListener('scroll', updateCounter, { passive: true });
    prevBtn?.addEventListener('click', () => track.scrollBy({ left: -280, behavior: 'smooth' }));
    nextBtn?.addEventListener('click', () => track.scrollBy({ left: 280, behavior: 'smooth' }));
    updateCounter();
  }

  const vModal = document.getElementById('video-modal');
  if (vModal) {
    const vHost = vModal.querySelector('[data-v-host]');
    const vTitle = vModal.querySelector('[data-v-title]');
    const vSub = vModal.querySelector('[data-v-sub]');
    const vLink = vModal.querySelector('[data-v-link]');

    // Destroy iframe on close so zero background video/audio keeps running
    const vCtrl = bindModalA11y(vModal, () => { vHost.innerHTML = ''; });

    work.querySelectorAll('[data-video-idx]').forEach(el => {
      el.addEventListener('click', () => {
        const item = activeVideos[Number(el.dataset.videoIdx)];
        if (!item) return;
        vTitle.textContent = item.title;
        const suffix = item.client && item.client.trim() ? ` · ${item.client.trim()}` : '';
        vSub.textContent = `Video ${item.num}/${String(activeVideos.length).padStart(2, '0')}${suffix}`;
        if (item.driveId) {
          vLink.href = `https://drive.google.com/file/d/${item.driveId}/view`;
          vLink.hidden = false;
        } else {
          vLink.removeAttribute('href');
          vLink.hidden = true;
        }
        // Lazy-create Drive embed iframe only when user clicks play
        const iframe = document.createElement('iframe');
        iframe.src = `https://drive.google.com/file/d/${item.driveId}/preview`;
        iframe.title = item.title;
        iframe.allow = 'autoplay; fullscreen';
        iframe.allowFullscreen = true;
        vHost.innerHTML = '';
        vHost.appendChild(iframe);
        vCtrl.open(el);
      });
    });
  }

  // ── Campaign Case Studies Modal ──
  const cModal = document.getElementById('case-modal');
  if (cModal) {
    const cTitle = cModal.querySelector('[data-c-title]');
    const cSub = cModal.querySelector('[data-c-sub]');
    const cGrid = cModal.querySelector('.case-grid');
    const cIdea = cModal.querySelector('[data-c-idea]');
    const cApproach = cModal.querySelector('[data-c-approach]');
    const cExec = cModal.querySelector('[data-c-exec]');
    const cDeliv = cModal.querySelector('[data-c-deliv]');
    const cOut = cModal.querySelector('[data-c-out]');

    const setCell = (el, val) => {
      if (!el) return false;
      const cell = el.closest('.case-cell');
      const hasVal = Boolean(val && String(val).trim());
      if (cell) cell.hidden = !hasVal;
      el.textContent = hasVal ? String(val).trim() : '';
      return hasVal;
    };

    const cCtrl = bindModalA11y(cModal);
    work.querySelectorAll('[data-camp-idx]').forEach(el => {
      el.addEventListener('click', () => {
        const item = CAMPAIGNS[Number(el.dataset.campIdx)];
        if (!item) return;
        cTitle.textContent = item.title;
        cSub.textContent = item.brand;
        let visibleCount = 0;
        if (setCell(cIdea, item.idea)) visibleCount++;
        if (setCell(cApproach, item.approach)) visibleCount++;
        if (setCell(cExec, item.execution)) visibleCount++;
        if (setCell(cDeliv, item.deliverables)) visibleCount++;
        setCell(cOut, item.outcome);
        if (cGrid) cGrid.classList.toggle('case-grid--single', visibleCount <= 1);
        cCtrl.open(el);
      });
    });
  }
}
