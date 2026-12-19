# SAN Media Solution — Technical Design & Animation Spec

Source studied: `https://www.sanmediasolutions.com/`  
Viewports inspected: **Desktop `1440×900`** and **Mobile `390×844`**  
Source architecture: Zero external JS/CSS libraries. Pure HTML + 12 local CSS modules + 11 local ES module JS files + Web Animations API (WAAPI) + CSS custom properties + `cqw` artboard scaling.

All assets (`141` files, `18.38 MB`: `119` images under `assets/img/`, `18` videos under `assets/video/`, `4` fonts under `assets/fonts/`) have been saved to `public/assets/` preserving the exact directory structure.

---

## 1. Design Tokens (Computed Styles & `:root` Rules)

### 1.1 Scaling Units & `:root` Custom Properties (`assets/css/hero.css`)

```css
:root {
  --art-w: 1536;
  --art-h: 1024;
  --u: min(0.0651042vw, 0.0976563vh); /* 0.8789px @ 1440×900 */

  --ink: #000;
  --ink-2: #1b1b1f;
  --ink-3: #4a4a4e;
  --ink-4: #58585c;
  --ink-5: #939395;
  --rule: #dcdce0;

  --lime: #98f014;
  --lime-h1: #9cdd2e;
  --lime-soft: #cdeea6;

  --paper: #fefefe;
  --paper-2: #f7f7f7;

  --sans: "InterVar", "Inter", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;

  /* Optical-centre team plate coordinates (1536×1024 @ 0.70721x) */
  --plate-w: 1086.28;
  --plate-h: 724.19;
  --plate-x: 809.49;
  --plate-y: 240.94;

  /* Motion curves */
  --e-out: cubic-bezier(.16, 1, .3, 1);
  --e-soft: cubic-bezier(.22, .61, .18, 1);
}
```

Responsive `--u` and header overrides:
- `@media (min-aspect-ratio: 17/9)`: `--u: min(0.0554vw, 0.0976563vh)`
- `@media (max-width: 1080px)`: `--u: min(0.118vw, 0.086vh)`, `--floor: clamp(74px, 8vh, 118px)`, `--bar-h: max(calc(94 * var(--u)), 50px)`
- `@media (max-width: 720px)`: `--u: min(0.2vw, 0.1vh)` (`0.78px` @ `390×844`), `--floor: clamp(92px, 11.5vh, 124px)` (`97.06px` @ `844h`), `--bar-h: 73.32px` @ `390×844`

Section-scoped proportional units & tokens:
| Scope | Unit / Variable | Computed @ `1440×900` | Extra Scoped Tokens |
|---|---|---|---|
| `.about` | `--v: calc(1cqw / 16.72)` | `0.8522px` | `--serif: "PlayfairVar", "Playfair Display", Georgia, "Times New Roman", serif`; `--serif-2: "InstrumentSerif", "Instrument Serif", "PlayfairVar", Georgia, serif`; `--paper-2: #faf9f6`; `--night: #0b0c0e`; `--moss: #0d140f`; `--lime-2: #65cf1d`; `--lime-3: #86e04a`; `--lime-4: #8ee15c`; `--lime-5: #8ccf5e` |
| `.deck` | `--fit: max(min(calc(1cqw / 15.36), calc((100vh - 94 * var(--u)) / 1024)), min(calc(1cqw / 15.36), 0.84px))` | `0.84px` | Centered artboard `1290.24 × 860.16px` |
| `.svc` | `--s: var(--fit)` | `0.84px` | `--lime-6: #86d80f`; `--line: #e2e2e2` |
| `.snk` | `--k: var(--fit)` | `0.84px` | `--lime-7: #7ac81c`; `--snk-h: 1500` |
| `.grow` | `--g: var(--fit)` | `0.84px` | `--span: 240vh` |
| `.work` | `--w: calc(1cqw / 16.72)` | `0.8522px` | `--line: #e2e2e2` |
| `.clients` | `--k: calc(1cqw / 15.36)` | `0.9276px–0.9375px` | `--green: #43cc05`; `--ink: #0a0a0a`; `--cream: #fbf8f5`; `--cl-every: 7000ms` (set by `clients.js`) |
| `.space` | `--p: calc(1cqw / 15.36)` | `0.9276px` | — |
| `.touch, .how, .next, .foot` | `--q: calc(1cqw / 10.24)` | `1.3914px–1.4063px` | — |
| `.pill` (`cta.css`) | `--sweep: .62s cubic-bezier(.65, 0, .15, 1)` | — | Button inversion sweep timing |

### 1.2 Color Palette (Hex & Gradients)

**Grounds & Section Backgrounds**
- Body & `#hero`: `#fefefe` (`rgb(254, 254, 254)`)
- `.paper` hero radial wash: `radial-gradient(120% 78% at 50% 6%, #fff 0%, #fdfdfd 46%, #f6f6f6 100%)`
- `.after` main wrapper: `#0b0b0d` (default text `#f2f2f2`)
- `#about .founder` (desktop): `linear-gradient(to right, #faf9f6 0, #faf9f6 calc(640 * var(--v)), #1a1714 calc(900 * var(--v)), #0e0f11 calc(1240 * var(--v)), #08090b 100%)`
- `#about .founder` (mobile `<=1080px`): `.founder__copy` `#faf9f6` over `#0b0c0e`
- `#about .group`: `#0d140f` with `url("../img/group-band.jpg") center/cover no-repeat`
- `#services` (`.deck`, `.svc`, `.snk`, `.grow`): `#fcfcfc`
- `#work`: `#fcfcfc`; `.work__impact` band: `#0c0d0c` with `url("../img/work/band.jpg") center/cover no-repeat`
- `#clients`: `#fbf8f5` (`--cream`); `.cl-hero`: `#f7f3ee`
- `#team` (`.squad`, `.heads`, `.crew`): `#fdfdfd`
- `#contact` (`.space`): `#fefefe`; `.space__band`: `#0f0f0f`
- `#get-in-touch` (`.touch`): `#fcfcfc`
- `#how-it-works` (`.how`): `#fcfcfc`
- `#starts-here` (`.next`) & `footer.foot`: `#080c0b`

**Cards & Surfaces**
- Group dark card (`.card--dark`): `#010101`, border `1px solid rgba(255, 255, 255, .13)`
- Group light card (`.card--light`): `#efeeea`
- AI Snake tier cards (`.tier`): `rgba(255, 255, 255, .9)` (`backdrop-filter: blur(5.04px)` @ `1440px`; `rgba(255, 255, 255, .94)` `<=1080px`), inner highlight `rgba(255, 255, 255, .8)`, border `rgba(0, 0, 0, .05)`
- Work industry cards (`.wcard`): `#111111`, overlay scrim `linear-gradient(to bottom, transparent, rgba(0, 0, 0, .35))`, icon circle `#ffffff` (`#0a0a0a` icon)
- Clients featured reel card (`.cl-card`): `#ffffff`, border `1px solid #f0ede8`; `.cl-media`: `#ece7df`; `.cl-brands li`: `#fbf9f6`, border `1px solid #e8e6e2`
- Team plates (`.tcard__plate`): `#ffffff`; `.tcard__pic`: `#e3e4e7` with `linear-gradient(180deg, rgba(10, 10, 12, 0) 0%, rgba(10, 10, 12, .42) 100%)`
- Leadership dark card (`.heads__card`): `#0d0d0d`
- Space feature tiles (`.space__tile`): `#eeeff1` (`inset 0 0 0 1px #e2e2e8`)
- How It Works rings (`.step__ring`): `#f4f4f6` (`inset 0 0 0 1px #e6e6ea`)
- Contact form card (`.form`): `#ffffff`; Get In Touch dark card (`.git`): `#0b0e0e`
- Form inputs (`input`, `textarea`): `#f7f8f9`, border `1px solid #e4e6ea`; focus: `#ffffff`, border `#98f014`, ring `0 0 0 3px rgba(152, 240, 20, .25)`; invalid: `#e55`

