import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CornerDownLeft, FileText, LayoutGrid, Newspaper, Search, X, type LucideIcon } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { NAV_LINKS } from '@/data/company';
import { industries } from '@/data/industries';
import { useApi } from '@/hooks/useApi';
import { useDebounced } from '@/hooks/useDebounced';
import type { BlogCard, Paginated } from '@/types';
import { cn } from '@/utils/cn';
import { ServiceIcon } from '../ui/Icon';

interface Result {
  group: 'Pages' | 'Services' | 'Industries' | 'Articles';
  title: string;
  hint?: string;
  to: string;
  icon?: LucideIcon;
  serviceIcon?: string;
}

const EXTRA_PAGES = [
  { label: 'Insights & blog', to: '/blog' },
  { label: 'Request a quote', to: '/contact?type=quote' },
  { label: 'Apply for a job', to: '/careers/apply' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
];

/** Title matches rank above matches in the description. */
function score(q: string, title: string, hint = '') {
  const t = title.toLowerCase();
  if (t.startsWith(q)) return 3;
  if (t.includes(q)) return 2;
  return hint.toLowerCase().includes(q) ? 1 : 0;
}

/** Site search: pages, services and industries locally, published articles through the API. */
export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const navigate = useNavigate();
  const { services } = useSite();

  const q = query.trim().toLowerCase();
  const debounced = useDebounced(q, 250);
  const articles = useApi<Paginated<BlogCard>>(open && debounced.length >= 2 ? `/blog?search=${encodeURIComponent(debounced)}&pageSize=4` : null);

  const results = useMemo<Result[]>(() => {
    const pages: Result[] = [...NAV_LINKS.map((l) => ({ label: l.label, to: l.to })), ...EXTRA_PAGES].map((p) => ({
      group: 'Pages',
      title: p.label,
      to: p.to,
      icon: FileText,
    }));
    const svc: Result[] = services.map((s) => ({ group: 'Services', title: s.title, hint: s.tagline, to: `/services/${s.slug}`, serviceIcon: s.icon }));
    const ind: Result[] = industries.map((i) => ({ group: 'Industries', title: i.name, hint: i.short, to: `/industries/${i.slug}`, icon: i.icon }));

    if (!q) return [...svc.slice(0, 6), ...pages.slice(1, 7)];

    const rank = (items: Result[]) =>
      items
        .map((r) => ({ r, s: score(q, r.title, r.hint) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s)
        .map((x) => x.r);
    const posts: Result[] = (debounced === q ? articles.data?.items ?? [] : []).map((p) => ({
      group: 'Articles',
      title: p.title,
      hint: p.excerpt,
      to: `/blog/${p.slug}`,
      icon: Newspaper,
    }));
    return [...rank(svc), ...rank(ind), ...rank(pages), ...posts];
  }, [q, debounced, services, articles.data]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => input.current?.focus());
    return () => {
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  function go(r: Result | undefined) {
    if (!r) return;
    onClose();
    navigate(r.to);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === 'Escape') {
      onClose();
    }
  }

  let lastGroup = '';
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-night/60 px-4 pt-[10vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search the site"
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_80px_-20px_rgb(9_7_20/0.6)]"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search className="size-5 shrink-0 text-muted" aria-hidden />
              <input
                ref={input}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, industries, pages and articles…"
                className="h-16 min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls="site-search-results"
                aria-activedescendant={results[active] ? `search-opt-${active}` : undefined}
              />
              <button type="button" onClick={onClose} className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-ink" aria-label="Close search">
                <X className="size-4" />
              </button>
            </div>

            <ul id="site-search-results" ref={list} role="listbox" className="max-h-[min(60vh,460px)] overflow-y-auto p-2">
              {!q && <li className="px-3 pt-2 pb-1 text-xs font-semibold tracking-wide text-muted uppercase">Popular</li>}
              {results.map((r, i) => {
                const header = q && r.group !== lastGroup ? r.group : null;
                lastGroup = r.group;
                const Icon = r.icon ?? LayoutGrid;
                return (
                  <li key={`${r.group}-${r.to}`} role="presentation">
                    {header && <p className="px-3 pt-3 pb-1 text-xs font-semibold tracking-wide text-muted uppercase">{header}</p>}
                    <button
                      type="button"
                      id={`search-opt-${i}`}
                      role="option"
                      aria-selected={i === active}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => go(r)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                        i === active ? 'bg-lilac' : 'hover:bg-surface',
                      )}
                    >
                      <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-md', i === active ? 'bg-primary text-white' : 'bg-surface text-primary')}>
                        {r.serviceIcon ? <ServiceIcon name={r.serviceIcon} className="size-4" aria-hidden /> : <Icon className="size-4" aria-hidden />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink">{r.title}</span>
                        {r.hint && <span className="block truncate text-[13px] text-muted">{r.hint}</span>}
                      </span>
                      <ArrowRight className={cn('size-4 shrink-0 text-primary transition-opacity', i === active ? 'opacity-100' : 'opacity-0')} aria-hidden />
                    </button>
                  </li>
                );
              })}
              {q && !results.length && !articles.loading && (
                <li className="px-4 py-10 text-center text-sm text-muted">
                  No results for “{query.trim()}”. Try a service name such as “mobile app” or “cloud”.
                </li>
              )}
              {q.length >= 2 && articles.loading && <li className="px-4 py-2 text-xs text-muted">Searching articles…</li>}
            </ul>

            <div className="hidden items-center gap-4 border-t border-line bg-surface px-5 py-2.5 text-xs text-muted sm:flex">
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans">↑</kbd>
                <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans">↓</kbd> to move
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="flex items-center rounded border border-line bg-white px-1.5 py-0.5"><CornerDownLeft className="size-3" /></kbd> to open
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans">Esc</kbd> to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
