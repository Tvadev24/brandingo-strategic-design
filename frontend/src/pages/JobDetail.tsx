import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, CalendarClock, Clock, IndianRupee, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ErrorState, Skeleton } from '@/components/ui/Feedback';
import { Breadcrumbs } from '@/components/ui/Misc';
import { Markdown } from '@/components/ui/Markdown';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Section';
import { Seo } from '@/components/ui/Seo';
import { useSite } from '@/context/SiteContext';
import { EMPLOYMENT_LABEL, WORK_MODE_LABEL } from '@/data/company';
import { useApi } from '@/hooks/useApi';
import type { JobDetail as JobDetailT } from '@/types';
import { formatDate } from '@/utils/format';
import NotFound from './NotFound';

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <Reveal className="border-t border-line pt-8">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-[17px] leading-relaxed text-body">
            <span className="mt-[11px] h-px w-4 shrink-0 bg-electric" aria-hidden />
            {it}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function JobDetail() {
  const { slug } = useParams();
  const { settings } = useSite();
  const { data: job, error, loading, refetch } = useApi<JobDetailT>(`/jobs/${slug}`);

  if (error?.status === 404) return <NotFound title="This position is no longer open" />;
  if (error) return <div className="container-site pt-40 pb-20"><ErrorState message={error.message} onRetry={refetch} /></div>;
  if (loading || !job) {
    return (
      <div className="container-site space-y-6 pt-40 pb-20">
        <Skeleton className="h-14 w-2/3" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const facts = [
    { icon: MapPin, label: 'Location', value: `${job.location} · ${WORK_MODE_LABEL[job.workMode]}` },
    { icon: Briefcase, label: 'Employment type', value: EMPLOYMENT_LABEL[job.employmentType] },
    { icon: Clock, label: 'Experience', value: job.experience },
    ...(job.salaryRange ? [{ icon: IndianRupee, label: 'Salary range', value: job.salaryRange }] : []),
    ...(job.deadline ? [{ icon: CalendarClock, label: 'Apply by', value: formatDate(job.deadline) }] : []),
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: job.createdAt,
    ...(job.deadline ? { validThrough: job.deadline } : {}),
    employmentType: job.employmentType,
    hiringOrganization: { '@type': 'Organization', name: settings.company.legalName },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: job.location } },
    ...(job.workMode === 'REMOTE' ? { jobLocationType: 'TELECOMMUTE' } : {}),
  };

  return (
    <>
      <Seo title={`${job.title} — Careers`} description={job.summary} jsonLd={jsonLd} />
      <section className="bg-surface pt-28 pb-10 md:pt-32">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Careers', to: '/careers' }, { label: job.title }]} />
          <Eyebrow className="mt-6 block">{job.department}</Eyebrow>
          <h1 className="display-1 mt-2 max-w-4xl">
            {job.title}
          </h1>
          <Reveal delay={0.15}>
            <p className="lead mt-4 max-w-2xl">{job.summary}</p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <Reveal>
              <h2 className="font-display text-2xl font-bold">Job description</h2>
              <Markdown className="mt-4">{job.description}</Markdown>
            </Reveal>
            <List title="Responsibilities" items={job.responsibilities} />
            <List title="Required skills" items={job.skills} />
            <List title="Qualifications" items={job.qualifications} />
            <Link to="/careers#openings" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
              <ArrowLeft className="size-4" /> All openings
            </Link>
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-line bg-surface p-8 lg:sticky lg:top-28">
              <dl className="space-y-5">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <div>
                      <dt className="text-xs text-muted">{label}</dt>
                      <dd className="font-semibold">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <Button to={`/careers/apply?job=${job.slug}`} size="lg" className="mt-8 w-full">
                Apply Now
              </Button>
              <p className="mt-4 text-center text-xs text-muted">PDF, DOC or DOCX résumé · takes about 3 minutes</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
