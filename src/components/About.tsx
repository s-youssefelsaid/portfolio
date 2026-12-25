import { motion } from 'framer-motion';
import { about, education, languages } from '../content/portfolio';
import { SectionHeader } from './Section';
import { inView, reveal, stagger } from './motion';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad relative">
      <div className="page">
        <SectionHeader id="about-title" mark="About" title="Data, models, and the signal that matters." />

        <div className="mt-12 lg:mt-16">
          <motion.p
            {...inView}
            variants={reveal}
            className="h-display mx-auto max-w-[34ch] text-balance text-center text-[clamp(1.35rem,1rem+1.1vw,1.9rem)] !font-normal leading-[1.35] text-fg"
          >
            {about.lead}
          </motion.p>

          <motion.div {...inView} variants={stagger(0.08)} className="measure mt-12">
            <dl className="border-b border-line">
              {about.facts.map((f) => (
                <motion.div
                  key={f.label}
                  variants={reveal}
                  className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-8"
                >
                  <dt className="font-medium text-violet-soft md:col-span-4">{f.label}</dt>
                  <dd className="text-muted-strong md:col-span-8">{f.text}</dd>
                </motion.div>
              ))}
            </dl>
            <motion.div variants={reveal} className="pt-10 text-center">
              <p className="font-medium text-fg">Focus areas</p>
              <ul className="mt-4 flex flex-wrap justify-center gap-2" aria-label="Focus areas">
                {about.focus.map((f) => (
                  <li key={f} className="tag">
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>

        {/* Education */}
        <motion.div
          {...inView}
          variants={stagger(0.08)}
          aria-labelledby="education-title"
          role="region"
          className="measure relative mt-20 overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-br from-ink-3/90 via-ink-2/80 to-ink lg:mt-24"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-violet-deep/40 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:gap-8 lg:p-14">
            <div className="lg:col-span-7">
              <motion.p variants={reveal} className="section-mark is-start">
                Education
              </motion.p>
              <motion.h3
                id="education-title"
                variants={reveal}
                className="h-display mt-6 max-w-[20ch] text-[length:var(--fs-h3)] text-balance"
              >
                {education.school}
              </motion.h3>
              <motion.p variants={reveal} className="mt-5 text-lg text-fg">
                {education.degree}
              </motion.p>
              <motion.p variants={reveal} className="mt-1 text-fg-muted">
                {education.track}
              </motion.p>
            </div>
            <motion.dl
              variants={reveal}
              className="grid content-end gap-6 text-[0.95rem] sm:grid-cols-3 lg:col-span-4 lg:col-start-9 lg:grid-cols-1"
            >
              <div className="border-t border-line pt-4">
                <dt className="text-fg-muted">Dates</dt>
                <dd className="mt-1 text-fg">{education.dates}</dd>
              </div>
              <div className="border-t border-line pt-4">
                <dt className="text-fg-muted">Campus</dt>
                <dd className="mt-1 text-fg">{education.location}</dd>
              </div>
              <div className="border-t border-line pt-4">
                <dt className="text-fg-muted">Languages</dt>
                <dd className="mt-1 text-fg">{languages.join(' / ')}</dd>
              </div>
            </motion.dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