**Text Colors**
- Primary dark ink: `#000000`, `#0a0a0a`, `#0c0c0c`, `#111111`
- Secondary / body: `#1b1b1f`, `#2a2a2e`, `#3a3a3e`, `#4a4a4e`, `#565a63`, `#5a5a5a`
- Muted / captions / nav default: `#58585c`, `#6a6a6e`, `#6c6e76`, `#7a7a7e`, `#8a8a8e`, `#939395`, `#a3a3a7` (placeholders)
- Light text on dark surfaces: `#ffffff`, `#f4f4f4`, `#ececec`, `#dedede`, `#cdcdcd`, `#b1b2b3`

**Accents & Special Gradients**
- Brand neon lime: `#98f014` (`--lime`, `rgb(152, 240, 20)`)
- Accent variants: `#9cdd2e` (Hero `BIGGER`), `#cdeea6` (Hero frame outline), `#65cf1d` (Founder surname), `#86e04a` (Founder rules/ring), `#8ee15c` (Founder quote mark), `#8ccf5e` (Group `multiple industries`), `#86d80f` (Services `GROWTH`, Grow `06 Growth`), `#7ac81c` (Snake subheadings & check circles), `#43cc05` (Clients `REAL BRANDS`), `#64c01b` (MD surname), `#6ad129` (Team `TOMORROW`)
- Giant `.san span` gradient: `linear-gradient(184deg, #3b3b3b 0%, #3f3f3f 13%, #444444 24%, #5a5a5a 36%, #757575 47%, #8d8d8d 59%, #a6a6a6 71%, #c8c8c8 100%)`
- `.snk__title em` gradient: `linear-gradient(100deg, #9ad04a 0%, #86c534 45%, #6fb02a 100%)`
- `.heads__name em` gradient: `linear-gradient(90deg, #3f8f40 0%, #4a9d3a 55%, #63b81c 100%)`
- `.git__icon` gradient: `radial-gradient(circle at 35% 30%, #d6ff8a 0%, #9df01f 45%, #74d10a 100%)`
- WhatsApp FAB (`.wa`): `#25d366` (`rgb(37, 211, 102)`), icon `#ffffff`
- Gesture hint pills (`.hint`): `rgba(12, 12, 14, .82)` (`backdrop-filter: blur(6px)`), ring `1px rgba(152, 240, 20, .35)`

### 1.3 Font Families & Typography Scale

**Local `@font-face` declarations** (self-hosted, no Google Fonts CDN):
- `InterVar` — `assets/fonts/inter-var.woff2` (`woff2-variations`, weights `100 900`, normal, `font-display: swap`, preloaded in `<head>`)
- `AntonSAN` — `assets/fonts/anton-san.woff2` (`woff2`, weight `400`, normal, `font-display: block`) — giant `"SAN"` watermark
- `PlayfairVar` — `assets/fonts/playfair-var.woff2` (`woff2-variations`, weights `400 900`, normal, `font-display: swap`) — Founder name, Group title, Clients slide taglines
- `InstrumentSerif` — `assets/fonts/instrument-serif-italic.woff2` (`woff2`, weight `400`, italic, `font-display: swap`) — Founder italic quote

| Element | Desktop (`1440×900`) | Mobile (`390×844`) |
|---|---|---|
| `h1` Hero (`.h1`) | `InterVar`, `54.49px` (`62*u`), `900`, `lh: 52.73px`, `ls: -3.76px` (`-2.88px` line 1), `uppercase`, `#000000` | `InterVar`, `37.44px` (`min(9.6vw,44px)`), `900`, `lh: 0.98` (`36.69px`), `ls: -0.05em`, `uppercase`, `#000000` |
| `h2` Founder (`.name`) | `PlayfairVar`, `66.47px` / `59.65px` (`78*v`/`70*v`), `800`, `lh: 1`, `ls: -0.02em`, `#0c0c0c` / `#65cf1d` | `PlayfairVar`, `46px` (`clamp(46px,9.4vw,96px)`) / `38px` (`clamp(38px,7.8vw,80px)`), `800`, `lh: 1`, `ls: -0.02em` |
| `h2` Services (`.svc__title`) | `InterVar`, `62.16px` (`74*0.84`), `900`, `lh: 54.94px`, `ls: -0.036em`, `uppercase`, `#0a0a0a` | `InterVar`, `40px` (`clamp(40px,8.6vw,88px)`), `900`, `lh: 0.98`, `ls: -0.036em`, `uppercase` |
| `h2` AI Snake (`.snk__title`) | `InterVar`, `64.68px` (`77*0.84`), `900`, `lh: 57.96px`, `ls: 0.028em`, `uppercase`, `#050505` | `InterVar`, `44px` (`clamp(44px,9vw,92px)`), `900`, `lh: 0.92`, `ls: 0.028em`, `uppercase` |
| `h2` Growth (`.grow__title`) | `InterVar`, `57.96px` (`69*0.84`), `900`, `lh: 49.56px`, `ls: -0.05em`, `uppercase`, `#0a0a0a` | `InterVar`, `38px` (`clamp(38px,8vw,80px)`), `900`, `lh: 0.92`, `ls: -0.05em`, `uppercase` |
| `h2` Work (`.work__title`) | `InterVar`, `52.83px` (`62*w`), `900`, `lh: 48.57px`, `ls: -0.03em`, `uppercase`, `#0a0a0a` | `InterVar`, `36px` (`clamp(36px,7.4vw,76px)`), `900`, `lh: 0.98`, `uppercase` |
| `h2` Clients (`.cl-hero__title`) | `InterVar`, `72.35px–73.13px` (`78*k`), `800`, `lh: 64px–64.7px`, `ls: -0.04em`, `uppercase`, `#0a0a0a` | `InterVar`, `40px` (`clamp(40px,7.8vw,78px)`), `800`, `lh: 0.96`, `uppercase` |
| `h2` Contact (`.touch__title`) | `InterVar`, `72.35px` (`52*q`), `800`, `lh: 69.57px`, `ls: -0.045em`, `uppercase`, `#0a0a0a` | `InterVar`, `36px` (`clamp(36px,7.4vw,74px)`), `800`, `lh: 0.98`, `uppercase` |
| `h2` Starts Here (`.next__title`) | `InterVar`, `80.7px` (`58*q`), `800`, `lh: 1`, `ls: -0.04em`, `uppercase`, `#ffffff` | `InterVar`, `38px` (`clamp(38px,7.4vw,74px)`), `800`, `lh: 1`, `uppercase`, `#ffffff` |
| `h3` Services (`.svc-card__t`) | `InterVar`, `14.28px` (`17*0.84`), `700`, `lh: 16.38px`, `ls: -0.028em`, `#1a1a1a` | `InterVar`, `15px` (`<=480px`), `700`, `lh: 1.15`, `#1a1a1a` |
| `h3` Snake Tiers (`.tier__t`) | `InterVar`, `20.16px` (`24*0.84`), `800`, `lh: 21px`, `ls: -0.015em`, `uppercase`, `#090909` | `InterVar`, `18px` (`clamp(18px,2.6vw,27px)`), `800`, `lh: 1.05`, `uppercase` |
| `h3` Clients Slide (`.cl-brand__type`) | `InterVar`, `23.19px` (`25*k`), `800`, `lh: 25.05px`, `ls: -0.035em`, `uppercase`, `#0a0a0a` | `InterVar`, `22px` (`clamp(22px,3.4vw,30px)`), `800`, `lh: 1.02`, `uppercase` |
| Body / Lede (`p`) | Hero `.sub`: `16.44px`, `400`, `lh: 22.85px`, `#4a4a4e`; Clients `.cl-hero__para`: `18.83px`, `lh: 23.65px`, `#565a63`; Touch `.touch__sub`: `20.87px`, `#464747` | Hero `.sub`: `13.5px`, `lh: 1.42`; Clients `.cl-hero__para`: `15px`, `lh: 1.4`; Touch `.touch__sub`: `15px`, `lh: 1.45` |
| Eyebrows / Labels | Hero `.eyebrow`: `10.72px`, `600`, `ls: 2.68px`, `#232327`; `.svc__kicker`: `9.66px`, `500`, `ls: 0.42em`, `uppercase`, `#58585b`; `.work__kicker`: `9px`, `500`, `ls: 0.42em`, `#4a4a4e` | Hero `.eyebrow`: `8.97px` (`clamp(8px,2.3vw,10px)`), `600`, `ls: 0.26em`; Section kickers: `10px–10.5px`, `uppercase` |
| Navbar Links (`.nav a`) | `12.04px` (`13.7*u`), `400` (`600` `.is-current`), `lh: 1`, `#939395` (`#101014` current) | Mobile drawer: `24.96px` (`clamp(21px,6.4vw,29px)`), `600`, `lh: 1.72`, `#131317` (`#000` current) |
| Pill Buttons (`.pill`) | `.pill--sm`: `13.18px`, `700`; `.pill--lg`: `13.53px`, `700`; `.pill--form`: `18.78px`, `700` | `.nav__cta` (drawer): `14px`, `700`; `.pill--lg`: `12.5px`, `700`; `.pill--form`: `13.5px`, `700` |

