import { motion } from 'framer-motion';
import { about, education, languages } from '../content/portfolio';
import { SectionHeader } from './Section';
import { inView, reveal, stagger } from './motion';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-[clamp(6rem,12vw,10rem)]">
      <div className="page">
        <SectionHeader id="about-title" mark="About" title="Data, models, and the signal that matters." />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <motion.p
            {...inView}
            variants={reveal}
            className="h-display text-lead !font-normal text-fg lg:col-span-5 lg:pr-6 lg:text-[clamp(1.5rem,1rem+1vw,2rem)] lg:leading-[1.3]"
          >
            {about.lead}
          </motion.p>

          <motion.div {...inView} variants={stagger(0.1)} className="space-y-6 text-fg-muted lg:col-span-6 lg:col-start-7">
            {about.paragraphs.map((p) => (
              <motion.p key={p.slice(0, 24)} variants={reveal} className="max-w-[62ch]">
                {p}
              </motion.p>
            ))}
            <motion.div variants={reveal} className="pt-4">
              <p className="text-[0.95rem] text-fg">Focus areas</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Focus areas">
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
          className="relative mt-24 overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-br from-ink-3/90 via-ink-2/80 to-ink lg:mt-32"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-violet-deep/40 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:gap-8 lg:p-14">
            <div className="lg:col-span-7">
              <motion.p variants={reveal} className="section-mark">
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
