import { motion } from 'framer-motion';
import { C, MONO, SANS, useStepper } from './shared';

/*
 * Property Listing System, as a running app:
 * 0 query typed · 1 first request: cache MISS -> MongoDB · 2 results
 * 3 same query again: cache HIT · 4 results + saved to favourites · 5 hold
 */
const STEPS = 6;

const FILTERS = ['Beds 2', 'Baths 2+', '≤ $2,500', 'Apartment', '+11 filters'];

const LISTINGS = [
  { title: 'Harbour View Apartment', meta: '2 bd · 2 ba · 1,120 sqft', price: '$2,350', hue: ['#134e4a', '#0f766e'] },
  { title: 'Garden Court Residence', meta: '2 bd · 2 ba · 1,040 sqft', price: '$2,180', hue: ['#365314', '#4d7c0f'] },
  { title: 'Skyline Loft', meta: '2 bd · 2 ba · 980 sqft', price: '$2,420', hue: ['#422006', '#a16207'] },
];

const NODES = [
  { label: 'Client', sub: 'search UI', y: 98 },
  { label: 'Express API', sub: 'JWT ✓ · validate', y: 160 },
  { label: 'Redis', sub: 'cache', y: 222 },
  { label: 'MongoDB', sub: 'listings', y: 284 },
];
const LANE = 590;

