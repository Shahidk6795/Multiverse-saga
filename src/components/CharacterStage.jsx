import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence, motion, wrap,
  useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity,
} from 'framer-motion';
import { UniverseLogo } from './UniverseLogos';
import { ROSTER } from '../data/multiverseRoster';
import { getHeroCutoutSources, getHeroVideoSources } from '../lib/media';
import { sfx, toggleSfx, useSfxEnabled } from '../lib/sound';

const EASE = [0.16, 1, 0.3, 1];
export const SPRING = { type: 'spring', stiffness: 360, damping: 26 };
const EDGE_MASK = 'radial-gradient(ellipse 52% 60% at 50% 42%, black 55%, transparent 100%)';

const SHUT = 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)';
const SLANT = 'polygon(0% 0%, 100% 0%, 55% 100%, 0% 100%)';
const OPEN = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
const MONO = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' };
const titleLength = (entry) => entry.leftWord.length + entry.rightWord.length;
const titleSizeFor = (chars) => `clamp(2.2rem, min(${165 / chars}vw, 14svh), 9rem)`;
// The shortest name renders largest, so it sets one title height for the whole roster.
const TITLE_SLOT = titleSizeFor(Math.min(...ROSTER.map(titleLength)));
export const shutter = (delay = 0) => ({
  clipPath: [SHUT, SLANT, OPEN],
  transition: {
    default: { ...SPRING, delay },
    clipPath: { duration: 0.42, times: [0, 0.55, 1], ease: 'easeInOut', delay },
  },
  transitionEnd: { clipPath: 'none' },
});

export function Blade({ color }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -left-1/4 w-[150%]"
      style={{ background: `linear-gradient(90deg, transparent, ${color} 30%, #f4f4f5 50%, ${color} 70%, transparent)`, skewX: -18 }}
      initial={{ x: '-110%' }}
      animate={{ x: '110%' }}
      transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }}
    />
  );
}

export function useTiltStage(reduced) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 140, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 140, damping: 18, mass: 0.6 });

  useEffect(() => {
    px.set(0);
    py.set(0);
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return undefined;
    const onMove = (event) => {
      px.set(event.clientX / window.innerWidth - 0.5);
      py.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduced, px, py]);

  const range = [-0.5, 0.5];
  return {
    stage: { rotateX: useTransform(sy, range, [7, -7]), rotateY: useTransform(sx, range, [-10, 10]), transformStyle: 'preserve-3d' },
    back: { x: useTransform(sx, range, [60, -60]), y: useTransform(sy, range, [28, -28]), z: -40, scale: 1.08 },
    light: { x: useTransform(sx, range, [-120, 120]), y: useTransform(sy, range, [-70, 70]), z: -60 },
    hero: {
      x: useTransform(sx, range, [-38, 38]),
      y: useTransform(sy, range, [-16, 16]),
      z: 60,
      scale: useTransform(sy, range, [0.98, 1.03]),
    },
  };
}

