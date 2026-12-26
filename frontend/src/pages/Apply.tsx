import { Link, useSearchParams } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { ApplicationForm } from '@/components/forms/ApplicationForm';
import { ErrorState, Skeleton } from '@/components/ui/Feedback';
import { Breadcrumbs } from '@/components/ui/Misc';
import { Reveal } from '@/components/ui/Reveal';
import { Seo } from '@/components/ui/Seo';
import { useApi } from '@/hooks/useApi';
import type { JobDetail } from '@/types';

export default function Apply() {
  const [params] = useSearchParams();
  const jobSlug = params.get('job') ?? undefined;
  const { data: job, loading, error } = useApi<JobDetail>(jobSlug ? `/jobs/${jobSlug}` : null);

  return (
    <>
      <Seo title={job ? `Apply — ${job.title}` : 'Job Application'} description="Apply to join Brandingo Strategic Design." noindex />
      <section className="bg-surface pt-28 pb-10 md:pt-32">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Careers', to: '/careers' }, ...(job ? [{ label: job.title, to: `/careers/jobs/${job.slug}` }] : []), { label: 'Apply' }]} />
          <h1 className="display-2 mt-6 max-w-3xl">{job ? `Apply for ${job.title}` : jobSlug && loading ? 'Loading position…' : 'Send a general application'}</h1>
          {!jobSlug && <p className="lead mt-4 max-w-2xl">No matching opening right now? Tell us about yourself and we will keep you in mind for future roles.</p>}
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {jobSlug && loading ? (
              <Skeleton className="h-[600px]" />
            ) : jobSlug && error ? (
              <ErrorState
                message={error.status === 404 ? 'This position is no longer accepting applications.' : error.message}
              />
            ) : (
              <Reveal>
                <ApplicationForm key={job?.slug ?? 'general'} jobSlug={job?.slug} positionTitle={job?.title ?? (jobSlug ? '' : 'General Application')} />
              </Reveal>
            )}
            {jobSlug && error?.status === 404 && (
              <p className="mt-6 text-center text-muted">
                You can still <Link to="/careers/apply" className="font-semibold text-primary">send a general application</Link>.
              </p>
            )}
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-xl bg-deep p-8 text-white lg:sticky lg:top-28">
              <ShieldCheck className="size-8 text-mint" aria-hidden />
              <h2 className="mt-5 font-display text-xl font-bold">Your data is safe</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/65">
                Résumés are stored privately and are only accessible to our hiring team. We use your information solely to evaluate your application.
              </p>
              <h3 className="mt-8 font-display text-lg font-bold">What happens next</h3>
              <ol className="mt-4 space-y-3 text-[15px] text-white/70">
                <li>1. You receive an email confirming your application.</li>
                <li>2. Our team reviews your profile.</li>
                <li>3. If there is a match, we invite you for a conversation.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
