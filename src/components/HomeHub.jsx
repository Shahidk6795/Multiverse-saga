import { useEffect, useRef, useState } from 'react';
import {
  motion, useInView, useMotionTemplate, useMotionValue,
  useReducedMotion, useScroll, useSpring, useTransform,
} from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RelicVault from './RelicVault';
import { Blade, KineticMarquee, Portrait, SPRING, shutter, useTiltStage } from './CharacterStage';
import { UniverseLogo } from './UniverseLogos';
import { MEMORIALS, ROSTER, UNIVERSES, getHero } from '../data/multiverseRoster';
import { sfx, toggleSfx, useSfxEnabled } from '../lib/sound';

// RelicVault still animates with GSAP, so the plugins stay registered here.
gsap.registerPlugin(useGSAP, ScrollTrigger);

const SLICES = {
  marvel: ['deadpool', 'iron-man', 'spider-man', 'thor', 'wolverine'],
  dc: ['batman', 'superman', 'wonder-woman', 'joker', 'the-flash'],
  boys: ['homelander', 'billy-butcher', 'soldier-boy', 'starlight', 'a-train'],
  invincible: ['omni-man', 'invincible', 'atom-eve', 'rex-splode'],
};
const CAST_FILTERS = [{ id: 'all', name: 'All', accent: '#f4f4f5' }, ...UNIVERSES];
// Ignores case and punctuation, so "spiderman" finds "Spider-Man".
const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, '');
const actorName = (look) => look.actor.replace(' (voice)', '');
const SERIF = { fontFamily: '"Iowan Old Style", "Palatino Linotype", Georgia, serif' };
const CLOSED = 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)';
const TRIBUTE = { hidden: { opacity: 0, y: 70 }, show: { opacity: 1, y: 0, transition: SPRING } };

function UniverseSwitcher({ activeId, onPick, barId, className }) {
  return (
    <div role="group" aria-label="Universe" className={className}>
      {UNIVERSES.map((item) => {
        const active = item.id === activeId;
        return (
          <button key={item.id} type="button" aria-label={item.name} aria-pressed={active} onClick={() => onPick(item.id)}
            className={`relative flex h-11 items-center justify-center px-1 md:px-4 ${active ? 'opacity-100' : 'opacity-55 hover:opacity-100'}`}>
            <UniverseLogo className="h-5 w-auto object-contain md:h-8" universe={item.id} />
            {active && <motion.span layoutId={barId} aria-hidden="true" transition={SPRING} className="absolute inset-x-0 bottom-0 h-0.75" style={{ background: item.accent }} />}
          </button>
        );
      })}
    </div>
  );
}

function TiltCard({ hero, liveImage, onOpen, reduced }) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 260, damping: 20 });
  const sy = useSpring(py, { stiffness: 260, damping: 20 });
  const rotateX = useTransform(sy, [0, 1], [12, -12]);
  const rotateY = useTransform(sx, [0, 1], [-14, 14]);
  const lightX = useTransform(sx, [0, 1], [0, 100]);
  const lightY = useTransform(sy, [0, 1], [0, 100]);
  const sheen = useMotionTemplate`radial-gradient(circle at ${lightX}% ${lightY}%, rgba(255,255,255,0.45), transparent 48%)`;

  const track = (event) => {
    if (reduced || event.pointerType === 'touch') return;
    const box = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width);
    py.set((event.clientY - box.top) / box.height);
  };
  const reset = () => { px.set(0.5); py.set(0.5); };

  return (
    <motion.button type="button" onClick={() => onOpen(hero.slug)} onPointerMove={track} onPointerLeave={reset}
      initial="rest" whileHover="pop" whileFocus="pop" whileTap={{ scale: 0.97 }}
      className="relative block h-full w-full overflow-hidden text-left"
      style={{ rotateX, rotateY, background: `linear-gradient(165deg, ${hero.accent}, color-mix(in srgb, ${hero.accent} 45%, black))` }}>
      <motion.span className="absolute inset-x-0 bottom-0 top-6 block origin-bottom" variants={{ rest: { scale: 1, y: 0 }, pop: { scale: 1.12, y: -8 } }} transition={SPRING}>
        <Portrait hero={hero} liveImage={liveImage} variant={hero.variants[0]} />
      </motion.span>
      <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: sheen }} variants={{ rest: { opacity: 0 }, pop: { opacity: 1 } }} />
      <span className="absolute inset-x-0 bottom-0 block bg-linear-to-t from-black via-black/70 to-transparent px-3 pb-4 pt-16 text-center">
        <span className="block -skew-x-6 font-display text-2xl uppercase leading-none [text-shadow:3px_3px_0_#000] lg:text-3xl">{hero.name}</span>
        <span className="mx-auto mt-2 block h-1 w-10" style={{ background: hero.accent }} />
      </span>
    </motion.button>
  );
}

