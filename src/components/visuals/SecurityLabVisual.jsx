import { motion } from 'framer-motion';
import { C, MONO, SANS, useStepper } from './shared';

// The six attacks from github.com/AltamashAhmad/api-security-lab (results/REPORT.md).
const ATTACKS = [
  { code: 'API1', name: 'Broken object auth', req: 'GET /bookings/1   (as another user)', fix: 'bola', before: '200', after: '404' },
  { code: 'API2', name: 'Forged alg "none"', req: 'Authorization: Bearer eyJhbGciOiJub25lIn0.…', fix: 'token', before: '200', after: '401' },
  { code: 'API2', name: 'Expired token', req: 'token used 16 min after login', fix: 'token', before: '200', after: '401' },
  { code: 'API3', name: 'Mass assignment', req: 'PATCH /bookings/1  {"status":"paid","price":0}', fix: 'massAssignment', before: 'saved', after: '400' },
  { code: 'API6', name: 'Race condition', req: '20 × POST /bookings   (same slot, at once)', fix: 'race', before: '20 stored', after: '1 stored', burst: true },
  { code: 'API4', name: 'Password guessing', req: '30 × POST /login   (wrong password)', fix: 'loginRateLimit', before: '0 × 429', after: '25 × 429', burst: true },
];

const Y = 186; // y of the request line
const X = { attacker: 128, apiIn: 258, apiOut: 382, db: 508 };

function Packet({ fixed, delay = 0, dy = 0 }) {
  const out = '#FBBF24';
  const back = fixed ? C.green : C.red;
  const path = fixed
    ? { cx: [X.attacker, X.apiIn - 6, X.attacker], fill: [out, back, back], times: [0, 0.5, 1] }
    : {
        cx: [X.attacker, X.apiIn, X.apiOut, X.db, X.apiOut, X.apiIn, X.attacker],
        fill: [out, out, out, back, back, back, back],
        times: [0, 0.18, 0.32, 0.5, 0.68, 0.82, 1],
      };
  return (
    <motion.circle
      r={5}
      cy={Y + dy}
      initial={{ cx: X.attacker, opacity: 0 }}
      animate={{ cx: path.cx, fill: path.fill, opacity: [0, 1, 1, 1, 1, 1, 0].slice(0, path.cx.length) }}
      transition={{ duration: fixed ? 1.3 : 2, times: path.times, delay, ease: 'easeInOut' }}
      style={{ filter: `drop-shadow(0 0 6px ${fixed ? C.green : C.amber})` }}
    />
  );
}

