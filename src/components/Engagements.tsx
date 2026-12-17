import { useEffect, useRef, useState } from 'react';
import { STATUS_URL } from '@/src/constants';
import { Arrow } from '@/src/components/ui';

/* ENGAGEMENTS as a charter that the scroll walks through (the skill's pinned-chapters, adapted to
   seven rules): on a computer screen tall enough (1024px wide, 640px tall), the section is HOLD + 1 screens tall, its
   .wrap sticks to the top, and each slice of the scroll opens the next rule while the picture on the
   right changes to that rule's drawn schematic. A click or the arrow keys scroll to a rule, so the
   scrollbar and the open rule always agree. On a phone, a tablet, a short screen or under reduced motion nothing is
   pinned: a click opens a rule and its picture shows under it.

   Each schematic is inline SVG animated in CSS (index.css, "sk-"). Every element's resting style is
   its finished state and the keyframes start from the earlier state, so the animation plays when its
   rule opens and reduced motion simply shows the end. */

const HOLD = 3; // screens of scroll the section holds for: seven rules, about 0.43 of a screen each

const LOGO = '/assets/logo/scoreV2/silvercore_logo.svg';
const LOCK = 'M-6 -1h12v9h-12zM-4 -1v-3a4 4 0 0 1 8 0v3';

/** a labelled box: the schematics' one node */
function Node({ x, y, w, h = 44, label, tone, icon }: {
  x: number; y: number; w: number; h?: number; label: string; tone?: 'acc' | 'off'; icon?: boolean;
}) {
  return (
    <g className={`sk-node${tone ? ` sk-node--${tone}` : ''}`}>
      <rect x={x} y={y} width={w} height={h} rx="12" />
      {icon && <image href={LOGO} x={x + 14} y={y + h / 2 - 10} width="20" height="20" />}
      <text x={icon ? x + 42 : x + w / 2} y={y + h / 2 + 5} textAnchor={icon ? 'start' : 'middle'}>{label}</text>
    </g>
  );
}

/* 01: the words leave your device, are locked on the way, and reach our servers as blocks we cannot read */
function SkEncrypt() {
  return (
    <svg className="eng-sk" viewBox="0 0 520 340" role="img" aria-label="Le texte est chiffré sur votre appareil avant d’arriver sur nos serveurs, où il n’est qu’une suite de blocs illisibles.">
      <g className="sk-node"><rect x="28" y="86" width="136" height="168" rx="16" /></g>
      <line className="sk-hair" x1="28" y1="112" x2="164" y2="112" />
      {[[48, 136, 92], [48, 154, 74], [48, 172, 88], [48, 190, 58]].map(([x, y, w]) => (
        <rect key={y} className="sk-text" x={x} y={y} width={w} height="7" rx="3.5" />
      ))}
      <text className="sk-label" x="96" y="282" textAnchor="middle">Votre appareil</text>

      <line className="sk-wire" x1="164" y1="170" x2="232" y2="170" />
      <line className="sk-wire" x1="288" y1="170" x2="364" y2="170" />

      <g className="sk-plain">{[0, 7, 14].map((d) => <rect key={d} className="sk-text" x="172" y={160 + d} width="34" height="4" rx="2" />)}</g>
      <g className="sk-cipher">{[0, 10, 20, 30].map((d) => <rect key={d} className="sk-acc-fill" x={294 + d} y="166" width="7" height="7" rx="1.5" />)}</g>

      <g transform="translate(260 170)"><g className="sk-lock">
        <circle className="sk-acc-fill" r="28" />
        <path className="sk-on-acc" d={LOCK} transform="translate(0 -1)" />
      </g></g>
      <text className="sk-label" x="260" y="226" textAnchor="middle">Chiffré</text>

      {[100, 150, 200].map((y, i) => (
        <g key={y}>
          <g className="sk-node"><rect x="364" y={y} width="128" height="40" rx="10" /></g>
          <circle className="sk-led" cx="382" cy={y + 20} r="3.5" />
          <g className="sk-stored" style={{ '--d': `${1.85 + i * 0.12}s` } as React.CSSProperties}>
            {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} className="sk-acc-fill" x={398 + k * 13} y={y + 16} width="8" height="8" rx="1.5" />)}
          </g>
        </g>
      ))}
      <text className="sk-label" x="428" y="282" textAnchor="middle">Nos serveurs : illisible</text>
    </svg>
  );
}