export function KineticMarquee({ text, direction = -1, speed = 2.5, className = '' }) {
  const reduced = useReducedMotion();
  const offset = useMotionValue(direction < 0 ? 0 : -50);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 400, damping: 50 });
  const x = useTransform(offset, (value) => `${value}%`);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const boost = 1 + Math.min(Math.abs(velocity.get()) / 250, 10);
    offset.set(wrap(-50, 0, offset.get() + direction * speed * boost * (Math.min(delta, 64) / 1000)));
  });

  const copies = Array.from({ length: Math.max(4, 2 * Math.ceil(8 / text.length)) }, (_, i) => i);

  return (
    <div aria-hidden="true" className={`pointer-events-none select-none overflow-hidden whitespace-nowrap font-display text-[18vw] uppercase leading-[0.95] ${className}`}>
      <motion.div className="flex w-max" style={{ x }}>
        {[0, 1].map((half) => (
          <div key={half} className="flex">
            {copies.map((i) => (
              <span
                key={i}
                className="pr-[0.3em]"
                style={i % 2 ? { color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.18)' } : { color: 'rgba(244,244,245,0.14)' }}
              >
                {text}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function Monogram({ hero, accent }) {
  return (
    <svg viewBox="0 0 400 520" role="img" aria-label={hero.name} preserveAspectRatio="xMidYMax meet" className="h-full w-full">
      <path fill="#1c1c22" d="M200 40c52 0 84 40 84 98 0 40-14 74-36 93v34c60 14 112 40 128 92 10 34 14 90 16 163H8c2-73 6-129 16-163 16-52 68-78 128-92v-34c-22-19-36-53-36-93 0-58 32-98 84-98z" />
      <text x="200" y="328" textAnchor="middle" className="font-display" fontSize="120" fill={accent}>
        {hero.leftWord[0]}{hero.rightWord[0]}
      </text>
    </svg>
  );
}

export function Portrait({ hero, variant, liveImage }) {
  const [failed, setFailed] = useState([]);
  const [loaded, setLoaded] = useState(null);
  const cutouts = getHeroCutoutSources(hero.slug, variant.id, hero.variants.length > 1);
  const still = variant.id === hero.liveVariant ? liveImage : null;
  const src = [...cutouts, still].find((url) => url && !failed.includes(url));
  const isStill = src && !cutouts.includes(src);

  return (
    <div className="relative h-full w-full">
      {(!src || loaded !== src) && <div className="absolute inset-0"><Monogram accent={variant.accent} hero={hero}/></div>}
      {src && (
        <div className="absolute inset-0" style={isStill ? { maskImage: EDGE_MASK } : undefined}>
          <img
            key={src}
            src={src}
            alt={`${hero.name}, ${variant.actor}`}
            ref={(node) => { if (node?.complete && node.naturalWidth) setLoaded(src); }}
            onLoad={() => setLoaded(src)}
            onError={() => setFailed((list) => (list.includes(src) ? list : [...list, src]))}
            className={`h-full w-full contrast-115 saturate-110 drop-shadow-[0_14px_28px_rgba(0,0,0,0.85)] ${isStill ? 'object-cover object-top' : 'object-contain object-bottom'} ${loaded === src ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>
      )}
    </div>
  );
}

function Reel({ hero, enabled }) {
  const sources = getHeroVideoSources(hero.slug, hero.bgVideo);
  const [attempt, setAttempt] = useState(0);
  const [ready, setReady] = useState(false);
  const src = sources[attempt];

  if (!enabled || !src) return null;
  return (
    <motion.video
      key={src}
      aria-hidden="true"
      src={src}
      autoPlay
      muted
      loop
      playsInline
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      onCanPlay={() => setReady(true)}
      onError={() => { setReady(false); setAttempt((value) => value + 1); }}
      className="absolute inset-0 h-full w-full object-cover contrast-110"
    />
  );
}

export default function CharacterStage({ hero, variantId, liveImage, onHome, onSelect, onVariant }) {
  const variant = hero.variants.find((item) => item.id === variantId) || hero.variants[0];
  const lines = variant.dialogues;
  const stage = useRef(null);
  const sound = useSfxEnabled();
  const reduced = useReducedMotion();
  const tilt = useTiltStage(reduced);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [bgReelEnabled, setBgReelEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const position = ROSTER.findIndex((item) => item.slug === hero.slug);
  const previous = ROSTER[(position - 1 + ROSTER.length) % ROSTER.length];
  const next = ROSTER[(position + 1) % ROSTER.length];
  const titleSize = titleSizeFor(titleLength(hero));
  const suitKeys = Math.min(hero.variants.length, 9);
  const manyActors = new Set(hero.variants.map((entry) => entry.actor)).size > 1;
  const lookKey = `${hero.slug}-${variant.id}`;
  const readable = `color-mix(in srgb, ${variant.accent} 65%, white)`;

  const progress = useMotionValue(0);
  const { scrollY } = useScroll();
  const sinkY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : 64]);

  // Set on a suit change, so the panel slash does not double up with the character slash.
  const [suitSlash, setSuitSlash] = useState(null);
  const pickVariant = (id) => {
    sfx.click();
    setSuitSlash(`${hero.slug}-${id}`);
    onVariant(id);
  };

  useEffect(() => setQuoteIndex(0), [hero.slug, variant.id]);

  useEffect(() => {
    const urls = new Set();
    [previous, next].forEach((entry) => {
      // The stage can open on either the default suit or the live one.
      [entry.variants[0].id, entry.liveVariant].forEach((id) => {
        const [primary] = getHeroCutoutSources(entry.slug, id, entry.variants.length > 1);
        if (primary) urls.add(primary);
      });
    });
    urls.forEach((url) => { new Image().src = url; });
  }, [previous, next]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft') onSelect(previous.slug);
      if (event.key === 'ArrowRight') onSelect(next.slug);
      if (event.key === 'Escape') onHome();
      if (/^[1-9]$/.test(event.key) && !event.target.closest?.('button, a, input, textarea, select')) {
        const look = hero.variants[Number(event.key) - 1];
        if (look && look.id !== variant.id && !event.repeat) {
          sfx.click();
          setSuitSlash(`${hero.slug}-${look.id}`);
          onVariant(look.id);
        }
      }
      if (event.code === 'Space' && !event.target.closest('button, a, input, textarea, select')) {
        event.preventDefault();
        if (event.repeat) return;
        sfx.click();
        setQuoteIndex((value) => (value + 1) % variant.dialogues.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previous.slug, next.slug, onSelect, onHome, onVariant, hero, variant]);

  useEffect(() => {
    const track = () => {
      const dossier = document.getElementById('dossier');
      if (!dossier) return;
      const end = dossier.offsetTop + dossier.offsetHeight - window.innerHeight;
      progress.set(Math.min(1, Math.max(0, window.scrollY / Math.max(1, end))));
    };
    track();
    window.addEventListener('scroll', track, { passive: true });
    window.addEventListener('resize', track);
    return () => {
      window.removeEventListener('scroll', track);
      window.removeEventListener('resize', track);
    };
  }, [hero.slug, variant.id, progress]);

  const safeIndex = quoteIndex < lines.length ? quoteIndex : 0;
  const quote = lines[safeIndex];
  const pad = (value) => String(value).padStart(2, '0');

  const chooseQuote = (index) => {
    setQuoteIndex(index);
    stage.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'end' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="bg-[#050507]"
      onClickCapture={(event) => event.detail > 0 && event.target.closest('button')?.blur()}
    >
      <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left" style={{ background: variant.accent, scaleX: progress }} />
      <header className="sticky top-0 z-40 grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-rule bg-ink px-4 md:px-10">
        <button type="button" onClick={onHome} className="label justify-self-start py-2">← <span className="hidden md:inline">Back to vault</span><span className="md:hidden">Vault</span></button>
        <div className="flex items-center justify-center">
          <UniverseLogo className="h-5 md:h-6" universe={hero.universe}/>
        </div>
        <div className="flex items-center gap-3 justify-self-end md:gap-6">
          <button type="button" data-sfx-toggle aria-pressed={sound} onClick={toggleSfx} className="label whitespace-nowrap py-2 text-mute">SFX: {sound ? 'on' : 'off'}</button>
          <button type="button" aria-pressed={bgReelEnabled} onClick={() => setBgReelEnabled((value) => !value)} className="label whitespace-nowrap py-2 text-mute">
            <span className="hidden md:inline">BG </span>Reel: {bgReelEnabled ? 'on' : 'off'}
          </button>
          <button type="button" aria-label="Next character" onClick={() => onSelect(next.slug)} className="label py-2"><span className="hidden md:inline">Next character </span>→</button>
        </div>
      </header>

      <section ref={stage} aria-label={hero.name} className="relative flex flex-col overflow-hidden bg-[#050507] md:h-[calc(100svh-3.5rem)] md:min-h-152">
        <h1
          aria-label={hero.name}
          className="pointer-events-none relative z-20 flex shrink-0 items-center justify-start gap-[0.25em] whitespace-nowrap px-4 font-display uppercase leading-none md:px-8"
          style={{ fontSize: titleSize, height: `calc(${TITLE_SLOT} * 1.08 + 1rem)` }}
        >
          {[hero.leftWord, hero.rightWord].map((part, i) => (
            <span key={i} aria-hidden="true" className="block overflow-hidden pt-[0.08em]">
              <motion.span
                key={hero.slug}
                className="block"
                initial={{ y: '115%', skewY: 8 }}
                animate={{ y: '0%', skewY: 0 }}
                transition={{ ...SPRING, delay: i * 0.07 }}
                style={{ color: i ? variant.accent : undefined }}
              >
                {part}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="relative flex flex-col md:block md:min-h-0 md:flex-1">
          <div className="relative h-[52svh] md:absolute md:inset-0 md:h-auto" style={{ perspective: 1200 }}>
            <motion.div className="absolute inset-0" style={tilt.stage}>
              <motion.div
                className="absolute inset-y-0 right-0 w-full [clip-path:polygon(18%_0,100%_0,100%_100%,0%_100%)] md:w-[66%]"
                style={{ z: -90, scale: 1.1 }}
                initial={false}
                animate={{ backgroundColor: variant.accent }}
                transition={{ duration: 0.3 }}
              >
                <Reel enabled={bgReelEnabled} hero={hero} key={hero.slug}/>
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_0%,transparent_28%),linear-gradient(to_right,var(--color-ink)_0%,transparent_34%),radial-gradient(ellipse_at_center,transparent_55%,rgba(11,11,14,0.65)_100%)]" />
                {suitSlash === lookKey && <Blade color={variant.accent} key={lookKey}/>}
              </motion.div>

              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute left-[20%] top-0 h-full w-[60%]"
                style={{ ...tilt.light, background: `radial-gradient(closest-side, ${variant.accent}99, transparent)` }}
              />

              <motion.div className="absolute inset-x-0 top-[6%]" style={tilt.back}>
                <motion.div key={hero.slug} initial={{ x: 120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={SPRING}>
                  <KineticMarquee direction={-1} text={hero.leftWord}/>
                  <KineticMarquee direction={1} text={hero.rightWord}/>
                </motion.div>
              </motion.div>

              <motion.div className="pointer-events-none absolute inset-x-0 bottom-0 h-full md:left-[28%] md:right-auto md:w-[40%]" style={tilt.hero}>
                <motion.div className="absolute inset-0" style={{ y: sinkY }}>
                  <AnimatePresence initial>
                    <motion.div
                      key={lookKey}
                      className="absolute inset-0"
                      initial={{ x: 90, scale: 0.92, clipPath: SHUT }}
                      animate={{ x: 0, scale: 1, ...shutter() }}
                      exit={{ opacity: 0, x: -60, transition: { duration: 0.14 } }}
                    >
                      <Portrait hero={hero} liveImage={liveImage} variant={variant}/>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          <div className="relative z-30 flex flex-col justify-end gap-5 px-5 py-5 md:h-full md:w-[32%] md:px-8">
            <motion.div key={lookKey} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
              {[
                [variant.actor, 'font-display text-3xl uppercase leading-none md:text-4xl'],
                [variant.suit, 'label mt-2 text-mute'],
              ].map(([text, style], i) => (
                <div key={i} className="overflow-hidden">
                  <motion.p className={style} variants={{ hidden: { y: '100%' }, show: { y: '0%', transition: SPRING } }}>
                    {text}
                  </motion.p>
                </div>
              ))}
            </motion.div>

            {hero.variants.length > 1 && (
              <div role="group" aria-label="Actor and suit variants" className="flex flex-wrap border-b border-rule">
                {hero.variants.map((item) => {
                  const active = item.id === variant.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      aria-label={`${item.actor}, ${item.suit}`}
                      onClick={() => pickVariant(item.id)}
                      className={`label relative min-h-11 px-3 py-2.5 transition-colors ${active ? 'text-paper' : 'text-mute hover:text-paper'}`}
                    >
                      {manyActors ? item.actor.split(' ')[0] : item.suit.split(' — ')[0]}
                      {active && (
                        <motion.span
                          layoutId={`variant-bar-${hero.slug}`}
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-px h-0.75"
                          style={{ background: variant.accent }}
                          transition={SPRING}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            <div>
              <div aria-live="polite" className="flex min-h-16 items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${lookKey}-${safeIndex}`}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className={`font-medium leading-snug ${quote.length > 90 ? 'text-xs sm:text-sm' : 'text-base md:text-lg'}`}
                  >
                    “{quote}”
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={() => { sfx.click(); setQuoteIndex((safeIndex + 1) % lines.length); }} className="label min-h-11 hover:text-paper">
                  Next line [{pad(safeIndex + 1)}/{pad(lines.length)}]
                </button>
                <button type="button" onClick={() => document.getElementById('dossier')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })} className="label min-h-11 text-mute hover:text-paper">
                  Scroll for dossier ↓
                </button>
              </div>
            </div>
          </div>
        </div>

        {!reduced && (
          <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
            <Blade color={variant.accent} key={hero.slug}/>
          </div>
        )}

        <div aria-hidden="true" className="pointer-events-none absolute bottom-3 right-4 z-30 hidden items-center gap-2 border border-rule bg-black/70 px-3 py-1.5 text-[10px] uppercase tracking-widest text-mute md:flex" style={MONO}>
          {[
            ['←/→', 'Hero'],
            suitKeys > 1 && [`1–${suitKeys}`, 'Suit'],
            ['Space', 'Line'],
            ['Esc', 'Vault'],
          ].filter(Boolean).map(([keys, action], i) => (
            <span key={action} className="flex items-center gap-2 whitespace-nowrap">
              {i > 0 && <span>•</span>}
              <span><span className="text-paper">[{keys}]</span> {action}</span>
            </span>
          ))}
        </div>
      </section>

      <section id="dossier" className="grid scroll-mt-14 border-t border-rule md:grid-cols-2">
        <div className="border-rule px-5 py-14 md:border-r md:px-10">
          <h2 className="label" style={{ color: readable }}>Who they are</h2>
          <p className="mt-6 text-xl leading-relaxed sm:text-2xl">{variant.whoTheyAre}</p>
          <dl className="mt-10">
            {[['Portrayed by', variant.actor], ['Suit / Edition', variant.suit], ['Era', variant.era], ['Universe', hero.universeLabel], ['Affiliation', hero.affiliation]].map(([term, value]) => (
              <div key={term} className="grid grid-cols-[8rem_1fr] gap-4 border-t border-rule py-3">
                <dt className="label text-mute">{term}</dt>
                <dd className="text-sm">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="border-t border-rule px-5 py-14 md:border-t-0 md:px-10">
          <h2 className="label" style={{ color: readable }}>Iconic dialogues</h2>
          <ol className="mt-6">
            {lines.map((line, index) => (
              <li key={line} className="border-t border-rule">
                <button type="button" onClick={() => chooseQuote(index)} aria-current={index === safeIndex} className="group flex w-full gap-5 py-5 text-left">
                  <span className="label pt-1" style={{ color: index === safeIndex ? readable : '#a1a1aa' }}>{pad(index + 1)}</span>
                  <span className="text-lg leading-snug text-mute group-hover:text-paper">“{line}”</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <nav aria-label="Character switcher" className="grid grid-cols-2 border-t border-rule">
        {[['← Previous character', previous, 'border-r text-left'], ['Next character →', next, 'text-right']].map(([text, target, style]) => (
          <button key={text} type="button" onClick={() => { window.scrollTo(0, 0); onSelect(target.slug); }} className={`border-rule px-5 py-10 hover:bg-panel md:px-10 ${style}`}>
            <span className="label block text-mute">{text}</span>
            <span className="mt-2 block font-display text-3xl uppercase md:text-5xl">{target.name}</span>
          </button>
        ))}
      </nav>
    </motion.div>
  );
}