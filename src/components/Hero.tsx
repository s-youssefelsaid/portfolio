import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { profile } from '../content/portfolio';
import { usePointerLight } from '../hooks/usePointerLight';
import { ease } from './motion';

/* ---------- Signal trace: an abstract sensor line with two flagged deviations ---------- */
const W = 1400;
const H = 160;
const N = 220;
const spikes = [72, 161];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seeded(7);
const pts = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);
  let y = H * 0.58 + Math.sin(t * 19) * 7 + Math.sin(t * 47 + 1.3) * 4 + (rand() - 0.5) * 7;
  spikes.forEach((s, k) => {
    const d = i - s;
    y -= Math.exp(-(d * d) / (k === 0 ? 5 : 3.2)) * (k === 0 ? 62 : 48);
  });
  return [(i / (N - 1)) * W, y] as const;
});
const tracePath = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

function SignalTrace() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <linearGradient id="trace-g" x1="0" x2="1">
          <stop offset="0" stopColor="#581C87" stopOpacity="0" />
          <stop offset="0.18" stopColor="#9333EA" stopOpacity="0.7" />
          <stop offset="0.85" stopColor="#C084FC" />
          <stop offset="1" stopColor="#C084FC" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="band-g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#A855F7" stopOpacity="0.09" />
          <stop offset="1" stopColor="#A855F7" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* normal operating band */}
      <rect x="0" y={H * 0.46} width={W} height={H * 0.24} fill="url(#band-g)" />
      <line x1="0" x2={W} y1={H * 0.46} y2={H * 0.46} stroke="rgba(168,85,247,.22)" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" />
      <line x1="0" x2={W} y1={H * 0.7} y2={H * 0.7} stroke="rgba(168,85,247,.22)" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" />
      <path
        d={tracePath}
        pathLength={1}
        className="trace-path"
        fill="none"
        stroke="url(#trace-g)"
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
      />
      {spikes.map((s, k) => {
        const [x, y] = pts[s];
        return (
          <motion.g
            key={s}
            initial={reduce ? false : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.5 + 2.2 * (s / N) + 0.1 }}
            style={{ transformOrigin: `${x}px ${y}px`, transformBox: 'view-box' }}
          >
            <line x1={x} x2={x} y1={y + 8} y2={H} stroke="rgba(192,132,252,.35)" strokeDasharray="2 4" vectorEffect="non-scaling-stroke" />
            <circle cx={x} cy={y} r={k === 0 ? 9 : 7} fill="none" stroke="#C084FC" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <circle cx={x} cy={y} r="2.6" fill="#F5F3FF" />
          </motion.g>
        );
      })}
    </svg>
  );
}

/* ---------- Hero ---------- */
const line = {
  hidden: { y: '108%' },
  show: (i: number) => ({ y: '0%', transition: { duration: 1.1, ease, delay: 0.12 + i * 0.1 } }),
};
const fade = {
  hidden: { opacity: 0.001, y: 14 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: d } }),
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const onPointer = usePointerLight();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const traceY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      onPointerMove={onPointer}
      className="pointer-zone relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[calc(var(--nav-h)+2.5rem)] lg:pt-[calc(var(--nav-h)+4rem)]"
    >
      <motion.div className="atmo -z-10" style={{ y: glowY }} aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[60%] bg-[radial-gradient(60%_70%_at_15%_100%,rgba(88,28,135,0.28),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="pointer-light -z-10" aria-hidden="true" />

      <div className="page flex flex-1 flex-col items-center text-center">
        <motion.p
          initial="hidden"
          animate="show"
          custom={0.05}
          variants={fade}
          className="flex items-center justify-center gap-3 text-[0.95rem] text-fg-muted sm:text-base"
        >
          <span className="hidden h-px w-8 bg-gradient-to-r from-transparent to-violet-electric sm:block" aria-hidden="true" />
          {profile.intro}
          <span className="hidden h-px w-8 bg-gradient-to-r from-violet-electric to-transparent sm:block" aria-hidden="true" />
        </motion.p>

        <h1 id="hero-title" className="h-display mt-6 flex flex-wrap justify-center gap-x-[0.28em] text-[length:var(--fs-hero)] lg:mt-8" aria-label={`${profile.name}.`}>
          <span className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
            <motion.span className="block" initial="hidden" animate="show" custom={0} variants={line}>
              Youssef
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
            <motion.span className="block" initial="hidden" animate="show" custom={1} variants={line}>
              Hassan<span className="text-violet-electric">.</span>
            </motion.span>
          </span>
        </h1>

        <div className="mt-6 flex flex-col items-center lg:mt-8">
          <motion.div initial="hidden" animate="show" custom={0.3} variants={fade} className="flex flex-col items-center">
            <p className="h-display text-[length:var(--fs-h3)] text-violet-soft">{profile.title}</p>

          </motion.div>

          <motion.div initial="hidden" animate="show" custom={0.38} variants={fade} className="mt-6 flex flex-col items-center">
            <p className="text-lead text-muted-strong mx-auto max-w-[40ch] text-balance">{profile.statement}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href="#projects" className="btn btn-primary">
                Explore My Work
              </a>
              <a href={profile.cv} target="_blank" rel="noopener" className="btn btn-ghost">
                View My CV
                <ArrowUpRight className="btn-icon h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-ink-2/70 py-2 pl-3 pr-4 text-left text-[0.84rem] text-fg sm:gap-3 sm:text-[0.92rem]">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-soft opacity-50 [animation-duration:2.4s]" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-soft" />
              </span>
              {profile.availability}
            </p>
          </motion.div>
        </div>

        <motion.div className="mt-auto w-full pt-12" style={{ y: traceY }}>
          <SignalTrace />
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.6}
          variants={fade}
          className="flex w-full flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line py-6 text-[0.95rem] text-fg-muted"
        >
          <div className="flex gap-7">
            <a className="link-line" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="link-line" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
          <span>{profile.location}</span>
        </motion.div>
      </div>
    </section>
  );
}
