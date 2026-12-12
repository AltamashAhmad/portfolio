import { motion } from 'framer-motion';
import { C, MONO, SANS, useStepper } from './shared';

/*
 * One Point Interview AI, as a running app:
 * 0 question requested · 1 Groq returns 429 · 2 fallback to Gemini, question streams in
 * 3 candidate answers · 4 Mermaid diagram draws · 5 scorecard fills · 6 hold
 */
const STEPS = 7;

const PROVIDERS = [
  { name: 'Groq · Llama', y: 92 },
  { name: 'Gemini', y: 124 },
  { name: 'OpenRouter', y: 156 },
];

const SCORES = [
  { label: 'Communication', width: 150 },
  { label: 'Solution quality', width: 128 },
  { label: 'Performance', width: 138 },
];

function providerState(i, step) {
  if (i === 0) {
    if (step === 0) return { text: 'calling…', color: C.amber };
    return { text: '429 · rate limited', color: C.red };
  }
  if (i === 1) {
    if (step === 0) return { text: 'standby', color: C.muted };
    if (step === 1) return { text: 'fallback…', color: C.amber };
    return { text: '200 · streaming', color: C.green };
  }
  return { text: 'standby', color: C.muted };
}

function Bubble({ x, y, w, h, fill, stroke, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="12" fill={fill} stroke={stroke} />
      {children}
    </g>
  );
}