### 1.4 Spacing Scale, Breakpoints, Radii, Shadows & Button Styles

- **Desktop (`>1080px`)**: Full-bleed `100vw` / `1cqw` proportional artboard positioning driven by `--u`, `--v`, `--s`, `--k`, `--w`, `--p`, `--q`. `.deck` pins at `100vh` (`900px`) with centered `1290.24 × 860.16px` slide artboard.
- **Mobile (`<=1080px`, `<=1000px`, `<=780px`, `<=720px`, `<=480px`, `<=440px`, `<=420px`)**:
  - Horizontal gutter: `--pad: clamp(20px, 4vw, 48px)` (`20px` @ `390px`)
  - Section vertical padding: `30px–36px` top/bottom; footer bottom padding `84px` (clears `.wa` FAB)
  - Grid gaps: Hero stats `7px–13px 0` (2-col), Group cards `10px–16px` (1-col `<=440px`), Services `26px 14px` (2-col `<=480px`), Snake tiers `14px–20px` (1-col `<=780px`), Work `10px` (2-col `<=720px`), How steps `22px 16px` (2-col `<=720px`, 1-col `<=420px`).
- **Media Query Breakpoints by Module**:
  - `hero.css`: `(min-aspect-ratio: 17/9)`, `(max-width: 1080px)`, `(max-width: 720px)`, `(max-width: 440px)`
  - `about.css`: `(max-width: 1080px)`, `(max-width: 720px)`, `(max-width: 440px)`
  - `deck.css`: `(min-width: 1081px)`, `(max-width: 1080px)`
  - `services.css`: `(max-width: 1080px)`, `(max-width: 720px)`, `(max-width: 480px)`
  - `snake.css`: `(hover: hover)`, `(max-width: 1080px)`, `(max-width: 780px)`, `(max-width: 480px)`
  - `grow.css`: `(max-width: 1080px)`, `(max-width: 720px)`
  - `work.css`: `(max-width: 1080px)`, `(max-width: 720px)`, `(max-width: 420px)`
  - `clients.css`: `(min-width: 1081px)`, `(max-width: 1080px)`, `(max-width: 720px)`
  - `team.css`: `(max-width: 1080px)`, `(max-width: 720px)`
  - `contact.css`: `(max-width: 1080px)`, `(max-width: 1000px)`, `(max-width: 720px)`, `(max-width: 420px)`
  - `cta.css`: `(max-width: 1080px)`, `(max-width: 720px)`, `(pointer: coarse)`
  - `hints.css`: `(min-width: 1081px)`, `(max-width: 1080px)`, `(max-width: 720px)`
  - All 12 modules include `@media (prefers-reduced-motion: reduce)`.
- **Border Radii**:
  - Pills / chips / hints / media CTA: `999px`
  - Circular icon buttons / rings / FAB / crown badge: `50%`
  - `.form`: `22.3px` | `.git`: `19.5px` | `.cl-card`: `18.5px` (`16px` mobile) | `.space__photo`: `16.7px` (`14px` mobile) | `.tier`: `11.8px` (`14px` mobile) | `.wcard`: `11.9px` (`14px` mobile) | Form inputs: `11.1px` (`9px` mobile) | `.card` (Group): `7.7px` (`10px` mobile) | `.svc-card__frame`: `4.2px` (`6px` mobile)
- **Box Shadows & Backdrop Blurs**:
  - `.bar.is-stuck`: `background: rgba(255, 255, 255, .84); backdrop-filter: saturate(1.6) blur(16px); box-shadow: 0 1px 0 rgba(12, 14, 10, .07), 0 18px 40px -28px rgba(12, 14, 10, .5)`
  - `.nav` (mobile drawer): `background: rgba(255, 255, 255, .97); backdrop-filter: blur(18px); box-shadow: 0 24px 60px rgba(10, 12, 8, .12)`
  - `.pill`: `background: #fff; color: #0a0a0a; border: 1.5px solid #0a0a0a; box-shadow: 0 6px 18px rgba(0, 0, 0, .08)` (hover: `0 10px 26px rgba(0, 0, 0, .14)` + `translateY(-2*u)`)
  - `.tier`: `backdrop-filter: blur(6*k); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .8), 0 0 0 1px rgba(0, 0, 0, .05), 0 18*k 40*k rgba(20, 40, 10, .1)` (hover/active: `scale(1.04) translateY(-8*k)`, glow `0 0 40*k rgba(152, 240, 20, .18)`)
  - `.wa`: `box-shadow: 0 8px 24px rgba(0, 0, 0, .22), 0 0 0 0 rgba(37, 211, 102, .35)` (hover: `0 12px 28px rgba(0, 0, 0, .26), 0 0 0 8px rgba(37, 211, 102, .18)`)
- **Unified Sweep Button Style (`cta.css`)**:
  - `.pill`, `.tier__btn`, `.svc-card__go`, `.card__go`, `.tail__go` use `isolation: isolate; overflow: hidden; background: #fff; color: #0a0a0a`.
  - `::before` pseudo-element is `#0a0a0a` starting off-right (`translate3d(101%, 0, 0)`) and sweeping to `translate3d(0, 0, 0)` on `:hover`, `:focus-visible`, or `:active` over `.62s cubic-bezier(.65, 0, .15, 1)`.
  - Child `> *` uses `color: #fff; mix-blend-mode: difference` to invert dynamically with the dark fill sweep.

---

## 2. Libraries & Source Dependencies

