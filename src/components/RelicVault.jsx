import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UniverseLogo } from './UniverseLogos';
import { getHero } from '../data/multiverseRoster';
import { getRelicSources, markFailedUrl } from '../lib/media';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STONES = [
  { id: 'stone-space', name: 'Space', color: '#3b82f6', core: '#dbeafe', power: 'Folds any distance into a single step.', vessel: 'The Tesseract', cost: 'It opened a door over New York, and an army came through.' },
  { id: 'stone-mind', name: 'Mind', color: '#facc15', core: '#fef9c3', power: 'Reads and rewrites thought.', vessel: "Loki's Scepter", cost: 'Its spark helped wake Ultron, and Sokovia paid the price.' },
  { id: 'stone-reality', name: 'Reality', color: '#ef4444', core: '#fee2e2', power: 'Makes the impossible briefly true.', vessel: 'The Aether', cost: 'It feeds on its host while it waits to drown the universe in dark.' },
  { id: 'stone-power', name: 'Power', color: '#a855f7', core: '#f3e8ff', power: 'Raw force without a ceiling.', vessel: 'The Orb', cost: 'A lone mortal hand that grips it is torn apart.' },
  { id: 'stone-time', name: 'Time', color: '#22c55e', core: '#dcfce7', power: 'Winds the moment back or forward.', vessel: 'Eye of Agamotto', cost: 'Tamper carelessly and time itself fractures.' },
  { id: 'stone-soul', name: 'Soul', color: '#f97316', core: '#ffedd5', power: 'Asks a price before it answers.', vessel: 'Vormir', cost: 'A soul for a soul: someone you love does not come back.' },
];

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Art({ id, label, children }) {
  // Frozen at mount: a URL marked as failed must not shift the list under `attempt`.
  const [sources] = useState(() => getRelicSources(id));
  const [attempt, setAttempt] = useState(0);
  const [ready, setReady] = useState(false);
  const src = sources[attempt];

  return (
    <span className="relative block h-full w-full">
      {!ready && (
        <svg viewBox="0 0 200 200" role="img" aria-label={label} className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id={`${id}-steel`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f4f4f5" />
              <stop offset="0.45" stopColor="#71717a" />
              <stop offset="0.7" stopColor="#d4d4d8" />
              <stop offset="1" stopColor="#3f3f46" />
            </linearGradient>
          </defs>
          {children}
        </svg>
      )}
      {src && (
        // opacity-0, not display:none: a hidden lazy image may never start loading.
        <img
          key={src}
          src={src}
          alt={label}
          loading="lazy"
          decoding="async"
          onLoad={() => setReady(true)}
          onError={() => {
            markFailedUrl(src);
            setReady(false);
            setAttempt((value) => value + 1);
          }}
          className={`absolute inset-0 h-full w-full object-contain ${ready ? '' : 'opacity-0'}`}
        />
      )}
    </span>
  );
}

function Info({ code, title, universe, hint, wielder, lore, onOpen, children }) {
  const hero = getHero(wielder);

  return (
    <div className="relative z-10 flex flex-col items-start gap-3">
      <p className="label text-mute">{code}</p>
      <h3 className="font-display text-4xl uppercase leading-none md:text-6xl">{title}</h3>
      <UniverseLogo className="h-5" universe={universe} />
      <p className="max-w-sm text-sm leading-relaxed text-mute">{lore}</p>
      <p className="label text-gold">[{hint}]</p>
      {children}
      {hero && (
        <button type="button" onClick={() => onOpen(wielder)} className="label mt-2 border border-rule bg-ink px-4 py-3 hover:border-paper">
          Open wielder: {hero.name} →
        </button>
      )}
    </div>
  );
}

function AegisRelic({ onOpen }) {
  const root = useRef(null);
  const { contextSafe } = useGSAP(() => {
    if (reduced()) return;
    gsap.fromTo('[data-scrub]', { xPercent: -90, rotation: -360 }, {
      xPercent: 90, rotation: 360, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
    });
  }, { scope: root });

  const throwIt = contextSafe(() => {
    gsap.timeline({ defaults: { overwrite: 'auto' } })
      .to('[data-burst]', { x: () => window.innerWidth * 0.28, y: -60, scale: 0.6, rotation: '+=720', duration: 0.55, ease: 'power2.out' })
      .to('[data-burst]', { x: 0, y: 0, scale: 1, rotation: '+=720', duration: 0.65, ease: 'power2.in' });
  });

  return (
    <article ref={root} className="overflow-hidden border-b border-rule px-5 py-16 md:px-10">
      <div className="flex h-72 items-center justify-center md:h-96">
        <div data-scrub className="h-52 w-52 md:h-80 md:w-80">
          <button type="button" data-burst onClick={throwIt} aria-label="Throw the aegis" className="block h-full w-full">
            <Art id="aegis" label="Hexagonal aegis">
              <path d="M100 4 183 52v96l-83 48-83-48V52z" fill="url(#aegis-steel)" />
              <path d="M100 20 169 60v80l-69 40-69-40V60z" fill="#1e3a8a" />
              <path d="M31 76 100 116l69-40v26l-69 40-69-40z" fill="#b91c1c" />
              <path d="M31 112 100 152l69-40v12l-69 40-69-40z" fill="#e4e4e7" />
              <path d="M100 42 128 74 100 92 72 74z" fill="url(#aegis-steel)" />
            </Art>
          </button>
        </div>
      </div>
      <Info code="Artifact 01 / Defence" hint="Click to throw" lore="Carried by the first to stand up and the last to step back. It has stopped more than it has struck." onOpen={onOpen} title="The Aegis" universe="marvel" wielder="captain-america" />
    </article>
  );
}

function CoreRelic({ onOpen }) {
  const root = useRef(null);
  const { contextSafe } = useGSAP(() => {
    if (reduced()) return;
    gsap.fromTo('[data-scrub]', { scale: 0.45, opacity: 0.15 }, {
      scale: 1, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'center center', scrub: 1 },
    });
  }, { scope: root });

  const surge = contextSafe(() => {
    gsap.fromTo('[data-wave]', { scale: 0.4, opacity: 0.9 }, { scale: 2.4, opacity: 0, duration: 1, stagger: 0.18, ease: 'power2.out', overwrite: true });
    gsap.fromTo('[data-burst]', { scale: 1.18, filter: 'brightness(2.6)' }, { scale: 1, filter: 'brightness(1)', duration: 1.1, ease: 'elastic.out(1, 0.35)', overwrite: true });
  });

  return (
    <article ref={root} className="grid items-center gap-8 overflow-hidden border-b border-rule px-5 py-16 md:grid-cols-2 md:px-10">
      <Info code="Artifact 02 / Power" hint="Click core to surge" lore="Built to keep one inventor alive, then rebuilt to power everything he wore." onOpen={onOpen} title="Plasma Core" universe="marvel" wielder="iron-man" />
      <div className="flex h-80 items-center justify-center md:h-112">
        <div data-scrub className="relative h-60 w-60 md:h-80 md:w-80">
          <div aria-hidden="true" className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle, #38bdf866, transparent 65%)' }} />
          {[0, 1, 2].map((i) => <span key={i} data-wave aria-hidden="true" className="pointer-events-none absolute inset-8 rounded-full border border-sky-300 opacity-0" />)}
          <button type="button" data-burst onClick={surge} aria-label="Surge the plasma core" className="relative block h-full w-full">
            <Art id="core" label="Hexagonal plasma core">
              <path d="M55 22h90l45 78-45 78H55L10 100z" fill="#18181b" stroke="url(#core-steel)" strokeWidth="6" />
              <path d="M70 48h60l30 52-30 52H70l-30-52z" fill="none" stroke="#7dd3fc" strokeWidth="3" strokeDasharray="22 8" />
              <path d="M100 64 131 82v36l-31 18-31-18V82z" fill="#e0f2fe" />
              <path d="M100 78 119 89v22l-19 11-19-11V89z" fill="#38bdf8" />
              <path d="M100 22v26M10 100h30M160 100h30M100 152v26" stroke="url(#core-steel)" strokeWidth="5" />
            </Art>
          </button>
        </div>
      </div>
    </article>
  );
}