/* 02: everything flows to servers inside Europe (at European hosts); the line towards a foreign cloud stops at the border */
function SkFrance() {
  const rows = [['Vos contenus', 92], ['Vos comptes', 152], ['Site et blog', 212]] as const;
  return (
    <svg className="eng-sk" viewBox="0 0 520 340" role="img" aria-label="Vos contenus, vos comptes et le site arrivent sur nos serveurs en Europe. La liaison vers un cloud américain ou chinois s’arrête à la frontière.">
      <rect className="sk-border" x="20" y="40" width="318" height="262" rx="24" />
      <text className="sk-tag" x="42" y="70">Europe</text>
      {rows.map(([label, y], i) => (
        <g key={label}>
          <line className="sk-wire" x1="160" y1={y + 18} x2="226" y2="170" />
          <circle className="sk-dot" cx="160" cy={y + 18} r="4" style={{ '--dx': '66px', '--dy': `${170 - (y + 18)}px`, '--d': `${0.5 + i * 0.25}s` } as React.CSSProperties} />
          <Node x={40} y={y} w={120} h={36} label={label} />
        </g>
      ))}
      <g className="sk-node sk-node--acc"><rect x="226" y="122" width="84" height="96" rx="14" /></g>
      {[142, 166, 190].map((y) => <rect key={y} className="sk-unit" x="240" y={y} width="56" height="12" rx="3" />)}
      <text className="sk-label" x="268" y="242" textAnchor="middle">Nos serveurs</text>

      <line className="sk-wire sk-draw" pathLength={1} x1="310" y1="170" x2="336" y2="170" />
      <g transform="translate(338 170)"><g className="sk-cross"><circle r="13" /><path d="M-4.5 -4.5l9 9M4.5 -4.5l-9 9" /></g></g>

      <g className="sk-off">
        <path d="M400 196h76a24 24 0 0 0 2-48a32 32 0 0 0-60-10a22 22 0 0 0-18 58z" />
        <text className="sk-label" x="440" y="226" textAnchor="middle">Cloud américain</text>
        <text className="sk-label" x="440" y="244" textAnchor="middle">ou chinois</text>
      </g>
    </svg>
  );
}

/* 03: the money comes from subscribers and pays for the servers; nothing goes to advertisers */
function SkFunding() {
  return (
    <svg className="eng-sk" viewBox="0 0 520 340" role="img" aria-label="L’argent vient des abonnés et finance nos serveurs. Rien ne part vers des annonceurs.">
      <line className="sk-wire" x1="156" y1="110" x2="380" y2="110" />
      {[0, 1, 2].map((i) => (
        <g key={i} className="sk-coin" style={{ '--d': `${0.3 + i * 0.55}s` } as React.CSSProperties}>
          <circle className="sk-acc-fill" cx="156" cy="110" r="10" />
          <text className="sk-on-acc-t" x="156" y="114" textAnchor="middle">€</text>
        </g>
      ))}
      <Node x={16} y={88} w={140} label="Vos abonnements" tone="acc" />
      <Node x={192} y={88} w={136} label="Silvercore" icon />
      <Node x={380} y={88} w={120} label="Nos serveurs" />

      <line className="sk-wire sk-wire--off" x1="260" y1="132" x2="260" y2="186" />
      <g transform="translate(260 196)" style={{ '--d': '.9s' } as React.CSSProperties}><g className="sk-cross"><circle r="13" /><path d="M-4.5 -4.5l9 9M4.5 -4.5l-9 9" /></g></g>
      <line className="sk-wire sk-wire--off" x1="260" y1="209" x2="260" y2="240" />
      <g className="sk-off"><Node x={190} y={240} w={140} label="Annonceurs" tone="off" /></g>
      <text className="sk-label sk-late" x="282" y="200" style={{ '--d': '1.05s' } as React.CSSProperties}>jamais</text>
    </svg>
  );
}

