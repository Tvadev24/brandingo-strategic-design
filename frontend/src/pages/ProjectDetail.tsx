import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, X } from 'lucide-react';
import { ProjectCard } from '@/components/cards/Cards';
import { CtaBand } from '@/components/layout/CtaBand';
import { Button } from '@/components/ui/Button';
import { ErrorState, Skeleton } from '@/components/ui/Feedback';
import { Breadcrumbs, Tag } from '@/components/ui/Misc';
import { Markdown } from '@/components/ui/Markdown';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow, SectionHeader } from '@/components/ui/Section';
import { Seo } from '@/components/ui/Seo';
import { SmartImage } from '@/components/ui/SmartImage';
import { useSite } from '@/context/SiteContext';
import { useApi } from '@/hooks/useApi';
import type { ProjectDetail as ProjectDetailT } from '@/types';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { services } = useSite();
  const { data: p, error, loading, refetch } = useApi<ProjectDetailT>(`/projects/${slug}`);
  const [lightbox, setLightbox] = useState<string | null>(null);

  if (error?.status === 404) return <NotFound />;
  if (error) return <div className="container-site pt-40 pb-20"><ErrorState message={error.message} onRetry={refetch} /></div>;
  if (loading || !p) {
    return (
      <div className="container-site space-y-6 pt-40 pb-20">
        <Skeleton className="h-16 w-2/3" />
        <Skeleton className="aspect-[16/8] w-full" />
      </div>
    );
  }

  const facts = [
    ['Client', p.client],
    ['Industry', p.industry],
    ['Category', p.category],
    ['Year', p.year],
  ].filter(([, v]) => v) as [string, string | number][];
  const usedServices = services.filter((s) => p.services.includes(s.slug));
  const story = [
    ['The challenge', p.challenge],
    ['Our solution', p.solution],
    ['The outcome', p.outcome],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <>
      <Seo title={p.title} description={p.summary} image={p.coverImage} type="article" />
      <section className="bg-surface pt-28 pb-10 md:pt-32">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Portfolio', to: '/portfolio' }, { label: p.title }]} />
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow>{p.category}</Eyebrow>
              <h1 className="display-1 mt-2">
                {p.title}
              </h1>
              <Reveal delay={0.2}>
                <p className="lead mt-4 max-w-2xl">{p.summary}</p>
              </Reveal>
            </div>
            <Reveal delay={0.25} className="lg:col-span-4">
              <dl className="grid grid-cols-2 gap-6 border-t border-line pt-6">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs text-muted">{k}</dt>
                    <dd className="mt-1 font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              {p.liveUrl && (
                <Button href={p.liveUrl} variant="secondary" size="sm" className="mt-6" icon={<ExternalLink className="size-4" />}>
                  Visit live site
                </Button>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="container-site -mb-px">
        <SmartImage src={p.coverImage} alt={`${p.title} cover`} priority wrapperClassName="aspect-[16/9] rounded-xl md:aspect-[16/8]" />
      </motion.div>

      <section className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="space-y-10 lg:sticky lg:top-28">
              <div>
                <h2 className="eyebrow text-muted">Technologies</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.technologies.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
              {usedServices.length > 0 && (
                <div>
                  <h2 className="eyebrow text-muted">Services</h2>
                  <ul className="mt-4 space-y-2">
                    {usedServices.map((s) => (
                      <li key={s.slug}>
                        <Link to={`/services/${s.slug}`} className="font-medium text-primary hover:underline">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
          <div className="lg:col-span-8">
            <Markdown>{p.description}</Markdown>
            {story.length > 0 && (
              <div className="mt-14 space-y-10">
                {story.map(([title, text]) => (
                  <Reveal key={title} className="border-t border-line pt-8">
                    <h2 className="font-display text-2xl font-bold">{title}</h2>
                    <p className="mt-3 text-lg leading-relaxed whitespace-pre-line text-body">{text}</p>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {p.gallery.length > 0 && (
        <section className="section bg-surface">
          <div className="container-site">
            <SectionHeader eyebrow="Gallery" title="Project gallery" />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {p.gallery.map((src, i) => (
                <li key={src}>
                  <button onClick={() => setLightbox(src)} className="group block w-full overflow-hidden rounded-xl" aria-label={`Open image ${i + 1}`}>
                    <SmartImage src={src} alt={`${p.title} screenshot ${i + 1}`} wrapperClassName="aspect-[4/3]" className="group-hover:scale-105" sizes="33vw" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {p.related.length > 0 && (
        <section className="section bg-white">
          <div className="container-site">
            <SectionHeader eyebrow="More work" title="Related projects" />
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {p.related.map((r) => (
                <ProjectCard key={r.slug} project={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />

      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-night/90 p-4 backdrop-blur"
            onClick={() => setLightbox(null)}
            onKeyDown={(e) => e.key === 'Escape' && setLightbox(null)}
          >
            <button autoFocus className="absolute top-5 right-5 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close">
              <X className="size-5" />
            </button>
            <motion.img initial={{ scale: 0.95 }} animate={{ scale: 1 }} src={lightbox} alt="" className="max-h-[85vh] max-w-full rounded-lg object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
