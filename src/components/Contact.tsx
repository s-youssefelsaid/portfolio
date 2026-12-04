import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../content/portfolio';
import { usePointerLight } from '../hooks/usePointerLight';
import { inView, reveal, stagger } from './motion';

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
}

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<number>();
  const onPointer = usePointerLight();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyText(profile.email);
    setStatus(ok ? 'copied' : 'failed');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus('idle'), 2600);
  };

  const links = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, external: false },
    { label: 'LinkedIn', value: 'youssef-hassan-97287a334', href: profile.linkedin, external: true },
    { label: 'GitHub', value: 's-youssefelsaid', href: profile.github, external: true },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      onPointerMove={onPointer}
      className="pointer-zone relative isolate overflow-hidden border-t border-line pb-10 pt-[clamp(6rem,14vw,12rem)]"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_100%,rgba(88,28,135,0.45),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="pointer-light -z-10" aria-hidden="true" />
      <div className="page">
        <motion.div {...inView} variants={stagger(0.1)}>
          <motion.p variants={reveal} className="section-mark">
            Contact
          </motion.p>
          <motion.h2
            id="contact-title"
            variants={reveal}
            className="h-display mt-6 max-w-[12ch] text-[clamp(3rem,1.4rem+7vw,7.5rem)] leading-[0.98] tracking-[-0.045em]"
          >
            Let’s build something meaningful<span className="text-violet-electric">.</span>
          </motion.h2>
          <motion.p variants={reveal} className="text-lead mt-8 max-w-[40ch] text-fg-muted">
            Open to opportunities in Data Science, Machine Learning, and Artificial Intelligence.
          </motion.p>

          <motion.div variants={reveal} className="mt-12 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Email me
              <ArrowUpRight className="btn-icon h-4 w-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={onCopy} className="btn btn-ghost" aria-describedby="copy-status">
              {status === 'copied' ? (
                <Check className="h-4 w-4 text-violet-soft" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              {status === 'copied' ? 'Email copied' : 'Copy email'}
            </button>
            <span id="copy-status" role="status" aria-live="polite" className="text-[0.95rem] text-fg-muted">
              {status === 'copied' && `${profile.email} copied to clipboard.`}
              {status === 'failed' && `Copy failed. The address is ${profile.email}.`}
            </span>
          </motion.div>
        </motion.div>

        <motion.ul {...inView} variants={stagger(0.08)} className="mt-20 grid border-t border-line md:grid-cols-4">
          {links.map((l) => (
            <motion.li key={l.label} variants={reveal} className="border-b border-line md:border-b-0 md:border-r md:last:border-r-0">
              <a
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full flex-col gap-2 py-7 md:px-6 md:first:pl-0"
              >
                <span className="flex items-center justify-between text-[0.92rem] text-fg-muted">
                  {l.label}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-soft"
                    aria-hidden="true"
                  />
                </span>
                <span className="break-all text-fg transition-colors duration-300 group-hover:text-violet-soft">{l.value}</span>
              </a>
            </motion.li>
          ))}
          <motion.li variants={reveal} className="flex flex-col gap-2 py-7 md:px-6">
            <span className="text-[0.92rem] text-fg-muted">Location</span>
            <span className="text-fg">{profile.location}</span>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
}
