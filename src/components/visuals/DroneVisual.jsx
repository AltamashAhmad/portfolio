import { useEffect, useRef, useState } from 'react';
import { C, MONO, SANS, useStepper } from './shared';

// Survey area drawn on the map, and a lawnmower flight path generated inside it.
const POLY = [
  [64, 98],
  [296, 62],
  [396, 196],
  [284, 318],
  [78, 282],
];
const HOME = [40, 326];
const PASSES = [96, 120, 144, 168, 192, 216, 240, 264, 288];
const FLIGHT_SECONDS = 18;

function spanAt(y) {
  const xs = [];
  POLY.forEach(([x1, y1], i) => {
    const [x2, y2] = POLY[(i + 1) % POLY.length];
    if (y1 !== y2 && y >= Math.min(y1, y2) && y <= Math.max(y1, y2)) xs.push(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1));
  });
  return [Math.min(...xs) + 16, Math.max(...xs) - 16];
}

const FLIGHT_PATH = (() => {
  const points = [HOME];
  PASSES.forEach((y, i) => {
    const [a, b] = spanAt(y);
    points.push(...(i % 2 === 0 ? [[a, y], [b, y]] : [[b, y], [a, y]]));
  });
  points.push(HOME);
  return points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
})();

const CONTOURS = [
  'M120 140 C160 110 240 112 270 150 C300 190 250 232 190 228 C130 224 90 178 120 140Z',
  'M150 156 C180 138 226 140 244 162 C262 186 230 208 192 206 C152 204 130 176 150 156Z',
  'M300 250 C330 236 372 246 380 276 C388 306 350 330 318 322 C286 314 276 266 300 250Z',
  'M40 60 C80 40 140 44 150 70 C160 96 110 112 70 104 C34 96 20 76 40 60Z',
];

const FLEET = [
  { id: 'DR-01', state: 'Surveying', color: C.green },
  { id: 'DR-02', state: 'Returning', color: C.amber },
  { id: 'DR-03', state: 'Charging', color: C.teal },
];

function Bar({ x, y, w, value, color }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="5" rx="2.5" fill={C.panel2} />
      <rect x={x} y={y} width={Math.max(2, (w * value) / 100)} height="5" rx="2.5" fill={color} style={{ transition: 'width .6s' }} />
    </g>
  );
}