function InterviewAIVisual() {
  const { ref, step: liveStep, running } = useStepper(STEPS, 1700);
  const step = running ? liveStep : STEPS - 1;
  const streaming = step >= 2;

  return (
    <svg ref={ref} viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="One Point Interview AI: an interview chat with model fallback from Groq to Gemini, a diagram and a scorecard">
      <defs>
        <clipPath id="ia-q1">
          <motion.rect x="64" y="56" height="18" initial={false} animate={{ width: streaming ? 300 : 0 }} transition={{ duration: running ? 0.8 : 0 }} />
        </clipPath>
        <clipPath id="ia-q2">
          <motion.rect x="64" y="74" height="18" initial={false} animate={{ width: streaming ? 300 : 0 }} transition={{ duration: running ? 0.7 : 0, delay: running ? 0.8 : 0 }} />
        </clipPath>
        <linearGradient id="ia-bar" x1="0" x2="1">
          <stop offset="0%" stopColor={C.lime} />
          <stop offset="100%" stopColor={C.green} />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill={C.bg} />

      {/* App bar */}
      <rect width="640" height="34" fill={C.panel} />
      <circle cx="22" cy="17" r="6" fill={C.lime} />
      <text x="36" y="21" fill={C.text} fontFamily={SANS} fontSize="12" fontWeight="600">
        One Point Interview
      </text>
      {['DSA', 'System Design', 'LLD'].map((t, i) => {
        const x = [196, 236, 334][i];
        const w = [32, 90, 36][i];
        const active = i === 1;
        return (
          <g key={t}>
            <rect x={x} y="8" width={w} height="18" rx="9" fill={active ? 'rgba(190,242,100,.14)' : 'transparent'} />
            <text x={x + w / 2} y="21" textAnchor="middle" fill={active ? C.lime : C.muted} fontFamily={SANS} fontSize="10.5">
              {t}
            </text>
          </g>
        );
      })}
      <text x="620" y="21" textAnchor="end" fill={C.muted} fontFamily={MONO} fontSize="10">
        ● 18:42
      </text>

      {/* Chat column */}
      <circle cx="36" cy="66" r="12" fill="rgba(190,242,100,.14)" />
      <text x="36" y="70" textAnchor="middle" fill={C.lime} fontFamily={MONO} fontSize="9" fontWeight="700">
        AI
      </text>
      <Bubble x={56} y={48} w={318} h={50} fill={C.panel2} stroke={C.border}>
        {!streaming && (
          <text x="12" y="30" fill={C.muted} fontFamily={MONO} fontSize="10">
            {step === 0 ? 'routing request…' : 'retrying on next provider…'}
          </text>
        )}
      </Bubble>
      <g clipPath="url(#ia-q1)">
        <text x="68" y="69" fill={C.text} fontFamily={SANS} fontSize="11.5">
          Design a rate limiter for a public API.
        </text>
      </g>
      <g clipPath="url(#ia-q2)">
        <text x="68" y="87" fill={C.text} fontFamily={SANS} fontSize="11.5">
          How do you handle bursts from one user?
        </text>
      </g>

      <motion.g initial={false} animate={{ opacity: step >= 3 ? 1 : 0, x: step >= 3 ? 0 : 12 }} transition={{ duration: running ? 0.5 : 0 }}>
        <Bubble x={150} y={108} w={224} h={50} fill="rgba(52,211,153,.12)" stroke="rgba(52,211,153,.35)">
          <text x="12" y="21" fill={C.text} fontFamily={SANS} fontSize="11">
            Token bucket per user in Redis,
          </text>
          <text x="12" y="38" fill={C.text} fontFamily={SANS} fontSize="11">
            refill each second, 429 when empty.
          </text>
        </Bubble>
      </motion.g>

      {/* Mermaid-style diagram */}
      <motion.g initial={false} animate={{ opacity: step >= 4 ? 1 : 0 }} transition={{ duration: running ? 0.4 : 0 }}>
        <rect x="16" y="168" width="358" height="104" rx="12" fill={C.panel} stroke={C.border} />
        <text x="30" y="186" fill={C.muted} fontFamily={MONO} fontSize="9">
          mermaid · flowchart LR
        </text>
        {['Client', 'Gateway', 'Redis bucket', 'API'].map((label, i) => {
          const x = 30 + i * 86;
          return (
            <g key={label}>
              <rect x={x} y="206" width="72" height="34" rx="8" fill={C.panel2} stroke={i === 2 ? C.lime : C.border} strokeOpacity={i === 2 ? 0.6 : 1} />
              <text x={x + 36} y="227" textAnchor="middle" fill={C.text} fontFamily={SANS} fontSize={label.length > 8 ? 9 : 10}>
                {label}
              </text>
              {i < 3 && (
                <motion.path
                  d={`M${x + 72} 223 H${x + 86}`}
                  stroke={C.green}
                  strokeWidth="1.5"
                  fill="none"
                  initial={false}
                  animate={{ pathLength: step >= 4 ? 1 : 0 }}
                  transition={{ duration: running ? 0.3 : 0, delay: running ? 0.2 + i * 0.25 : 0 }}
                />
              )}
            </g>
          );
        })}
        <text x="30" y="260" fill={C.muted} fontFamily={MONO} fontSize="9">
          429 + Retry-After when the bucket is empty
        </text>
      </motion.g>

      {/* Input bar */}
      <rect x="16" y="290" width="358" height="34" rx="10" fill={C.panel} stroke={C.border} />
      <text x="30" y="311" fill={C.muted} fontFamily={SANS} fontSize="11">
        Type your answer, or paste code…
      </text>
      <rect x="338" y="296" width="30" height="22" rx="7" fill={C.lime} />
      <text x="353" y="311" textAnchor="middle" fill={C.bg} fontFamily={SANS} fontSize="11" fontWeight="700">
        ↑
      </text>

      {/* Model router */}
      <rect x="392" y="48" width="232" height="128" rx="12" fill={C.panel} stroke={C.border} />
      <text x="406" y="68" fill={C.muted} fontFamily={MONO} fontSize="9.5">
        MODEL ROUTER · fallback + timeout
      </text>
      {PROVIDERS.map((p, i) => {
        const s = providerState(i, step);
        return (
          <g key={p.name}>
            <rect x="404" y={p.y - 14} width="208" height="26" rx="7" fill={C.panel2} />
            <motion.circle cx="417" cy={p.y - 1} r="4" animate={{ fill: s.color }} />
            <text x="428" y={p.y + 3} fill={C.text} fontFamily={SANS} fontSize="10.5">
              {p.name}
            </text>
            <motion.text x="604" y={p.y + 3} textAnchor="end" fontFamily={MONO} fontSize="9" animate={{ fill: s.color }}>
              {s.text}
            </motion.text>
          </g>
        );
      })}

      {/* Token stream from Gemini into the chat */}
      {running && streaming && step < 4 && (
        <motion.circle
          r="3"
          fill={C.green}
          initial={{ cx: 404, cy: 124, opacity: 0 }}
          animate={{ cx: [404, 374], cy: [124, 74], opacity: [0, 1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, ease: 'easeIn' }}
        />
      )}

      {/* Scorecard */}
      <rect x="392" y="188" width="232" height="136" rx="12" fill={C.panel} stroke={C.border} />
      <text x="406" y="208" fill={C.muted} fontFamily={MONO} fontSize="9.5">
        SCORECARD
      </text>
      <motion.text x="610" y="208" textAnchor="end" fontFamily={MONO} fontSize="9" initial={false} animate={{ fill: step >= 5 ? C.green : C.muted }}>
        {step >= 5 ? 'ready' : 'pending'}
      </motion.text>
      {SCORES.map((s, i) => (
        <g key={s.label}>
          <text x="406" y={234 + i * 30} fill={C.text} fontFamily={SANS} fontSize="10.5">
            {s.label}
          </text>
          <rect x="406" y={240 + i * 30} width="204" height="6" rx="3" fill={C.panel2} />
          <motion.rect
            x="406"
            y={240 + i * 30}
            height="6"
            rx="3"
            fill="url(#ia-bar)"
            initial={false}
            animate={{ width: step >= 5 ? s.width : 0 }}
            transition={{ duration: running ? 0.8 : 0, delay: running ? i * 0.15 : 0, ease: [0.22, 1, 0.36, 1] }}
          />
        </g>
      ))}
    </svg>
  );
}

export default InterviewAIVisual;
