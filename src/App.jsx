import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Atom, ChevronLeft, ChevronRight, Cpu, FlaskConical, Search } from 'lucide-react';
import HeroCard25D from './components/HeroCard25D';
import { API_URL, EXTRA_ROSTER, STAT_KEYS, UNIVERSE_LABELS, buildRoster } from './data/customPersonas';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const FILTERS = [['all', 'All Universes'], ['marvel', 'Marvel'], ['dc', 'DC'], ['boys', 'The Boys'], ['other', 'Invincible & Indie']];
const PAGE_SIZE = 36;
const DOCK_RADIUS = 20;
const TICKER = ['Marvel Archives', 'DC Archives', 'Vought Compound-V', 'Viltrumite Records'];
const VAULT = [
  { Icon: Cpu, title: 'Mark LXXXV Arc Reactor', tag: 'Stark Industries', color: '#38bdf8', text: 'The chest-mounted power core of the suit Tony Stark wears in Avengers: Endgame, feeding nanotech weapons that form on demand.' },
  { Icon: FlaskConical, title: 'Vought Compound-V', tag: 'Restricted serum', color: '#4ade80', text: 'The blue compound behind the supes of The Boys. Vought sold the public a story of heroes born, not made.' },
  { Icon: Atom, title: 'Viltrumite Smart Atoms', tag: 'Alien physiology', color: '#f87171', text: 'The cellular gift behind Viltrumite flight and durability in Invincible, passed from Nolan Grayson to his son Mark.' },
];

function Thumb({ hero, className }) {
  const [failed, setFailed] = useState(false);
  if (hero.thumb && !failed) {
    return <img src={hero.thumb} alt="" loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
  }
  return (
    <div className={`display-type flex items-center justify-center text-2xl ${className}`} style={{ background: `linear-gradient(135deg, ${hero.primary}, #0b0b12)` }}>
      {hero.name.slice(0, 2).toUpperCase()}
    </div>
  );
}