function DroneVisual() {
  const { ref, running, reduced } = useStepper(2, 100000);
  const svgRef = useRef(null);
  const [t, setT] = useState(0.62); // fraction of the flight completed

  // Share one element between useStepper's in-view ref and our own.
  const setRefs = (node) => {
    svgRef.current = node;
    ref.current = node;
  };

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || reduced) return undefined;
    if (running) svg.unpauseAnimations?.();
    else svg.pauseAnimations?.();
    if (!running) return undefined;
    const timer = setInterval(() => {
      const seconds = svg.getCurrentTime?.() ?? 0;
      setT((seconds % FLIGHT_SECONDS) / FLIGHT_SECONDS);
    }, 500);
    return () => clearInterval(timer);
  }, [running, reduced]);

  const coverage = Math.round(t * 100);
  const battery = Math.round(94 - t * 21);
  const altitude = (60 + Math.sin(t * 40) * 1.6).toFixed(1);
  const speed = (8.2 + Math.cos(t * 33) * 0.5).toFixed(1);

  return (
    <svg ref={setRefs} viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Drone survey dashboard: a drone flies a grid over a survey polygon while live telemetry updates">
      <defs>
        <clipPath id="dr-map">
          <rect x="16" y="16" width="404" height="328" rx="12" />
        </clipPath>
        <pattern id="dr-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#0f1d1b" strokeWidth="1" />
        </pattern>
        <radialGradient id="dr-terrain" cx="40%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#0e2421" />
          <stop offset="100%" stopColor="#080d10" />
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill={C.bg} />

      {/* Map */}
      <g clipPath="url(#dr-map)">
        <rect x="16" y="16" width="404" height="328" fill="url(#dr-terrain)" />
        <rect x="16" y="16" width="404" height="328" fill="url(#dr-grid)" />
        {CONTOURS.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={C.teal} strokeOpacity={0.12 + (i % 2) * 0.06} strokeWidth="1" />
        ))}
        <polygon points={POLY.map((p) => p.join(',')).join(' ')} fill="rgba(190,242,100,.06)" stroke={C.lime} strokeWidth="1.5" strokeDasharray="6 5" />
        {POLY.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill={C.bg} stroke={C.lime} strokeWidth="1.5" />
        ))}

        {/* Planned path (faint) and flown path (bright) */}
        <path d={FLIGHT_PATH} fill="none" stroke={C.lime} strokeOpacity=".18" strokeWidth="1.2" />
        <path d={FLIGHT_PATH} fill="none" stroke={C.green} strokeWidth="2" pathLength="1" strokeDasharray="1 1" strokeDashoffset={reduced ? 1 - t : 1}>
          {!reduced && <animate attributeName="stroke-dashoffset" from="1" to="0" dur={`${FLIGHT_SECONDS}s`} repeatCount="indefinite" />}
        </path>

        {/* Home base */}
        <circle cx={HOME[0]} cy={HOME[1]} r="10" fill={C.panel} stroke={C.amber} strokeWidth="1.5" />
        <text x={HOME[0]} y={HOME[1] + 4} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontSize="10" fontWeight="700">
          H
        </text>

        {/* Drone */}
        <g>
          {!reduced && (
            <animateMotion dur={`${FLIGHT_SECONDS}s`} repeatCount="indefinite" path={FLIGHT_PATH} />
          )}
          <g transform={reduced ? 'translate(250 192)' : undefined}>
            <circle r="18" fill={C.green} opacity=".12">
              {!reduced && <animate attributeName="r" values="14;20;14" dur="1.6s" repeatCount="indefinite" />}
            </circle>
            {[
              [-6, -6],
              [6, -6],
              [-6, 6],
              [6, 6],
            ].map(([dx, dy]) => (
              <circle key={`${dx}${dy}`} cx={dx} cy={dy} r="3.2" fill="none" stroke={C.text} strokeWidth="1.2" />
            ))}
            <path d="M-6 -6 L6 6 M6 -6 L-6 6" stroke={C.text} strokeWidth="1.4" />
            <circle r="2.6" fill={C.green} />
          </g>
        </g>

        {/* Map overlay */}
        <rect x="26" y="26" width="168" height="24" rx="7" fill="rgba(7,10,15,.8)" stroke={C.border} />
        <circle cx="38" cy="38" r="3.5" fill={C.green} />
        <text x="48" y="42" fill={C.text} fontFamily={MONO} fontSize="10">
          SURVEY · polygon mission
        </text>
      </g>
      <rect x="16" y="16" width="404" height="328" rx="12" fill="none" stroke={C.border} />

      {/* Telemetry */}
      <rect x="432" y="16" width="192" height="168" rx="12" fill={C.panel} stroke={C.border} />
      <text x="446" y="36" fill={C.muted} fontFamily={MONO} fontSize="9.5">
        LIVE TELEMETRY
      </text>
      <circle cx="550" cy="32" r="3" fill={C.green}>
        {!reduced && <animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite" />}
      </circle>
      <text x="610" y="36" textAnchor="end" fill={C.green} fontFamily={MONO} fontSize="9">
        socket.io
      </text>
      {[
        { label: 'Battery', value: `${battery}%`, bar: battery, color: C.lime, y: 60 },
        { label: 'Altitude', value: `${altitude} m`, y: 92 },
        { label: 'Speed', value: `${speed} m/s`, y: 116 },
        { label: 'Coverage', value: `${coverage}%`, bar: coverage, color: C.green, y: 146 },
      ].map((row) => (
        <g key={row.label}>
          <text x="446" y={row.y} fill={C.muted} fontFamily={SANS} fontSize="10.5">
            {row.label}
          </text>
          <text x="610" y={row.y} textAnchor="end" fill={C.text} fontFamily={MONO} fontSize="11" fontWeight="600">
            {row.value}
          </text>
          {row.bar !== undefined && <Bar x={446} y={row.y + 8} w={164} value={row.bar} color={row.color} />}
        </g>
      ))}

      {/* Fleet */}
      <rect x="432" y="196" width="192" height="148" rx="12" fill={C.panel} stroke={C.border} />
      <text x="446" y="216" fill={C.muted} fontFamily={MONO} fontSize="9.5">
        FLEET
      </text>
      {FLEET.map((d, i) => (
        <g key={d.id} transform={`translate(444 ${228 + i * 30})`}>
          <rect width="168" height="24" rx="7" fill={C.panel2} />
          <circle cx="12" cy="12" r="3.5" fill={d.color} />
          <text x="24" y="16" fill={C.text} fontFamily={MONO} fontSize="10">
            {d.id}
          </text>
          <text x="158" y="16" textAnchor="end" fill={d.color} fontFamily={SANS} fontSize="10">
            {d.state}
          </text>
        </g>
      ))}
      <text x="446" y="332" fill={C.muted} fontFamily={MONO} fontSize="9">
        next mission: auto-assign
      </text>
    </svg>
  );
}

export default DroneVisual;
