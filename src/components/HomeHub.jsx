import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Portrait } from './CharacterStage';
import { UniverseLogo } from './UniverseLogos';
import { ROSTER, UNIVERSES, getHero } from '../data/multiverseRoster';

gsap.registerPlugin(useGSAP);

export default function HomeHub({ images, onSelect }) {
  const root = useRef(null);

  const { contextSafe } = useGSAP(() => {
    gsap.fromTo('[data-line]', { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.1, ease: 'power4.out' });
    gsap.fromTo('[data-intro]', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, delay: 0.35, ease: 'power3.out' });
  }, { scope: root });

  const open = contextSafe((slug) => {
    gsap.to(root.current, { opacity: 0, y: -24, duration: 0.4, ease: 'power2.in', overwrite: true, onComplete: () => onSelect(slug) });
  });

  return (
    <div ref={root} className="min-h-svh bg-ink">
      <header className="flex items-center justify-between border-b border-rule px-5 py-4 md:px-10">
        <span className="label flex items-center gap-3">
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path d="M2 21V3l10 10L22 3v18" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          MV // 26
        </span>
        <span className="label text-mute">{ROSTER.length} files</span>
      </header>

      <section className="grid items-end gap-8 border-b border-rule px-5 py-12 md:grid-cols-[2fr_1fr] md:px-10 md:py-20">
        <h1 aria-label="Multiverse Saga" className="font-display text-[19vw] uppercase leading-[0.95] md:text-[13vw]">
          {['Multiverse', 'Saga'].map((word) => (
            <span key={word} className="block overflow-hidden pt-[0.08em]"><span data-line className="block">{word}</span></span>
          ))}
        </h1>
        <p data-intro className="max-w-sm leading-relaxed text-mute">
          Four cinematic worlds, one archive. Meet the people behind the capes, in their own voices, from Marvel and DC to The Boys and Invincible.
        </p>
      </section>

      {UNIVERSES.map((universe) => (
        <section key={universe.id} data-intro aria-label={universe.name} className="border-b border-rule px-5 py-12 md:px-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <UniverseLogo universe={universe.id} className="h-8" />
              <h2 className="sr-only">{universe.name}</h2>
              <p className="mt-3 text-mute">{universe.tagline}</p>
            </div>
            <span className="h-px w-24" style={{ background: universe.accent }} />
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {universe.featuredSlugs.map(getHero).map((hero) => (
              <button key={hero.slug} type="button" onClick={() => open(hero.slug)} className="group text-left">
                <span className="relative block aspect-[3/4] overflow-hidden">
                  <span className="block h-full transition-transform duration-700 group-hover:scale-105">
                    <Portrait hero={hero} liveImage={images[hero.slug]} />
                  </span>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />
                </span>
                <span className="label mt-3 block" style={{ color: hero.accent }}>{hero.index}</span>
                <span className="mt-1 block font-display text-2xl uppercase md:text-3xl">{hero.name}</span>
                <span className="block text-sm text-mute">{hero.role}</span>
              </button>
            ))}
          </div>
        </section>
      ))}

      <footer className="px-5 py-12 md:px-10">
        <h2 className="label mb-6 text-mute">Complete index / {ROSTER.length} characters</h2>
        <ul className="grid gap-x-10 md:grid-flow-col md:grid-cols-2" style={{ gridTemplateRows: `repeat(${Math.ceil(ROSTER.length / 2)}, auto)` }}>
          {ROSTER.map((hero) => (
            <li key={hero.slug} className="border-b border-rule">
              <button type="button" onClick={() => open(hero.slug)} className="group flex w-full items-baseline gap-4 py-3 text-left">
                <span className="label text-mute">{hero.index}</span>
                <span className="font-display text-xl uppercase transition-transform group-hover:translate-x-2">{hero.name}</span>
                <span className="label ml-auto text-mute">— {hero.universeLabel}</span>
              </button>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