function Stage({ hero, filtered, filter, setFilter, query, setQuery, select, step, status, retry }) {
  const root = useRef(null);
  const dock = useRef(null);

  useGSAP(() => {
    gsap.to(root.current, { '--c1': hero.primary, '--c2': hero.secondary, duration: 1, ease: 'power2.out', overwrite: 'auto' });
  }, { scope: root, dependencies: [hero.id] });

  useGSAP(() => {
    gsap.fromTo('[data-watermark]', { xPercent: 30, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 1, ease: 'expo.out' });
    gsap.fromTo('[data-reveal]', { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out' });
    gsap.fromTo('[data-bar]', { scaleX: 0 }, { scaleX: (i, el) => Number(el.dataset.bar) / 100, duration: 0.9, stagger: 0.07, ease: 'power3.out' });
  }, { scope: root, dependencies: [hero.id], revertOnUpdate: true });

  const activeIndex = filtered.findIndex((item) => item.id === hero.id);
  const start = Math.max(0, activeIndex - DOCK_RADIUS);
  const dockItems = filtered.slice(start, start + DOCK_RADIUS * 2 + 1);

  useEffect(() => {
    const strip = dock.current;
    const active = strip?.querySelector('[aria-current="true"]');
    if (active) strip.scrollTo({ left: active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2, behavior: 'smooth' });
  }, [hero.id, filtered]);

  return (
    <section
      id="stage"
      ref={root}
      className="relative flex min-h-svh flex-col overflow-hidden"
      style={{
        '--c1': '#e62429',
        '--c2': '#f5b301',
        background: 'radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--c1) 45%, #060609) 0%, color-mix(in srgb, var(--c2) 14%, #060609) 40%, #060609 75%)',
      }}
    >
      <div data-watermark aria-hidden="true" className="display-type pointer-events-none absolute inset-x-0 top-[22%] select-none whitespace-nowrap text-center text-[19vw] leading-none text-white/[0.06]">
        {hero.watermark}
      </div>

      <header className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 py-4 lg:px-10">
        <p className="display-type text-2xl">MULTIVERSE <span style={{ color: 'var(--c1)' }}>//</span> ARCHIVE</p>
        <nav className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/10 bg-black/40 p-1 backdrop-blur">
          {FILTERS.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}
              className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition ${filter === key ? 'bg-white text-black' : 'text-white/70 hover:text-white'}`}>
              {label}
            </button>
          ))}
        </nav>
        <label className="flex w-full items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 sm:w-72">
          <Search className="h-4 w-4 text-white/50" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name, alias or team" aria-label="Search characters"
            className="w-full bg-transparent text-sm outline-none placeholder:text-white/40" />
        </label>
      </header>

      <p role="status" className="relative z-20 min-h-5 text-center text-xs text-white/60">
        {status === 'loading' && 'Decrypting 500+ character files…'}
        {status === 'error' && (
          <>The live archive is unreachable, so only the local roster is shown. <button type="button" onClick={retry} className="cursor-pointer underline">Retry</button></>
        )}
        {status === 'ready' && (filtered.length ? `${filtered.length} files match` : 'No files match that search')}
      </p>

      <div className="relative z-10 grid flex-1 items-center gap-6 px-4 lg:grid-cols-[1fr_minmax(22rem,1.2fr)_1fr] lg:px-10">
        <div className="order-2 space-y-4 lg:order-1">
          <span data-reveal className="inline-block rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em]" style={{ borderColor: 'var(--c1)' }}>
            {UNIVERSE_LABELS[hero.universe]}
          </span>
          <h1 data-reveal className="display-type break-words text-5xl leading-[0.95] xl:text-7xl">{hero.name}</h1>
          <p data-reveal className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">{hero.fullName}</p>
          <p data-reveal className="max-w-md text-sm leading-relaxed text-white/80">{hero.summary}</p>
          <blockquote data-reveal className="border-l-4 pl-4 text-lg font-semibold italic" style={{ borderColor: 'var(--c2)' }}>“{hero.quote}”</blockquote>
        </div>

        <div className="order-1 flex items-center justify-center gap-1 lg:order-2">
          <button type="button" aria-label="Previous character" onClick={() => step(-1)} className="z-20 cursor-pointer rounded-full border border-white/20 bg-black/40 p-2 hover:bg-white hover:text-black">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1"><HeroCard25D hero={hero} /></div>
          <button type="button" aria-label="Next character" onClick={() => step(1)} className="z-20 cursor-pointer rounded-full border border-white/20 bg-black/40 p-2 hover:bg-white hover:text-black">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <aside className="order-3 space-y-4 rounded-3xl border border-white/10 bg-black/40 p-5 backdrop-blur">
          <div data-reveal className="flex items-center justify-between gap-2">
            <span className="text-[11px] uppercase tracking-[0.25em] text-white/50">Threat class</span>
            <span className="rounded-full px-3 py-1 text-xs font-black uppercase" style={{ background: 'var(--c1)', textShadow: '0 1px 3px #000' }}>{hero.threat}</span>
          </div>
          <dl data-reveal className="space-y-2 text-sm">
            <div><dt className="text-[11px] uppercase tracking-[0.25em] text-white/50">Signature power</dt><dd className="font-semibold capitalize">{hero.signature}</dd></div>
            <div><dt className="text-[11px] uppercase tracking-[0.25em] text-white/50">Affiliation</dt><dd className="line-clamp-2 text-white/80">{hero.affiliation}</dd></div>
          </dl>
          <div className="space-y-2">
            {STAT_KEYS.map((key) => (
              <div key={key}>
                <div className="flex justify-between text-[11px] uppercase tracking-widest text-white/70"><span>{key}</span><span>{hero.stats[key]}</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div data-bar={hero.stats[key]} className="h-full origin-left" style={{ background: 'linear-gradient(90deg, var(--c1), var(--c2))' }} />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <div ref={dock} className="no-scrollbar relative z-10 mt-4 flex gap-2 overflow-x-auto px-4 py-4">
        {dockItems.map((item) => (
          <button key={item.id} type="button" onClick={() => select(item.id)} aria-current={item.id === hero.id} aria-label={item.name} title={item.name}
            className={`shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition ${item.id === hero.id ? 'border-white' : 'border-transparent opacity-55 hover:opacity-100'}`}>
            <Thumb hero={item} className="h-16 w-14" />
          </button>
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const track = useRef(null);
  useGSAP(() => {
    gsap.to(track.current, { xPercent: -50, duration: 30, repeat: -1, ease: 'none' });
  });
  return (
    <section aria-label="Archive ticker" className="overflow-hidden border-y border-white/10 bg-white py-4 text-black">
      <div ref={track} className="flex w-max">
        {[0, 1].map((half) => (
          <div key={half} aria-hidden={half === 1} className="flex shrink-0">
            {[...TICKER, ...TICKER].map((text, i) => (
              <span key={`${text}-${i}`} className="display-type whitespace-nowrap px-6 text-3xl">{text} <span className="pl-10 text-red-600">✦</span></span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Dossier({ hero }) {
  const root = useRef(null);
  const fill = useRef(null);
  const numbers = useRef({});
  const bars = useRef({});
  const progress = useRef(0);
  const heroRef = useRef(hero);
  const [charged, setCharged] = useState(false);

  const paint = useCallback(() => {
    const value = progress.current;
    STAT_KEYS.forEach((key) => {
      const current = Math.round(heroRef.current.stats[key] * value);
      numbers.current[key].textContent = current;
      bars.current[key].style.transform = `scaleX(${current / 100})`;
    });
    fill.current.style.transform = `scaleX(${value})`;
    setCharged(value >= 0.5);
  }, []);

  useEffect(() => {
    heroRef.current = hero;
    paint();
  }, [hero, charged, paint]);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: '+=1600',
      pin: true,
      scrub: 0.8,
      animation: gsap.to(progress, {
        current: 1,
        ease: 'none',
        onUpdate: paint,
      }),
    });
  }, { scope: root });

  return (
    <section ref={root} className="flex min-h-svh flex-col justify-center overflow-hidden bg-[#060609] px-4 py-4 lg:px-10">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-4 md:grid-cols-2">
        <HeroCard25D hero={hero} blueprintMode={!charged} />
        <div>
          <p className={`text-xs font-bold uppercase tracking-[0.3em] ${charged ? 'text-amber-300' : 'text-cyan-300'}`}>
            {charged ? '02 // Full Combat Output' : '01 // Schematic Wireframe'}
          </p>
          <h2 className="display-type mt-2 text-4xl lg:text-6xl">{hero.name}</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {STAT_KEYS.map((key) => (
              <div key={key} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <span ref={(el) => { numbers.current[key] = el; }} className="display-type text-3xl tabular-nums lg:text-5xl">0</span>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">{key}</p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                  <div ref={(el) => { bars.current[key] = el; }} className="h-full origin-left" style={{ background: hero.primary, transform: 'scaleX(0)' }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
            <div ref={fill} className="h-full origin-left bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-400" style={{ transform: 'scaleX(0)' }} />
          </div>
          <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-white/40">Scroll to power up</p>
        </div>
      </div>
    </section>
  );
}

function Roster({ filtered, activeId, choose, limit, loadMore }) {
  return (
    <section className="px-4 py-20 lg:px-10">
      <h2 className="display-type text-5xl">Full Roster</h2>
      <p className="mb-8 text-sm text-white/50">{filtered.length} matching files. Use the filters and search at the top of the page.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {filtered.slice(0, limit).map((hero) => (
          <button key={hero.id} type="button" onClick={() => choose(hero.id)}
            className="group cursor-pointer overflow-hidden rounded-2xl border bg-white/5 text-left transition hover:-translate-y-1"
            style={{ borderColor: hero.id === activeId ? hero.primary : '#ffffff1a' }}>
            <Thumb hero={hero} className="aspect-[3/4] w-full transition group-hover:scale-105" />
            <span className="relative block p-3">
              <span className="block truncate text-sm font-bold">{hero.name}</span>
              <span className="block truncate text-[10px] uppercase tracking-widest" style={{ color: hero.secondary }}>{UNIVERSE_LABELS[hero.universe]}</span>
              <span className="block truncate text-xs text-white/40">{hero.fullName}</span>
            </span>
          </button>
        ))}
      </div>
      {limit < filtered.length && (
        <button type="button" onClick={loadMore} className="mx-auto mt-10 block cursor-pointer rounded-full bg-white px-8 py-3 text-sm font-bold text-black">
          Load More
        </button>
      )}

      <h2 className="display-type mb-6 mt-24 text-5xl">Artifacts Vault</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {VAULT.map(({ Icon, title, tag, color, text }) => (
          <article key={title} className="rounded-3xl border border-white/10 p-8" style={{ background: `radial-gradient(circle at top right, ${color}33, #0b0b12 65%)` }}>
            <Icon className="h-10 w-10" style={{ color }} />
            <p className="mt-10 text-[10px] uppercase tracking-[0.3em] text-white/50">{tag}</p>
            <h3 className="display-type mt-2 text-3xl">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [roster, setRoster] = useState(EXTRA_ROSTER);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);
  const [activeId, setActiveId] = useState(EXTRA_ROSTER[0].id);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    fetch(API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed with ${response.status}`);
        return response.json();
      })
      .then((data) => {
        const next = buildRoster(data);
        setRoster(next);
        setActiveId(next[0].id);
        setStatus('ready');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error');
      });
    return () => controller.abort();
  }, [attempt]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return roster.filter((hero) =>
      (filter === 'all' || hero.universe === filter) &&
      (!needle || [hero.name, hero.fullName, hero.affiliation, ...hero.aliases].some((text) => text.toLowerCase().includes(needle))));
  }, [roster, filter, query]);

  const hero = roster.find((item) => item.id === activeId) || roster[0];

  useEffect(() => {
    setLimit(PAGE_SIZE);
    if (filtered.length) setActiveId((id) => (filtered.some((item) => item.id === id) ? id : filtered[0].id));
  }, [filtered]);

  const step = useCallback((direction) => {
    if (!filtered.length) return;
    setActiveId((id) => {
      const index = filtered.findIndex((item) => item.id === id);
      return filtered[(Math.max(index, 0) + direction + filtered.length) % filtered.length].id;
    });
  }, [filtered]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.target.closest?.('input, textarea, [contenteditable="true"]')) return;
      if (event.key === 'ArrowLeft') step(-1);
      if (event.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [hero.id, filtered, limit]);

  const choose = (id) => {
    setActiveId(id);
    window.setTimeout(() => document.getElementById('stage').scrollIntoView({ behavior: 'smooth' }), 120);
  };

  return (
    <main>
      <Stage hero={hero} filtered={filtered} filter={filter} setFilter={setFilter} query={query} setQuery={setQuery}
        select={setActiveId} step={step} status={status} retry={() => setAttempt((n) => n + 1)} />
      <Marquee />
      <Dossier hero={hero} />
      <Roster filtered={filtered} activeId={hero.id} choose={choose} limit={limit} loadMore={() => setLimit((n) => n + PAGE_SIZE)} />
    </main>
  );
}
