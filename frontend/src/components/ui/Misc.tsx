import { animate, useInView, useReducedMotion, AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Plus } from 'lucide-react';
import { cn } from '@/utils/cn';

/** Number that counts up once it scrolls into view. */
export function Counter({ value, suffix = '', className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const ctrl = animate(0, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setDisplay(Math.round(v)) });
    return () => ctrl.stop();
  }, [inView, value, reduce]);
  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function Accordion({ items, dark }: { items: { question: string; answer: string }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn('divide-y border-y', dark ? 'divide-white/10 border-white/10' : 'divide-line border-line')}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn('flex w-full items-center justify-between gap-6 py-4 text-left font-display text-base font-semibold', dark ? 'text-white' : 'text-ink')}
              >
                {item.question}
                <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-300', isOpen && 'rotate-45', dark ? 'border-white/20' : 'border-line')}>
                  <Plus className="size-4" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                  <p className={cn('max-w-3xl pb-4 text-[15px] leading-relaxed', dark ? 'text-white/65' : 'text-muted')}>{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function Breadcrumbs({ items, dark }: { items: { label: string; to?: string }[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn('flex flex-wrap items-center gap-1.5 text-sm', dark ? 'text-white/55' : 'text-muted')}>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
            {item.to ? (
              <Link to={item.to} className={cn('transition-colors', dark ? 'hover:text-white' : 'hover:text-ink')}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? 'text-white/85' : 'text-ink'}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Tag({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-md border px-3 py-1 text-xs font-medium', dark ? 'border-white/15 text-white/75' : 'border-line bg-white text-ink/75', className)}>
      {children}
    </span>
  );
}

export function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (p: number) => void }) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          aria-current={p === page ? 'page' : undefined}
          className={cn('size-10 rounded-full text-sm font-semibold transition-colors', p === page ? 'bg-primary text-white' : 'border border-line hover:border-ink/30')}
        >
          {p}
        </button>
      ))}
    </nav>
  );
}