/* 04: your rights, then a request that goes from received to answered within the month */
function SkRights() {
  const chips: [string, number, number][] = [['Accès', 35, 54], ['Rectification', 97, 100], ['Effacement', 205, 88], ['Portabilité', 301, 92], ['Opposition', 401, 86]];
  const steps: [string, number][] = [['Demande', 70], ['Traitement', 260], ['Réponse', 450]];
  return (
    <svg className="eng-sk" viewBox="0 0 520 340" role="img" aria-label="Vos droits : accès, rectification, effacement, portabilité, opposition. Une demande est reçue, traitée, puis reçoit sa réponse en moins d’un mois.">
      {chips.map(([label, x, w], i) => (
        <g key={label} className="sk-chip" style={{ '--d': `${0.1 + i * 0.1}s` } as React.CSSProperties}>
          <rect x={x} y="58" width={w} height="30" rx="15" />
          <text x={x + w / 2} y="78" textAnchor="middle">{label}</text>
        </g>
      ))}
      <path className="sk-brace" d="M70 166v-8h380v8" />
      <text className="sk-tag" x="260" y="148" textAnchor="middle">sous 1 mois</text>
      <line className="sk-track" x1="70" y1="196" x2="450" y2="196" />
      <line className="sk-fill" x1="70" y1="196" x2="450" y2="196" />
      {steps.map(([label, x], i) => (
        <g key={label}>
          <g transform={`translate(${x} 196)`}>
            <g className="sk-step" style={{ '--d': `${0.75 + i * 0.7}s` } as React.CSSProperties}>
              <circle r="15" />
              <path d="M-5.5 0.5l3.8 3.8 7.2-7.6" />
            </g>
          </g>
          <text className="sk-label" x={x} y="240" textAnchor="middle">{label}</text>
        </g>
      ))}
    </svg>
  );
}

/* 05: of everything that could be asked, only what the service needs gets through and is kept */
function SkMinimum() {
  const dots: [number, number, boolean][] = [
    [96, 64, false], [138, 92, false], [182, 58, true], [226, 96, false], [270, 66, false], [312, 94, true],
    [356, 60, false], [400, 90, false], [118, 118, false], [204, 124, false], [292, 122, false], [378, 120, true],
    [160, 140, false], [430, 132, false],
  ];
  const keep = [[182, 58], [312, 94], [378, 120]];
  const slots = [218, 260, 302];
  return (
    <svg className="eng-sk" viewBox="0 0 520 340" role="img" aria-label="De tout ce qui pourrait être demandé, seul ce qui sert au service passe le filtre et est gardé.">
      <text className="sk-label" x="260" y="34" textAnchor="middle">Tout ce qu’on pourrait vous demander</text>
      <g className="sk-node sk-node--acc"><rect x="180" y="226" width="160" height="72" rx="14" /></g>
      {dots.map(([x, y, kept], i) => {
        if (kept) {
          const k = keep.findIndex(([kx, ky]) => kx === x && ky === y);
          return <circle key={i} className="sk-keep" cx={slots[k]} cy="262" r="7"
            style={{ '--dx': `${x - slots[k]}px`, '--dy': `${y - 262}px`, '--d': `${0.5 + k * 0.18}s` } as React.CSSProperties} />;
        }
        return <circle key={i} className="sk-drop" cx={x} cy={y} r="6" style={{ '--d': `${0.2 + (i % 5) * 0.08}s` } as React.CSSProperties} />;
      })}
      <path className="sk-filter" d="M60 186H200M232 186H246M274 186H288M320 186H460" />
      <text className="sk-label" x="470" y="190">filtre</text>
      <text className="sk-label" x="260" y="322" textAnchor="middle">Ce que nous gardons, tant qu’il sert</text>
    </svg>
  );
}