function LeadSelector({ slices, activeIndex, accent, onPick }) {
  const step = (delta) => onPick((activeIndex + delta + slices.length) % slices.length);
  const cell = 'relative flex h-11 w-9 items-center justify-center hover:text-paper md:w-11';
  return (
    <div role="group" aria-label="Lead legend" className="absolute bottom-24 left-1/2 z-10 flex -translate-x-1/2 items-center whitespace-nowrap border border-rule bg-black">
      <button type="button" aria-label="Previous legend" onClick={() => step(-1)} className={`label text-mute ${cell}`}>←</button>
      {slices.map((hero, i) => {
        const active = i === activeIndex;
        return (
          <button key={hero.slug} type="button" aria-label={hero.name} aria-pressed={active} onClick={() => onPick(i)}
            className={`label ${cell} ${active ? 'text-paper' : 'text-mute'}`}>
            {String(i + 1).padStart(2, '0')}
            {active && <motion.span layoutId="lead-bar" aria-hidden="true" transition={SPRING} className="absolute inset-x-0 bottom-0 h-0.75" style={{ background: accent }} />}
          </button>
        );
      })}
      <button type="button" aria-label="Next legend" onClick={() => step(1)} className={`label text-mute ${cell}`}>→</button>
      <span aria-live="polite" className="label hidden w-44 border-l border-rule px-3 text-center sm:block">{slices[activeIndex].name}</span>
    </div>
  );
}

