import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Inbox, RefreshCw } from 'lucide-react';
import { cn } from '@/utils/cn';
import { VortexRing } from './VortexRing';

export function Alert({ tone, title, children, className }: { tone: 'success' | 'error' | 'info'; title?: string; children?: ReactNode; className?: string }) {
  const styles = {
    success: 'border-mint/30 bg-mint/10 text-[#0f5c40]',
    error: 'border-red-200 bg-red-50 text-red-800',
    info: 'border-electric/20 bg-electric/5 text-[#0b3f8a]',
  }[tone];
  const Icon = tone === 'success' ? CheckCircle2 : AlertCircle;
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={cn('flex gap-3 rounded-lg border p-4 text-sm', styles, className)}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div>
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className={cn(title && 'mt-1', 'leading-relaxed')}>{children}</div>}
      </div>
    </div>
  );
}

export function Spinner({ className, label = 'Loading' }: { className?: string; label?: string }) {
  return (
    <div role="status" className={cn('flex items-center justify-center', className)}>
      <VortexRing className="size-12" />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-lg bg-ink/[0.06]', className)} aria-hidden />;
}

export function EmptyState({ title, children, action, icon, className }: { title: string; children?: ReactNode; action?: ReactNode; icon?: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center rounded-lg border border-dashed border-line bg-surface/60 px-6 py-10 text-center', className)}>
      <div className="mb-4 flex size-11 items-center justify-center rounded-full bg-white text-primary ring-1 ring-line">
        {icon ?? <Inbox className="size-6" aria-hidden />}
      </div>
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      {children && <div className="mt-2 max-w-md text-muted">{children}</div>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry, className }: { message?: string; onRetry?: () => void; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center rounded-xl border border-red-100 bg-red-50/50 px-6 py-12 text-center', className)}>
      <AlertCircle className="size-8 text-red-500" aria-hidden />
      <p className="mt-3 font-semibold text-ink">We couldn’t load this content</p>
      <p className="mt-1 max-w-md text-sm text-muted">{message ?? 'Please check your connection and try again.'}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-5 inline-flex items-center gap-2 rounded-md border border-ink/15 bg-white px-4 py-2 text-sm font-semibold hover:border-ink/40">
          <RefreshCw className="size-4" aria-hidden /> Try again
        </button>
      )}
    </div>
  );
}
