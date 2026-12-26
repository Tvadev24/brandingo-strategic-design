import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Reveal, SplitWords } from './Reveal';

/** Small label above a heading. */
export function Eyebrow({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return <span className={cn('eyebrow eyebrow-rule', dark ? 'text-accent' : 'text-electric', className)}>{children}</span>;
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  dark?: boolean;
  align?: 'left' | 'split' | 'center';
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({ eyebrow, title, description, dark, align = 'split', action, className }: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        'mb-10 grid gap-4 md:mb-12',
        align === 'split' && 'lg:grid-cols-12 lg:items-end lg:gap-8',
        align === 'center' && 'mx-auto max-w-2xl text-center',
        className,
      )}
    >
      <div className={cn(align === 'split' && 'lg:col-span-7')}>
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2 className={cn('display-2 mt-2', dark ? 'text-white' : 'text-ink')}>
          <SplitWords text={title} delay={0.1} />
        </h2>
      </div>
      {(description || action) && (
        <div className={cn('flex flex-col gap-4', align === 'split' && 'lg:col-span-5 lg:items-start', align === 'center' && 'items-center')}>
          {description && <p className={cn('text-base leading-relaxed', dark ? 'text-white/65' : 'text-muted')}>{description}</p>}
          {action}
        </div>
      )}
    </Reveal>
  );
}