/* 06: one event, published at once to the status page, the blog and Discord */
function SkPublish() {
  const outs: [string, number][] = [['Page d’état', 68], ['Blog', 170], ['Discord', 272]];
  return (
    <svg className="eng-sk" viewBox="0 0 520 340" role="img" aria-label="Une panne ou une maintenance chez Silvercore est publiée sur la page d’état, le blog et Discord.">
      <g className="sk-event">
        <rect x="24" y="90" width="152" height="34" rx="17" />
        <circle cx="44" cy="107" r="4" />
        <text x="56" y="112">Maintenance</text>
      </g>
      {outs.map(([label, y], i) => (
        <g key={label}>
          <line className="sk-wire" x1="176" y1="170" x2="356" y2={y} />
          <circle className="sk-dot" cx="176" cy="170" r="4.5" style={{ '--dx': '180px', '--dy': `${y - 170}px`, '--d': `${0.65 + i * 0.2}s` } as React.CSSProperties} />
          <g className="sk-arrive" style={{ '--d': `${1.45 + i * 0.2}s` } as React.CSSProperties}>
            <Node x={356} y={y - 22} w={140} label={label} />
          </g>
        </g>
      ))}
      <Node x={24} y={148} w={152} label="Silvercore" icon />
    </svg>
  );
}

/* 07: an encrypted line runs from you to your recipient through us; the hidden way in is stopped */
function SkNoBackdoor() {
  return (
    <svg className="eng-sk" viewBox="0 0 520 340" role="img" aria-label="Le contenu chiffré passe de vous à votre destinataire par Silvercore, qui n’a pas la clé. L’accès caché est refusé.">
      <rect className="sk-pipe" x="130" y="196" width="260" height="22" rx="11" />
      <Node x={20} y={185} w={110} label="Vous" />
      <Node x={390} y={185} w={110} label="Destinataire" />
      <g className="sk-node"><rect x="200" y="172" width="120" height="70" rx="14" /></g>
      <image href={LOGO} x="250" y="186" width="20" height="20" />
      <text className="sk-label" x="260" y="230" textAnchor="middle">aucune clé</text>
      <g className="sk-packet">
        <rect className="sk-acc-fill" x="138" y="200" width="30" height="14" rx="7" />
      </g>

      <g className="sk-off"><Node x={190} y={34} w={140} label="Accès caché" tone="off" /></g>
      <line className="sk-wire sk-wire--off sk-probe" pathLength={1} x1="260" y1="78" x2="260" y2="140" />
      <g transform="translate(260 152)" style={{ '--d': '1.3s' } as React.CSSProperties}><g className="sk-cross"><circle r="13" /><path d="M-4.5 -4.5l9 9M4.5 -4.5l-9 9" /></g></g>
      <text className="sk-label sk-late" x="282" y="157" style={{ '--d': '1.45s' } as React.CSSProperties}>refusé</text>
    </svg>
  );
}

type Rule = { title: string; body: string; practice: React.ReactNode; Sk: () => React.ReactElement };

