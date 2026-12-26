import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { useTheme } from '@/context/ThemeContext';
import { NAV_LINKS } from '@/data/company';
import { industries } from '@/data/industries';
import { cn } from '@/utils/cn';
import { Button } from '../ui/Button';
import { SearchDialog } from './SearchDialog';

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  const { theme } = useTheme();
  light = light || theme === 'dark';
  return (
    <Link to="/" className={cn('inline-flex shrink-0 items-center', className)} aria-label="Brandingo Strategic Design — home">
      <img
        src={light ? '/brand/brandingo-logo-white.png' : '/brand/brandingo-logo.png'}
        alt="Brandingo Strategic Design"
        width={1220}
        height={320}
        className="h-8 w-auto sm:h-9"
      />
    </Link>
  );
}

const iconBtn =
  'inline-flex size-10 items-center justify-center rounded-md border border-line text-ink/75 transition-colors hover:border-ink/30 hover:text-ink';

/** Sun / moon button that switches between the light and dark themes. */
function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  return (
    <button type="button" onClick={toggle} className={cn(iconBtn, 'overflow-hidden')} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Light theme' : 'Dark theme'}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 14, opacity: 0, rotate: -60 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 60 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {dark ? <Sun className="size-[18px]" aria-hidden /> : <Moon className="size-[18px]" aria-hidden />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

type MenuKind = 'services' | 'industries';

/** Subnav dropdown: displays only the item headings in a clean, compact grid. */
function MegaMenu({ kind, onNavigate }: { kind: MenuKind; onNavigate: () => void }) {
  const { services } = useSite();
  const items =
    kind === 'services'
      ? services.map((s) => ({ key: s.slug, to: `/services/${s.slug}`, title: s.title }))
      : industries.map((i) => ({ key: i.slug, to: `/industries/${i.slug}`, title: i.name }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.99 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-full left-1/2 z-50 w-[min(580px,calc(100vw-32px))] -translate-x-1/2 pt-3"
    >
      <div className="overflow-hidden rounded-xl border border-line bg-white p-3 shadow-lift">
        <ul className="grid grid-cols-2 gap-1">
          {items.map((it) => (
            <li key={it.key}>
              <Link
                to={it.to}
                onClick={onNavigate}
                className="group flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface hover:text-primary"
              >
                <span>{it.title}</span>
                <ArrowRight className="size-3.5 text-primary opacity-0 -translate-x-1 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menu, setMenu] = useState<MenuKind | null>(null);
  const [mobileMenu, setMobileMenu] = useState<MenuKind | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimer = useRef<number>(undefined);
  const { pathname } = useLocation();
  const { services } = useSite();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenu(null);
  }, [pathname]);

  // Ctrl/⌘+K or "/" opens search (but "/" is left alone while typing in a field)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest('input, textarea, select, [contenteditable="true"]');
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setMobileOpen(false);
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const openMenu = (kind: MenuKind) => {
    window.clearTimeout(closeTimer.current);
    setMenu(kind);
  };
  const closeMenu = () => {
    closeTimer.current = window.setTimeout(() => setMenu(null), 120);
  };

  const linkCls = (active: boolean) =>
    cn(
      'relative inline-flex h-10 items-center gap-1 rounded-md px-3 text-[15px] font-medium transition-colors',
      active ? 'text-primary' : 'text-ink/70 hover:text-ink',
    );

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow-lift">
        Skip to content
      </a>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color,height] duration-500 ease-[var(--ease-out-expo)]',
          'border-b border-line', scrolled ? 'bg-white/95 shadow-[0_6px_24px_-12px_rgb(23_21_37/0.18)] backdrop-blur' : 'bg-white',
        )}
      >
        <div className={cn('container-site flex items-center justify-between gap-6 transition-[height] duration-500', scrolled ? 'h-16' : 'h-18')}>
          <Logo />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {NAV_LINKS.map((link) =>
                'dropdown' in link ? (
                  <li key={link.to} className="relative" onMouseEnter={() => openMenu(link.dropdown)} onMouseLeave={closeMenu}>
                    <NavLink
                      to={link.to}
                      className={({ isActive }) => linkCls(isActive)}
                      aria-haspopup="true"
                      aria-expanded={menu === link.dropdown}
                      onFocus={() => openMenu(link.dropdown)}
                      onKeyDown={(e) => e.key === 'Escape' && setMenu(null)}
                    >
                      {link.label}
                      <ChevronDown className={cn('size-4 transition-transform duration-300', menu === link.dropdown && 'rotate-180')} aria-hidden />
                    </NavLink>
                    <AnimatePresence>
                      {menu === link.dropdown && (link.dropdown === 'industries' || services.length > 0) && (
                        <MegaMenu kind={link.dropdown} onNavigate={() => setMenu(null)} />
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={link.to}>
                    <NavLink to={link.to} end={link.to === '/'} className={({ isActive }) => linkCls(isActive)}>
                      {link.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className={cn(iconBtn, '2xl:w-auto 2xl:gap-3 2xl:px-3')}
              aria-label="Search the site"
              title="Search (Ctrl+K)"
            >
              <Search className="size-[18px]" aria-hidden />
              <span className="hidden text-sm text-muted 2xl:inline">Search</span>
              <kbd className="hidden rounded border border-line px-1.5 text-[11px] font-sans text-muted 2xl:inline">Ctrl K</kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="inline-flex size-10 items-center justify-center rounded-md border border-line bg-white text-ink xl:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-white pt-20 xl:hidden"
          >
            <nav aria-label="Mobile" className="container-site pb-10">
              <ul className="divide-y divide-line border-b border-line">
                {NAV_LINKS.map((link, i) => (
                  <motion.li key={link.to} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.4 }}>
                    {'dropdown' in link ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setMobileMenu((v) => (v === link.dropdown ? null : link.dropdown))}
                          aria-expanded={mobileMenu === link.dropdown}
                          className="flex w-full items-center justify-between py-4 font-display text-2xl font-bold"
                        >
                          {link.label}
                          <ChevronDown className={cn('size-5 transition-transform', mobileMenu === link.dropdown && 'rotate-180')} />
                        </button>
                        <AnimatePresence initial={false}>
                          {mobileMenu === link.dropdown && (
                            <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                              {link.dropdown === 'services'
                                ? services.map((s) => (
                                    <li key={s.slug}>
                                      <Link to={`/services/${s.slug}`} className="block py-2.5 pl-3 text-[15px] font-medium text-ink/80 transition-colors hover:text-primary">
                                        {s.title}
                                      </Link>
                                    </li>
                                  ))
                                : industries.map((ind) => (
                                    <li key={ind.slug}>
                                      <Link to={`/industries/${ind.slug}`} className="block py-2.5 pl-3 text-[15px] font-medium text-ink/80 transition-colors hover:text-primary">
                                        {ind.name}
                                      </Link>
                                    </li>
                                  ))}
                              <li className="h-2" />
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <NavLink to={link.to} end={link.to === '/'} className={({ isActive }) => cn('block py-4 font-display text-2xl font-bold', isActive ? 'text-primary' : 'text-ink')}>
                        {link.label}
                      </NavLink>
                    )}
                  </motion.li>
                ))}
              </ul>
              <Button to="/contact?type=quote" className="mt-8 w-full">
                Get a Quote
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}