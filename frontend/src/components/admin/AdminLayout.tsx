import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Briefcase,
  ExternalLink,
  FileUser,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Layers,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Settings,
  ShieldCheck,
  UserCircle,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import type { Role } from '@/types';
import { cn } from '@/utils/cn';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  roles: Role[]; // SUPER_ADMIN always included
}

export const ADMIN_NAV: { group: string; items: NavItem[] }[] = [
  { group: 'Overview', items: [{ to: '/admin', label: 'Dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'EDITOR', 'HR'] }] },
  {
    group: 'Leads',
    items: [
      { to: '/admin/inquiries', label: 'Inquiries', icon: Inbox, roles: ['ADMIN'] },
      { to: '/admin/subscribers', label: 'Subscribers', icon: Mail, roles: ['ADMIN'] },
    ],
  },
  {
    group: 'Hiring',
    items: [
      { to: '/admin/applications', label: 'Applications', icon: FileUser, roles: ['ADMIN', 'HR'] },
      { to: '/admin/jobs', label: 'Job openings', icon: Briefcase, roles: ['ADMIN', 'HR'] },
    ],
  },
  {
    group: 'Content',
    items: [
      { to: '/admin/services', label: 'Services', icon: Layers, roles: ['ADMIN', 'EDITOR'] },
      { to: '/admin/projects', label: 'Portfolio', icon: FolderKanban, roles: ['ADMIN', 'EDITOR'] },
      { to: '/admin/blog', label: 'Blog posts', icon: BookOpen, roles: ['ADMIN', 'EDITOR'] },
      { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote, roles: ['ADMIN', 'EDITOR'] },
      { to: '/admin/team', label: 'Team', icon: Users, roles: ['ADMIN', 'EDITOR'] },
      { to: '/admin/settings', label: 'Website content', icon: Settings, roles: ['ADMIN', 'EDITOR'] },
    ],
  },
  { group: 'System', items: [{ to: '/admin/users', label: 'Admin users', icon: ShieldCheck, roles: [] }] },
];

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { can } = useAuth();
  return (
    <nav aria-label="Admin" className="flex h-full flex-col">
      <Link to="/admin" className="flex items-center gap-3 px-6 py-6" onClick={onNavigate}>
        <img src="/brand/brandingo-logo-white.png" alt="Brandingo Strategic Design" className="h-7 w-auto" />
      </Link>
      <div className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
        {ADMIN_NAV.map((g) => {
          const items = g.items.filter((i) => can(...i.roles));
          if (!items.length) return null;
          return (
            <div key={g.group}>
              <p className="px-3 pb-2 font-mono text-[11px] tracking-[0.14em] text-white/35 uppercase">{g.group}</p>
              <ul className="space-y-0.5">
                {items.map(({ to, label, icon: Icon }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={to === '/admin'}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        cn('flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors', isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white')
                      }
                    >
                      <Icon className="size-[18px]" aria-hidden />
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <a href="/" target="_blank" rel="noopener" className="mx-3 mb-4 flex items-center gap-2 rounded-md px-3 py-2 text-sm text-white/50 hover:text-white">
        <ExternalLink className="size-4" /> View website
      </a>
    </nav>
  );
}

export function AdminLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="min-h-screen bg-surface">
      <title>Admin | Brandingo Strategic Design</title>
      <meta name="robots" content="noindex, nofollow" />
      <aside className="fixed inset-y-0 left-0 hidden w-64 bg-deep lg:block">
        <Sidebar />
      </aside>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div className="absolute inset-0 bg-night/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }} className="absolute inset-y-0 left-0 w-72 bg-deep">
              <button onClick={() => setOpen(false)} className="absolute top-5 right-4 text-white/60" aria-label="Close menu">
                <X className="size-5" />
              </button>
              <Sidebar onNavigate={() => setOpen(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-white/85 px-4 backdrop-blur sm:px-6">
          <button onClick={() => setOpen(true)} className="flex size-10 items-center justify-center rounded-md border border-line lg:hidden" aria-label="Open menu">
            <Menu className="size-5" />
          </button>
          <div className="ml-auto flex items-center gap-2">
            <Link to="/admin/account" className="flex items-center gap-2 rounded-md py-1.5 pr-3 pl-1.5 text-sm hover:bg-ink/5">
              <UserCircle className="size-7 text-primary" />
              <span className="hidden text-left sm:block">
                <span className="block leading-tight font-semibold">{user?.name}</span>
                <span className="block text-xs leading-tight text-muted">{user?.role.replace('_', ' ').toLowerCase()}</span>
              </span>
            </Link>
            <button onClick={logout} className="flex size-10 items-center justify-center rounded-full text-muted hover:bg-ink/5 hover:text-ink" aria-label="Sign out" title="Sign out">
              <LogOut className="size-5" />
            </button>
          </div>
        </header>
        <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