- **External libraries/CDNs**: **None.** No GSAP, ScrollTrigger, Lenis, Swiper, Bootstrap, Tailwind, AOS, FontAwesome, Lucide, or jQuery are loaded or referenced.
- **Inline `<script>`**: Only `<script>document.documentElement.className += " js";</script>` in `<head>` (enables progressive enhancement and hides `[data-hero]:not(.is-ready)` until overture runs).
- **12 Local Stylesheets** (loaded in exact order):
  1. `assets/css/hero.css?v=7ae294d1`
  2. `assets/css/deck.css?v=05778dda`
  3. `assets/css/services.css?v=35cab768`
  4. `assets/css/snake.css?v=e3d2e180`
  5. `assets/css/grow.css?v=2bd55000`
  6. `assets/css/work.css?v=f2cf9d85`
  7. `assets/css/clients.css?v=96ffc8e4`
  8. `assets/css/contact.css?v=052e82c3`
  9. `assets/css/team.css?v=bb7d0acc`
  10. `assets/css/about.css?v=618d50ec`
  11. `assets/css/cta.css?v=2dec8d2c`
  12. `assets/css/hints.css?v=fafb17d8`
- **11 Local ES Module Scripts** (`type="module"`):
  1. `assets/js/hero.js?v=91597538` — Brand flight overture, SVG path morph (`pause`→`play`), 5-plane 3D depth push, pointer parallax, WAAPI typography reveals, SVG handwriting strokes, counters, scroll-spy, sticky header, mobile drawer.
  2. `assets/js/deck.js?v=95ea08c9` — Vertical-to-horizontal pinned deck controller (`Services` → `AI Snake Marketing` → `Our Approach`) with exponential inertia and `is-deck-pinned` state on `<html>`.
  3. `assets/js/services.js?v=d8e22cad` — One-shot `IntersectionObserver` / `deck:activate` WAAPI entrances for Services.
  4. `assets/js/snake.js?v=1d40bd51` — One-shot WAAPI entrances for AI Snake Marketing + tap-to-activate tier cards on touch devices.
  5. `assets/js/grow.js?v=86aff7c5` — Scroll-scrubbed progress timeline (`0.00–1.00` via `--story` on desktop deck, per-element scroll progress on mobile) drawing SVG path & curve (`strokeDashoffset`) and revealing 6 stages.
  6. `assets/js/work.js?v=f774f081` — Industry chip filtering, `"More"` panel toggle, and staggered re-entry animations.
  7. `assets/js/clients.js?v=58bc98bb` — `requestAnimationFrame` infinite logo marquee (46s lap, pointer drag momentum, horizontal wheel, nudge arrows), 9-slide featured reel (7000ms autoplay, progress fill, touch swipe, lazy `<video>` load/play), WAAPI entrances.
  8. `assets/js/contact.js?v=72439220` — Directional entrances for Space, Touch, How, Next, Footer + form submit interceptor opening `f.action` in a new tab.
  9. `assets/js/team.js?v=cb159413` — Founder/MD flash + clip-wipe reveal and 7 team card flash + rise entrances.
  10. `assets/js/about.js?v=9c5f8ea8` — Mixed one-shot (`photo`, 4 `cards`) + scroll-driven inertial reveals (`founder__copy`, `quote`, `rail`, `group__copy`).
  11. `assets/js/hints.js?v=0887d3c8` — Contextual gesture pills (`sessionStorage` keys `san:hint:*`) + fixed `Back to top` / `Swipe up` button (`.hint--up`).

---

## 3. Section-by-Section Order & Layout (`1440×900` vs `390×844`)

1. **Loading Intro / Overture** (no separate loader div)
   - Driven by `hero.js` directly on the live `<a class="brand">` before revealing `.ui`/`.plane`.
   - Safety fallback reveals hero at `2600ms` if needed.

2. **Header / Navbar (`header.bar`, `data-bar`)**
   - **Desktop (`1440×900`, `1424.8 × 82.61px` fixed)**: Left brand lockup (`SAN MEDIA SOLUTION` / `AI SNAKE MARKETING AGENCY`), center `<nav id="site-nav">` with 6 anchor links (`Home`, `About`, `Services`, `Our Work`, `Team`, `Contact`) + sliding lime underline `[data-ul]`, right `.pill--sm` (`"Let’s Build Your Growth →"` → `https://sanmedia-onboarding.netlify.app/...`). Gets `.is-stuck` after `scrollY > heroHeight * 0.5`.
   - **Mobile (`390×844`, `375.2 × 73.39px` fixed)**: `.pill--sm` hidden (`<=440px`); `40×40px` `.burger` toggle opens slide-down `#site-nav` (`height: 437.18px`) with 6 stacked links + `.nav__cta` (`"Let’s Build Your Growth →"`).

3. **Hero (`section#hero.hero`, `data-hero`)**
   - **Desktop (`1424.8 × 900px`)**: 5-plane 3D perspective stage (paper wash + `arc-left.webp` + lime outline; giant gradient `"SAN"` in `AntonSAN`; SVG handwritten `"Grow Together"` & `"Ideas. Execution. Growth."`; `<picture>` team cutout `team.webp`/`team.png`; left & right plant fronds). UI overlay: eyebrow `"AI SNAKE MARKETING AGENCY"`, H1 `"BRANDS TODAY. BIGGER TOMORROWS."` (`BIGGER` in `#9cdd2e`), subtitle `"Strategy. Content. Technology. Performance. All under one roof."`, CTA `"Let’s Work Together →"`, right keyword rail (`PEOPLE / IDEAS / STRATEGY / CREATIVITY / REAL RESULTS`), 4 bottom stats (`75+ Businesses Served`, `2Cr+ Revenue Generated`, `5X Average Growth`, `100% Commitment to Results`), pull quote `"Great brands aren’t built alone. They’re built by people who care."`.
   - **Mobile (`375.2 × 844px`)**: Vertical flow; `.rail__note`, `.pull`, `.frame-card`, `.ink--quote` hidden; keywords wrap inline; team plate + `"SAN"` + `"Grow Together"` anchor above a 2×2 stats grid.

4. **About / Founder & The Group (`section#about.about`, `data-about`)**
   - **Desktop (`1424.8 × 720.05px`)**:
     - `.founder` (`498.5px`): Split cream-to-charcoal gradient. Left: `"The Founder"` / `"Santhosh Sivashanmugam"` / `"Entrepreneur. Founder. Music Producer."` + `"Watch My Story"` ring (Instagram). Center: masked `founder.jpg` + `"Ideas Create Impact"` ink. Right: italic serif quote + signature + rail (`People, Ideas, Strategy, Execution, Growth`, `4+ Businesses`, `10+ Years experience`, `Bigger tomorrows`).
     - `.group` (`221.55px`): `"The Group"` / `"One founder. Multiple industries."` + **4 company cards** (all linking `#services`):
       1. **SAN Media Solution** (`.card--dark`): `Digital Marketing • Branding • Media • Performance Marketing • Business Growth`
       2. **SAN Music Academy** (`.card--dark`): `Music Education • Instrument Training • Vocal Training • Music Production`
       3. **SAN Construction & Interiors** (`.card--light`): `Construction • Interior Design • Execution • Turnkey Solutions`
       4. **GWS Snake Marketing** (`.card--dark`): dark logo card (`gws-snake-marketing.png`)
   - **Mobile (`375.2 × 2520.36px`)**: Stacked single column (copy → portrait → quote/signature → 2-col rail/stats → `.group` 1-col cards `<=440px`).

