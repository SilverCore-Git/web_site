import { memo, useEffect, useRef, useState } from 'react';
import { usePageMeta } from '@/src/seo';
import { SERVICES, STATUS_URL } from '@/src/constants';
import { Arrow } from '@/src/components/ui';
import mockup from '@/src/data/synco-mockup.html?raw';

/* À PROPOS, read as a route in four steps (kind: software, Silvercore's own violet).
   - The hero (AboutHero) maps the route, then four steps: the mission, the tools, the engagements,
     the team in Lyon.
   - The flow: a spine runs down the left of every step and fills in violet as the page scrolls past
     it; each step's node lights when it is reached (.flow-step, --fill, set by useFlow). A pill fixed
     at the foot of the screen (FlowHud) says which step is on screen and takes you to any of them.
   - The two dealt moments (public/assets/kit/moments): word-highlight on the mission statement, and
     pinned-chapters on the tools, which hold on screen while Silvernote, Silvertransfert and Synco
     open one by one.
   The steps are one memoised block that never re-renders: the moments rewrite its DOM (words split
   into spans, pictures moved into one frame), so only the pill holds React state. */

const STEPS = [
  { id: 'mission', label: 'Notre mission', teaser: 'Pourquoi Silvercore existe' },
  { id: 'outils', label: 'Nos outils', teaser: 'Silvernote, Silvertransfert, Synco' },
  { id: 'engagements', label: 'Nos engagements', teaser: 'Sept règles, sans exception' },
  { id: 'equipe', label: 'L’équipe', teaser: 'Une petite équipe, à Lyon' },
] as const;

const RULES = [
  ['Chiffrer avant de stocker', 'De bout en bout dès que c’est possible, sinon dans nos bases.'],
  ['Garder vos données en Europe', 'Chez des hébergeurs européens, hors des géants américains du cloud.'],
  ['Vivre de nos abonnements', 'Pas de publicité, pas de pisteurs, jamais de revente.'],
  ['Vous laisser la main', 'Accès, correction, effacement, portabilité : vos droits RGPD, sans détour.'],
  ['Garder le strict nécessaire', 'Ce qui ne sert plus est effacé.'],
  ['Dire ce qui se passe', 'Pannes et maintenances publiées sur notre page d’état.'],
  ['Refuser les portes dérobées', 'Pas même pour les autorités : une faille l’est pour tout le monde.'],
] as const;

/** the people, shown as cards once filled in: name, role, optional public link */
const TEAM: { name: string; role: string; url?: string }[] = [];

const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

/** the step marker on the spine: its node, its number and its name */
function Head({ n }: { n: number }) {
  return (
    <p className="flow-head">
      <span className="flow-node" aria-hidden="true"></span>
      <span className="flow-n">{String(n + 1).padStart(2, '0')}</span>
      <span>{STEPS[n].label}</span>
    </p>
  );
}

/* Synco: the app's own mock-up from synco_www (src/data/synco-mockup.html, its CSS in
   public/assets/synco/mockup.css), frozen at its "Discussions textuelles et audio en direct" step
   (--p: 2.6 in synco_www's Presentation page) and scaled from its 1440x900 to the frame's width */
const SYNCO_W = 1440;
function SyncoShot() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => el.style.setProperty('--shot-k', String(el.clientWidth / SYNCO_W));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="synco-shot" ref={box} role="img" aria-label="Synco ouvert sur un espace de travail : les salons textuels et vocaux, une discussion d’équipe et les membres en ligne">
      <link rel="stylesheet" href="/assets/synco/mockup.css" />
      <div className="synco-shot__in" style={{ '--p': 2.6 } as React.CSSProperties} dangerouslySetInnerHTML={{ __html: mockup }} />
    </div>
  );
}

