// Page transitions. Internal links stay full page loads (the kit in public/assets/kit reads the DOM once
// when it starts, see kit.ts), so instead of a blank cut the page leaves and the next one arrives:
//   leave: the blocks on screen fade up and out one after the other, then the header and footer go;
//   enter: the header comes back piece by piece, the home hero's title word by word and then its
//   parts, the other blocks on screen one after the other, and the rest as it comes on screen.
// The home hero (.hero[data-intro]) enters here rather than through the kit's motion.js: that script
// loads after React and usually misses its 700ms mark, and then shows the whole hero at once.
// Reduced motion: no travel.

// the blocks that move, outermost first: a card moves as one, its title and text with it
const BLOCK = ':is(h1, h2, h3, p, ul:not(.post-rows, .post-next ul), ol, form, .btn-row, .card, .panel, .hero__window, .service-shot, .service-row__head, .faq__item, .post-lead, .post-rows > li, .post-next li, .post-cover, .section-head, .prose > *, .statement__type)';
const MAX = 14;
const EASE_OUT = 'cubic-bezier(.2, .7, .2, 1)';
const EASE_IN = 'cubic-bezier(.4, 0, .7, .2)';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const html = () => document.documentElement;

/** the blocks of <main> that are on screen now, in reading order */
function onScreen(skip?: string): HTMLElement[] {
  const vh = innerHeight;
  const all = [...document.querySelectorAll<HTMLElement>(`main ${BLOCK}`)];
  const picked = all.filter((el) => {
    if (el.parentElement?.closest(BLOCK)) return false;            // inside a block that moves already
    if (skip && el.closest(skip)) return false;
    const r = el.getBoundingClientRect();
    return r.height > 0 && r.bottom > 0 && r.top < vh;
  });
  return picked
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .sort((a, b) => (Math.abs(a.r.top - b.r.top) < 8 ? a.r.left - b.r.left : a.r.top - b.r.top))
    .slice(0, MAX)
    .map((x) => x.el);
}

const chrome = () => [...document.querySelectorAll<HTMLElement>('header.nav, footer.footer')];

let leaving = false;
let exits: Animation[] = [];
let entered = false;

function leave(url: string) {
  if (leaving) return;
  leaving = true;
  html().classList.add('is-leaving');
  const blocks = onScreen();
  const step = Math.min(45, 360 / Math.max(blocks.length, 1));
  const anims = blocks.map((el, i) =>
    el.animate(
      [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-14px)' }],
      { duration: 260, delay: i * step, easing: EASE_IN, fill: 'forwards' },
    ),
  );
  const t = blocks.length ? (blocks.length - 1) * step + 160 : 0;
  for (const el of chrome()) {
    anims.push(el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, delay: t, easing: 'ease-in', fill: 'forwards' }));
  }
  exits = anims;
  const go = () => { location.href = url; };
  Promise.all(anims.map((a) => a.finished)).then(go, go);
  setTimeout(go, 1200); // whatever stalls, the visitor still gets the page
}

// Until the site's fonts are in, every entrance waits at its first frame (hidden). Started in the
// fallback face, the text would swap to Funnel half way or just after and change size at once.
let held: Animation[] | null = null;
const FONTS = ['600 1em "Funnel Display Variable"', '400 1em "Funnel Sans Variable"', '500 1em "Funnel Sans Variable"'];

function play(el: Element, frames: Keyframe[], opts: KeyframeAnimationOptions) {
  const a = el.animate(frames, opts);
  if (held) { a.pause(); held.push(a); }
  return a;
}

function holdForFonts() {
  held = [];
  const release = () => {
    if (!held) return;
    const go = held;
    held = null;
    requestAnimationFrame(() => go.forEach((a) => a.play())); // one frame for the new face to be laid out
  };
  const fonts = document.fonts;
  if (!fonts?.load) { release(); return; }
  Promise.all(FONTS.map((f) => fonts.load(f))).then(release, release);
  setTimeout(release, 1200); // a slow network: go anyway
}