5. **Pinned Horizontal Deck (`section#services.deck`, `data-deck`)**
   - **Desktop (`1424.8 × 5974–5993px` scroll runway, `.deck__pin` sticky `100vh`)**: Horizontal transition across 3 slides; adds `is-deck-pinned` to `<html>` (hides `.wa` & `.hint--up`).
   - **Mobile (`375.2px`)**: Unpinned vertical stack of all 3 slides.

   - **5a. Services (`#services-slide.svc`, `1290.24 × 860.15px` desktop)**:
     - Header: `"OUR SERVICES"`, H2 `"IDEAS STRATEGY EXECUTION GROWTH"`, `"Explore Our Services →"`, `services/team.jpg` (`EXECUTION` overlaps its left edge), vertical rail, `services/side.jpg`.
     - **11-item grid** (`repeat(11, 1fr)` desktop; `repeat(2, 1fr)` `<=480px` mobile):
       - `01` **Social Media Marketing** — Build presence. Create engagement. Drive growth. (`s01.jpg`)
       - `02` **Performance Marketing** — Meta & Google Ads that deliver real results. (`s02.jpg`)
       - `03` **Branding & Design** — Memorable brands that make an impact. (`s03.jpg`)
       - `04` **Video Production** — High-quality videos that tell your story. (`s04.jpg`)
       - `05` **Website Development** — Modern, responsive websites that convert. (`s05.jpg`)
       - `06` **App Development** — Custom apps to scale your business. (`s06.jpg`)
       - `07` **App & Product** — Digital products built to perform and last. (`s07.jpg`)
       - `08` **Photoshoot & Production** — Professional shoots for products, people & brands. (`s08.jpg`)
       - `09` **Event Management** — Plan. Promote. Execute. Events that create buzz. (`s09.jpg`)
       - `10` **Social Media Handling** — End-to-end management for consistent growth. (`s10.jpg`)
       - `11` **Business Growth Strategy** — Data-driven strategies to scale faster. (`s11.jpg`)
     - Footer row: `"More than services. A partner in your growth."` + `ink-grow-together.webp` + `"Start a Project →"`.

   - **5b. AI Snake Marketing (`section.snk`, `data-snake`)**:
     - Header: `"OUR SIGNATURE SYSTEM"`, H2 `"AI SNAKE MARKETING ™"`, `"Strategy · Content × Technology × Performance"`, `ink-snake.webp`, `"Evolve → Attack → Dominate"`, `snakes.jpg`, right rail + `"Find Your Growth Level →"`.
     - **3 Package Tiers** (3-col desktop, 1-col `<=780px` mobile; inner vertical scroll runway `--snk-h: 1500` on desktop):
       1. `01` **Non-Venomous Marketing** (`Basic | Foundation Package`) — 10 items + Best for + `"Explore Foundation →"`.
       2. `02` **Venomous Snake** (`Premium | Growth Package`) — 16 items + Best for + `"Explore Growth →"`.
       3. `03` **King Cobra** (`Highly Venomous | Elite Growth Package`, `.tier--elite`, floating crown badge, `.tier__btn--dark`) — `"Strategy"` label + **6 items**: Monthly Growth Strategy, Personal Branding Strategy, Audience Research, Competitor Research, Content Planning & Optimization, Brand Positioning + `"Explore Elite Growth →"`.
     - Bottom 4 stats + `"Marketing that evolves with you."`.

   - **5c. Growth System / Our Approach (`section.grow`, `data-grow`)**:
     - H2 `"WE DON’T JUST DO MARKETING. WE BUILD GROWTH SYSTEMS."`, mountain/path/hiker artwork (`mountain.jpg`, `path.webp`, `person.webp`), `"Let’s Build Your Growth →"`, `"Same businesses. Bigger Tomorrows."` + 4 stats, `ink-force.webp`.
     - **6 Steps** along desktop SVG Bezier curve (vertical green line `<=1080px` mobile): `01 Strategy` · `02 Content` · `03 Distribution` · `04 Performance` · `05 Conversion` · `06 Growth`.

6. **Our Work (`section#work.work`, `data-work`)**
   - **Desktop (`1424.8 × 734.64px`)**: H2 `"IDEAS INTO REAL IMPACT."`, `ink-industries.webp`, **13 filter chips** (`All` + 11 visible + `"More"` toggle revealing `Professional Services`), **12 industry cards** (6×2 desktop; 2-col `<=720px` mobile):
     1. `Healthcare` (`c01.jpg`) — Building awareness and patient engagement.
     2. `Education` (`c02.jpg`) — Driving admissions and brand visibility.
     3. `Real Estate` (`c03.jpg`) — Showcasing spaces and creating demand.
     4. `Retail & E-commerce` (`c04.jpg`) — Increasing sales through performance marketing.
     5. `Fashion & Lifestyle` (`c05.jpg`) — Creating aspirational brand presence.
     6. `Food & Beverage` (`c06.jpg`) — Bringing flavours to digital audiences.
     7. `Beauty & Wellness` (`c07.jpg`) — Building communities and driving conversions.
     8. `Hospitality` (`c08.jpg`) — Creating experiences that get noticed.
     9. `Events` (`c09.jpg`) — From ideas to unforgettable experiences.
     10. `Technology` (`c10.jpg`) — Positioning innovation for real-world impact.
     11. `Professional Services` (`c11.jpg`) — Generating leads and building authority.
     12. `Personal Brands` (`c12.jpg`) — Helping individuals become industry leaders.
   - Dark `.work__impact` band (`work/band.jpg`): `"REAL WORK. REAL RESULTS."`, 4 stats, `"A Growth Partner for Every Industry"`, `"Let’s Build Together →"`.
   - **Mobile (`375.2 × 2283.54px`)**: `"More"` hidden (`display: contents` expands all 13 chips); 2-col cards & 2-col stats.

7. **Our Clients (`section#clients.clients`, `data-clients`)**
   - **Desktop (`1424.8 × 903.75px`)**:
     - `.cl-hero`: `"OUR CLIENTS"`, H2 `"IDEAS MEET REAL BRANDS"`, 3 KPIs (`200+ Video Campaigns`, `75+ Clients`, `100+ Projects`), `"Explore Our Work →"` (`projects.html`), `clients/glass.webp` over `clients/backdrop.jpg`, `"Scroll To Explore"`.
     - `.cl-strip` **Logo Marquee**: 15 unique brand logos (`assets/img/clients/logos/*-480.webp`) duplicated for seamless loop + Prev/Next nudge arrows.
     - `.cl-card` **Featured Carousel (9 Work-Type Slides)**:
       1. `01/09` **Model Shoot** (`Fashion, on camera.`) — 3 reels (`ig-DXRsTwoFakd`, `ig-DXTn4CRglbj`, `ig-DLr43YaCEPw`), Made for: `shukala`
       2. `02/09` **Speaking Head Reel Edits** (`In their own words.`) — 3 reels (`shrmei-testimonial`, `nivas-microblading`, `browhaus-brows`), Made for: `dr-shrmei`, `browhaus`
       3. `03/09` **Viral / Trending Cut Edits** (`Cut to the trend.`) — 2 reels (`browhaus-before-after`, `ig-DdGwqyoqpoh`), Made for: `browhaus`, `san-media`
       4. `04/09` **Voiceover Reels** (`Told over the footage.`) — 1 reel (`nivas-pigmentation`)
       5. `05/09` **Concept Reels** (`One idea, one reel.`) — 2 reels (`ig-DBfw1yVsoEs`, `ig-DBaP3L5ul4O`)
       6. `06/09` **Food Reels** (`Shot close, cut to the beat.`) — 3 reels (`ig-C_fzPtYyYDU`, `ig-C_a-RCSMwWP`, `ig-C9fhLhjSI7n`)
       7. `07/09` **Product Reels** (`Every piece, in detail.`) — 3 reels (`shukala-blouse-1`, `shukala-blouse-2`, `ig-DJJrhGJvoZd`), Made for: `shukala`
       8. `08/09` **Course Edits** (`Long-form, in widescreen.`) — 1 widescreen film (`browhaus-course`), Made for: `browhaus`, `2fold`
       9. `09/09` **Graphic Design** (`One poster from every set.`) — 3 posters (`projects/2fold/01-s.jpg`, `projects/feathers/02-s.jpg`, `projects/magna/01-s.jpg`), Made for: `2fold`, `feathers`, `rhythm-academy`, `browhaus`, `viya`, `san-music`, `san-interiors` (+ text badges `Magna Pet Clinic`, `OVA`)
     - `.cl-foot`: 9 clickable progress bar segments + `01 — 09` counter + prev/next buttons.
   - **Mobile (`375.2 × 1614.88px`)**: Stacked hero over full-width glass image; media stacks above description with overlay `"SEE THE WORK →"` pill (`.cl-media__go`, mobile only).

