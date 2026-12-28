import { useId, useState } from 'react';
import { getUniverseLogoSources } from '../lib/media';

const WORD = { fontFamily: 'var(--font-display)', letterSpacing: '0.04em' };

function Lockup({ title, width, from, to, className, children }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox={`0 0 ${width} 48`} role="img" aria-label={title} className={className} style={{ aspectRatio: `${width} / 48` }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="0.45" stopColor="#ffffff" />
          <stop offset="0.6" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>{children}</g>
      <text x="56" y="40" fill="currentColor" fontSize="42" textLength={width - 58} lengthAdjust="spacingAndGlyphs" style={WORD}>
        {title.toUpperCase()}
      </text>
    </svg>
  );
}

export function MarvelLogo({ className }) {
  return (
    <Lockup title="Marvel" width={204} from="#ff4d4f" to="#8f0f13" className={className}>
      <path d="M24 0 31 17l17 7-17 7-7 17-7-17-17-7 17-7z" />
    </Lockup>
  );
}

export function DcLogo({ className }) {
  return (
    <Lockup title="DC" width={126} from="#3b9bff" to="#06408f" className={className}>
      <path d="M2 46V24C2 11 12 2 24 2v44z" />
      <path d="M28 2c12 0 20 9 20 22v22H28z" />
    </Lockup>
  );
}

export function TheBoysLogo({ className }) {
  return (
    <Lockup title="The Boys" width={246} from="#ff5263" to="#7a0c18" className={className}>
      <path d="M0 46 16 2h11L11 46zM16 46 32 2h11L27 46zM32 46 40 24h11l-8 22z" />
    </Lockup>
  );
}

export function InvincibleLogo({ className }) {
  return (
    <Lockup title="Invincible" width={266} from="#ffb347" to="#c2410c" className={className}>
      <path d="M24 0 48 24H34L24 14 14 24H0z" />
      <path d="M24 22 48 46H34L24 36 14 46H0z" />
    </Lockup>
  );
}

const LOGOS = { marvel: MarvelLogo, dc: DcLogo, boys: TheBoysLogo, invincible: InvincibleLogo };

// Checks ImageKit (public/logos/<universe>.svg, then root) and local /logos/<universe>.svg before falling back to SVG.
export function UniverseLogo({ universe, className = 'h-8' }) {
  const sources = getUniverseLogoSources(universe);
  const [state, setState] = useState({ universe, attempt: 0, ok: false });
  const current = state.universe === universe ? state : { universe, attempt: 0, ok: false };
  const Logo = LOGOS[universe];
  const src = sources[current.attempt];

  return (
    <span className="inline-flex shrink-0 justify-center">
      {!current.ok && <Logo className={className} />}
      {src && (
        <img
          key={src}
          src={src}
          alt={current.ok ? universe : ''}
          onLoad={() => setState({ universe, attempt: current.attempt, ok: true })}
          onError={() => setState({ universe, attempt: current.attempt + 1, ok: false })}
          className={current.ok ? className : 'hidden'}
        />
      )}
    </span>
  );
}