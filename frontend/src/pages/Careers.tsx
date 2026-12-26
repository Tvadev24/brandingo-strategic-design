import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Search, SearchX, UserPlus } from 'lucide-react';
import { CtaBand } from '@/components/layout/CtaBand';
import { PageHero } from '@/components/layout/PageHero';
import { JobCard } from '@/components/cards/Cards';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/Feedback';
import { Reveal, Stagger, staggerItem } from '@/components/ui/Reveal';
import { Eyebrow, SectionHeader } from '@/components/ui/Section';
import { Seo } from '@/components/ui/Seo';
import { SmartImage } from '@/components/ui/SmartImage';
import { CAREER_BENEFITS, CULTURE, EMPLOYMENT_LABEL, WORK_MODE_LABEL } from '@/data/company';
import { images } from '@/data/images';
import { useApi } from '@/hooks/useApi';
import { useDebounced } from '@/hooks/useDebounced';
import { qs } from '@/services/api';
import type { JobCard as JobCardT } from '@/types';

function Openings() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [type, setType] = useState('');
  const [mode, setMode] = useState('');
  const q = useDebounced(search);
  const { data, loading, error, refetch } = useApi<{ items: JobCardT[]; departments: string[] }>(`/jobs${qs({ search: q, department, type, mode })}`);
  const all = useApi<{ items: JobCardT[]; departments: string[] }>('/jobs');
  const filtered = Boolean(q || department || type || mode);
  const totalOpen = all.data?.items.length ?? 0;

  const selectCls = 'h-11 rounded-md border border-line bg-white px-3 text-sm text-ink focus:border-electric focus:outline-none';

  return (
    <section id="openings" className="section scroll-mt-16 bg-white">
      <div className="container-site">
        <SectionHeader eyebrow="Open positions" title="Current openings" description={totalOpen ? `${totalOpen} open position${totalOpen === 1 ? '' : 's'} right now.` : undefined} />

        {totalOpen > 0 && (
          <div className="mb-8 grid gap-3 md:grid-cols-[1fr_auto_auto_auto]">
            <label className="relative">
              <span className="sr-only">Search jobs</span>
              <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title, skill or location" className="h-11 w-full rounded-md border border-line bg-white pr-4 pl-10 text-sm focus:border-electric focus:outline-none" />
            </label>
            <select aria-label="Department" value={department} onChange={(e) => setDepartment(e.target.value)} className={selectCls}>
              <option value="">All departments</option>
              {(all.data?.departments ?? []).map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <select aria-label="Employment type" value={type} onChange={(e) => setType(e.target.value)} className={selectCls}>
              <option value="">All types</option>
              {Object.entries(EMPLOYMENT_LABEL).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <select aria-label="Work mode" value={mode} onChange={(e) => setMode(e.target.value)} className={selectCls}>
              <option value="">Any location type</option>
              {Object.entries(WORK_MODE_LABEL).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
        )}

        {error ? (
          <ErrorState message={error.message} onRetry={refetch} />
        ) : loading && !data ? (
          <div className="space-y-4">{Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-36" />)}</div>
        ) : data?.items.length ? (
          <Stagger className="space-y-4">
            {data.items.map((job) => (
              <motion.div key={job.slug} variants={staggerItem}>
                <JobCard job={job} />
              </motion.div>
            ))}
          </Stagger>
        ) : filtered ? (
          <EmptyState icon={<SearchX className="size-6" />} title="No roles match your search" action={<Button variant="secondary" icon={false} onClick={() => { setSearch(''); setDepartment(''); setType(''); setMode(''); }}>Clear filters</Button>}>
            Try different keywords or filters.
          </EmptyState>
        ) : (
          <EmptyState icon={<UserPlus className="size-6" />} title="No open positions right now" action={<Button to="/careers/apply">Send a general application</Button>}>
            We are always glad to hear from talented people. Send us your résumé and we will reach out when a suitable role opens.
          </EmptyState>
        )}

        {totalOpen > 0 && (
          <p className="mt-6 text-sm text-muted">
            Don’t see the right role?{' '}
            <Link to="/careers/apply" className="font-semibold text-primary hover:underline">
              Send a general application
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}

export default function Careers() {
  return (
    <>
      <Seo title="Careers" description="Build your future with Brandingo Strategic Design. Explore open positions in engineering, design and delivery, and apply online." />

      <PageHero
        title="Build Your Future With Us"
        description="Do the best work of your career on real products, alongside people who care about craft and about each other."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
        image={images.hackathon}
        imageAlt="Engineers collaborating in the studio"
        actions={
          <>
            <Button href="#openings">View openings</Button>
            <Button to="/careers/apply" variant="secondary">
              General application
            </Button>
          </>
        }
      />

      {/* Culture + work environment */}
      <section className="section bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <Reveal>
            <SmartImage src={images.openOffice} alt="Our work environment" sizes="50vw" wrapperClassName="aspect-[4/3] rounded-xl" />
          </Reveal>
          <Reveal delay={0.05}>
            <Eyebrow>Why work with us</Eyebrow>
            <h2 className="display-2 mt-2">A place to grow, not just a place to work</h2>
            <p className="mt-4 leading-relaxed text-muted">
              You will work directly with clients, see your work go live and learn from experienced engineers and designers. Our work
              environment is calm and focused: realistic plans, modern tooling, clear ownership and room for deep work.
            </p>
            <ul className="mt-6 space-y-4">
              {CULTURE.map((c) => (
                <li key={c.title} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-mint" strokeWidth={2.5} aria-hidden />
                  <div>
                    <h3 className="font-display font-semibold">{c.title}</h3>
                    <p className="text-[15px] text-muted">{c.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-surface">
        <div className="container-site">
          <SectionHeader eyebrow="Employee benefits" title="Support that lets you do your best work" />
          <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAREER_BENEFITS.map((b) => (
              <motion.li key={b.title} variants={staggerItem} className="rounded-lg border border-line bg-white p-6">
                <h3 className="font-display font-semibold">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.description}</p>
              </motion.li>
            ))}
          </Stagger>
        </div>
      </section>

      <Openings />

      <CtaBand
        title="Think you’d be a great fit?"
        description="Tell us about yourself — we review every application personally."
        primary={{ label: 'Apply now', to: '/careers/apply' }}
        secondary={{ label: 'View openings', to: '/careers#openings' }}
      />
    </>
  );
}