8. **Founder & MD + Team Grid (`section#team.squad`, `data-squad`)**
   - **Desktop (`1424.8 × 1109.2px`)**:
     - `.heads` (`575.85px`): Left **Santhosh Sivashanmugam** (`signature-ink.webp`, `"Watch My Story"`), center `pair.webp`, right **Dr. M. Suruthi Keerthana** (`(BDS., FMC.,SPMU.,MBA(HM).,)` Managing Director) + dark `"BUILD CREATE GROW EMPOWER"` card.
     - `.crew` (`533.35px`): `"A TEAM THAT BUILDS TOMORROW."`, `"Join The Team →"` (careers URL), `more-than-a-team.webp`, **7 custom-clipped (`#tcard-shape`) member cards**:
       1. `Bharath` — Jr. Editor (`bharath.jpg`)
       2. `Guru Gopalakrishnan` — Meta & Google Ads Expert (`guru-gopalakrishnan.jpg`)
       3. `Karnan` — Senior Video Editor (`karnan.jpg`)
       4. `Madhumitha` — Social Media Manager (`madhumitha.jpg`)
       5. `Priya` — Admin & Tele Calling (`priya.jpg`)
       6. `Baniel Sumit` — Senior Trend Cut Editor (`baniel-sumit.jpg`)
       7. `Yokeshwaran` — Meta Ads Expert (`yokeshwaran.jpg`)
   - **Mobile (`375.2 × 2289.91px`)**: `.heads` stacks vertically; `.crew__cards` becomes horizontal `scroll-snap-type: x proximity` strip (`clamp(150px, 42vw, 180px)` card width).

9. **Office Space (`section#contact.space`, `data-space`)**
   - **Desktop (`1424.8 × 960px`)**: H2 `"IDEAS COME TO LIFE HERE."`, `"Take a Tour →"`, `same-bigger.webp`, `office-space.jpg` (`srcset` includes `office-space-900.jpg 900w`), right `"A Space For Progress"` list (`01 Collaborative Culture`, `02 Creative Environment`, `03 Modern Infrastructure`, `04 A Greener Tomorrow`). Bottom `#0f0f0f` `.space__band`: `"OUR IMPACT / REAL SPACES. REAL RESULTS."`, 4 stats, `"Where ideas turn into growth."`, `"Back to Top"`.
   - **Mobile (`375.2 × 1748.26px`)**: Single-column stack, 1-col feature list (`<=720px`), 2×2 stats.

10. **Contact Form & Get In Touch (`section#get-in-touch.touch`, `data-touch`)**
    - **Desktop (`1424.8 × 1036.4px`)**: H2 `"LET’S BUILD SOMETHING THAT MOVES."`, `orb.webp` + `orb-soft.webp`, `ideas-people-growth.webp`, left white `<form id="send-message" method="get" target="_blank" novalidate>` (`Name` required, `Work Email` required, `Company` optional, `What can we build together?` textarea required, `"Start a Conversation →"` submit intercepted by `contact.js` to open `f.action` in new tab); right dark `<aside class="git">` with Email (`sanmediasolution@gmail.com`), Phone (`+91 93605 51741`), Studio Location (`51/3, Vallalar Nagar, Villankurichi, Coimbatore - 641035`), Availability (`Mon – Sat 10:00 AM – 7:00 PM (IST)`), `same-bigger-lime.webp`.
    - **Mobile (`375.2 × 1711.59px`)**: Vertical single-column stack (`1fr`).

11. **How It Works (`section#how-it-works.how`, `data-how`)**
    - **Desktop (`1424.8 × 390.94px`)**: H2 `"FROM CONVERSATION TO REAL RESULTS."`, horizontal connecting SVG line + **4 circular steps**: `01 SHARE`, `02 THINK`, `03 BUILD`, `04 GROW`.
    - **Mobile (`375.2 × 968.48px`)**: 2×2 grid (`<=720px`; 1-col `<=420px`), connector line hidden.

12. **Final CTA (`section#starts-here.next`, `data-starts`)**
    - **Desktop (`1424.8 × 516.09px`)**: `#080c0b` dark split; left `"YOUR NEXT BIG IDEA"`, H2 `"STARTS HERE."`, `"Let’s Talk →"`, 4 stats; right `office.jpg` with `"GREAT IDEAS BRING PEOPLE TOGETHER."`.
    - **Mobile (`375.2 × 711.3px`)**: Stacked copy, 2×2 stats, photo below (`.next__wall` hidden `<=720px`).

13. **Footer (`footer.foot.c-foot`, `data-foot`)**
    - **Desktop (`1424.8 × 135px`)**: `#080c0b`; left `logo-mark.webp` + brand, center `PEOPLE | IDEAS | BRANDS | GROWTH`, right circular `"BACK TO TOP"` (`#hero`).
    - **Mobile (`375.2 × 222.09px`)**: Wrapped layout with `84px` bottom padding clearing WhatsApp FAB.

14. **Floating Controls (`a.wa`, `button.hint--up`)**
    - **WhatsApp FAB (`a.wa`)**: Fixed `24px` right/bottom (`58×58px` desktop) / `16px` (`52×52px` mobile); hidden (`opacity: 0; translateY(24px); pointer-events: none`) when `html.is-deck-pinned` is active.
    - **Back to Top Pill (`button.hint.hint--up`)**: Fixed `right: 24px; bottom: 94px` desktop (`right: 16px; bottom: 78px` mobile); shown when scrolling downward past `1.2×innerHeight`, hidden near bottom (`scrollHeight - 220`), while scrolling up, or while deck is pinned.

---

## 4. Every Animation & Interaction

### 4.1 CSS `@keyframes` & Transitions
- `@keyframes cl-fill` (`clients.css`): `from { transform: scaleX(0); } to { transform: scaleX(1); }` — `7000ms linear both` on `.cl-progress li.is-on::after`.
- `@keyframes nav-bob` (`cta.css`): `0% translate3d(0,0,0)` → `38% translate3d(0,-0.28em,0)` → `100% translate3d(0,0,0)` — `.56s cubic-bezier(.22,.61,.18,1) 1 both` on nav link hover/focus/tap.
- `@keyframes hint-nudge-x` / `hint-nudge-y` / `hint-nudge-up` (`hints.css`): `0%,100% { translate: 0 0 }` → `50% { translate: 4px 0 / 0 4px / 0 -4px }` — `1.5s cubic-bezier(.45,0,.55,1) infinite`.
- Transitions:
  - `.bar`: `background .4s var(--e-soft), box-shadow .4s var(--e-soft)`
  - `.nav__ul`: `translate .58s var(--e-out), scale .58s var(--e-out)`
  - `.nav` (mobile): `transform .62s var(--e-out), visibility .62s`
  - `.pill::before` / `.tier__btn::before` / `.svc-card__go::before` / `.card__go::before` / `.tail__go::before`: `transform .62s cubic-bezier(.65, 0, .15, 1)`
  - `.tier`: `transform .55s var(--e-out), box-shadow .55s var(--e-out)`
  - `.wa`: `transform .4s var(--e-out), box-shadow .4s, opacity .35s`

### 4.2 JS Choreography (WAAPI / `requestAnimationFrame` / `IntersectionObserver`)