function StonesRelic({ onOpen }) {
  const root = useRef(null);
  const [active, setActive] = useState(null);
  const { contextSafe } = useGSAP(() => {
    if (reduced()) return;
    gsap.fromTo('[data-stone]', { scale: 0.2, opacity: 0.2 }, {
      scale: 1, opacity: 1, stagger: 0.12, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'center center', scrub: 1 },
    });
  }, { scope: root });

  const ignite = contextSafe((stone) => {
    setActive(stone);
    if (reduced()) return;
    gsap.fromTo('[data-shock]', { scale: 0.1, opacity: 0.85 }, { scale: 2.2, opacity: 0, duration: 1.1, ease: 'power3.out', overwrite: true });
  });

  return (
    <article ref={root} className="grid items-center gap-8 overflow-hidden border-b border-rule px-5 py-16 transition-colors duration-700 md:grid-cols-2 md:px-10" style={{ backgroundColor: active ? `color-mix(in srgb, ${active.color} 10%, #0b0b0e)` : undefined }}>
      <div className="order-2 flex justify-center md:order-1">
        <div className="relative h-72 w-72 md:h-96 md:w-96">
          <div data-shock aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full opacity-0" style={{ background: `radial-gradient(circle, transparent 35%, ${active?.color || '#fff'} 55%, transparent 70%)` }} />
          <div aria-hidden="true" className="absolute inset-[16%] rotate-45 border border-gold/50 bg-panel" />
          {STONES.map((stone, i) => {
            const angle = (i / STONES.length) * Math.PI * 2 - Math.PI / 2;
            const isLit = active?.id === stone.id;
            return (
              <div key={stone.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(angle) * 39}%`, top: `${50 + Math.sin(angle) * 39}%` }}>
                <button
                  type="button"
                  data-stone
                  onClick={() => ignite(stone)}
                  aria-label={`Ignite the ${stone.name} Stone`}
                  aria-pressed={isLit}
                  className="block h-16 w-16 transition-transform duration-300 hover:scale-110 md:h-20 md:w-20"
                  style={{ filter: isLit ? `drop-shadow(0 0 18px ${stone.color})` : 'drop-shadow(0 6px 12px rgba(0,0,0,0.85))' }}
                >
                  <Art id={stone.id} label={`${stone.name} Stone`}>
                    <defs>
                      <radialGradient id={`${stone.id}-glow`} cx="45%" cy="35%" r="65%">
                        <stop offset="0%" stopColor={stone.core} />
                        <stop offset="45%" stopColor={stone.color} />
                        <stop offset="100%" stopColor="#09090b" />
                      </radialGradient>
                    </defs>
                    <ellipse cx="100" cy="100" rx="56" ry="74" fill={`url(#${stone.id}-glow)`} stroke={stone.core} strokeWidth="3" strokeOpacity="0.6" />
                    <polygon points="100,32 134,68 126,136 100,168 74,136 66,68" fill={stone.color} fillOpacity="0.45" />
                    <polygon points="100,44 120,76 100,118 80,76" fill="#ffffff" fillOpacity="0.4" />
                    <ellipse cx="82" cy="64" rx="10" ry="18" transform="rotate(-22 82 64)" fill="#ffffff" fillOpacity="0.65" />
                  </Art>
                </button>
              </div>
            );
          })}
          <p aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-3xl uppercase" style={{ color: active?.color }}>{active?.name || 'VI'}</p>
        </div>
      </div>
      <div className="order-1 md:order-2">
        <Info code="Artifact 03 / Cosmic" hint="Click stones to ignite" lore="Six fragments of creation. Together they answer to whoever can survive holding them." onOpen={onOpen} title="The Six Stones" universe="marvel" wielder="doctor-strange">
          <div aria-live="polite" className="min-h-36 max-w-sm text-mute">
            {active ? (
              <>
                <p>{active.name} Stone. {active.power}</p>
                <p className="label mt-3 text-gold">Vessel: {active.vessel}</p>
                <p className="mt-2 text-sm italic">{active.cost}</p>
              </>
            ) : (
              <p>Six stones, dormant. Choose one.</p>
            )}
          </div>
        </Info>
      </div>
    </article>
  );
}