function SecurityLabVisual() {
  const { ref, step, running } = useStepper(ATTACKS.length * 2, 2600);
  const shown = running ? step : ATTACKS.length * 2 - 1;
  const index = Math.floor(shown / 2);
  const fixed = shown % 2 === 1;
  const attack = ATTACKS[index];
  const status = fixed ? attack.after : attack.before;
  const badgeText = fixed ? `FIX ON · ${attack.fix}` : 'NO FIX · vulnerable';
  const badgeWidth = 40 + badgeText.length * 6.4; // mono font: about 6.4px per character

  return (
    <svg ref={ref} viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Animated replay of six API attacks, first exploited and then blocked by their fixes">
      <defs>
        <pattern id="sl-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke={C.grid} strokeWidth="1" />
        </pattern>
        <radialGradient id="sl-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={fixed ? C.green : C.red} stopOpacity="0.14" />
          <stop offset="100%" stopColor={C.bg} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill={C.bg} />
      <rect width="640" height="360" fill="url(#sl-grid)" />
      <rect width="640" height="360" fill="url(#sl-glow)" style={{ transition: 'all .6s' }} />

      {/* Header */}
      <text x="24" y="30" fill={C.muted} fontFamily={MONO} fontSize="11">
        attack replay · {index + 1}/{ATTACKS.length}
      </text>
      <g transform={`translate(${616 - badgeWidth} 14)`}>
        <rect width={badgeWidth} height="24" rx="12" fill={fixed ? 'rgba(52,211,153,.12)' : 'rgba(251,113,133,.12)'} stroke={fixed ? C.green : C.red} strokeOpacity=".5" />
        <circle cx="16" cy="12" r="4" fill={fixed ? C.green : C.red} />
        <text x="28" y="16" fill={fixed ? C.green : C.red} fontFamily={MONO} fontSize="10.5" fontWeight="600">
          {badgeText}
        </text>
      </g>

      {/* Attack title */}
      <g transform="translate(24 52)">
        <rect width="44" height="20" rx="6" fill="rgba(190,242,100,.12)" />
        <text x="22" y="14" textAnchor="middle" fill={C.lime} fontFamily={MONO} fontSize="10" fontWeight="700">
          {attack.code}
        </text>
        <text x="56" y="15" fill={C.text} fontFamily={SANS} fontSize="16" fontWeight="600">
          {attack.name}
        </text>
        <text x="0" y="42" fill={C.teal} fontFamily={MONO} fontSize="11">
          $ {attack.req}
        </text>
      </g>

      {/* Lines */}
      {[
        [X.attacker, X.apiIn],
        [X.apiOut, X.db - 32],
      ].map(([x1, x2]) => (
        <g key={x1}>
          <line x1={x1} x2={x2} y1={Y} y2={Y} stroke={C.border} strokeWidth="2" />
          <motion.line
            x1={x1}
            x2={x2}
            y1={Y}
            y2={Y}
            stroke={C.dim}
            strokeWidth="2"
            strokeDasharray="3 9"
            animate={running ? { strokeDashoffset: [0, -24] } : {}}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        </g>
      ))}

      {/* Attacker */}
      <circle cx="100" cy={Y} r="28" fill={C.panel} stroke={C.red} strokeOpacity=".6" />
      <text x="100" y={Y + 5} textAnchor="middle" fill={C.red} fontFamily={MONO} fontSize="15" fontWeight="700">
        &gt;_
      </text>
      <text x="100" y={Y + 48} textAnchor="middle" fill={C.muted} fontFamily={MONO} fontSize="10">
        attacker
      </text>

      {/* API with the fix shield */}
      <motion.rect
        x="248"
        y={Y - 46}
        width="144"
        height="92"
        rx="18"
        fill="none"
        stroke={C.green}
        strokeWidth="2"
        animate={{ opacity: fixed ? 1 : 0, scale: fixed ? 1 : 0.96 }}
        style={{ transformOrigin: "320px 186px", filter: `drop-shadow(0 0 10px ${C.green})` }}
      />
      <rect x={X.apiIn} y={Y - 36} width="124" height="72" rx="12" fill={C.panel2} stroke={C.border} />
      <text x="320" y={Y - 6} textAnchor="middle" fill={C.text} fontFamily={SANS} fontSize="13" fontWeight="600">
        booking-api
      </text>
      <text x="320" y={Y + 12} textAnchor="middle" fill={C.muted} fontFamily={MONO} fontSize="9.5">
        node:http · JWT
      </text>
      <motion.text
        x="320"
        y={Y + 62}
        textAnchor="middle"
        fill={C.green}
        fontFamily={MONO}
        fontSize="10"
        animate={{ opacity: fixed ? 1 : 0 }}
      >
        ✓ fix: {attack.fix}
      </motion.text>

      {/* Database */}
      <g>
        <rect x="508" y={Y - 26} width="64" height="54" fill={C.panel2} stroke={C.border} />
        <ellipse cx="540" cy={Y + 28} rx="32" ry="9" fill={C.panel2} stroke={C.border} />
        <rect x="509" y={Y - 26} width="62" height="53" fill={C.panel2} />
        <motion.ellipse cx="540" cy={Y - 26} rx="32" ry="9" stroke={C.border} animate={{ fill: fixed ? C.panel : 'rgba(251,113,133,.35)' }} />
        <text x="540" y={Y + 56} textAnchor="middle" fill={C.muted} fontFamily={MONO} fontSize="10">
          bookings
        </text>
      </g>

      {/* Request packets (several for burst attacks) */}
      {running &&
        (attack.burst ? [-10, -5, 0, 5, 10] : [0]).map((dy, k) => (
          <Packet key={`${shown}-${k}`} fixed={fixed} dy={dy} delay={k * 0.09} />
        ))}

      {/* Response badge */}
      <motion.g key={`badge-${shown}`} initial={{ opacity: running ? 0 : 1, y: running ? 6 : 0 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: running ? (fixed ? 1.2 : 1.9) : 0 }}>
        <rect x="24" y={Y - 76} width="176" height="24" rx="6" fill={fixed ? 'rgba(52,211,153,.12)' : 'rgba(251,113,133,.12)'} />
        <text x="34" y={Y - 60} fill={fixed ? C.green : C.red} fontFamily={MONO} fontSize="11" fontWeight="600">
          {fixed ? '✓ blocked' : '✗ exploited'} · {status}
        </text>
      </motion.g>

      {/* Scoreboard */}
      {ATTACKS.map((a, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 24 + col * 201;
        const y = 262 + row * 48;
        const done = i < index || (i === index && fixed);
        const current = i === index;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect
              width="190"
              height="40"
              rx="9"
              fill={current ? C.panel2 : C.panel}
              stroke={current ? C.lime : done ? 'rgba(52,211,153,.45)' : C.border}
              strokeOpacity={current ? 0.7 : 1}
            />
            <text x="12" y="16" fill={C.muted} fontFamily={MONO} fontSize="9">
              {a.code}
            </text>
            <text x="12" y="31" fill={done || current ? C.text : C.muted} fontFamily={SANS} fontSize="11">
              {a.name}
            </text>
            <text x="178" y="16" textAnchor="end" fill={done ? C.green : C.dim} fontFamily={MONO} fontSize="9.5" fontWeight="600">
              {done ? `${a.before} → ${a.after} ✓` : '…'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default SecurityLabVisual;