const Steps = memo(function Steps() {
  const [note, transfer] = SERVICES;
  return (
    <>
      {/* 01 MISSION: the one statement the page stands on, lit word by word (word-highlight) */}
      <section className="section flow-step about-mission" id="mission" aria-labelledby="mission-h" data-moment="word-highlight">
        <div className="wrap">
          <Head n={0} />
          <h2 id="mission-h" className="mo-wh__text">
            Les données d’une entreprise font sa valeur. Elles ne devraient servir <strong>ni à un annonceur,
            ni à un cloud soumis au droit américain</strong>. Nous construisons des outils qui les gardent{' '}
            <strong>chiffrées et en Europe</strong>.
          </h2>
          <dl className="about-pillars">
            <div><dt>Chiffré</dt><dd>Ce que vous nous confiez est illisible sur nos serveurs.</dd></div>
            <div><dt>En Europe</dt><dd>Chez des hébergeurs européens, comme OVHcloud ou Hetzner.</dd></div>
            <div><dt>Sans publicité</dt><dd>Nos abonnés nous financent, pas des annonceurs.</dd></div>
          </dl>
        </div>
      </section>

      {/* 02 TOOLS: pinned-chapters, the three tools one at a time beside one frame */}
      <section className="section flow-step about-tools" id="outils" aria-labelledby="outils-h" data-moment="pinned-chapters">
        <div className="wrap mo-pc__grid">
          <div className="mo-pc__text">
            <Head n={1} />
            <h2 id="outils-h">Trois outils pour travailler sans céder vos données</h2>
            <ol className="mo-pc__steps">
              <li className="mo-pc__step">
                <h3><img src={note.icon} alt="" width="24" height="24" />Silvernote</h3>
                <p>Les notes de toute l’équipe, classées par dossier et écrites à plusieurs en temps réel. Chaque note est chiffrée avant d’être enregistrée.</p>
                <figure className="mo-pc__visual mo-pc__visual--lit">
                  <img src="/assets/img/products/silvernote-note.webp" alt="Une note Silvernote ouverte : une liste avec des cases à cocher" width="1100" height="759" loading="lazy" />
                </figure>
              </li>
              <li className="mo-pc__step">
                <h3><img src={transfer.icon} alt="" width="24" height="24" />Silvertransfert</h3>
                <p>Jusqu’à 10&nbsp;Go envoyés à un client par un simple lien, chiffrés de bout en bout en AES-256 et supprimés après 30 jours.</p>
                <figure className="mo-pc__visual mo-pc__visual--lit">
                  <img src="/assets/img/products/silvertransfert-card-drop.webp" alt="La zone d’envoi de Silvertransfert : glissez vos fichiers, 10 Go par envoi" width="960" height="612" loading="lazy" />
                </figure>
              </li>
              <li className="mo-pc__step">
                <h3><img src="/assets/synco/logo.svg" alt="" width="24" height="24" />Synco<span className="about-tag">En développement</span></h3>
                <p>L’espace de travail de vos équipes : salons textuels et vocaux, visio, fichiers et tâches, tout chiffré de bout en bout.</p>
                <figure className="mo-pc__visual mo-pc__visual--lit"><SyncoShot /></figure>
              </li>
            </ol>
            <a className="link" href="/services">Comparer nos services</a>
          </div>
          <div className="mo-pc__visuals frame"></div>
        </div>
      </section>

      {/* 03 ENGAGEMENTS: the seven rules as a numbered list, the detail is on the home page */}
      <section className="section flow-step" id="engagements" aria-labelledby="engagements-h">
        <div className="wrap">
          <Head n={2} />
          <div className="section-head section-head--split">
            <h2 id="engagements-h">Sept règles, sans exception</h2>
            <a className="link" href="/#engagements">Lire le détail</a>
          </div>
          <ol className="about-rules">
            {RULES.map(([t, d], i) => (
              <li key={t}>
                <span className="flow-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 TEAM: Lyon set large, who we are said plainly, the people once named */}
      <section className="section flow-step about-team" id="equipe" aria-labelledby="equipe-h">
        <div className="wrap">
          <Head n={3} />
          <div className="grid grid--top about-team__grid">
            <div className="span-6">
              <p className="about-city" aria-hidden="true">Lyon</p>
              <h2 id="equipe-h">Une petite équipe, installée à Lyon</h2>
            </div>
            <div className="span-5 start-8 about-team__text">
              <p className="t-lead">
                Silvercore est une jeune SAS lyonnaise. Nous concevons, codons et faisons tourner nos services
                nous-mêmes. Quand vous nous écrivez, c’est l’équipe qui les construit qui vous répond.
              </p>
              {TEAM.length > 0 && (
                <ul className="about-people">
                  {TEAM.map((p) => (
                    <li key={p.name}>
                      <span className="about-people__av" aria-hidden="true">{initials(p.name)}</span>
                      <span><b>{p.url ? <a href={p.url}>{p.name}</a> : p.name}</b><small>{p.role}</small></span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="btn-row">
                <a className="btn btn--primary" href="/contact">Parler de votre projet<Arrow /></a>
                <a className="btn btn--secondary" href={STATUS_URL}>Voir l’état des services</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
});

/** the spine: each step's share scrolled past (--fill) and whether its node is reached */
function useFlow(onStep: (i: number, visible: boolean) => void) {
  const cb = useRef(onStep);
  cb.current = onStep;
  useEffect(() => {
    const els = STEPS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = innerHeight * 0.55;
      let cur = -1;
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--fill', Math.min(1, Math.max(0, (line - r.top) / r.height)).toFixed(4));
        el.classList.toggle('is-reached', r.top < line);
        if (r.top < line) cur = i;
      });
      const foot = document.querySelector('footer')?.getBoundingClientRect().top ?? Infinity;
      cb.current(Math.max(0, cur), cur >= 0 && foot > innerHeight * 0.8);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
}

/** the pill at the foot of the screen: where you are, and a way to any step */
function FlowHud() {
  const [on, setOn] = useState(0);
  const [shown, setShown] = useState(false);
  useFlow((i, v) => { setOn(i); setShown(v); });
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <nav className={`flow-hud${shown ? ' is-shown' : ''}`} aria-label="Étapes de la page" inert={!shown}>
      <span className="flow-hud__count" aria-hidden="true"><b>{String(on + 1).padStart(2, '0')}</b> / {String(STEPS.length).padStart(2, '0')}</span>
      <span className="flow-hud__label">{STEPS[on].label}</span>
      <span className="flow-hud__bar">
        {STEPS.map((s, i) => (
          <button key={s.id} type="button" className={i < on ? 'is-past' : i === on ? 'is-on' : undefined}
            onClick={() => go(s.id)} aria-label={`Étape ${i + 1} : ${s.label}`} aria-current={i === on ? 'step' : undefined}>
            <i></i>
          </button>
        ))}
      </span>
    </nav>
  );
}

/* The hero introduces the route: who we are in one line, then the map of the four steps. On load
   the track draws across, the stations arrive one by one, and the line turns down at the first
   station into the spine that runs through the steps below. Each station takes you to its step. */
function AboutHero() {
  const route = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = route.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('is-in'); return; }
    const t = setTimeout(() => el.classList.add('is-in'), 650); // after the title's words
    return () => clearTimeout(t);
  }, []);
  return (
    <section className="hero hero--statement about-hero" data-intro aria-labelledby="about-h">
      <div className="about-hero__glow" aria-hidden="true"></div>
      <div className="wrap">
        <div className="hero-text about-hero__in">
          <div className="about-hero__text">
            <p className="t-label about-hero__kicker">À propos · Silvercore SAS, Lyon</p>
            <h1 id="about-h">L’équipe lyonnaise qui garde les données de votre entreprise en Europe</h1>
            <p className="hero__lead">
              Nous concevons des outils de travail chiffrés pour les équipes qui ne veulent plus dépendre d’un
              cloud américain. Qui nous sommes, en quatre étapes.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#mission">Commencer le parcours<Arrow /></a>
              <a className="btn btn--secondary" href="/contact">Nous écrire</a>
            </div>
          </div>
          <div className="about-route" ref={route}>
            <span className="about-route__track" aria-hidden="true"></span>
            <span className="about-route__drop" aria-hidden="true"></span>
            <ol className="about-route__list" aria-label="Les quatre étapes de la page">
            {STEPS.map((s, i) => (
              <li key={s.id} className="about-route__st" style={{ '--i': i } as React.CSSProperties}>
                <a href={`#${s.id}`}>
                  <span className="about-route__node" aria-hidden="true"></span>
                  <span className="flow-n">{String(i + 1).padStart(2, '0')}</span>
                  <b>{s.label}</b>
                  <small>{s.teaser}</small>
                </a>
              </li>
            ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  usePageMeta({
    title: 'À propos · Silvercore',
    description: 'Silvercore est une SAS lyonnaise qui conçoit des outils souverains pour les entreprises : notes, transferts et espace de travail chiffrés, vos données en Europe.',
    path: '/a-propos',
  });
  return (
    <>
      <AboutHero />
      <Steps />
      <FlowHud />
    </>
  );
}
