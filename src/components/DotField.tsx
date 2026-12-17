import { useEffect, useRef, useState } from 'react';

/* The hero's ground: the blog covers' grid of faint dots across the whole hero (CSS, one repeated
   gradient, step 18px), and a few of its dots lit in violet or white that fade in and out on their own
   time once the page opens, like LEDs on a panel powering up, then stay on (nothing blinks for good,
   WCAG 2.2.2). The lit dots are placed on the grid's own cells, worked out from the
   element's size, and drawn from a fixed seed so the page looks the same on every load.
   Reduced motion: the lit dots stand from the start. */

const STEP = 18;        // grid step, as on the blog covers
const LIT = 0.009;      // share of the cells lit at one time or another (about 40 at 1440x900)

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
}

type Led = { x: number; y: number; o: number; d: number; white: boolean };

export function DotField() {
  const el = useRef<HTMLDivElement>(null);
  const [leds, setLeds] = useState<Led[]>([]);

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const place = () => {
      const cols = Math.floor(node.clientWidth / STEP), rows = Math.floor(node.clientHeight / STEP);
      const r = seeded(7);
      const n = Math.round(cols * rows * LIT);
      const out: Led[] = [];
      for (let k = 0; k < n; k++) {
        // a little more often on the right, where nothing is written
        const u = r();
        const col = Math.floor((u < 0.6 ? 0.45 + r() * 0.55 : r()) * cols);
        out.push({
          x: col * STEP + STEP / 2, y: Math.floor(r() * rows) * STEP + STEP / 2,
          o: 0.35 + r() * 0.65, d: 0.4 + r() * 3, white: r() < 0.12, // brightness, and when it lights (s)
        });
      }
      setLeds(out);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="dot-field" ref={el} aria-hidden="true">
      {leds.map((l, i) => (
        <i key={i} className={l.white ? 'is-white' : undefined}
          style={{ left: l.x, top: l.y, '--o': l.o.toFixed(2), '--d': `${l.d.toFixed(2)}s` } as React.CSSProperties} />
      ))}
    </div>
  );
}