const RULES: Rule[] = [
  {
    title: 'Chiffrer avant de stocker',
    body: 'Ce que vous nous confiez est chiffré : de bout en bout quand c’est techniquement possible, sinon dans nos bases.',
    practice: <>Avec le chiffrement de bout en bout, même nous ne pouvons pas lire vos contenus. <a href="/blog/chiffrement-de-bout-en-bout-explique">Comment ça marche</a></>,
    Sk: SkEncrypt,
  },
  {
    title: 'Garder vos données en Europe',
    body: 'Nos serveurs sont en Europe, chez des hébergeurs européens, hors des géants américains ou chinois du cloud. Vos données relèvent du droit européen.',
    practice: <>Rien de ce que vous nous confiez ne passe par un cloud américain ou chinois. <a href="/blog/pourquoi-heberger-en-france">Pourquoi nous hébergeons en Europe</a></>,
    Sk: SkFrance,
  },
  {
    title: 'Vivre de nos abonnements, pas de vos données',
    body: 'Pas de publicité ciblée, pas de pisteurs, jamais de revente. Ceux qui nous financent sont nos abonnés, pas des annonceurs.',
    practice: 'Ce site ne dépose aucun cookie et compte ses visites sans vous suivre.',
    Sk: SkFunding,
  },
  {
    title: 'Vous laisser la main sur vos données',
    body: 'Vos droits RGPD s’appliquent sans détour : accès, correction, effacement, portabilité et opposition.',
    practice: 'Une question sur vos données ? Écrivez à support@silvercore.fr ou passez sur notre Discord.',
    Sk: SkRights,
  },
  {
    title: 'Garder le strict nécessaire',
    body: 'Nous demandons seulement ce qu’il faut pour fonctionner, et nous effaçons ce qui ne sert plus.',
    practice: 'Les données techniques (adresse IP, navigateur) servent à bloquer les attaques, rien d’autre.',
    Sk: SkMinimum,
  },
  {
    title: 'Dire ce qui se passe',
    body: 'Pannes, maintenances, choix techniques : nous les publions plutôt que de les taire.',
    practice: <>La <a href={STATUS_URL}>page d’état</a> suit en direct nos serveurs, nos API et nos bases (<a href="/blog/transparence-totale-status-page">pourquoi nous l’avons ouverte</a>).</>,
    Sk: SkPublish,
  },
  {
    title: 'Refuser les portes dérobées',
    body: 'Un accès caché, même prévu pour les autorités, est une faille pour tout le monde. Nous n’en construirons pas.',
    practice: <>Nous l’avons dit publiquement face au projet européen <a href="/blog/chat-control-danger-silvercore">Chat Control</a>.</>,
    Sk: SkNoBackdoor,
  },
];

const N = RULES.length;

