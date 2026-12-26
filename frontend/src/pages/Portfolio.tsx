import { AnimatePresence, motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { FolderOpen } from 'lucide-react';
import { ProjectCard } from '@/components/cards/Cards';
import { CtaBand } from '@/components/layout/CtaBand';
import { PageHero } from '@/components/layout/PageHero';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/Feedback';
import { Seo } from '@/components/ui/Seo';
import { useApi } from '@/hooks/useApi';
import { images } from '@/data/images';
import { qs } from '@/services/api';
import type { ProjectCard as ProjectCardT } from '@/types';
import { cn } from '@/utils/cn';

interface ProjectsResponse {
  items: ProjectCardT[];
  categories: string[];
  industries: string[];
}

export default function Portfolio() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const industry = params.get('industry') ?? '';
  const { data, loading, error, refetch } = useApi<ProjectsResponse>(`/projects${qs({ category, industry })}`);
  const facets = useApi<ProjectsResponse>('/projects'); // unfiltered, for the filter bar

  const setFilter = (key: 'category' | 'industry', value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const categories = facets.data?.categories ?? [];
  const industryOptions = facets.data?.industries ?? [];
  const hasAny = (facets.data?.items.length ?? 0) > 0;

  return (
    <>
      <Seo title="Portfolio" description="Selected projects designed and engineered by Brandingo Strategic Design across web, mobile, cloud and AI." />
      <PageHero
        title="Work that speaks for itself."
        description="A selection of products we have designed, built and launched. Filter by category or industry to find work similar to yours."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]}
        image={images.brandCollateral}
        imageAlt="Designer’s desk with large monitor and tablet"
      />

      <section className="section bg-white">
        <div className="container-site">
          {hasAny && (
            <div className="mb-8 flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
              <div role="group" aria-label="Filter by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
                {['', ...categories].map((c) => (
                  <button
                    key={c || 'all'}
                    onClick={() => setFilter('category', c)}
                    aria-pressed={category === c}
                    className={cn('relative h-10 shrink-0 rounded-md px-5 text-sm font-semibold transition-colors', category === c ? 'text-white' : 'border border-line text-ink/70 hover:text-ink')}
                  >
                    {category === c && <motion.span layoutId="pf-pill" className="absolute inset-0 rounded-md bg-primary" />}
                    <span className="relative">{c || 'All work'}</span>
                  </button>
                ))}
              </div>
              {industryOptions.length > 1 && (
                <label className="flex items-center gap-3 text-sm text-muted">
                  Industry
                  <select value={industry} onChange={(e) => setFilter('industry', e.target.value)} className="h-10 rounded-md border border-line bg-white px-4 text-sm font-medium text-ink focus:border-electric focus:outline-none">
                    <option value="">All industries</option>
                    {industryOptions.map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          )}

          {error ? (
            <ErrorState message={error.message} onRetry={refetch} />
          ) : loading && !data ? (
            <div className="grid gap-10 md:grid-cols-2">
              {Array.from({ length: 4 }, (_, i) => (
                <Skeleton key={i} className="aspect-[4/3]" />
              ))}
            </div>
          ) : !data?.items.length ? (
            <EmptyState
              icon={<FolderOpen className="size-6" aria-hidden />}
              title={hasAny ? 'No projects match these filters' : 'Case studies are on their way'}
              action={
                hasAny ? (
                  <Button variant="secondary" onClick={() => setParams({}, { replace: true })} icon={false}>
                    Clear filters
                  </Button>
                ) : (
                  <Button to="/contact">Ask about our work</Button>
                )
              }
            >
              {hasAny
                ? 'Try a different category or industry.'
                : 'We are preparing detailed case studies with our clients’ permission. In the meantime, we are happy to walk you through relevant work on a call.'}
            </EmptyState>
          ) : (
            <motion.div layout className="grid gap-8 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {data.items.map((p) => (
                  <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4 }}>
                    <ProjectCard project={p} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
