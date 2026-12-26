import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Github, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { projects, type Project } from '../content/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { ease } from './motion';

type Props = { project: Project; onClose: () => void; onNavigate: (slug: string) => void };

export function CaseStudy({ project, onClose, onNavigate }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.slug]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        const f = [
          ...dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
        ];
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease } }}
      transition={{ duration: 0.4, ease }}
    >
      <div className="absolute inset-0 bg-ink/80 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        className="absolute inset-x-0 bottom-0 top-0 flex flex-col overflow-hidden border-line bg-ink sm:top-4 sm:mx-4 sm:rounded-t-[1.75rem] sm:border lg:top-6 lg:mx-6"
        initial={{ y: '6%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '4%', opacity: 0, transition: { duration: 0.35, ease } }}
        transition={{ duration: 0.8, ease }}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-[var(--gutter)] py-4">
          <p className="truncate text-[0.95rem] text-fg-muted">
            <span className="font-mono text-violet-soft">{project.number}</span>
            <span className="mx-3 text-line" aria-hidden="true">/</span>
            Case study
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-[0.92rem] text-fg transition-colors duration-300 hover:border-violet-soft/60"
          >
            Close
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain">
          <motion.article
            key={project.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="mx-auto w-full max-w-[76rem] px-[var(--gutter)] pb-20 pt-10 lg:pt-16"
          >
            <p className="text-fg-muted">{project.category}</p>
            <h2 id="case-title" className="h-display mt-4 max-w-[20ch] text-balance text-[clamp(2.1rem,1.3rem+3vw,3.75rem)] leading-[1.04]">
              {project.title}
            </h2>
            <p className="text-lead mt-6 max-w-[54ch] text-fg-muted">{project.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Github className="h-4 w-4" aria-hidden="true" />
                View on GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>

            <div className="is-live mt-12 overflow-hidden rounded-[1.5rem] border border-line">
              <div className={project.image ? 'bg-ink-2' : 'aspect-[16/11]'}>
                <ProjectVisual project={project} uid={`case-${project.slug}`} />
              </div>
            </div>
            {project.image?.caption && <p className="mt-3 text-[0.92rem] text-fg-muted">{project.image.caption}</p>}

            <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-12 lg:col-span-7">
                <section aria-labelledby="cs-overview">
                  <h3 id="cs-overview" className="section-mark is-start !text-fg">Overview</h3>
                  <p className="mt-4 max-w-[62ch] text-fg-muted">{project.overview}</p>
                </section>
                <section aria-labelledby="cs-problem">
                  <h3 id="cs-problem" className="section-mark is-start !text-fg">Problem</h3>
                  <p className="mt-4 max-w-[62ch] text-fg-muted">{project.problem}</p>
                </section>
                <section aria-labelledby="cs-approach">
                  <h3 id="cs-approach" className="section-mark is-start !text-fg">Technical approach</h3>
                  <ol className="mt-6 space-y-0 border-t border-line">
                    {project.approach.map((step, i) => (
                      <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-4">
                        <span className="font-mono text-[0.9rem] text-violet-soft tabular">{String(i + 1).padStart(2, '0')}</span>
                        <span className="text-fg-muted">{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              </div>

              <aside className="space-y-12 lg:col-span-4 lg:col-start-9">
                <section aria-labelledby="cs-results" className="rounded-[1.25rem] border border-line bg-ink-2 p-6">
                  <h3 id="cs-results" className="text-fg">Verified results</h3>
                  <dl className="mt-4 divide-y divide-line">
                    {project.results.map((r) => (
                      <div key={r.label} className="py-4">
                        <dd className="h-display text-[2rem] leading-none tracking-[-0.015em] tabular">{r.figure}</dd>
                        <dt className="mt-2 text-[0.95rem] text-fg-muted">{r.label}</dt>
                      </div>
                    ))}
                  </dl>
                  {project.note && <p className="mt-4 border-t border-line pt-4 text-[0.9rem] leading-relaxed text-fg-muted">{project.note}</p>}
                </section>
                <section aria-labelledby="cs-tech">
                  <h3 id="cs-tech" className="section-mark is-start !text-fg">Technologies</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <li key={t} className="tag">{t}</li>
                    ))}
                  </ul>
                </section>
                <section aria-labelledby="cs-hl">
                  <h3 id="cs-hl" className="section-mark is-start !text-fg">Techniques</h3>
                  <ul className="mt-4 space-y-2 text-fg-muted">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </section>
              </aside>
            </div>

            <nav aria-label="Other projects" className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onNavigate(prev.slug)}
                className="lit group rounded-[1.25rem] p-6 text-left"
              >
                <span className="flex items-center gap-2 text-[0.92rem] text-fg-muted">
                  <ArrowLeft className="h-4 w-4 transition-transform duration-500 ease-out group-hover:-translate-x-1" aria-hidden="true" />
                  Previous project
                </span>
                <span className="h-display mt-3 block text-[1.35rem]">{prev.shortTitle}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate(next.slug)}
                className="lit group rounded-[1.25rem] p-6 text-left sm:text-right"
              >
                <span className="flex items-center gap-2 text-[0.92rem] text-fg-muted sm:justify-end">
                  Next project
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1" aria-hidden="true" />
                </span>
                <span className="h-display mt-3 block text-[1.35rem]">{next.shortTitle}</span>
              </button>
            </nav>
          </motion.article>
        </div>
      </motion.div>
    </motion.div>
  );
}
