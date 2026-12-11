import { useId } from 'react';

// Shield with an "A" cut out of it. Colours follow the theme (--acc variables),
// so the mark is bright on dark and deeper green on light backgrounds.
export const SHIELD_PATH =
  'M32 4 L55 12 V30 C55 45 45 55 32 60 C19 55 9 45 9 30 V12 Z M32 18 L20.5 46 H27.5 L29.6 40.5 H34.4 L36.5 46 H43.5 Z M32 27.5 L33.2 34 H30.8 Z';

function Logo({ className = '' }) {
  const id = `logo-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'rgb(var(--acc-2))' }} />
          <stop offset="0.5" style={{ stopColor: 'rgb(var(--acc))' }} />
          <stop offset="1" style={{ stopColor: 'rgb(var(--acc-3))' }} />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} fillRule="evenodd" d={SHIELD_PATH} />
    </svg>
  );
}

export default Logo;
