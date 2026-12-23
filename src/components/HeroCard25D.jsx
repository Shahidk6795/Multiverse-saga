import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Atom, Flame, Shield, Zap } from 'lucide-react';

gsap.registerPlugin(useGSAP);

const EMBLEMS = { marvel: Shield, dc: Zap, boys: Flame, other: Atom };

const BADGES = [
  { position: 'left-0 top-[12%]', depth: 14, z: 70 },
  { position: 'right-0 top-[24%]', depth: 26, z: 100 },
  { position: 'left-0 bottom-[24%]', depth: 34, z: 120 },
  { position: 'right-0 bottom-[10%]', depth: 20, z: 85 },
];

export default function HeroCard25D({ hero, blueprintMode = false }) {
  const root = useRef(null);
  const card = useRef(null);
  const motion = useRef(null);
  const [failedSrc, setFailedSrc] = useState(null);
  const showImage = hero.image && failedSrc !== hero.image;
  const Emblem = EMBLEMS[hero.universe];

  useGSAP(() => {
    const options = { duration: 0.6, ease: 'power3.out' };
    motion.current = {
      rotateX: gsap.quickTo(card.current, 'rotationX', options),
      rotateY: gsap.quickTo(card.current, 'rotationY', options),
      badges: gsap.utils.toArray('[data-badge]').map((badge) => ({
        x: gsap.quickTo(badge, 'x', options),
        y: gsap.quickTo(badge, 'y', options),
      })),
    };
    gsap.to('[data-ring="outer"]', { rotation: 360, duration: 26, repeat: -1, ease: 'none' });
    gsap.to('[data-ring="inner"]', { rotation: -360, duration: 18, repeat: -1, ease: 'none' });
    gsap.to('[data-float]', { y: 8, duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.4 });
  }, { scope: root });

  useGSAP(() => {
    gsap.fromTo('[data-face]', { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(1.6)' });
  }, { scope: root, dependencies: [hero.id] });

  const tilt = (px, py) => {
    if (!motion.current) return;
    motion.current.rotateY(px * 44);
    motion.current.rotateX(py * -44);
    motion.current.badges.forEach((badge, i) => {
      badge.x(px * BADGES[i].depth * 2);
      badge.y(py * BADGES[i].depth * 2);
    });
  };

  const handleMouseMove = (event) => {
    const box = root.current.getBoundingClientRect();
    const clamp = gsap.utils.clamp(-0.5, 0.5);
    tilt(clamp((event.clientX - box.left) / box.width - 0.5), clamp((event.clientY - box.top) / box.height - 0.5));
  };

  return (
    <div
      ref={root}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => tilt(0, 0)}
      className="perspective-stage relative mx-auto flex w-full max-w-[27rem] items-center justify-center py-6"
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-full opacity-60 blur-3xl"
        style={{ background: `radial-gradient(circle, ${hero.primary} 0%, ${hero.secondary}55 40%, transparent 70%)` }}
      />
      <div data-ring="outer" className="pointer-events-none absolute aspect-square w-[96%] rounded-full border border-dashed" style={{ borderColor: `${hero.primary}99` }} />
      <div data-ring="inner" className="pointer-events-none absolute aspect-square w-[80%] rounded-full border-2" style={{ borderColor: `${hero.secondary}33`, borderTopColor: hero.secondary }} />

      <div ref={card} className="preserve-3d relative aspect-[3/4] w-[min(68%,34svh)] min-w-44">
        <div
          data-face
          className="absolute inset-0 overflow-hidden rounded-3xl border bg-[#0b0b12] shadow-2xl"
          style={{ borderColor: blueprintMode ? '#22d3ee' : `${hero.primary}aa`, boxShadow: `0 30px 80px -20px ${hero.primary}88` }}
        >
          {showImage ? (
            <img
              key={hero.image}
              src={hero.image}
              alt={hero.name}
              onError={() => setFailedSrc(hero.image)}
              className={`h-full w-full object-cover transition-[filter] duration-500 ${blueprintMode ? 'contrast-150 grayscale invert' : ''}`}
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center gap-4 px-4 pb-16 text-center ${blueprintMode ? 'contrast-150 grayscale invert' : ''}`}
              style={{ background: `radial-gradient(circle at 50% 35%, ${hero.primary}55, #0b0b12 65%)` }}
            >
              <div className="rotate-45 rounded-2xl border-2 p-5" style={{ borderColor: hero.secondary, boxShadow: `0 0 40px ${hero.primary}` }}>
                <Emblem className="h-12 w-12 -rotate-45" style={{ color: hero.secondary, filter: `drop-shadow(0 0 12px ${hero.primary})` }} />
              </div>
              <span className="mt-6 text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">{hero.threat}</span>
            </div>
          )}
          {blueprintMode && (
            <div
              className="absolute inset-0 bg-cyan-500/25 mix-blend-hard-light"
              style={{
                backgroundImage: 'linear-gradient(#22d3ee66 1px, transparent 1px), linear-gradient(90deg, #22d3ee66 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            >
              <div className="h-0.5 w-full animate-pulse bg-cyan-300 shadow-[0_0_20px_#22d3ee]" style={{ marginTop: '55%' }} />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4 pt-12">
            <p className="display-type truncate text-2xl leading-none">{hero.name}</p>
            <p className="truncate text-[10px] uppercase tracking-[0.25em] text-white/60">{blueprintMode ? 'Schematic scan' : hero.signature}</p>
          </div>
        </div>
      </div>

      {BADGES.map((badge, i) => (
        <div key={badge.position} data-badge className={`pointer-events-none absolute z-10 ${badge.position}`} style={{ translate: `0 0 ${badge.z}px` }}>
          <div data-float className="max-w-32 truncate rounded-full border bg-black/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest backdrop-blur" style={{ borderColor: `${hero.primary}88` }}>
            {hero.orbitals[i]}
          </div>
        </div>
      ))}
    </div>
  );
}
