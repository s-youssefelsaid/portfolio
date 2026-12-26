import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { useRef } from 'react';
import { projects, type Project } from '../content/portfolio';
import { usePointerLight } from '../hooks/usePointerLight';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeader } from './Section';
import { inView, reveal, stagger } from './motion';

type Props = { onOpen: (slug: string, trigger: HTMLElement) => void };

function ProjectSpread({ project, onOpen }: { project: Project } & Props) {
  const ref = useRef<HTMLElement>(null);
  const onPointer = usePointerLight();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [22, -22]);

  return (
    <motion.article
      ref={ref}
      {...inView}
      variants={stagger(0.08)}
      aria-labelledby={`p-${project.slug}`}
      className="group/project relative border-t border-line pt-10 lg:pt-14"
    >
      <motion.div variants={reveal} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <span className="font-display text-[clamp(3rem,2rem+3vw,5rem)] font-medium leading-none tracking-[-0.015em] text-transparent [-webkit-text-stroke:1px_rgba(192,132,252,0.55)]" aria-hidden="true">
          {project.number}
        </span>
        <span className="text-[0.95rem] text-fg-muted">{project.category}</span>
      </motion.div>

      <motion.h3
        id={`p-${project.slug}`}
        variants={reveal}
        className="h-display mt-6 max-w-[30ch] text-balance text-[clamp(1.85rem,1.2rem+2vw,2.75rem)] leading-[1.08]"
      >
        <span className="sr-only">Project {project.number}: </span>
        {project.title}
      </motion.h3>

      <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          variants={reveal}
          className="lg:col-span-7"
        >
          <button
            type="button"
            onPointerMove={onPointer}
            onClick={(e) => onOpen(project.slug, e.currentTarget)}
            className="lit is-live-hover group/visual relative block w-full overflow-hidden rounded-[1.5rem] text-left"
            aria-label={`Explore project: ${project.title}`}
          >
            <motion.div style={project.image ? undefined : { y }} className="will-change-transform">
              <div
                className={`aspect-[16/11] transition-transform duration-[1.2s] ease-out ${
                  project.image ? 'group-hover/visual:scale-[1.02]' : 'scale-[1.05] group-hover/visual:scale-[1.08]'
                }`}
              >
                <ProjectVisual project={project} uid={`card-${project.slug}`} />
              </div>
            </motion.div>
            <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-line bg-ink/80 px-4 py-2 text-[0.9rem] text-fg opacity-0 backdrop-blur transition-all duration-500 ease-out group-hover/visual:opacity-100 group-focus-visible/visual:opacity-100">
              Open case study
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </motion.div>

        <div className="flex flex-col lg:col-span-5">
          <motion.p variants={reveal} className="text-muted-strong">
            {project.summary}
          </motion.p>

          <motion.dl variants={reveal} className="mt-8 divide-y divide-line border-y border-line">
            {project.results.map((r) => (
              <div key={r.label} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-[0.95rem] text-fg-muted">{r.label}</dt>
                <dd className="font-mono text-[1.05rem] text-fg tabular">{r.figure}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.ul variants={reveal} className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t} className="tag !min-h-[2rem] !text-[0.88rem]">
                {t}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={reveal} className="mt-9 flex flex-wrap gap-3 lg:mt-auto lg:pt-9">
            <button type="button" className="btn btn-primary" onClick={(e) => onOpen(project.slug, e.currentTarget)}>
              Explore Project
            </button>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Github className="h-4 w-4" aria-hidden="true" />
              View on GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects({ onOpen }: Props) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad relative">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(50%_60%_at_80%_0%,rgba(88,28,135,0.3),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="page">
        <SectionHeader
          id="projects-title"
          mark="Selected projects"
          title="Built, tested and measured."
          intro="Three detection systems, from benchmark network traffic to live sensor data, and a full-stack web application with automated tests and CI. Results are reported exactly as measured in each project."
        />
        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {projects.map((p) => (
            <ProjectSpread key={p.slug} project={p} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
