import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RelicVault from './RelicVault';
import { UniverseLogo } from './UniverseLogos';
import { MEMORIALS, ROSTER, UNIVERSES, castBadge } from '../data/multiverseRoster';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const jump = (id) => document.getElementById(id).scrollIntoView({ behavior: 'smooth' });

export default function HomeHub({ onSelect }) {
  const root = useRef(null);
  const [filter, setFilter] = useState('all');
  const rows = ROSTER.filter((item) => filter === 'all' || item.universe === filter);

  const { contextSafe } = useGSAP(() => {
    gsap.fromTo('[data-line]', { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.1, ease: 'power4.out' });
    gsap.fromTo('[data-intro]', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, delay: 0.35, ease: 'power3.out' });
    gsap.utils.toArray('[data-memorial]').forEach((card) => {
      gsap.fromTo(card, { opacity: 0.2, y: 36 }, { opacity: 1, y: 0, ease: 'none', scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 70%', scrub: 1 } });
    });
  }, { scope: root });

  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  const open = contextSafe((slug) => {
    gsap.to(root.current, { opacity: 0, duration: 0.35, ease: 'power2.in', overwrite: true, onComplete: () => onSelect(slug) });
  });

  const showUniverse = (id) => {
    setFilter(id);
    jump('roster');
  };

  return (
    <div ref={root} className="bg-ink">
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-4 border-b border-rule bg-ink px-4 md:px-10">
        <span className="label flex shrink-0 items-center gap-3">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path d="M2 21V3l10 10L22 3v18" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="hidden sm:inline">MV // 26</span>
        </span>
        <nav aria-label="Sections" className="flex gap-3 overflow-x-auto md:gap-8">
          {[['armory', 'Armory'], ['universes', 'Universes'], ['memoriam', 'In memoriam', 'Memorial'], ['roster', `Roster [${ROSTER.length}]`, 'Roster']].map(([id, text, short = text]) => (
            <button key={id} type="button" onClick={() => jump(id)} className="label whitespace-nowrap py-2 text-mute hover:text-paper">
              <span className="hidden md:inline">{text}</span><span className="md:hidden">{short}</span>
            </button>
          ))}
        </nav>
      </header>

      <section className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-between border-b border-rule">
        <div className="flex flex-1 flex-col justify-center px-4 py-12 md:px-10">
          <h1 aria-label="Multiverse Archive" className="font-display text-[20vw] uppercase leading-[0.95] md:text-[14vw]">
            {['Multiverse', 'Archive'].map((word) => (
              <span key={word} className="block overflow-hidden pt-[0.08em]"><span data-line className="block">{word}</span></span>
            ))}
          </h1>
          <p data-intro className="mt-6 max-w-md leading-relaxed text-mute">A relic vault and legends memorial for four worlds: the objects, the people we lost, and every face behind the suit.</p>
          <button data-intro type="button" onClick={() => jump('armory')} className="label mt-8 self-start py-2">Scroll into the Armory ↓</button>
        </div>
        <div id="universes" data-intro className="grid scroll-mt-14 grid-cols-2 gap-px border-t border-rule bg-rule md:grid-cols-4">
          {UNIVERSES.map((universe) => (
            <button key={universe.id} type="button" onClick={() => showUniverse(universe.id)} aria-label={`Show ${universe.name} characters`} className="flex h-24 flex-col items-center justify-center gap-2 bg-ink hover:bg-panel">
              <UniverseLogo universe={universe.id} className="h-7 max-w-[85%] md:h-9" />
              <span className="h-px w-10" style={{ background: universe.accent }} />
            </button>
          ))}
        </div>
      </section>

      <RelicVault onOpen={open} />

      <section id="memoriam" aria-label="In memoriam" className="scroll-mt-14 border-b border-rule bg-black px-5 py-20 md:px-10">
        <h2 className="label text-gold">In memoriam // Legends never die</h2>
        <div className="mt-10 grid gap-px border-y border-gold/30 bg-gold/30 md:grid-cols-2 lg:grid-cols-3">
          {MEMORIALS.map((person) => (
            <div key={person.name} className="bg-black">
              <article data-memorial className="flex h-full flex-col gap-4 py-10 md:px-8">
                <p className="label text-gold">{person.years}</p>
                <h3 className="font-display text-4xl uppercase">{person.name}</h3>
                <p className="text-sm text-mute">{person.role}</p>
                {person.quote && <blockquote className="mt-2 text-xl leading-snug">“{person.quote}”</blockquote>}
                <p className={person.quote ? 'label text-mute' : 'mt-2 text-xl leading-snug'}>{person.source}</p>
              </article>
            </div>
          ))}
        </div>
      </section>

      <section id="roster" aria-label="Roster" className="scroll-mt-14 px-5 py-16 md:px-10">
        <h2 className="font-display text-5xl uppercase md:text-8xl">Archive roster</h2>
        <div className="mt-6 flex flex-wrap gap-x-2 border-b border-rule">
          {[{ id: 'all', name: 'All' }, ...UNIVERSES].map((item) => (
            <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}
              className={`label border-b-2 px-3 py-3 ${filter === item.id ? 'border-paper text-paper' : 'border-transparent text-mute'}`}>
              {item.name}
            </button>
          ))}
        </div>
        <ul>
          {rows.map((item) => (
            <li key={item.slug} className="border-b border-rule">
              <button type="button" onClick={() => open(item.slug)} className="group grid w-full grid-cols-[2rem_1fr_auto] items-center gap-3 py-4 text-left md:grid-cols-[3rem_1fr_8rem_11rem]">
                <span className="label text-mute">{item.index}</span>
                <span className="font-display text-2xl uppercase transition-transform group-hover:translate-x-3 md:text-3xl">{item.name}</span>
                <span className="label justify-self-end md:justify-self-start" style={{ color: item.accent }}>{castBadge(item)}</span>
                <span className="hidden justify-self-end md:block"><UniverseLogo universe={item.universe} className="h-5" /></span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
