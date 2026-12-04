import { AnimatePresence, MotionConfig } from 'framer-motion';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Impact } from './components/Impact';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';
import { projects } from './content/portfolio';

const CaseStudy = lazy(() => import('./components/CaseStudy').then((m) => ({ default: m.CaseStudy })));

const PARAM = 'project';

function readSlug(): string | null {
  const slug = new URLSearchParams(window.location.search).get(PARAM);
  return slug && projects.some((p) => p.slug === slug) ? slug : null;
}

function writeSlug(slug: string | null, replace = false) {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set(PARAM, slug);
  else url.searchParams.delete(PARAM);
  url.hash = slug ? '' : url.hash;
  window.history[replace ? 'replaceState' : 'pushState']({ project: slug }, '', url);
}

export default function App() {
  const [slug, setSlug] = useState<string | null>(() => readSlug());
  const trigger = useRef<HTMLElement | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  const project = projects.find((p) => p.slug === slug) ?? null;

  useEffect(() => {
    const onPop = () => setSlug(readSlug());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    // Keep page content out of the tab order and accessibility tree while a case study is open.
    const el = mainRef.current;
    if (!el) return;
    if (slug) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  }, [slug]);

  useEffect(() => {
    document.title = project ? `${project.shortTitle} — Youssef Hassan` : 'Youssef Hassan — Data Science & AI';
  }, [project]);

  const open = useCallback((s: string, el: HTMLElement) => {
    trigger.current = el;
    writeSlug(s);
    setSlug(s);
  }, []);

  const close = useCallback(() => {
    if (window.history.state?.project) window.history.back();
    else writeSlug(null, true);
    setSlug(null);
  }, []);

  const navigate = useCallback((s: string) => {
    writeSlug(s, true);
    setSlug(s);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main id="main" ref={mainRef}>
        <Hero />
        <Impact />
        <About />
        <Experience />
        <Projects onOpen={open} />
        <Expertise />
        <Contact />
      </main>
      <Footer />
      <Suspense fallback={null}>
        <AnimatePresence onExitComplete={() => trigger.current?.focus({ preventScroll: true })}>
          {project && <CaseStudy key="case" project={project} onClose={close} onNavigate={navigate} />}
        </AnimatePresence>
      </Suspense>
    </MotionConfig>
  );
}
