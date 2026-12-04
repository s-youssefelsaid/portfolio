import { motion } from 'framer-motion';
import { certifications, skills } from '../content/portfolio';
import { usePointerLight } from '../hooks/usePointerLight';
import { SectionHeader } from './Section';
import { inView, reveal, stagger } from './motion';

export function Expertise() {
  const onPointer = usePointerLight();
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="relative border-t border-line bg-ink-2/40 py-[clamp(6rem,12vw,10rem)]"
    >
      <div className="page">
        <SectionHeader
          id="expertise-title"
          mark="Expertise"
          title="The tools behind the work."
          intro="Grouped by how I use them, from data handling to model training and experiment tracking."
        />

        <dl className="mt-14 lg:mt-20">
          {skills.map((g) => (
            <motion.div
              key={g.name}
              {...inView}
              variants={stagger(0.03)}
              className="grid gap-5 border-t border-line py-8 md:grid-cols-12 md:gap-8 lg:py-10"
            >
              <motion.dt variants={reveal} className="h-display text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] md:col-span-4">
                {g.name}
              </motion.dt>
              <dd className="md:col-span-8">
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <motion.li key={s} variants={reveal} className="tag">
                      {s}
                    </motion.li>
                  ))}
                </ul>
              </dd>
            </motion.div>
          ))}
        </dl>

        {/* Certifications */}
        <div className="mt-20 lg:mt-28" role="region" aria-labelledby="cert-title">
          <motion.h3 {...inView} variants={reveal} id="cert-title" className="section-mark !text-fg">
            Certifications
          </motion.h3>
          <motion.ul {...inView} variants={stagger(0.08)} className="mt-8 grid gap-4 sm:grid-cols-2">
            {certifications.map((c) => (
              <motion.li
                key={c.name}
                variants={reveal}
                onPointerMove={onPointer}
                className="lit flex min-h-[10rem] flex-col justify-between gap-8 rounded-[1.25rem] p-6 lg:p-8"
              >
                <p className="h-display text-[clamp(1.3rem,1.1rem+0.7vw,1.65rem)] leading-tight">{c.name}</p>
                <div className="flex items-baseline justify-between gap-4 text-[0.95rem]">
                  <span className="text-fg-muted">{c.issuer}</span>
                  <span className="font-mono text-violet-soft tabular">{c.date}</span>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
