import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { UniverseLogo } from './UniverseLogos';
import { ROSTER } from '../data/multiverseRoster';

gsap.registerPlugin(useGSAP);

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

const EDGE_MASK = 'radial-gradient(ellipse 52% 60% at 50% 42%, black 55%, transparent 100%)';

// Callers key this by slug and variant, so the fallback chain restarts for each look.
function Portrait({ hero, variant, liveImage }) {
  const [failed, setFailed] = useState([]);
  const [loaded, setLoaded] = useState(null);
  const cutouts = [`${hero.slug}-${variant.id}.webp`, `${hero.slug}-${variant.id}.png`, `${hero.slug}.webp`, `${hero.slug}.png`].map((file) => `/heroes/${file}`);
  // The live photo shows one specific portrayal, so other actors never borrow it.
  const still = variant.id === hero.liveVariant ? liveImage : null;
  const src = [...cutouts, still].find((url) => url && !failed.includes(url));
  const isStill = src && !cutouts.includes(src);

  return (
    <div className="relative h-full w-full">
      {(!src || loaded !== src) && <div className="absolute inset-0"><Monogram hero={hero} accent={variant.accent} /></div>}
      {src && (
        <div className="absolute inset-0" style={isStill ? { maskImage: EDGE_MASK } : undefined}>
          <img
            key={src}
            src={src}
            alt={`${hero.name}, ${variant.actor}`}
            ref={(node) => { if (node?.complete && node.naturalWidth) setLoaded(src); }}
            onLoad={() => setLoaded(src)}
            onError={() => setFailed((list) => (list.includes(src) ? list : [...list, src]))}
            className={`h-full w-full grayscale-25 contrast-125 ${isStill ? 'object-cover object-top' : 'object-contain object-bottom'} ${loaded === src ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>
      )}
    </div>
  );
}

function Backdrop({ hero, variant, enabled }) {
  const sources = [`/videos/${hero.slug}-${variant.id}.mp4`, hero.bgVideo];
  const [attempt, setAttempt] = useState(0);
  const [ready, setReady] = useState(false);
  const src = sources[attempt];
  const playing = enabled && src && ready;

  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
      <div className={`absolute inset-0 transition-opacity duration-1000 ${playing ? 'opacity-0' : 'opacity-100'}`} style={{ background: `radial-gradient(ellipse at 50% 45%, ${variant.accent}38 0%, transparent 62%)` }} />
      {enabled && src && (
        <video
          key={src}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setReady(true)}
          onError={() => { setReady(false); setAttempt((value) => value + 1); }}
          className={`h-full w-full object-cover contrast-125 saturate-75 transition-opacity duration-1000 ${ready ? 'opacity-30' : 'opacity-0'}`}
        />
      )}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 25%, #0b0b0e 92%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0b0b0e 10%, transparent 65%)' }} />
    </div>
  );
}

export default function CharacterStage({ hero, variantId, liveImage, onHome, onSelect, onVariant }) {
  const variant = hero.variants.find((item) => item.id === variantId) || hero.variants[0];
  const lines = variant.dialogues;
  const root = useRef(null);
  const stage = useRef(null);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [bgReelEnabled, setBgReelEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const position = ROSTER.findIndex((item) => item.slug === hero.slug);
  const previous = ROSTER[(position - 1 + ROSTER.length) % ROSTER.length];
  const next = ROSTER[(position + 1) % ROSTER.length];
  const longest = Math.max(hero.leftWord.length, hero.rightWord.length);
  const sizes = { '--wide': `min(15vw, ${94 / longest}vw)`, '--narrow': `min(30vw, ${170 / longest}vw)` };

  useEffect(() => setQuoteIndex(0), [hero.slug, variant.id]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft') onSelect(previous.slug);
      if (event.key === 'ArrowRight') onSelect(next.slug);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previous.slug, next.slug, onSelect]);

  useGSAP(() => {
    gsap.fromTo(root.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform' });
  }, { scope: root });

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return undefined;
    const mover = (target) => gsap.quickTo(target, 'x', { duration: 0.7, ease: 'power3.out' });
    const cutout = mover('[data-cutout]');
    const words = mover('[data-words]');
    const onMove = (event) => {
      const offset = event.clientX / window.innerWidth - 0.5;
      cutout(offset * 28);
      words(offset * -16);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, { scope: root });

  useGSAP(() => {
    gsap.fromTo('[data-word]', { yPercent: 115 }, { yPercent: 0, duration: 0.85, ease: 'power4.out', stagger: 0.08 });
    gsap.fromTo('[data-watermark]', { xPercent: 14, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.1, ease: 'expo.out' });
      }, { scope: root, dependencies: [hero.slug] });

  useGSAP(() => {
    gsap.fromTo('[data-variant]', { x: 28, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: 'power3.out' });
  }, { scope: root, dependencies: [hero.slug, variant.id] });

  useGSAP(() => {
    gsap.fromTo('[data-quote]', { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'power4.out' });
  }, { scope: root, dependencies: [hero.slug, variant.id, quoteIndex] });

  const safeIndex = quoteIndex < lines.length ? quoteIndex : 0;
  const quote = lines[safeIndex];
  const pad = (value) => String(value).padStart(2, '0');

  const chooseQuote = (index) => {
    setQuoteIndex(index);
    stage.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };

  const word = 'block whitespace-nowrap font-display uppercase leading-[0.95] text-[length:var(--narrow)] md:text-[length:var(--wide)]';

  return (
    <div ref={root} className="bg-ink">
      <header className="sticky top-0 z-40 grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-rule bg-ink px-4 md:px-10">
        <button type="button" onClick={onHome} className="label justify-self-start py-2">← <span className="hidden md:inline">Back to vault</span><span className="md:hidden">Vault</span></button>
        <div className="flex items-center gap-3">
          <UniverseLogo universe={hero.universe} className="h-5 md:h-6" />
          <span className="label hidden text-mute lg:inline">{hero.universeLabel}</span>
        </div>
        <div className="flex items-center gap-3 justify-self-end md:gap-6">
          <button type="button" aria-pressed={bgReelEnabled} onClick={() => setBgReelEnabled((value) => !value)} className="label py-2 text-mute">
            <span className="hidden md:inline">BG </span>Reel: {bgReelEnabled ? 'on' : 'off'}
          </button>
          <button type="button" onClick={() => onSelect(next.slug)} className="label py-2"><span className="hidden md:inline">Next character </span>→</button>
        </div>
      </header>

      <section ref={stage} aria-label={hero.name} className="relative flex h-[calc(100svh-3.5rem)] min-h-[40rem] flex-col overflow-hidden" style={sizes}>
        <Backdrop key={`${hero.slug}-${variant.id}`} hero={hero} variant={variant} enabled={bgReelEnabled} />

        <div className="relative z-30 border-b border-rule bg-ink/85">
          <div aria-live="polite" className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-4 py-3 md:px-10">
            <p data-variant className="font-display text-2xl uppercase">{variant.actor}</p>
            <p data-variant className="label text-mute">{variant.era}</p>
            <p data-variant className="label" style={{ color: variant.accent }}>{variant.suit}</p>
          </div>
          {hero.variants.length > 1 && (
            <div role="group" aria-label="Actor and suit variants" className="grid grid-cols-2 gap-px border-t border-rule bg-rule md:flex">
              {hero.variants.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === variant.id} onClick={() => onVariant(item.id)}
                  className={`label flex-1 border-b-2 px-2 py-3 ${item.id === variant.id ? 'bg-panel text-paper' : 'bg-ink text-mute hover:text-paper'}`}
                  style={{ borderColor: item.id === variant.id ? item.accent : 'transparent' }}>
                  {new Set(hero.variants.map((entry) => entry.actor)).size > 1 ? item.actor : item.suit.split(' — ')[0]}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative min-h-0 flex-1">
          <div data-watermark aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 flex select-none items-center justify-center font-display text-[46vw] leading-none text-ghost md:text-[26vw]">
            {hero.index}
          </div>
          <h1 aria-label={hero.name} data-words className="pointer-events-none absolute inset-x-0 top-[3%] z-10 flex h-[94%] flex-col justify-between px-3 md:top-[18%] md:h-auto md:flex-row md:items-center md:px-6">
            <span className="block overflow-hidden pt-[0.08em]"><span key={`l-${hero.slug}`} data-word className={word}>{hero.leftWord}</span></span>
            <span className="block self-end overflow-hidden pt-[0.08em] md:self-auto"><span key={`r-${hero.slug}`} data-word className={word} style={{ color: variant.accent }}>{hero.rightWord}</span></span>
          </h1>
          <div className="pointer-events-none absolute inset-0 z-20 flex justify-center">
            <div data-cutout className="h-[78%] self-end md:h-full w-[min(92vw,68svh)] md:w-[min(44vw,62svh)]">
              <div data-variant className="cut-fade h-full w-full">
                <Portrait key={`${hero.slug}-${variant.id}`} hero={hero} variant={variant} liveImage={liveImage} />
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-30 border-t border-rule px-5 py-3 text-center">
          <div className="mx-auto flex h-24 max-w-xl items-center justify-center overflow-hidden">
            <p key={`${hero.slug}-${variant.id}-${safeIndex}`} data-quote aria-live="polite" className={`font-medium leading-snug ${quote.length > 90 ? 'text-sm sm:text-base' : 'text-base sm:text-lg'}`}>“{quote}”</p>
          </div>
          <div className="mt-1 flex items-center justify-between gap-4">
            <button type="button" onClick={() => setQuoteIndex((safeIndex + 1) % lines.length)} className="label py-2">
              Next line [{pad(safeIndex + 1)}/{pad(lines.length)}]
            </button>
            <a href="#dossier" onClick={(event) => { event.preventDefault(); document.getElementById('dossier').scrollIntoView({ behavior: 'smooth' }); }} className="label py-2 text-mute">
              Scroll for dossier ↓
            </a>
          </div>
        </div>
      </section>

      <section id="dossier" className="grid scroll-mt-14 border-t border-rule md:grid-cols-2">
        <div className="border-rule px-5 py-14 md:border-r md:px-10">
          <h2 className="label" style={{ color: variant.accent }}>Who they are</h2>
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
          <h2 className="label" style={{ color: variant.accent }}>Iconic dialogues</h2>
          <ol className="mt-6">
            {lines.map((line, index) => (
              <li key={line} className="border-t border-rule">
                <button type="button" onClick={() => chooseQuote(index)} aria-current={index === safeIndex} className="flex w-full gap-5 py-5 text-left">
                  <span className="label pt-1" style={{ color: index === safeIndex ? variant.accent : '#a1a1aa' }}>{pad(index + 1)}</span>
                  <span className="text-lg leading-snug text-mute hover:text-paper">
                    “{line}”
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <nav aria-label="Character switcher" className="grid grid-cols-2 border-t border-rule">
        {[['← Previous character', previous, 'border-r text-left'], ['Next character →', next, 'text-right']].map(([text, target, style]) => (
          <button key={text} type="button" onClick={() => onSelect(target.slug)} className={`border-rule px-5 py-10 hover:bg-panel md:px-10 ${style}`}>
            <span className="label block text-mute">{text}</span>
            <span className="mt-2 block font-display text-3xl uppercase md:text-5xl">{target.name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
