import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'light' | 'outline-light' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const base =
  'group/btn inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold transition-[color,background-color,border-color,transform,box-shadow] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'btn-sheen bg-primary text-white shadow-[0_6px_18px_-8px_rgb(0_69_99/0.75)] hover:bg-deep hover:shadow-[0_10px_26px_-10px_rgb(0_69_99/0.85)]',
  secondary: 'border border-ink/20 bg-white text-ink hover:border-ink/50',
  light: 'bg-[#fff] text-deep hover:bg-zinc-200',
  'outline-light': 'border border-white/25 text-white hover:border-white/60 hover:bg-white/5',
  ghost: 'text-ink hover:bg-ink/5',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-12 px-6 text-[15px]',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode | false;
  loading?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & ({ to: string; href?: never } | { href: string; to?: never } | { to?: never; href?: never }) &
  Omit<ComponentPropsWithoutRef<'button'>, 'children'>;

const DefaultIcon = () => (
  <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" aria-hidden />
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', icon, loading, className, children, to, href, ...rest },
  ref,
) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      <span>{children}</span>
      {!loading && icon !== false && (icon ?? (variant === 'primary' || variant === 'light' ? <DefaultIcon /> : null))}
    </>
  );
  if (to) return <Link to={to} className={cls}>{content}</Link>;
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} className={cls} disabled={loading || rest.disabled} {...rest}>
      {content}
    </button>
  );
});

/** Inline text link with an animated underline + arrow, e.g. "Learn more". */
export function TextLink({ to, children, className, dark }: { to: string; children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <Link
      to={to}
      className={cn(
        'group/link inline-flex items-center gap-1.5 text-sm font-semibold',
        dark ? 'text-white' : 'text-primary',
        className,
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover/link:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowRight className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5" aria-hidden />
    </Link>
  );
}
