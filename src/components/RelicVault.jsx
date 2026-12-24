import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UniverseLogo } from './UniverseLogos';
import { getHero } from '../data/multiverseRoster';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STONES = [
  { name: 'Space', color: '#3b82f6', power: 'Folds any distance into a single step.' },
  { name: 'Mind', color: '#facc15', power: 'Reads and rewrites thought.' },
  { name: 'Reality', color: '#ef4444', power: 'Makes the impossible briefly true.' },
  { name: 'Power', color: '#a855f7', power: 'Raw force without a ceiling.' },
  { name: 'Time', color: '#22c55e', power: 'Winds the moment back or forward.' },
  { name: 'Soul', color: '#f97316', power: 'Asks a price before it answers.' },
];

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A file at public/relics/<id>.png replaces the built-in artwork and keeps every animation.
function Art({ id, label, children }) {
  const [ready, setReady] = useState(false);
  return (
    <>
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
      <img src={`/relics/${id}.png`} alt={label} onLoad={() => setReady(true)} onError={() => setReady(false)} className={ready ? 'h-full w-full object-contain' : 'hidden'} />
    </>
  );
}

function Info({ code, title, universe, hint, wielder, onOpen, children }) {
  return (
    <div className="relative z-10 flex flex-col items-start gap-3">
      <p className="label text-mute">{code}</p>
      <h3 className="font-display text-4xl uppercase leading-none md:text-6xl">{title}</h3>
      <UniverseLogo universe={universe} className="h-5" />
      <p className="label text-gold">[{hint}]</p>
      {children}
      <button type="button" onClick={() => onOpen(wielder)} className="label mt-2 border border-rule bg-ink px-4 py-3 hover:border-paper">
        Open {getHero(wielder).name} dossier →
      </button>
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
      <Info code="Artifact 01 / Defence" title="The Aegis" universe="marvel" hint="Click to throw" wielder="captain-america" onOpen={onOpen} />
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
      <Info code="Artifact 02 / Power" title="Plasma Core" universe="marvel" hint="Click core to surge" wielder="iron-man" onOpen={onOpen} />
      <div className="flex h-80 items-center justify-center md:h-[28rem]">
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
    gsap.fromTo('[data-shock]', { scale: 0.1, opacity: 0.85 }, { scale: 2.2, opacity: 0, duration: 1.1, ease: 'power3.out', overwrite: true });
  });

  return (
    <article ref={root} className="grid items-center gap-8 overflow-hidden border-b border-rule px-5 py-16 md:grid-cols-2 md:px-10">
      <div className="order-2 flex justify-center md:order-1">
        <div className="relative h-72 w-72 md:h-96 md:w-96">
          <div data-shock aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full opacity-0" style={{ background: `radial-gradient(circle, transparent 35%, ${active?.color || '#fff'} 55%, transparent 70%)` }} />
          <div aria-hidden="true" className="absolute inset-[16%] rotate-45 border border-gold/50 bg-panel" />
          {STONES.map((stone, i) => {
            const angle = (i / STONES.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <div key={stone.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(angle) * 39}%`, top: `${50 + Math.sin(angle) * 39}%` }}>
                <button type="button" data-stone onClick={() => ignite(stone)} aria-label={`Ignite the ${stone.name} Stone`} aria-pressed={active?.name === stone.name}
                  className="block h-14 w-14 md:h-16 md:w-16">
                  <svg viewBox="0 0 40 40" className="h-full w-full" style={{ filter: active?.name === stone.name ? `drop-shadow(0 0 14px ${stone.color})` : undefined }}>
                    <path d="M20 2 36 14 30 34H10L4 14z" fill={stone.color} />
                    <path d="M20 2 26 17 14 17zM26 17l4 17-10-9zM14 17 10 34l10-9z" fill="#fff" fillOpacity="0.3" />
                  </svg>
                </button>
              </div>
            );
          })}
          <p aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-3xl uppercase" style={{ color: active?.color }}>{active?.name || 'VI'}</p>
        </div>
      </div>
      <div className="order-1 md:order-2">
        <Info code="Artifact 03 / Cosmic" title="The Six Stones" universe="marvel" hint="Click stones to ignite" wielder="doctor-strange" onOpen={onOpen}>
          <p aria-live="polite" className="min-h-12 max-w-sm text-mute">{active ? `${active.name} Stone. ${active.power}` : 'Six stones, dormant. Choose one.'}</p>
        </Info>
      </div>
    </article>
  );
}

const ARMORY = [
  {
    id: 'mjolnir', code: 'Artifact 04 / Storm', title: 'Mjolnir', universe: 'marvel', hint: 'Click to call lightning', wielder: 'thor', effect: 'storm',
    art: (
      <>
        <path d="M40 40h120l14 14v42l-14 14H40L26 96V54z" fill="url(#mjolnir-steel)" />
        <path d="M46 52h108v46H46z" fill="none" stroke="#27272a" strokeWidth="3" />
        <path d="M70 75 85 60l15 15 15-15 15 15-15 15-15-15-15 15z" fill="none" stroke="#27272a" strokeWidth="3" />
        <path d="M90 110h20v66H90z" fill="#78350f" />
        <path d="M90 124l20 10M90 142l20 10M90 160l20 10" stroke="#d6a76a" strokeWidth="3" />
        <path d="M86 176h28v12H86z" fill="url(#mjolnir-steel)" />
      </>
    ),
  },
  {
    id: 'blade', code: 'Artifact 05 / Night', title: 'Throwing Blade', universe: 'dc', hint: 'Click to spin', wielder: 'batman', effect: 'spin',
    art: (
      <>
        <path d="M100 8c6 52 30 82 90 92-60 4-84 22-90 66-6-44-30-62-90-66 60-10 84-40 90-92z" fill="#27272a" stroke="url(#blade-steel)" strokeWidth="4" />
        <circle cx="100" cy="98" r="13" fill="#0b0b0e" stroke="url(#blade-steel)" strokeWidth="3" />
      </>
    ),
  },
  {
    id: 'serum', code: 'Artifact 06 / Serum', title: 'Compound-V', universe: 'boys', hint: 'Click to agitate', wielder: 'homelander', effect: 'bubble',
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
  {
    id: 'crest', code: 'Artifact 07 / Empire', title: 'Conquest Crest', universe: 'invincible', hint: 'Click to strike', wielder: 'omni-man', effect: 'strike',
    art: (
      <>
        <path d="M100 8 188 70l-34 112H46L12 70z" fill="url(#crest-steel)" />
        <path d="M100 28 168 76l-27 88H59L32 76z" fill="#18181b" />
        <path d="M100 46 150 150h-26l-24-54-24 54H50z" fill="#b91c1c" />
        <path d="M100 112 114 150H86z" fill="url(#crest-steel)" />
      </>
    ),
  },
];

function ArmoryRelic({ relic, onOpen }) {
  const root = useRef(null);
  const { contextSafe } = useGSAP(() => {
    if (reduced()) return;
    const from = relic.effect === 'spin' ? { rotation: -200, y: 40 } : { rotation: -14, y: 60 };
    gsap.fromTo('[data-scrub]', from, {
      rotation: relic.effect === 'spin' ? 0 : 8, y: 0, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: 1 },
    });
  }, { scope: root });

  const act = contextSafe(() => {
    if (relic.effect === 'storm') {
      gsap.fromTo('[data-bolt]', { opacity: 1 }, { opacity: 0, duration: 0.14, stagger: { each: 0.06, repeat: 3 }, overwrite: true });
      gsap.fromTo('[data-burst]', { x: -6 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.2)' });
    } else if (relic.effect === 'spin') {
      gsap.to('[data-burst]', { rotation: '+=1440', duration: 1.2, ease: 'power3.out' });
    } else if (relic.effect === 'bubble') {
      gsap.fromTo('[data-bubble]', { y: 0, opacity: 1 }, { y: -60, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power1.in', onComplete: () => gsap.set('[data-bubble]', { y: 0, opacity: 1 }) });
      gsap.fromTo('[data-burst]', { rotation: -12 }, { rotation: 0, duration: 1, ease: 'elastic.out(1, 0.25)' });
    } else {
      gsap.fromTo('[data-burst]', { scale: 1.35, filter: 'brightness(2)' }, { scale: 1, filter: 'brightness(1)', duration: 0.7, ease: 'expo.out', overwrite: true });
    }
  });

  return (
    <article ref={root} className="overflow-hidden bg-ink px-5 py-12 md:px-10">
      <div className="flex h-72 items-center justify-center">
        <div data-scrub className="relative h-52 w-52">
          <button type="button" data-burst onClick={act} aria-label={`Activate ${relic.title}`} className="block h-full w-full">
            <Art id={relic.id} label={relic.title}>{relic.art}</Art>
          </button>
          {relic.effect === 'storm' && (
            <svg aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute -inset-8 h-[calc(100%+4rem)] w-[calc(100%+4rem)]" fill="none" stroke="#bfdbfe" strokeWidth="2">
              {['M100 40 82 22l12-4L76 0', 'M160 70l24-12-4 14 20-6', 'M40 70 16 56l5 16-21-2', 'M150 130l22 18-14 3 16 24', 'M50 130l-20 22 14 2-12 28'].map((d) => <path key={d} data-bolt d={d} opacity="0" />)}
            </svg>
          )}
        </div>
      </div>
      <Info code={relic.code} title={relic.title} universe={relic.universe} hint={relic.hint} wielder={relic.wielder} onOpen={onOpen} />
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
        {ARMORY.map((relic) => <ArmoryRelic key={relic.id} relic={relic} onOpen={onOpen} />)}
      </div>
    </section>
  );
}