const ARMORY = [
  {
    id: 'mjolnir', lore: 'Forged in the heart of a dying star. It lifts only for the worthy.', code: 'Artifact 04 / Thunder', title: 'Mjölnir', universe: 'marvel', hint: 'Click to strike', wielder: 'thor', effect: 'strike',
    art: (
      <>
        <path d="M91 82h18v96H91z" fill="#78350f" />
        <path d="M91 108l18-10v10l-18 10zM91 132l18-10v10l-18 10zM91 156l18-10v10l-18 10z" fill="#451a03" />
        <path d="M87 176h26v14H87z" fill="url(#mjolnir-steel)" />
        <path d="M100 188c-22 4-22 14-6 8" fill="none" stroke="#78350f" strokeWidth="4" />
        <path d="M44 26h112l14 14v34l-14 14H44L30 74V40z" fill="url(#mjolnir-steel)" />
        <path d="M54 26v62M146 26v62" stroke="#27272a" strokeWidth="4" />
        <path d="M100 39 116 66H84z" fill="none" stroke="#3f3f46" strokeWidth="4" />
      </>
    ),
  },
  {
    id: 'stormbreaker', lore: "Eitri's forge, Groot's arm for a handle. It calls the Bifrost.", code: 'Artifact 05 / Bifrost', title: 'Stormbreaker', universe: 'marvel', hint: 'Click to cleave', wielder: 'thor', effect: 'cleave',
    art: (
      <>
        <path d="M94 30c16 34-10 62 2 92s-6 48-4 70h16c-4-24 14-42 2-72s18-58 0-90z" fill="#713f12" />
        <path d="M99 46c10 30-12 52 0 84s-4 40-2 58" fill="none" stroke="#a16207" strokeWidth="3" />
        <path d="M96 30C70 30 40 14 18 22c14 30 14 56-2 88 34-6 52-28 80-32z" fill="url(#stormbreaker-steel)" />
        <path d="M108 32h44l30 12v24l-30 12h-44z" fill="url(#stormbreaker-steel)" />
        <path d="M92 22h20v66H92z" fill="#3f3f46" />
        <path d="M30 34c8 22 8 40 0 60" fill="none" stroke="#27272a" strokeWidth="3" />
      </>
    ),
  },
  {
    id: 'blade', lore: 'Balanced for silence. It is meant to disarm, never to kill.', code: 'Artifact 06 / Night', title: 'Throwing Blade', universe: 'dc', hint: 'Click to spin', wielder: 'batman', effect: 'spin',
    art: (
      <>
        <path d="M100 8c6 52 30 82 90 92-60 4-84 22-90 66-6-44-30-62-90-66 60-10 84-40 90-92z" fill="#27272a" stroke="url(#blade-steel)" strokeWidth="4" />
        <circle cx="100" cy="98" r="13" fill="#0b0b0e" stroke="url(#blade-steel)" strokeWidth="3" />
      </>
    ),
  },
  {
    id: 'serum', lore: 'The blue secret behind every Vought origin story.', code: 'Artifact 07 / Serum', title: 'Compound-V', universe: 'boys', hint: 'Click to agitate', wielder: 'homelander', effect: 'bubble',
    art: (
      <>
        <path d="M72 22h56v20H72z" fill="url(#serum-steel)" />
        <path d="M78 42h44v20l14 16v92q0 18-18 18H82q-18 0-18-18V78l14-16z" fill="#0f172a" stroke="url(#serum-steel)" strokeWidth="4" />
        <path d="M69 98h62v72q0 13-13 13H82q-13 0-13-13z" fill="#2563eb" />
        <path d="M69 98h62v8H69z" fill="#93c5fd" />
        {[[86, 164, 6], [108, 152, 4], [96, 136, 5], [118, 170, 3], [82, 128, 3]].map(([x, y, r]) => <circle key={`${x}-${y}`} data-bubble cx={x} cy={y} r={r} fill="#dbeafe" fillOpacity="0.8" />)}
      </>
    ),
  },
];

