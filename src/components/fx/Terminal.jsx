import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';

// Real output of `npm run report` and `npm test` in github.com/AltamashAhmad/api-security-lab.
const SCRIPT = [
  { type: 'cmd', text: 'npm run report' },
  { type: 'head' },
  { type: 'row', attack: "Read another user's booking", before: '200', after: '404' },
  { type: 'row', attack: 'Forged token, alg "none"', before: '200', after: '401' },
  { type: 'row', attack: 'Expired token reused', before: '200', after: '401' },
  { type: 'row', attack: 'Own booking set to paid, price 0', before: 'saved', after: '400' },
  { type: 'row', attack: '20 parallel bookings, one slot', before: '20', after: '1' },
  { type: 'row', attack: '30 password guesses', before: '0 × 429', after: '25 × 429' },
  { type: 'cmd', text: 'npm test' },
  { type: 'ok', text: 'tests 26 · pass 26 · fail 0' },
];

function useTypedScript(active) {
  const [shown, setShown] = useState(0); // how many lines are fully visible
  const [typed, setTyped] = useState(''); // command currently being typed

  useEffect(() => {
    if (!active) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(SCRIPT.length);
      return undefined;
    }
    let cancelled = false;
    const timers = [];
    const wait = (ms) =>
      new Promise((resolve) => {
        timers.push(setTimeout(resolve, ms));
      });

    (async () => {
      for (let i = 0; i < SCRIPT.length; i += 1) {
        const line = SCRIPT[i];
        if (line.type === 'cmd') {
          for (let c = 1; c <= line.text.length; c += 1) {
            await wait(45);
            if (cancelled) return;
            setTyped(line.text.slice(0, c));
          }
          await wait(350);
        } else {
          await wait(line.type === 'row' ? 230 : 300);
        }
        if (cancelled) return;
        setTyped('');
        setShown(i + 1);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [active]);

  return { shown, typed };
}

function Prompt({ children }) {
  return (
    <div className="flex gap-2">
      <span className="text-emerald-400">➜</span>
      <span className="text-sky-400">api-security-lab</span>
      <span className="text-slate-100">{children}</span>
    </div>
  );
}

function Terminal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { shown, typed } = useTypedScript(inView);
  const typing = shown < SCRIPT.length && SCRIPT[shown].type === 'cmd';

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0D16]/95 font-mono text-[11px] leading-relaxed text-slate-300 shadow-[0_30px_80px_-30px_rgba(59,130,246,0.45)] sm:text-xs"
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <span className="text-[10px] text-slate-500">exploit → fix → re-test</span>
        <a
          href="https://github.com/AltamashAhmad/api-security-lab"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[10px] text-slate-400 transition-colors hover:text-white"
        >
          <FaGithub /> source
        </a>
      </div>

      <div className="min-h-[300px] space-y-1 p-4 sm:min-h-[318px] sm:p-5">
        {SCRIPT.slice(0, shown).map((line, i) => {
          if (line.type === 'cmd') return <Prompt key={i}>{line.text}</Prompt>;
          if (line.type === 'head')
            return (
              <div key={i} className="grid grid-cols-[1fr_auto_auto] gap-x-4 pt-1 text-[10px] uppercase tracking-wider text-slate-500">
                <span>attack</span>
                <span className="w-14 text-right">no fix</span>
                <span className="w-20 text-right">fixed</span>
              </div>
            );
          if (line.type === 'row')
            return (
              <div key={i} className="grid grid-cols-[1fr_auto_auto] gap-x-4">
                <span className="truncate text-slate-300">{line.attack}</span>
                <span className="w-14 whitespace-nowrap text-right text-rose-400">{line.before}</span>
                <span className="w-20 whitespace-nowrap text-right text-emerald-400">{line.after} ✓</span>
              </div>
            );
          return (
            <div key={i} className="pt-0.5 text-emerald-400">
              ✔ {line.text}
            </div>
          );
        })}
        {typing && (
          <Prompt>
            {typed}
            <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-blink bg-slate-200" />
          </Prompt>
        )}
        {shown === SCRIPT.length && (
          <Prompt>
            <span className="inline-block h-3.5 w-1.5 translate-y-0.5 animate-blink bg-slate-200" />
          </Prompt>
        )}
      </div>
    </div>
  );
}

export default Terminal;