function House({ x, y, hue, id }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={`pl-h${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={hue[0]} />
          <stop offset="100%" stopColor={hue[1]} />
        </linearGradient>
      </defs>
      <rect width="76" height="50" rx="7" fill={`url(#pl-h${id})`} />
      <path d="M22 36 V24 L38 13 L54 24 V36 Z" fill="rgba(255,255,255,.85)" />
      <rect x="34" y="27" width="8" height="9" fill={hue[0]} />
    </g>
  );
}

function PropertyVisual() {
  const { ref, step: liveStep, running } = useStepper(STEPS, 1800);
  const step = running ? liveStep : 4;
  const showResults = step === 2 || step >= 4;
  const hit = step >= 3;
  const cacheLabel = step === 0 ? '' : hit ? 'HIT' : 'MISS';

  const missPath = [NODES[0].y, NODES[1].y, NODES[2].y, NODES[3].y, NODES[2].y, NODES[1].y, NODES[0].y];
  const hitPath = [NODES[0].y, NODES[1].y, NODES[2].y, NODES[1].y, NODES[0].y];

  return (
    <svg ref={ref} viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Property search app: filters, results, and the request path through the API, Redis cache and MongoDB">
      <defs>
        <clipPath id="pl-q">
          <motion.rect x="44" y="46" height="24" initial={false} animate={{ width: step === 0 && running ? [0, 290] : 290 }} transition={{ duration: step === 0 && running ? 1.2 : 0 }} />
        </clipPath>
      </defs>
      <rect width="640" height="360" fill={C.bg} />

      {/* App bar */}
      <rect width="640" height="34" fill={C.panel} />
      <rect x="14" y="10" width="14" height="14" rx="4" fill={C.amber} />
      <text x="36" y="21" fill={C.text} fontFamily={SANS} fontSize="12" fontWeight="600">
        Listings
      </text>
      <text x="520" y="21" textAnchor="end" fill={C.muted} fontFamily={SANS} fontSize="10.5">
        Saved
      </text>
      <motion.text x="534" y="21" textAnchor="middle" fontFamily={SANS} fontSize="11" animate={{ fill: step >= 4 ? C.red : C.muted }}>
        ♥ {step >= 4 ? 3 : 2}
      </motion.text>
      <rect x="556" y="9" width="70" height="16" rx="8" fill="rgba(52,211,153,.12)" />
      <text x="591" y="21" textAnchor="middle" fill={C.green} fontFamily={MONO} fontSize="9">
        JWT ✓
      </text>

      {/* Search */}
      <rect x="16" y="44" width="364" height="28" rx="9" fill={C.panel} stroke={step === 0 && running ? C.amber : C.border} strokeOpacity=".8" />
      <circle cx="31" cy="57" r="5" fill="none" stroke={C.muted} strokeWidth="1.5" />
      <path d="M35 61 L39 65" stroke={C.muted} strokeWidth="1.5" />
      <g clipPath="url(#pl-q)">
        <text x="46" y="62" fill={C.text} fontFamily={SANS} fontSize="11">
          2 bed apartment · balcony · under $2,500
        </text>
      </g>

      {/* Filter chips */}
      {(() => {
        let x = 16;
        return FILTERS.map((f, i) => {
          const w = f.length * 5.6 + 18;
          const chip = (
            <g key={f}>
              <rect x={x} y="80" width={w} height="20" rx="10" fill={i === FILTERS.length - 1 ? 'transparent' : 'rgba(251,191,36,.1)'} stroke={i === FILTERS.length - 1 ? C.border : 'rgba(251,191,36,.35)'} />
              <text x={x + w / 2} y="94" textAnchor="middle" fill={i === FILTERS.length - 1 ? C.muted : C.amber} fontFamily={SANS} fontSize="9.5">
                {f}
              </text>
            </g>
          );
          x += w + 6;
          return chip;
        });
      })()}

      {/* Results */}
      <text x="16" y="122" fill={C.muted} fontFamily={MONO} fontSize="9.5">
        {showResults ? `3 results · ${hit ? 'served from cache' : 'from MongoDB'}` : 'searching…'}
      </text>
      {LISTINGS.map((l, i) => (
        <motion.g
          key={l.title}
          initial={false}
          animate={{ opacity: showResults ? 1 : 0.15, x: showResults ? 0 : -8 }}
          transition={{ duration: running ? 0.35 : 0, delay: running && showResults ? (hit ? 0 : i * 0.12) : 0 }}
        >
          <rect x="16" y={132 + i * 72} width="364" height="64" rx="11" fill={C.panel} stroke={C.border} />
          <House x={24} y={139 + i * 72} hue={l.hue} id={i} />
          <text x="112" y={158 + i * 72} fill={C.text} fontFamily={SANS} fontSize="12" fontWeight="600">
            {l.title}
          </text>
          <text x="112" y={176 + i * 72} fill={C.muted} fontFamily={SANS} fontSize="10">
            {l.meta}
          </text>
          <text x="366" y={158 + i * 72} textAnchor="end" fill={C.lime} fontFamily={MONO} fontSize="12" fontWeight="600">
            {l.price}
          </text>
          <text x="366" y={176 + i * 72} textAnchor="end" fill={C.muted} fontFamily={SANS} fontSize="9.5">
            /month
          </text>
          <motion.text
            x="112"
            y={190 + i * 72}
            fontFamily={SANS}
            fontSize="10"
            initial={false}
            animate={{ fill: i === 1 && step >= 4 ? C.red : C.dim }}
          >
            {i === 1 && step >= 4 ? '♥ saved' : '♡ save'}
          </motion.text>
        </motion.g>
      ))}

      {/* Request path */}
      <rect x="392" y="44" width="232" height="300" rx="12" fill={C.panel} stroke={C.border} />
      <text x="406" y="66" fill={C.muted} fontFamily={MONO} fontSize="9.5">
        REQUEST PATH
      </text>
      <line x1={LANE} x2={LANE} y1={NODES[0].y} y2={NODES[3].y} stroke={C.border} strokeWidth="2" />
      {NODES.map((n, i) => {
        const isRedis = i === 2;
        const isMongo = i === 3;
        const active = (isMongo && step === 1) || (isRedis && step >= 1);
        const color = isRedis ? (hit ? C.green : C.amber) : C.green;
        return (
          <g key={n.label}>
            <line x1="552" x2={LANE} y1={n.y} y2={n.y} stroke={C.border} strokeWidth="2" />
            <motion.rect
              x="406"
              y={n.y - 20}
              width="146"
              height="40"
              rx="9"
              fill={C.panel2}
              initial={false}
              animate={{ stroke: active ? color : C.border, opacity: isMongo && hit ? 0.45 : 1 }}
            />
            <text x="418" y={n.y - 3} fill={C.text} fontFamily={SANS} fontSize="11" fontWeight="600">
              {n.label}
            </text>
            <text x="418" y={n.y + 12} fill={C.muted} fontFamily={MONO} fontSize="9">
              {n.sub}
            </text>
            {isRedis && cacheLabel && (
              <motion.g key={cacheLabel} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ transformOrigin: '520px 222px' }}>
                <rect x="498" y={n.y - 10} width="44" height="20" rx="6" fill={hit ? 'rgba(52,211,153,.15)' : 'rgba(251,191,36,.15)'} />
                <text x="520" y={n.y + 4} textAnchor="middle" fill={hit ? C.green : C.amber} fontFamily={MONO} fontSize="10" fontWeight="700">
                  {cacheLabel}
                </text>
              </motion.g>
            )}
          </g>
        );
      })}

      {running && (step === 1 || step === 3) && (
        <motion.circle
          key={step}
          cx={LANE}
          r="5"
          initial={{ cy: NODES[0].y }}
          animate={{
            cy: step === 1 ? missPath : hitPath,
            fill: step === 1 ? [C.amber, C.amber, C.amber, C.green, C.green, C.green, C.green] : [C.amber, C.amber, C.green, C.green, C.green],
          }}
          transition={{ duration: step === 1 ? 1.6 : 0.9, ease: 'easeInOut' }}
          style={{ filter: `drop-shadow(0 0 6px ${C.green})` }}
        />
      )}

      <text x="406" y="332" fill={hit ? C.green : C.amber} fontFamily={MONO} fontSize="9.5">
        {step === 0 ? 'waiting for query…' : hit ? '2nd query · cache HIT' : '1st query · MISS → MongoDB'}
      </text>
    </svg>
  );
}

export default PropertyVisual;