// Overlays sit outside <Art>, so they still play after the photo replaces the SVG.
function EffectLayer({ effect }) {
  if (effect === 'strike') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute -inset-10">
        <div data-flash className="absolute inset-0 rounded-full opacity-0" style={{ background: 'radial-gradient(circle, #e0f2fecc, #38bdf844 35%, transparent 68%)' }} />
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" fill="none" stroke="#bae6fd" strokeWidth="3" strokeLinejoin="round">
          <path data-bolt className="opacity-0" d="M96 0 80 40h20L72 92" />
          <path data-bolt className="opacity-0" d="M200 46 160 70l8 14-42 22" />
          <path data-bolt className="opacity-0" d="M4 130l38-12-4-16 40-2" />
        </svg>
      </div>
    );
  }
  if (effect === 'cleave') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute -inset-10">
        <div data-beam className="absolute -top-24 bottom-0 left-1/2 w-24 -translate-x-1/2 opacity-0 blur-md" style={{ background: 'linear-gradient(90deg, transparent, #ef4444, #f59e0b, #22c55e, #38bdf8, #a855f7, transparent)' }} />
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
          <path data-slash className="opacity-0" d="M20 30C90 70 130 120 184 180 120 140 70 100 20 30z" fill="#f4f4f5" />
        </svg>
      </div>
    );
  }
  return null;
}

