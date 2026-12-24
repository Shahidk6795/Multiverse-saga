import { useState } from 'react';

const WORD = { fontFamily: 'var(--font-display)', letterSpacing: '0.08em' };

function Lockup({ title, width, accent, className, children }) {
  return (
    <svg viewBox={`0 0 ${width} 40`} role="img" aria-label={title} className={className} style={{ aspectRatio: `${width} / 40` }}>
      <g fill="none" stroke={accent} strokeWidth="2.5" strokeLinejoin="miter">{children}</g>
      <text x="48" y="31" fill="currentColor" fontSize="30" textLength={width - 52} lengthAdjust="spacingAndGlyphs" style={WORD}>
        {title.toUpperCase()}
      </text>
    </svg>
  );
}

export function MarvelLogo({ className, accent = '#e5383b' }) {
  return (
    <Lockup title="Marvel" width={160} accent={accent} className={className}>
      <path d="M20 3 35 11.5v17L20 37 5 28.5v-17z" />
      <path d="M20 10v20M11.5 15l17 10M28.5 15l-17 10" />
    </Lockup>
  );
}

export function DcLogo({ className, accent = '#2f7bff' }) {
  return (
    <Lockup title="DC" width={100} accent={accent} className={className}>
      <path d="M4 4h24v24H4z" />
      <path d="M12 12h24v24H12z" />
    </Lockup>
  );
}

export function TheBoysLogo({ className, accent = '#d62839' }) {
  return (
    <Lockup title="The Boys" width={196} accent={accent} className={className}>
      <path d="M8 36 18 4M18 36 28 4M28 36 38 4" />
      <path d="M2 24h38" />
    </Lockup>
  );
}

export function InvincibleLogo({ className, accent = '#f5c518' }) {
  return (
    <Lockup title="Invincible" width={208} accent={accent} className={className}>
      <path d="M4 22 20 6l16 16" />
      <path d="M4 35 20 19l16 16" />
    </Lockup>
  );
}

const LOGOS = { marvel: MarvelLogo, dc: DcLogo, boys: TheBoysLogo, invincible: InvincibleLogo };

// A file at public/logos/<universe>.svg replaces the built-in mark.
export function UniverseLogo({ universe, className = 'h-8' }) {
  const [status, setStatus] = useState({ universe: null, ok: false });
  const Logo = LOGOS[universe];
  const custom = status.universe === universe && status.ok;

  return (
    <span className="inline-flex shrink-0">
      {!custom && <Logo className={className} />}
      <img
        src={`/logos/${universe}.svg`}
        alt={custom ? universe : ''}
        onLoad={() => setStatus({ universe, ok: true })}
        onError={() => setStatus({ universe, ok: false })}
        className={custom ? className : 'hidden'}
      />
    </span>
  );
}