Shared easings in `hero.js`:
- `EXPO`: `cubic-bezier(.16, 1, .3, 1)`
- `SOFT`: `cubic-bezier(.22, .61, .18, 1)`
- `GLIDE`: `cubic-bezier(.32, .72, .16, 1)`
- `CAMERA`: `cubic-bezier(.45, .05, .22, 1)`

| Feature | Trigger | Duration / Stagger / Speed | Easing / Curve |
|---|---|---|---|
| **Hero Overture** (`hero.js`) | Page load (`[data-hero]`) | Mark blur-in `180ms` (`780ms` / `940ms`), wordmark `700ms` (`840ms`), SVG `pause→play` morph `1380ms` (`640ms` + `1040ms` lime glow), 4-keyframe arc flight to header `1900ms` (`1360ms`), nav stagger `2320ms` (`980ms`, `68ms` stagger), 5-plane Z-push `2440ms` (`1950ms`), hero copy `2520ms` (`H1` `1180ms`, `105ms` stagger), team cutout `2700ms` (`2300ms` light mask sweep at `H+1790ms`, re-triggers on hover `>6s`), `SAN` `1700ms`, SVG handwriting `1720ms` & `1280ms`, counters `760ms` (`80ms` stagger). Failsafe `2600ms`. | `EXPO`, `SOFT`, `GLIDE`, `CAMERA` |
| **Hero Pointer Parallax** | `pointermove` (fine pointer) | `POINTER_AMP = 11` artboard px, `lerp` smoothing `0.075` / rAF | Exponential lerp |
| **Hero Scroll Hand-off** | `scroll` | Scales `.stage` to `0.95` and opacity `0.58` | Continuous scroll |
| **About / Founder** (`about.js`) | `IntersectionObserver` (`18%`/`15%`) + continuous scroll | Photo `2600ms` (`translateY(96*v) translateZ(-170*v) rotateX(5deg)`); 4 Venture cards `1700ms`, `150ms` stagger. Scroll-scrubbed (`founder__copy` `0.10–0.67`, `quote` `0.30–0.84`, `rail` `0.40–0.90`, `group__copy` `0.44–0.90`). | `GLIDE`, `EXPO`, inertia `1 - exp(-dt/105)` |
| **Pinned Deck** (`deck.js`) | Sticky scroll (`100vh`) | `HOLD = 0.35vh`, `MOVE = 1.0vh`, `STORY = 2.4vh` + inner overflow. Outgoing `-0.38W`, scale `1→0.94`, opacity `1→0.3`; incoming `1W→0`. Dispatches `deck:activate` at `inn >= 0.08`. | Cubic `easeInOut`, inertia `kTravel: dt/28`, `kMove: dt/85` |
| **Services Reveal** (`services.js`) | `IntersectionObserver` / `deck:activate` | Team photo `1900ms`; copy lines `1400ms` (`85ms` stagger); rail `1300ms` (`70ms` stagger); 11 thumbs `1100ms` (`70ms` stagger). | `GLIDE`, `EXPO` |
| **AI Snake Reveal** (`snake.js`) | `IntersectionObserver` / `deck:activate` | Snakes Z-push `2500ms` (`translateZ(-460*k) scale(.9) blur(7*k)`); 3 tiers drop-tilt `1700ms` (`160ms` stagger, `rotateX(-12deg)`); stats `1200ms` (`130ms` stagger). | `GLIDE`, `EXPO` |
| **Growth Timeline** (`grow.js`) | Scrubbed `--story` (`0–1`) or mobile scroll | Copy `0–0.16`, mountain `0.02–0.24`, SVG path `0.20–0.44`, hiker `0.36–0.46`, SVG curve `0.44–0.82`, 6 stage pops `0.44–0.82` (`0.065` step, scale `0.62→1`), right copy `0.80–0.90`, KPI `0.84–0.92`, stats `0.88–0.95`, ink `0.90–1.00`. | `easeInOut` (path), linear (curve) |
| **Work Filter** (`work.js`) | Click filter chip | Hide `.is-out` `.3s` scale `.97` → `hidden`; matching cards re-enter alternating L/R `1000ms` (`60ms` stagger). | `EXPO` |
| **Clients Marquee** (`clients.js`) | Auto `rAF` + drag/wheel/arrows | `46s` seamless lap; drag decay `vel *= exp(-dt*3.2)`; arrow nudge `760ms`. | Linear lap / cubic-out nudge |
| **Clients 9-Slide Reel** (`clients.js`) | `7000ms` autoplay + arrows/dots/swipe | Incoming `1300ms` (`translateY(±100%) scale(1.08)`); outgoing `620ms` (`translateY(∓16%) opacity 0`); `85ms` stagger; `680ms` lock. Autoplay pauses on hover/focus/offscreen; `<video>` lazy-loads & plays active slide. | `EXPO` (in), `SOFT` (out) |
| **Team Reveals** (`team.js`) | `IntersectionObserver` | Pair `1300ms` rise + `720ms` white flash + `900ms` clip-path wipe; 7 cards `520ms` rise + `560ms` white flash (`130ms` stagger). | `GLIDE` |
| **Contact / How / Next / Footer** (`contact.js`) | `IntersectionObserver` | Directional entrances `1200–1800ms`; How It Works connector SVG line width `0px → 479px` (`1500ms`). | `EXPO`, `GLIDE` |
| **Gesture Hints** (`hints.js`) | Scroll / viewport / `sessionStorage` | Contextual pills with `hint-nudge-*` infinite bob; `.hint--up` toggles based on downward scroll > `1.2×innerHeight`. | `cubic-bezier(.45,0,.55,1)` |

---

## 5. Complete Asset List (Saved Under `public/assets/`)

Total saved: **141 files** (`119` images, `18` videos, `4` fonts — `18.38 MB`).

### 5.1 Images Under `assets/img/` (119 files)

**Root / Meta / Brand / Shared Ink (`21` files)**
- `assets/img/apple-touch-icon.png` — 180×180 Apple touch icon
- `assets/img/icon-32.png` — 32×32 PNG favicon
- `assets/img/og-cover.jpg` — 1200×630 Open Graph preview image
- `assets/img/logo-mark.webp` — Footer brand mark (220×215)
- `assets/img/arc-left.webp` — Hero backdrop left arc
- `assets/img/plant-left.webp` — Hero left foreground frond
- `assets/img/plant-right.webp` — Hero right foreground frond
- `assets/img/team.webp` / `assets/img/team.png` — Hero `<picture>` team cutout (1536×1024)
- `assets/img/grow-together.webp` — Hero SVG masked handwriting (`data-mask="pen-grow"`, 354×180)
- `assets/img/ideas-growth.webp` — Hero SVG masked handwriting (`data-mask="pen-quote"`, 170×218)
- `assets/img/founder.jpg` — About founder portrait (682×650)
- `assets/img/group-band.jpg` — CSS background for `.group` band
- `assets/img/signature.webp` — About founder signature (234×114)
- `assets/img/ink-impact.webp` — About `"Ideas Create Impact"` ink (180×162)
- `assets/img/ink-grow-together.webp` — Services closing row ink (184×100)
- `assets/img/ink-snake.webp` — AI Snake section ink (270×216)
- `assets/img/ink-force.webp` — Growth System corner ink (230×176)
- `assets/img/ink-industries.webp` — Work section ink (316×174)

**Group Company Logos (`assets/img/logos/`, `6` files)**
- `assets/img/logos/san-media-solution.webp` / `.png` — Venture card 1 logo (1254×1254)
- `assets/img/logos/san-music-academy.webp` / `.png` — Venture card 2 logo (1080×1080)
- `assets/img/logos/san-construction-interiors.jpg` — Venture card 3 logo (1600×1600)
- `assets/img/logos/gws-snake-marketing.png` — Venture card 4 logo (1254×1254)