function ArmoryRelic({ relic, onOpen }) {
  const root = useRef(null);
  const { contextSafe } = useGSAP(() => {
    if (reduced()) return;
    const spin = relic.effect === 'spin';
    gsap.fromTo('[data-scrub]', spin ? { rotation: -200, y: 40 } : { rotation: -14, y: 60 }, {
      rotation: spin ? 0 : 8, y: 0, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: 1 },
    });
  }, { scope: root });

  const act = contextSafe(() => {
    if (relic.effect === 'spin') {
      gsap.to('[data-burst]', { rotation: '+=1440', duration: 1.2, ease: 'power3.out' });
    } else if (relic.effect === 'bubble') {
      gsap.fromTo('[data-bubble]', { y: 0, opacity: 1 }, { y: -60, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power1.in', onComplete: () => gsap.set('[data-bubble]', { y: 0, opacity: 1 }) });
      gsap.fromTo('[data-burst]', { rotation: -12 }, { rotation: 0, duration: 1, ease: 'elastic.out(1, 0.25)' });
    } else if (reduced()) {
      // No slams or flashes for reduced-motion users.
    } else if (relic.effect === 'strike') {
      gsap.timeline({ defaults: { overwrite: 'auto' } })
        .fromTo('[data-burst]', { y: -70, rotation: -28 }, { y: 0, rotation: 0, duration: 0.22, ease: 'power4.in' })
        .fromTo('[data-flash]', { scale: 0.4, opacity: 1 }, { scale: 1.3, opacity: 0, duration: 0.8, ease: 'power3.out' })
        .fromTo('[data-bolt]', { opacity: 1 }, { opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power2.in' }, '<')
        .fromTo('[data-burst]', { x: -7 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.2)' }, '<');
    } else if (relic.effect === 'cleave') {
      gsap.timeline({ defaults: { overwrite: 'auto' } })
        .fromTo('[data-burst]', { rotation: -75, x: -30 }, { rotation: 28, x: 14, duration: 0.28, ease: 'power4.in' })
        .fromTo('[data-slash]', { opacity: 1, scale: 0.3, transformOrigin: '50% 50%' }, { opacity: 0, scale: 1.2, duration: 0.6, ease: 'expo.out' })
        .fromTo('[data-beam]', { scaleY: 0, opacity: 0.85, transformOrigin: '50% 0%' }, { scaleY: 1, opacity: 0, duration: 0.9, ease: 'power2.out' }, '<')
        .to('[data-burst]', { rotation: 0, x: 0, duration: 0.7, ease: 'elastic.out(1, 0.35)' }, '<0.1');
    }
  });

  return (
    <article ref={root} className="overflow-hidden bg-ink px-5 py-12 md:px-10">
      <div className="flex h-72 items-center justify-center">
        <div data-scrub className="relative h-52 w-52">
          <EffectLayer effect={relic.effect} />
          <button type="button" data-burst onClick={act} aria-label={`Activate ${relic.title}`} className="relative block h-full w-full">
            <Art id={relic.id} label={relic.title}>{relic.art}</Art>
          </button>
        </div>
      </div>
      <Info code={relic.code} hint={relic.hint} lore={relic.lore} onOpen={onOpen} title={relic.title} universe={relic.universe} wielder={relic.wielder} />
    </article>
  );
}

export default function RelicVault({ onOpen }) {
  return (
    <section id="armory" aria-label="Armory">
      <div className="border-b border-rule px-5 py-10 md:px-10">
        <h2 className="font-display text-5xl uppercase md:text-8xl">The Armory</h2>
        <p className="mt-3 max-w-md text-mute">Scroll to wake the artifacts. Touch one to set it loose.</p>
      </div>
      <AegisRelic onOpen={onOpen} />
      <CoreRelic onOpen={onOpen} />
      <StonesRelic onOpen={onOpen} />
      <div className="grid gap-px border-b border-rule bg-rule md:grid-cols-2">
        {ARMORY.map((relic) => <ArmoryRelic key={relic.id} onOpen={onOpen} relic={relic} />)}
      </div>
    </section>
  );
}