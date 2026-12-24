import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Portrait } from './CharacterStage';
import { UniverseLogo } from './UniverseLogos';
import { ROSTER, UNIVERSES, getHero } from '../data/multiverseRoster';

gsap.registerPlugin(useGSAP);

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Ticks() {
  return ['left-2 top-2 border-l border-t', 'right-2 top-2 border-r border-t', 'bottom-2 left-2 border-b border-l', 'bottom-2 right-2 border-b border-r'].map((corner) => (
    <span key={corner} aria-hidden="true" className={`pointer-events-none absolute h-2.5 w-2.5 border-mute/60 ${corner}`} />
  ));
}

export default function HomeHub({ images, universeId, onUniverse, onSelect }) {
  const root = useRef(null);
  const stage = useRef(null);
  const readout = useRef(null);
  const crosshair = useRef(null);
  const [preview, setPreview] = useState(null);
  const [filter, setFilter] = useState('all');

  const universe = UNIVERSES.find((item) => item.id === universeId);
  const operatives = universe.featuredSlugs.map(getHero);
  const hero = operatives.find((item) => item.slug === preview) || operatives[0];
  const directory = ROSTER.filter((item) => filter === 'all' || item.universe === filter);

  const { contextSafe } = useGSAP(() => {
    if (reducedMotion()) return;
    gsap.to('[data-orbit]', { rotation: (i) => (i % 2 ? -360 : 360), svgOrigin: '400 400', duration: (i) => 70 + i * 30, repeat: -1, ease: 'none' });
    const mover = (target, property) => gsap.quickTo(target, property, { duration: 0.45, ease: 'power3.out' });
    crosshair.current = { x: mover('[data-cross-x]', 'x'), y: mover('[data-cross-y]', 'y') };
  }, { scope: root });

  useGSAP(() => {
    gsap.fromTo('[data-title]', { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: 'power4.out' });
    gsap.fromTo('[data-cell]', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out' });
  }, { scope: root, dependencies: [universeId] });

  useGSAP(() => {
    gsap.fromTo('[data-pedestal]', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
  }, { scope: root, dependencies: [hero.slug] });

  const open = contextSafe((slug) => {
    gsap.to(root.current, { opacity: 0, y: -24, duration: 0.35, ease: 'power2.in', overwrite: true, onComplete: () => onSelect(slug) });
  });

  const choose = (id) => {
    onUniverse(id);
    setPreview(null);
  };

  const showUniverse = (id) => {
    choose(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!direction) return;
      const index = UNIVERSES.findIndex((item) => item.id === universeId);
      onUniverse(UNIVERSES[(index + direction + UNIVERSES.length) % UNIVERSES.length].id);
      setPreview(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [universeId, onUniverse]);

  const track = (event) => {
    if (event.pointerType !== 'mouse' || !crosshair.current) return;
    const box = stage.current.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    crosshair.current.x(x);
    crosshair.current.y(y);
    gsap.set('[data-cross-x], [data-cross-y]', { opacity: 1 });
    readout.current.textContent = `X:${x.toFixed(1).padStart(5, '0')} // Y:${y.toFixed(1).padStart(5, '0')}`;
  };

  return (
    <div ref={root} className="bg-ink">
      <header className="sticky top-0 z-40 grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-rule bg-ink px-4 md:px-8">
        <span className="label flex items-center gap-2 md:gap-3">
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
            <path d="M2 21V3l10 10L22 3v18" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="hidden whitespace-nowrap sm:inline">MV // 26</span>
          <span className="h-1.5 w-1.5 animate-pulse" style={{ background: universe.accent }} />
          <span className="hidden whitespace-nowrap text-mute lg:inline">Sector {universe.sector} live</span>
        </span>
        <nav aria-label="Universes" className="flex h-full">
          {UNIVERSES.map((item) => (
            <button key={item.id} type="button" aria-label={item.name} aria-pressed={item.id === universeId} onClick={() => showUniverse(item.id)}
              className={`label relative h-full whitespace-nowrap px-2.5 lg:px-4 ${item.id === universeId ? 'text-paper' : 'text-mute hover:text-paper'}`}>
              {item.sector}<span className="hidden md:inline"> {item.name}</span>
              <span className={`absolute inset-x-0 bottom-0 h-0.5 ${item.id === universeId ? 'opacity-100' : 'opacity-0'}`} style={{ background: item.accent }} />
            </button>
          ))}
        </nav>
        <button type="button" onClick={() => document.getElementById('directory').scrollIntoView({ behavior: 'smooth' })} className="label justify-self-end whitespace-nowrap py-2">
          <span className="hidden sm:inline">Index </span>[{ROSTER.length}] ↓
        </button>
      </header>

      <section ref={stage} aria-label={`${universe.name} calibration stage`} onPointerMove={track} className="relative flex h-[calc(100svh-3.5rem)] min-h-[36rem] flex-col overflow-hidden">
        <div aria-hidden="true" className="blueprint absolute inset-0" />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: `radial-gradient(ellipse 55% 50% at 50% 62%, ${universe.accent}33, transparent 70%)` }} />
        <svg aria-hidden="true" viewBox="0 0 800 800" className="pointer-events-none absolute left-1/2 top-1/2 h-[110%] w-auto -translate-x-1/2 -translate-y-1/2" fill="none">
          <circle data-orbit cx="400" cy="400" r="270" stroke={universe.accent} strokeOpacity="0.45" strokeDasharray="260 180 40 1217" />
          <circle data-orbit cx="400" cy="400" r="330" stroke="#3f3f46" strokeDasharray="2 14" />
          <circle data-orbit cx="400" cy="400" r="385" stroke="#3f3f46" strokeDasharray="520 300 120 1479" />
        </svg>
        <div aria-hidden="true" data-cross-x className="pointer-events-none absolute inset-y-0 left-0 w-px bg-white/[0.07] opacity-0" />
        <div aria-hidden="true" data-cross-y className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.07] opacity-0" />

        <div className="relative min-h-0 flex-1">
          <p className="label absolute left-4 top-4 z-30 text-mute md:left-8">Sector {universe.sector} — {hero.name}</p>
          <p ref={readout} aria-hidden="true" className="label absolute right-8 top-4 z-30 hidden tabular-nums text-mute md:block">X:000.0 // Y:000.0</p>
          <p className="absolute right-8 top-14 z-30 hidden max-w-52 text-right text-sm leading-relaxed text-mute lg:block">{universe.tagline}</p>

          <h1 aria-label={universe.name} className="pointer-events-none absolute inset-x-0 top-[42%] z-10 overflow-hidden md:top-[12%] pt-[0.08em] text-center">
            <span key={universe.id} data-title className="block whitespace-nowrap font-display text-[19vw] uppercase leading-[0.95] md:text-[17vw]">{universe.name}</span>
          </h1>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[14%] z-20 flex justify-center">
            <div data-pedestal className="cut-fade h-full w-[min(72vw,48svh)] md:w-[min(34vw,56svh)]">
              <Portrait key={hero.slug} hero={hero} liveImage={images[hero.slug]} />
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[8%] z-20 md:bottom-[16%]">
            <div className="h-8 -translate-y-1/2 opacity-40 blur-xl" style={{ background: `linear-gradient(90deg, transparent 20%, ${universe.accent}, transparent 80%)` }} />
            <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent 8%, ${universe.accent}, #f4f4f5 50%, ${universe.accent}, transparent 92%)` }} />
          </div>
        </div>

        <div role="group" aria-label="Vanguard operatives" className="relative z-30 grid grid-cols-4 border-t border-rule bg-ink/90 md:absolute md:bottom-24 md:left-8 md:flex md:w-56 md:flex-col md:border-x md:border-b">
          {operatives.map((item) => (
            <button key={item.slug} type="button" aria-current={item.slug === hero.slug}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setPreview(item.slug)}
              onFocus={(event) => event.target.matches(':focus-visible') && setPreview(item.slug)}
              onClick={() => (item.slug === hero.slug ? open(item.slug) : setPreview(item.slug))}
              className={`label flex min-w-0 items-center justify-center gap-3 border-r border-rule px-1 py-3 last:border-r-0 md:justify-start md:border-b md:border-r-0 md:px-3 md:last:border-b-0 ${item.slug === hero.slug ? 'bg-recess text-paper' : 'text-mute'}`}>
              <span className="hidden md:inline" style={{ color: item.accent }}>{item.index}</span>
              <span className="truncate tracking-normal md:tracking-[0.18em]">{item.name}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => open(hero.slug)} className="label relative z-30 border-t border-rule bg-recess py-3 md:absolute md:bottom-24 md:right-8 md:border md:px-6">
          Open {hero.name} →
        </button>

        <div className="relative z-30 grid h-16 shrink-0 grid-cols-4 gap-px border-y border-rule bg-rule">
          {UNIVERSES.map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === universeId} onClick={() => choose(item.id)}
              className={`relative flex min-w-0 flex-col justify-center px-2 text-left md:px-8 ${item.id === universeId ? 'bg-recess' : 'bg-ink hover:bg-recess'}`}>
              <span className="absolute inset-x-0 top-0 h-0.5" style={{ background: item.id === universeId ? item.accent : 'transparent' }} />
              <span className="label text-mute">{item.sector}</span>
              <span className="truncate font-display text-sm uppercase md:text-2xl">{item.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section aria-label={`${universe.name} vanguard`} className="border-b border-rule">
        <div className="flex flex-wrap items-end justify-between gap-4 px-4 py-8 md:px-8">
          <h2 className="label text-mute">Vanguard operatives / Sector {universe.sector}</h2>
          <UniverseLogo universe={universe.id} className="h-7" />
        </div>
        <div className="grid grid-cols-2 gap-px border-t border-rule bg-rule md:grid-cols-4">
          {operatives.map((item) => (
            <button key={item.slug} data-cell type="button" onClick={() => open(item.slug)} className="group relative overflow-hidden bg-ink p-4 text-left md:p-6">
              <span aria-hidden="true" className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                style={{ background: `radial-gradient(ellipse at 50% 100%, ${item.accent}40, transparent 70%)` }} />
              <Ticks />
              <span className="relative block aspect-[3/4]">
                <Portrait hero={item} liveImage={images[item.slug]} />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />
              </span>
              <span className="label relative mt-3 block" style={{ color: item.accent }}>{item.index}</span>
              <span className="relative mt-1 block font-display text-2xl uppercase md:text-3xl">{item.name}</span>
              <span className="relative block text-sm text-mute">{item.role}</span>
            </button>
          ))}
        </div>
      </section>

      <footer id="directory" className="scroll-mt-14 px-4 py-12 md:px-8">
        <h2 className="font-display text-5xl uppercase md:text-7xl">Master directory</h2>
        <div className="mt-6 flex flex-wrap gap-px border-b border-rule">
          {[{ id: 'all', name: 'All' }, ...UNIVERSES].map((item) => (
            <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}
              className={`label border-b-2 px-3 py-3 ${filter === item.id ? 'border-paper text-paper' : 'border-transparent text-mute'}`}>
              {item.name}
            </button>
          ))}
        </div>
        <ul className="grid gap-x-10 md:grid-flow-col md:grid-cols-2" style={{ gridTemplateRows: `repeat(${Math.ceil(directory.length / 2)}, auto)` }}>
          {directory.map((item) => (
            <li key={item.slug} className="border-b border-rule">
              <button type="button" onClick={() => open(item.slug)} className="group flex w-full items-baseline gap-4 py-3 text-left">
                <span className="label text-mute">{item.index}</span>
                <span className="font-display text-xl uppercase transition-transform group-hover:translate-x-3">{item.name}</span>
                <span className="label ml-auto" style={{ color: item.accent }}>{item.universeLabel}</span>
              </button>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
