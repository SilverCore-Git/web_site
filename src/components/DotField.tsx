import { useEffect, useRef, useState } from 'react';

/* The hero's ground: the blog covers' grid of faint dots across the whole hero (CSS, one repeated
   gradient, step 18px), and a few of its dots lit in violet or white that fade in and out on their own
   time, like LEDs on a panel.

   Reading comes first: every block of text in the hero marked [data-calm] sits on flat ground. The
   grid is cut away, cell by cell, under each of them (one mask layer per box, snapped outwards to the
   grid with one cell of margin), so no dot ever passes between letters, and no LED is lit there.
   [data-calm="lines"] cuts one box per line of text (the headline, the lead), so the dots run up to
   the end of a short line; any other value cuts the element's whole box.

   Positions are read without transforms (offsetTop/offsetLeft up to the hero, line boxes relative to
   their own element), so the kit's entrance, which slides the blocks in, does not shift the cut-outs.
   The lit dots are drawn from a fixed seed so the page looks the same on every load.
   Reduced motion: the lit dots stand, half bright. */

const STEP = 18;        // grid step, as on the blog covers
const LIT = 0.009;      // share of the cells lit at one time or another (about 40 at 1440x900)

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
}

type Led = { x: number; y: number; t: number; d: number; white: boolean };
type Box = { x: number; y: number; w: number; h: number };

/** the element's untransformed offset from `root` (an offsetParent somewhere above it) */
function offsetIn(el: HTMLElement, root: HTMLElement) {
  let x = 0, y = 0, n: HTMLElement | null = el;
  while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
  return { x, y };
}

/** the boxes to keep calm, in the field's coordinates, snapped outwards to whole grid cells plus one */
function calmBoxes(field: HTMLElement): Box[] {
  const hero = field.parentElement as HTMLElement | null;
  if (!hero) return [];
  const out: Box[] = [];
  hero.querySelectorAll<HTMLElement>('[data-calm]').forEach((el) => {
    if (!el.offsetParent) return; // hidden
    const o = offsetIn(el, hero);
    let rects: Box[] = [{ x: 0, y: 0, w: el.offsetWidth, h: el.offsetHeight }];
    if (el.dataset.calm === 'lines') {
      const r = document.createRange();
      r.selectNodeContents(el);
      const base = el.getBoundingClientRect();
      rects = Array.from(r.getClientRects()).filter((b) => b.width > 1)
        .map((b) => ({ x: b.left - base.left, y: b.top - base.top, w: b.width, h: b.height }));
    }
    for (const b of rects) {
      const x0 = Math.floor((o.x + b.x) / STEP) - 1, y0 = Math.floor((o.y + b.y) / STEP) - 1;
      const x1 = Math.ceil((o.x + b.x + b.w) / STEP) + 1, y1 = Math.ceil((o.y + b.y + b.h) / STEP) + 1;
      out.push({ x: x0 * STEP, y: y0 * STEP, w: (x1 - x0) * STEP, h: (y1 - y0) * STEP });
    }
  });
  return out;
}

const SOLID = 'linear-gradient(#000 0 0)';
const FADE = 'linear-gradient(to bottom, #000 72%, transparent 96%)';

/** the grid's mask: the fade towards the foot, minus every calm box */
function applyMask(grid: HTMLElement, boxes: Box[]) {
  const s = grid.style as CSSStyleDeclaration & Record<string, string>;
  const layers = [FADE, ...boxes.map(() => SOLID)];
  const set = (prop: string, v: string) => { s.setProperty(prop, v); s.setProperty(`-webkit-${prop}`, v); };
  set('mask-image', layers.join(', '));
  set('mask-size', ['100% 100%', ...boxes.map((b) => `${b.w}px ${b.h}px`)].join(', '));
  set('mask-position', ['0 0', ...boxes.map((b) => `${b.x}px ${b.y}px`)].join(', '));
  set('mask-repeat', 'no-repeat');
  // composited from the last layer up: the boxes add up, then the fade keeps only what lies outside them
  s.setProperty('mask-composite', ['subtract', ...boxes.map(() => 'add')].join(', '));
  s.setProperty('-webkit-mask-composite', ['source-out', ...boxes.map(() => 'source-over')].join(', '));
}

export function DotField() {
  const el = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [leds, setLeds] = useState<Led[]>([]);

  useEffect(() => {
    const node = el.current;
    if (!node || !grid.current) return;
    const place = () => {
      const boxes = calmBoxes(node);
      if (grid.current) applyMask(grid.current, boxes);
      const inCalm = (x: number, y: number) => boxes.some((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h);
      const cols = Math.floor(node.clientWidth / STEP), rows = Math.floor(node.clientHeight / STEP);
      const r = seeded(7);
      const n = Math.round(cols * rows * LIT);
      const out: Led[] = [];
      for (let k = 0; k < n; k++) {
        // a little more often on the right, where nothing is written
        const u = r();
        const col = Math.floor((u < 0.6 ? 0.45 + r() * 0.55 : r()) * cols);
        const led = {
          x: col * STEP + STEP / 2, y: Math.floor(r() * rows) * STEP + STEP / 2,
          t: 4 + r() * 7, d: -r() * 11, white: r() < 0.12,
        };
        // the last 28% of the height is faded out: no LED there either
        if (!inCalm(led.x, led.y) && led.y < node.clientHeight * 0.72) out.push(led);
      }
      setLeds(out);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(node);
    node.parentElement?.querySelectorAll('[data-calm]').forEach((c) => ro.observe(c));
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="dot-field" ref={el} aria-hidden="true">
      <div className="dot-field__grid" ref={grid} />
      {leds.map((l, i) => (
        <i key={i} className={l.white ? 'is-white' : undefined}
          style={{ left: l.x, top: l.y, '--t': `${l.t.toFixed(2)}s`, '--d': `${l.d.toFixed(2)}s` } as React.CSSProperties} />
      ))}
    </div>
  );
}
