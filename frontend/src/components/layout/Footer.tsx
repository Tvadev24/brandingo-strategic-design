import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Facebook, Github, Instagram, Linkedin, Loader2, Mail, MapPin, Phone, Twitter, Youtube, type LucideIcon } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { DEFAULT_INTRO } from '@/data/company';
import { ApiError, api } from '@/services/api';
import type { SocialKey } from '@/types';
import { cn } from '@/utils/cn';
import { VortexRing } from '../ui/VortexRing';
import { Logo } from './Navbar';

const SOCIAL_ICONS: Record<SocialKey, { icon: LucideIcon; label: string }> = {
  linkedin: { icon: Linkedin, label: 'LinkedIn' },
  instagram: { icon: Instagram, label: 'Instagram' },
  facebook: { icon: Facebook, label: 'Facebook' },
  x: { icon: Twitter, label: 'X (Twitter)' },
  github: { icon: Github, label: 'GitHub' },
  youtube: { icon: Youtube, label: 'YouTube' },
};

/** Renders only the social profiles configured in the admin. */
export function SocialLinks({ dark, className }: { dark?: boolean; className?: string }) {
  const { settings } = useSite();
  const entries = (Object.keys(SOCIAL_ICONS) as SocialKey[]).filter((k) => settings.socials[k]);
  if (!entries.length) return null;
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {entries.map((k) => {
        const { icon: Icon, label } = SOCIAL_ICONS[k];
        return (
          <li key={k}>
            <a
              href={settings.socials[k]!}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={cn(
                'flex size-9 items-center justify-center rounded-md border transition-colors',
                dark ? 'border-white/15 text-white/70 hover:border-white hover:bg-white hover:text-deep' : 'border-line text-ink/70 hover:border-primary hover:bg-primary hover:text-white',
              )}
            >
              <Icon className="size-4" aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<{ status: 'idle' | 'loading' | 'success' | 'error'; message?: string }>({ status: 'idle' });

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setState({ status: 'error', message: 'Enter a valid email address' });
    setState({ status: 'loading' });
    try {
      const r = await api.post<{ message: string }>('/newsletter', { email, website });
      setState({ status: 'success', message: r.message });
      setEmail('');
    } catch (err) {
      setState({ status: 'error', message: err instanceof ApiError ? (err.fieldErrors.email ?? err.message) : 'Something went wrong' });
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="newsletter-email" className="text-sm font-semibold text-white">
        Newsletter
      </label>
      <p className="mt-1 text-sm text-white/55">Occasional articles on software and technology.</p>
      <div className="mt-3 flex h-11 items-center rounded-md border border-white/15 bg-white/[0.04] p-1 pl-4 focus-within:border-white/40">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
          aria-invalid={state.status === 'error'}
          aria-describedby="newsletter-msg"
        />
        <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" aria-hidden />
        <button type="submit" disabled={state.status === 'loading'} className="flex size-9 shrink-0 items-center justify-center rounded bg-[#fff] text-deep transition-colors hover:bg-cyan" aria-label="Subscribe">
          {state.status === 'loading' ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
        </button>
      </div>
      <p id="newsletter-msg" role="status" className={cn('mt-2 min-h-5 text-[13px]', state.status === 'error' ? 'text-red-300' : 'text-mint')}>
        {state.message}
      </p>
    </form>
  );
}

export function Footer() {
  const { settings, services } = useSite();
  const c = settings.company;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-night text-white">
      {/* Background brand watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-16 sm:bottom-20 z-0 flex items-center justify-center overflow-hidden"
      >
        <div className="flex items-center font-display font-black tracking-[0.06em] text-[15vw] uppercase leading-none text-white/[0.05] whitespace-nowrap">
          <span>V</span>
          <span className="inline-flex items-center justify-center mx-[0.03em] -translate-y-[0.02em] shrink-0">
            <VortexRing tone="current" animated={false} className="size-[0.76em]" />
          </span>
          <span>RTEXX</span>
        </div>
      </div>

      <div className="relative z-10 container-site pt-14 pb-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{settings.about.intro || DEFAULT_INTRO}</p>
            <SocialLinks dark className="mt-6" />
          </div>

          <nav aria-label="Company" className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['About Us', '/about'],
                ['Industries', '/industries'],
                ['Portfolio', '/portfolio'],
                ['Careers', '/careers'],
                ['Insights', '/blog'],
                ['Contact Us', '/contact'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to!} className="text-white/70 transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="text-white/70 transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-6 lg:col-span-3">
            {(c.email || c.phone || c.address || c.businessHours) && (
              <div>
                <h3 className="text-sm font-semibold text-white">Get in touch</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                  {c.email && (
                    <li className="flex gap-3">
                      <Mail className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
                      <a href={`mailto:${c.email}`} className="break-all hover:text-white">{c.email}</a>
                    </li>
                  )}
                  {c.phone && (
                    <li className="flex gap-3">
                      <Phone className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
                      <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="hover:text-white">{c.phone}</a>
                    </li>
                  )}
                  {c.address && (
                    <li className="flex gap-3">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
                      <span className="whitespace-pre-line">{c.address}</span>
                    </li>
                  )}
                  {c.businessHours && (
                    <li className="flex gap-3">
                      <Clock className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
                      <span>{c.businessHours}</span>
                    </li>
                  )}
                </ul>
              </div>
            )}
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-3 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
            <p>
              © {year} {c.legalName}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
              <li><a href="/sitemap.xml" className="hover:text-white">Sitemap</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
