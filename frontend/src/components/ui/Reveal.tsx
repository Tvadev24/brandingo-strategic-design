import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export const ease = [0.16, 1, 0.3, 1] as const;
const viewport = { once: true, margin: '0px 0px -10% 0px' } as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'li' | 'section' | 'span';
}

/** Fades and lifts content into view once. */
export function Reveal({ children, className, delay = 0, y = 16, as = 'div' }: RevealProps) {
  const Cmp = motion[as];
  return (
    <Cmp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </Cmp>
  );
}

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

/** Parent for staggered children that use `variants={staggerItem}`. */
export function Stagger({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'ul' | 'ol' }) {
  const Cmp = motion[as];
  return (
    <Cmp className={className} variants={container} initial="hidden" whileInView="show" viewport={viewport}>
      {children}
    </Cmp>
  );
}

/**
 * Heading text whose words rise out of a mask one after another. Screen readers get the
 * plain string; the animated words are hidden from them.
 */
export function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  immediate,
}: {
  text: string;
  className?: string;
  /** Applied to each word, e.g. gradient text (which can't be clipped from the parent) */
  wordClassName?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const words = text.split(' ');
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport };
  return (
    <motion.span className={cn('inline', className)} initial="hidden" {...trigger} transition={{ staggerChildren: 0.06, delayChildren: delay }}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={cn('inline-block will-change-transform', wordClassName)}
            variants={{ hidden: { y: '105%' }, show: { y: '0%', transition: { duration: 0.8, ease } } }}
          >
            {w}
            {i < words.length - 1 && ' '}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Uncovers an image with a wipe while it settles from a slight zoom. */
export function ImageReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  // MotionConfig's reducedMotion only skips transforms, so the clip-path wipe is opted out here
  if (useReducedMotion()) return <div className={cn('overflow-hidden', className)}>{children}</div>;
  return (
    <motion.div
      className={cn('overflow-hidden', className)}
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={viewport}
      transition={{ duration: 1.1, ease, delay }}
    >
      <motion.div
        className="size-full"
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={viewport}
        transition={{ duration: 1.4, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