**Services (`assets/img/services/`, `13` files)**
- `assets/img/services/team.jpg` — Slide 1 main hero team photo (691×555)
- `assets/img/services/side.jpg` — Slide 1 right edge crop (196×525)
- `assets/img/services/s01.jpg` – `assets/img/services/s11.jpg` — 11 service card thumbnails (116×132 each):
  - `s01.jpg` Social Media Marketing · `s02.jpg` Performance Marketing · `s03.jpg` Branding & Design · `s04.jpg` Video Production · `s05.jpg` Website Development · `s06.jpg` App Development · `s07.jpg` App & Product · `s08.jpg` Photoshoot & Production · `s09.jpg` Event Management · `s10.jpg` Social Media Handling · `s11.jpg` Business Growth Strategy

**AI Snake Marketing (`assets/img/snake/`, `4` files)**
- `assets/img/snake/glow-tr.jpg` — Top-right ambient green glow (436×185)
- `assets/img/snake/glow-br.jpg` — Bottom-right ambient green glow (156×260)
- `assets/img/snake/rock.jpg` — Bottom rock texture (470×424)
- `assets/img/snake/snakes.jpg` — 3 snakes centerpiece illustration (820×365)

**Growth System (`assets/img/growth/`, `5` files)**
- `assets/img/growth/glow-tr.jpg` — Top-right ambient glow (184×200)
- `assets/img/growth/swoosh.webp` — Vertical side swoosh (92×482)
- `assets/img/growth/mountain.jpg` — Summit mountain illustration (1020×379)
- `assets/img/growth/path.webp` — Winding summit trail overlay
- `assets/img/growth/person.webp` — Hiker silhouette (86×158)

**Our Work (`assets/img/work/`, `13` files)**
- `assets/img/work/band.jpg` — CSS background for dark `.work__impact` band
- `assets/img/work/c01.jpg` – `assets/img/work/c12.jpg` — 12 industry card photos (258×195 each):
  - `c01` Healthcare · `c02` Education · `c03` Real Estate · `c04` Retail & E-commerce · `c05` Fashion & Lifestyle · `c06` Food & Beverage · `c07` Beauty & Wellness · `c08` Hospitality · `c09` Events · `c10` Technology · `c11` Professional Services · `c12` Personal Brands

**Our Clients Hero & Marquee (`assets/img/clients/`, `17` files)**
- `assets/img/clients/backdrop.jpg` — Clients hero background texture (660×487)
- `assets/img/clients/glass.webp` — Clients hero 3D glass stone visual (976×487)
- 15 Client logo tiles (`assets/img/clients/logos/*-480.webp`):
  - `2fold-480.webp`, `browhaus-480.webp`, `dr-shrmei-480.webp`, `feathers-480.webp`, `footers-paw-480.webp`, `inanya-480.webp`, `mode-clothing-480.webp`, `radiance-480.webp`, `rhythm-academy-480.webp`, `rk-pets-480.webp`, `san-interiors-480.webp`, `san-media-480.webp`, `san-music-480.webp`, `shukala-480.webp`, `viya-480.webp`

**Portfolio Posters & Graphic Design (`assets/img/portfolio/` `18` files + `assets/img/projects/` `3` files)**
- Slide 01 (Model Shoot): `ig-DXRsTwoFakd.jpg`, `ig-DXTn4CRglbj.jpg`, `ig-DLr43YaCEPw.jpg`
- Slide 02 (Speaking Head): `shrmei-testimonial.jpg`, `nivas-microblading.jpg`, `browhaus-brows.jpg`
- Slide 03 (Trending Cuts): `browhaus-before-after.jpg`, `ig-DdGwqyoqpoh.jpg`
- Slide 04 (Voiceover): `nivas-pigmentation.jpg`
- Slide 05 (Concept Reels): `ig-DBfw1yVsoEs.jpg`, `ig-DBaP3L5ul4O.jpg`
- Slide 06 (Food Reels): `ig-C_fzPtYyYDU.jpg`, `ig-C_a-RCSMwWP.jpg`, `ig-C9fhLhjSI7n.jpg`
- Slide 07 (Product Reels): `shukala-blouse-1.jpg`, `shukala-blouse-2.jpg`, `ig-DJJrhGJvoZd.jpg`
- Slide 08 (Course Edits): `browhaus-course.jpg`
- Slide 09 (Graphic Design posters, 288×360): `assets/img/projects/2fold/01-s.jpg`, `assets/img/projects/feathers/02-s.jpg`, `assets/img/projects/magna/01-s.jpg`

**Team (`assets/img/team/`, `13` files)**
- `assets/img/team/pair.webp` — Founder & MD dual portrait (753×715)
- `assets/img/team/signature-ink.webp` — Founder signature ink (244×106)
- `assets/img/team/palm-founder.webp` — Palm accent beside founder (213×412)
- `assets/img/team/palm-crew-left.webp` — Left palm framing team grid (90×763)
- `assets/img/team/palm-crew-right.webp` — Right palm framing team grid (85×763)
- `assets/img/team/more-than-a-team.webp` — Crew ink badge (283×150)
- `assets/img/team/members/` (`7` portraits): `bharath.jpg` (1140×1380), `guru-gopalakrishnan.jpg` (1254×1254), `karnan.jpg` (1024×1536), `madhumitha.jpg` (1106×1422), `priya.jpg` (1086×1448), `baniel-sumit.jpg` (1086×1448), `yokeshwaran.jpg` (1101×1429)

**Contact, Office Space & Final CTA (`assets/img/contact/`, `8` files)**
- `assets/img/contact/office-space.jpg` — Office Space wide photo (1480×740)
- `assets/img/contact/office-space-900.jpg` — Responsive `srcset` `900w` variant
- `assets/img/contact/same-bigger.webp` — Office Space ink (170×126)
- `assets/img/contact/orb.webp` — Contact section green 3D orb (265×640)
- `assets/img/contact/orb-soft.webp` — Soft mobile/layered orb variant (`.touch__orb--soft`, 265×476)
- `assets/img/contact/ideas-people-growth.webp` — Contact ink (188×158)
- `assets/img/contact/same-bigger-lime.webp` — Get In Touch lime ink (108×90)
- `assets/img/contact/office.jpg` — Final CTA night studio photo (544×367)

### 5.2 Videos Under `assets/video/portfolio/` (18 files)
- Slide 01: `ig-DXRsTwoFakd-frame.mp4`, `ig-DXTn4CRglbj-frame.mp4`, `ig-DLr43YaCEPw-frame.mp4`
- Slide 02: `shrmei-testimonial-frame.mp4`, `nivas-microblading-frame.mp4`, `browhaus-brows-frame.mp4`
- Slide 03: `browhaus-before-after-frame.mp4`, `ig-DdGwqyoqpoh-frame.mp4`
- Slide 04: `nivas-pigmentation-frame.mp4`
- Slide 05: `ig-DBfw1yVsoEs-frame.mp4`, `ig-DBaP3L5ul4O-frame.mp4`
- Slide 06: `ig-C_fzPtYyYDU-frame.mp4`, `ig-C_a-RCSMwWP-frame.mp4`, `ig-C9fhLhjSI7n-frame.mp4`
- Slide 07: `shukala-blouse-1-frame.mp4`, `shukala-blouse-2-frame.mp4`, `ig-DJJrhGJvoZd-frame.mp4`
- Slide 08: `browhaus-course-frame.mp4`

### 5.3 Self-Hosted Fonts Under `assets/fonts/` (4 files)
- `assets/fonts/inter-var.woff2`
- `assets/fonts/anton-san.woff2`
- `assets/fonts/playfair-var.woff2`
- `assets/fonts/instrument-serif-italic.woff2`
