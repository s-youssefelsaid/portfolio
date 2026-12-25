import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { metrics, type Metric } from '../content/portfolio';
import { inView, reveal, stagger } from './motion';

function format(n: number, decimals: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function CountUp({ metric }: { metric: Metric }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? metric.value : 0);

  useEffect(() => {
    if (!seen || reduce) {
      if (reduce) setValue(metric.value);
      return;
    }
    const controls = animate(0, metric.value, {
      duration: metric.value > 1000 ? 1.8 : 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setValue,
    });
    return () => controls.stop();
  }, [seen, reduce, metric.value]);

  const final = `${format(metric.value, metric.decimals)}${metric.suffix}`;
  return (
    <span ref={ref} className="relative inline-block">
      {/* Reserve final width to avoid layout shift */}
      <span className="invisible" aria-hidden="true">{final}</span>
      <span className="absolute inset-0" aria-hidden="true">
        {format(value, metric.decimals)}
        <span className="text-violet-soft">{metric.suffix}</span>
      </span>
      <span className="sr-only">{final}</span>
    </span>
  );
}

export function Impact() {
  return (
    <section aria-label="Professional impact" className="relative border-y border-line bg-ink-2/60">
      <motion.ul {...inView} variants={stagger(0.1)} className="page grid sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m, i) => (
          <motion.li
            key={m.label}
            variants={reveal}
            className={`flex flex-col items-center gap-4 py-10 text-center sm:py-12 xl:px-6 ${
              i > 0 ? 'border-t border-line sm:border-t-0' : ''
            } ${i % 2 === 1 ? 'sm:border-l sm:px-6' : 'sm:px-6'} ${i >= 2 ? 'sm:border-t xl:border-t-0' : ''} ${
              i === 2 ? 'xl:border-l' : ''
            }`}
          >
            <p className="h-display tabular text-[clamp(2.75rem,2rem+2.6vw,4.25rem)] leading-none tracking-[-0.045em]">
              <CountUp metric={m} />
            </p>
            <div>
              <p className="text-[1.05rem] font-medium text-fg">{m.label}</p>
              <p className="mx-auto mt-2 max-w-[30ch] text-[0.98rem] leading-relaxed text-fg-muted">{m.context}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