export function Engagements() {
  const [on, setOn] = useState(0);
  const [live, setLive] = useState(false);
  const section = useRef<HTMLElement>(null);
  const heads = useRef<(HTMLButtonElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);
  const [said, setSaid] = useState('');

  // live (pinned to the scroll) only on a wide, tall enough screen without reduced motion
  useEffect(() => {
    const wide = matchMedia('(min-width: 1024px)');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let t = 0;
    // pinned only on a computer (the list beside the picture): on a phone or a tablet the section held
    // four screens of scroll for one rule at a time, so there it stays at rest, every rule a tap away
    const sync = () => setLive(!reduce.matches && wide.matches && innerHeight >= 640);
    const onResize = () => { clearTimeout(t); t = window.setTimeout(sync, 120); };
    sync();
    addEventListener('resize', onResize);
    wide.addEventListener('change', sync);
    reduce.addEventListener('change', sync);
    return () => {
      clearTimeout(t);
      removeEventListener('resize', onResize);
      wide.removeEventListener('change', sync);
      reduce.removeEventListener('change', sync);
    };
  }, []);

  // live: the scroll through the section picks the open rule (scrubbed, so it runs back on the way up)
  useEffect(() => {
    if (!live) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      if (span <= 0) return;
      const p = Math.min(0.9999, Math.max(0, -r.top / span));
      setOn(Math.floor(p * N));
      // the bar fills with the scroll itself, not in steps: --p runs from 0 to N
      bar.current?.style.setProperty('--p', String(Math.max(0.02, p * N)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, [live]);

  // a click or a key: live, scroll to the middle of that rule's slice; at rest, simply open it
  const go = (i: number) => {
    const el = section.current;
    if (!live || !el) { setOn(i); return; }
    const top = el.getBoundingClientRect().top + scrollY;
    const span = el.offsetHeight - innerHeight;
    scrollTo({ top: top + ((i + 0.5) / N) * span, behavior: 'smooth' });
  };

  // at rest the bar fills to the end of the open rule, with a short ease (index.css)
  useEffect(() => {
    if (!live) bar.current?.style.setProperty('--p', String(on + 1));
  }, [on, live]);

  // the arrows and the segments: go to a rule, and a screen reader hears where it is
  const goTo = (to: number) => {
    if (to < 0 || to >= N) return;
    setSaid(`Engagement ${to + 1} sur ${N} : ${RULES[to].title}`);
    go(to);
  };

  // past the last rule, "next" leaves the section for the blog that follows it
  const toBlog = () => {
    const blog = document.getElementById('blog');
    if (!blog) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    blog.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    // focus lands on the blog's heading, so the keyboard carries on from there
    const h = blog.querySelector<HTMLElement>('h2');
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const to = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i + 1) % N
      : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i - 1 + N) % N
      : e.key === 'Home' ? 0 : e.key === 'End' ? N - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    go(to);
    heads.current[to]?.focus({ preventScroll: true });
  };

  return (
    <section
      ref={section}
      className={`section ground-surface${live ? ' is-live' : ''}`}
      id="engagements" aria-labelledby="engagements-h"
      style={live ? ({ '--h': HOLD + 1 } as React.CSSProperties) : undefined}
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="engagements-h">Nos engagements. <span className="muted">Ils valent pour tout ce que nous construisons.</span></h2>
        </div>
        <div className="eng-charter">
        <ol className="eng-list">
          {RULES.map((r, i) => {
            const open = i === on;
            const { Sk } = r;
            return (
              <li key={r.title} className={`eng-rule${open ? ' is-on' : ''}${i < on ? ' is-past' : ''}`} style={{ '--i': i + 1 } as React.CSSProperties}>
                <div className="eng-rule__head">
                  <h3>
                    <button
                      ref={(el) => { heads.current[i] = el; }}
                      type="button" aria-expanded={open} aria-controls={`eng-${i}`}
                      onClick={() => go(i)} onKeyDown={(e) => onKey(e, i)}
                    >
                      <span className="eng-rule__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      <span>{r.title}</span>
                    </button>
                  </h3>
                  <div className="eng-rule__body" id={`eng-${i}`}><div><p>{r.body}</p></div></div>
                </div>
                <div className="eng-rule__vis" inert={!open}>
                  <div className="eng-vis">
                    <div className="panel eng-vis__panel"><Sk /></div>
                    <p className="eng-vis__case"><span className="t-label">En pratique</span>{r.practice}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <nav className="eng-nav" aria-label="Parcourir les engagements">
          <span className="eng-nav__count" aria-hidden="true"><b>{String(on + 1).padStart(2, '0')}</b> / {String(N).padStart(2, '0')}</span>
          <button type="button" className="eng-nav__arrow eng-nav__arrow--prev" disabled={on === 0} onClick={() => goTo(on - 1)}
            aria-label={on > 0 ? `Engagement précédent : ${RULES[on - 1].title}` : 'Engagement précédent'}><Arrow /></button>
          <div className="eng-nav__bar" ref={bar} style={{ '--n': N } as React.CSSProperties}>
            {RULES.map((r, i) => (
              <button key={r.title} type="button" className={`eng-nav__seg${i === on ? ' is-on' : ''}`}
                style={{ '--i': i } as React.CSSProperties} onClick={() => goTo(i)}
                aria-label={`Engagement ${i + 1} : ${r.title}`} aria-current={i === on ? 'step' : undefined}
                data-tip={r.title}>
                <i></i>
              </button>
            ))}
          </div>
          <button type="button" className="eng-nav__arrow" onClick={() => (on < N - 1 ? goTo(on + 1) : toBlog())}
            aria-label={on < N - 1 ? `Engagement suivant : ${RULES[on + 1].title}` : 'Passer au blog'}
            data-tip={on === N - 1 ? 'Le blog' : undefined}><Arrow /></button>
        </nav>
        </div>
        <p className="sr-only" aria-live="polite">{said}</p>
      </div>
    </section>
  );
}
