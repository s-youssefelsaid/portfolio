import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { inView, reveal, stagger } from './motion';

type HeaderProps = { mark: string; title: ReactNode; id: string; intro?: ReactNode; className?: string };

/** Shared section heading: a short marked label and a large display title. */
export function SectionHeader({ mark, title, id, intro, className = '' }: HeaderProps) {
  return (
    <motion.header {...inView} variants={stagger(0.08)} className={className}>
      <motion.p variants={reveal} className="section-mark">
        {mark}
      </motion.p>
      <motion.h2 id={id} variants={reveal} className="h-display h-section mt-5 max-w-[18ch] text-balance">
        {title}
      </motion.h2>
      {intro && (
        <motion.p variants={reveal} className="mt-6 max-w-[58ch] text-fg-muted">
          {intro}
        </motion.p>
      )}
    </motion.header>
  );
}