function MemorialBackdrop() {
  const [failed, setFailed] = useState(false);
  const src = import.meta.env.VITE_MEMORIAL_BG || '/memorial-bg.jpg';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#050507]">
      <div className="absolute inset-0 opacity-20 contrast-125 grayscale">
        {/* Zero-network fallback: arches and silver-halide grain */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
          <filter id="memorial-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <g fill="none" stroke="#e4e4e7" strokeWidth="3">
            {[60, 340, 620, 900].map((x) => (
              <g key={x}>
                <path d={`M${x} 800V330a120 120 0 0 1 240 0v470`} />
                <path d={`M${x + 28} 800V336a92 92 0 0 1 184 0v464`} strokeWidth="1.5" />
                <path d={`M${x - 14} 330h42M${x + 212} 330h42`} strokeWidth="8" />
              </g>
            ))}
            <path d="M0 150h1200M0 178h1200M0 770h1200" />
          </g>
          <rect width="1200" height="800" filter="url(#memorial-grain)" opacity="0.55" />
        </svg>
        {!failed && (
          <img src={src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
        )}
      </div>
      <div className="absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-[#050507] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#050507] to-transparent" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 30%, #050507 95%)' }} />
    </div>
  );
}

function CastFooter({ onOpen }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const needle = normalize(query);
  const cast = ROSTER.filter((hero) => filter === 'all' || hero.universe === filter)
    .map((hero) => {
      const actorHit = needle && hero.variants.find((look) => normalize(actorName(look)).includes(needle));
      const nameHit = [hero.name, hero.alias].some((text) => normalize(text).includes(needle));
      // Credit the actor who matched the search, otherwise the default one.
      return actorHit || nameHit ? { hero, look: actorHit || hero.variants[0] } : null;
    })
    .filter(Boolean);

  const pick = (id) => {
    if (id === filter) return;
    sfx.click();
    setFilter(id);
  };

  return (
    <footer aria-label="Billing block" className="px-5 pb-20 text-center">
      <p className="label text-mute">The full cast</p>

      <div className="mx-auto mt-6 flex max-w-5xl flex-col items-center gap-4">
        <div role="group" aria-label="Filter cast by universe" className="flex flex-wrap justify-center border-b border-rule">
          {CAST_FILTERS.map((item) => {
            const active = item.id === filter;
            return (
              <button key={item.id} type="button" aria-pressed={active} onClick={() => pick(item.id)}
                className={`label relative min-h-11 px-3 md:px-5 ${active ? 'text-paper' : 'text-mute hover:text-paper'}`}>
                {item.name}
                {active && <motion.span layoutId="cast-filter-bar" aria-hidden="true" transition={SPRING} className="absolute inset-x-0 -bottom-px h-0.75" style={{ background: item.accent }} />}
              </button>
            );
          })}
        </div>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
          aria-label="Search cast by hero, alias or actor" placeholder="Search hero, alias or actor"
          className="min-h-11 w-full max-w-sm appearance-none rounded-none border border-rule bg-panel px-3 font-mono text-xs text-paper placeholder:text-mute focus:border-paper focus:outline-none" />
      </div>

      <div className="min-h-64">
        {cast.length ? (
          <ul className="mx-auto mt-8 flex max-w-5xl flex-wrap items-baseline justify-center gap-x-5 gap-y-2">
            {cast.map(({ hero, look }) => (
              <li key={hero.slug}>
                <button type="button" onClick={() => onOpen(hero.slug)} className="font-display uppercase underline-offset-4 hover:underline">
                  <span className="text-xs text-mute">{actorName(look)} as </span>
                  <span className="text-2xl">{hero.name}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status" className="label mt-16 text-mute">No matching archive files.</p>
        )}
      </div>

      <p className="label mt-12 text-mute">Unofficial fan project</p>
    </footer>
  );
}

export default function HomeHub({ images = {}, onSelect }) {
  const sound = useSfxEnabled();
  const reduced = useReducedMotion();
  const tilt = useTiltStage(reduced);
  const act = useRef(null);
  const roster = useRef(null);
  const rosterSeen = useInView(roster, { once: true, amount: 0.25 });
  const [universeId, setUniverseId] = useState('marvel');
  const [leadIndex, setLeadIndex] = useState(0);
  const [leaving, setLeaving] = useState(null);
  const universe = UNIVERSES.find((item) => item.id === universeId);
  const slices = SLICES[universeId].map(getHero);
  const lead = slices[leadIndex] ?? slices[0];

  const { scrollYProgress } = useScroll({ target: act, offset: ['start start', 'end end'] });
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 3.2]);
  const wordY = useTransform(scrollYProgress, [0, 0.5], ['0%', '-60%']);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const blackout = useTransform(scrollYProgress, [0.55, 1], [0, 1]);

  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  const enter = () => window.scrollTo({ top: document.getElementById('armory').getBoundingClientRect().top + window.scrollY - 56, behavior: reduced ? 'auto' : 'smooth' });

  const pickUniverse = (id) => {
    if (id === universeId) return;
    sfx.click();
    setUniverseId(id);
    setLeadIndex(0);
  };

  const pickLead = (index) => {
    if (index === leadIndex) return;
    sfx.click();
    setLeadIndex(index);
  };

  return (
    <motion.div className="bg-[#050507]" initial={false} animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.25 }}
      onAnimationComplete={() => leaving && onSelect(leaving)}>
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-rule bg-black px-4 md:px-8">
        <span className="label">MV // 26</span>
        <button type="button" data-sfx-toggle aria-pressed={sound} onClick={toggleSfx} className="label py-2">SFX: {sound ? 'on' : 'off'}</button>
      </header>

      <section ref={act} aria-label="Opening" className="relative h-[200svh]">
        <h1 className="sr-only">{universe.name} universe</h1>
        <div className="sticky top-0 h-svh overflow-hidden" style={{ background: `linear-gradient(to bottom, #050507, ${universe.accent}66 75%, #050507)` }}>
          <UniverseSwitcher activeId={universeId} barId="bar-opening" className="absolute inset-x-0 top-14 z-30 grid grid-cols-4 gap-1 bg-black px-4 py-1 md:flex md:justify-center md:gap-6" onPick={pickUniverse} />

          <motion.div className="absolute inset-0 origin-[50%_62%]" style={{ scale: zoom }}>
            <div className="absolute inset-0" style={{ perspective: 1200 }}>
              <motion.div className="absolute inset-0" style={tilt.stage}>
                <motion.div aria-hidden="true" className="pointer-events-none absolute left-[10%] top-[10%] h-[80%] w-[80%]"
                  style={{ ...tilt.light, background: `radial-gradient(closest-side, ${universe.accent}aa, transparent)` }} />

                <motion.div className="absolute inset-x-0 top-[20%]" style={tilt.back}>
                  <motion.div style={{ y: wordY, opacity: wordOpacity }}>
                    <KineticMarquee key={lead.slug} text={lead.name} />
                  </motion.div>
                </motion.div>

                <motion.svg aria-hidden="true" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" style={{ z: -20, scale: 1.05 }}>
                  <path fill="#08080b" d="M0 800V650h90v-60h50v60h60V540l35-40 35 40v110h70v-90h80v60h50V430l40-30v-70l30-70 30-140 30 140 30 70v70l40 30v190h50v-60h80v90h70V540l35-40 35 40v110h60v-60h50v60h90v150z" />
                  <path fill="none" stroke={universe.accent} strokeWidth="2" d="M600 120v680M530 430h140M510 520h180M150 800V590M1050 800V590" />
                </motion.svg>

                <motion.div className="pointer-events-none absolute inset-x-0 bottom-0 top-[18%] md:left-[30%] md:right-[30%]" style={tilt.hero}>
                  <motion.div key={lead.slug} className="absolute inset-0" initial={{ x: 90, scale: 0.92, clipPath: CLOSED }} animate={{ x: 0, scale: 1, ...shutter() }}>
                    <Portrait hero={lead} liveImage={images?.[lead.slug]} variant={lead.variants[0]} />
                  </motion.div>
                </motion.div>

                <motion.div className="pointer-events-none absolute inset-x-0 bottom-38 flex justify-center" style={{ z: 80 }}>
                  <motion.span key={universeId} className="px-4 py-2" initial={{ scale: 1.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={SPRING}>
                    <UniverseLogo className="h-14 w-auto object-contain drop-shadow-[0_6px_24px_rgba(0,0,0,0.95)] md:h-20" universe={universeId} />
                  </motion.span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden"><Blade color={universe.accent} key={lead.slug} /></div>
          <LeadSelector accent={universe.accent} activeIndex={leadIndex} onPick={pickLead} slices={slices} />
          <button type="button" onClick={enter} className="label absolute bottom-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap bg-paper px-8 py-4 text-black">
            Enter universe →
          </button>
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-[#050507]" style={{ opacity: blackout }} />
        </div>
      </section>

      <div onClickCapture={(event) => event.target.closest('[data-burst], [data-stone]') && sfx.thump()}>
        <RelicVault onOpen={setLeaving} />
      </div>

      <section aria-label="Character slices" className="relative overflow-hidden bg-black py-12">
        <div className="relative z-10 mb-6 flex flex-col gap-3 px-4 md:flex-row md:items-end md:justify-between md:px-8">
          <h2 className="font-display text-5xl uppercase md:text-7xl">Choose a legend</h2>
          <UniverseSwitcher activeId={universeId} barId="bar-roster" className="grid grid-cols-4 gap-1 md:flex" onPick={pickUniverse} />
        </div>
        <div ref={roster} className="relative">
          <div className="grid grid-cols-2 gap-1 md:flex md:h-[64svh] md:min-h-96">
            {slices.map((hero, i) => (
              <motion.div key={hero.slug}
                className={`h-[40svh] min-w-0 md:h-auto md:flex-1 md:transition-[flex-grow] md:duration-300 md:hover:flex-2 md:focus-within:flex-2 ${slices.length % 2 && i === slices.length - 1 ? 'col-span-2' : ''}`}
                style={{ perspective: 1200 }}
                initial={{ x: 90, scale: 0.92, clipPath: CLOSED }}
                animate={rosterSeen ? { x: 0, scale: 1, ...shutter(i * 0.07) } : undefined}>
                <TiltCard hero={hero} liveImage={images?.[hero.slug]} onOpen={setLeaving} reduced={reduced} />
              </motion.div>
            ))}
          </div>
          {rosterSeen && <div className="pointer-events-none absolute inset-0 overflow-hidden"><Blade color={universe.accent} key={universeId} /></div>}
        </div>
      </section>

      <section aria-label="In memoriam" className="relative isolate overflow-hidden px-6 py-28 text-center" style={{ background: 'radial-gradient(ellipse 70% 30rem at 50% 0%, #c8a96a33, transparent 70%), #050507' }}>
        <MemorialBackdrop />
        <h2 className="text-5xl italic text-[#ead9ae] md:text-7xl" style={SERIF}>In Memoriam</h2>
        {MEMORIALS.map((person) => (
          <motion.article key={person.name} className="mx-auto max-w-3xl py-16" initial="hidden" whileInView="show"
            viewport={{ once: true, amount: 0.4 }} variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
            <motion.p variants={TRIBUTE} className="label text-gold">{person.years}</motion.p>
            <motion.h3 variants={TRIBUTE} className="mt-3 text-4xl text-[#f7f0df] md:text-6xl" style={SERIF}>{person.name}</motion.h3>
            <motion.p variants={TRIBUTE} className="mt-2 text-mute">{person.role}</motion.p>
            {person.quote && <motion.blockquote variants={TRIBUTE} className="mt-6 text-2xl italic md:text-3xl" style={SERIF}>“{person.quote}”</motion.blockquote>}
            <motion.p variants={TRIBUTE} className="label mt-4 text-mute">{person.source}</motion.p>
          </motion.article>
        ))}
      </section>

      <CastFooter onOpen={setLeaving} />
    </motion.div>
  );
}