/** one block rising into place, after `delay` ms */
function rise(el: HTMLElement, delay: number) {
  return play(
    el,
    [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
    { duration: 760, delay, easing: EASE_OUT, fill: 'backwards' },
  );
}

// the blocks below the fold wait hidden and rise one after the other as they come on screen
const WAIT = 'rv-wait';
let watcher: IntersectionObserver | null = null;

function revealAll() {
  watcher?.disconnect();
  watcher = null;
  document.querySelectorAll<HTMLElement>(`.${WAIT}`).forEach((el) => el.classList.remove(WAIT));
}

function watchBelow(shown: Set<HTMLElement>) {
  if (!('IntersectionObserver' in window)) return;
  const all = [...document.querySelectorAll<HTMLElement>(`main ${BLOCK}, footer.footer ${BLOCK}`)].filter(
    (el) => !shown.has(el) && !el.parentElement?.closest(BLOCK) && !el.closest('.hero[data-intro]'),
  );
  if (!all.length) return;
  watcher = new IntersectionObserver((entries) => {
    const come = entries
      .filter((e) => e.isIntersecting)
      .map((e) => e.target as HTMLElement)
      .sort((a, b) => {
        const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        return Math.abs(ra.top - rb.top) < 8 ? ra.left - rb.left : ra.top - rb.top;
      });
    come.forEach((el, i) => {
      watcher?.unobserve(el);
      el.classList.remove(WAIT);
      rise(el, Math.min(i, 8) * 90);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  for (const el of all) {
    // already above the viewport (a reload halfway down the page): leave it as it is
    if (el.getBoundingClientRect().bottom <= 0) continue;
    el.classList.add(WAIT);
    watcher.observe(el);
  }
  addEventListener('beforeprint', revealAll);
}

/** the hero's entrance; returns when (ms) the blocks after it may start */
function heroIn(hero: HTMLElement): number {
  const h1 = hero.querySelector<HTMLElement>('h1');
  let t = 160;
  if (h1) {
    // each word in its own mask for the length of the entrance; the h1 gets its own nodes back after
    const own = [...h1.childNodes];
    const label = h1.getAttribute('aria-label');
    if (!label) h1.setAttribute('aria-label', h1.textContent!.replace(/\s+/g, ' ').trim());
    const words: HTMLElement[] = [];
    const parts = h1.textContent!.split(/(\s+)/).filter(Boolean).map((part) => {
      if (/^\s+$/.test(part)) return document.createTextNode(part);
      const w = document.createElement('span'), i = document.createElement('span');
      w.className = 'in-w'; i.className = 'in-w__in'; i.textContent = part;
      w.setAttribute('aria-hidden', 'true');
      w.append(i); words.push(i);
      return w;
    });
    h1.replaceChildren(...parts);
    const anims = words.map((w, k) =>
      play(w,
        [{ transform: 'translateY(calc(100% + .2em))', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 900, delay: t + k * 75, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' },
      ),
    );
    const restore = () => {
      h1.replaceChildren(...own);
      if (!label) h1.removeAttribute('aria-label');
    };
    Promise.all(anims.map((a) => a.finished)).then(restore, restore);
    t += (words.length - 1) * 75 + 380; // the lead starts as the last words are half way up
  }
  // the parts under the title, one by one: each button of the row, each fact of the list
  const parts = [...hero.querySelectorAll<HTMLElement>('.hero__lead, .btn-row > *, .hero__facts > *')];
  parts.forEach((el, i) => rise(el, t + i * 110));
  return t + parts.length * 110;
}

export function enter() {
  if (entered || reduced()) return; // StrictMode runs effects twice in development
  entered = true;
  holdForFonts();

  // the header, piece by piece: the logo, each word of the menu, then the actions
  const bar = document.querySelector<HTMLElement>('header.nav');
  if (bar) {
    const pieces = [...bar.querySelectorAll<HTMLElement>('.nav__logo, .nav__links > .nav__item > .nav__link, .nav__actions > *, .nav__toggle')]
      .filter((el) => el.offsetParent !== null);
    play(bar, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out', fill: 'backwards' });
    pieces.forEach((el, i) => {
      play(el,
        [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }],
        { duration: 520, delay: 80 + i * 60, easing: EASE_OUT, fill: 'backwards' },
      );
    });
  }

  // the hero's ground of dots lights up slowly behind the words
  const dots = document.querySelector<HTMLElement>('.dot-field');
  if (dots) {
    const to = getComputedStyle(dots).opacity;
    play(dots, [{ opacity: 0 }, { opacity: to }], { duration: 1600, delay: 200, easing: 'ease-out', fill: 'backwards' });
  }

  // the home hero: its title word by word, then its lead, each button and each fact
  const hero = document.querySelector<HTMLElement>('.hero[data-intro]');
  const after = hero ? heroIn(hero) : 260;

  // the other blocks on screen rise one after the other
  const first = onScreen('.hero[data-intro]');
  first.forEach((el, i) => rise(el, after + i * 90));

  // everything further down waits for its turn
  watchBelow(new Set(first));
}

function onClick(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a || a.target && a.target !== '_self' || a.hasAttribute('download')) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return;
  // a jump inside the page (#engagements on the home page, the skip link) scrolls as before
  if (url.pathname === location.pathname && url.search === location.search && (url.hash || a.getAttribute('href') === '#')) return;
  if (url.href === location.href) return;
  e.preventDefault();
  if (reduced()) { location.href = url.href; return; }
  leave(url.href);
}

export function startTransitions() {
  const w = window as unknown as { __transitions?: boolean };
  if (w.__transitions) return; // StrictMode runs effects twice in development
  w.__transitions = true;
  document.addEventListener('click', onClick);
  // back/forward restores the page from the cache as it was left: show it again
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false;
    html().classList.remove('is-leaving');
    exits.forEach((an) => an.cancel()); // only ours: the kit's own animations keep running
    exits = [];
  });
}
