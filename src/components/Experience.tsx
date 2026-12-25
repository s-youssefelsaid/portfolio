import { motion } from 'framer-motion';
import { experience, leadership, type Role } from '../content/portfolio';
import { SectionHeader } from './Section';
import { inView, reveal, stagger } from './motion';

function Timeline({ roles, compact = false }: { roles: Role[]; compact?: boolean }) {
  return (
    <ol className="relative">
      {roles.map((r) => (
        <motion.li
          key={r.title + r.org}
          {...inView}
          variants={stagger(0.06)}
          className="group relative grid gap-4 border-t border-line py-9 md:grid-cols-12 md:gap-8 lg:py-10"
        >
          <motion.div variants={reveal} className="md:col-span-3">
            <p className="font-mono text-[0.95rem] text-violet-soft tabular">
              <time>{r.start}</time>
              <span className="mx-2 text-fg-muted" aria-hidden="true">—</span>
              <span className="sr-only"> to </span>
              <time>{r.end}</time>
            </p>
            <p className="mt-2 text-[0.92rem] text-fg-muted">{r.meta}</p>
          </motion.div>
          <div className="md:col-span-9">
            <motion.h3
              variants={reveal}
              className={`h-display ${compact ? 'text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)]' : 'text-[clamp(1.6rem,1.2rem+1.3vw,2.25rem)]'}`}
            >
              {r.title}
            </motion.h3>
            <motion.p variants={reveal} className="mt-1 text-fg-muted">
              {r.org}
            </motion.p>
            <motion.ul variants={stagger(0.05)} className="mt-6 space-y-3">
              {r.points.map((p) => (
                <motion.li key={p} variants={reveal} className="text-muted-strong relative pl-6">
                  <span
                    className="absolute left-0 top-[0.8em] h-px w-3 bg-violet-electric/70"
                    aria-hidden="true"
                  />
                  {p}
                </motion.li>
              ))}
            </motion.ul>
          </div>
          <span
            className="pointer-events-none absolute left-0 top-[-1px] h-px w-0 bg-gradient-to-r from-violet-electric to-transparent transition-[width] duration-700 ease-out group-hover:w-1/2"
            aria-hidden="true"
          />
        </motion.li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section-pad relative border-t border-line bg-ink-2/40"
    >
      <div className="page">
        <SectionHeader
          id="experience-title"
          mark="Experience"
          title="Where the work has happened."
          intro="Client projects as a freelance data scientist since 2024, and team research through Zewail City's tech community."
        />
        <div className="measure mt-12 lg:mt-16">
          <Timeline roles={experience} />
        </div>

        <div className="measure mt-16 lg:mt-20" role="region" aria-labelledby="leadership-title">
          <motion.h3
            {...inView}
            variants={reveal}
            id="leadership-title"
            className="h-display text-center text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] text-fg"
          >
            Leadership & activities
          </motion.h3>
          <div className="mt-8">
            <Timeline roles={leadership} compact />
          </div>
        </div>
      </div>
    </section>
  );
}
