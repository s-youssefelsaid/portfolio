import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { inView, reveal, stagger } from './motion';

type HeaderProps = { mark: string; title: ReactNode; id: string; intro?: ReactNode; className?: string };

/** Shared section heading: a short marked label and a large display title. */
export function SectionHeader({ mark, title, id, intro, className = '' }: HeaderProps) {
  return (
    <motion.header {...inView} variants={stagger(0.08)} className={`text-center ${className}`}>
      <motion.p variants={reveal} className="section-mark">
        {mark}
      </motion.p>
      <motion.h2 id={id} variants={reveal} className="h-display h-section mx-auto mt-5 max-w-[20ch] text-balance">
        {title}
      </motion.h2>
      {intro && (
        <motion.p variants={reveal} className="text-muted-strong mx-auto mt-6 max-w-[56ch]">
          {intro}
        </motion.p>
      )}
    </motion.header>
  );
}
