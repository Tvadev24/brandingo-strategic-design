import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { useApi } from '@/hooks/useApi';
import type { BlogCard as BlogCardT, Paginated, ProjectCard as ProjectCardT, Testimonial } from '@/types';
import { BlogCard, ProjectCard } from '../cards/Cards';
import { Button } from '../ui/Button';
import { Skeleton } from '../ui/Feedback';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';
import { SmartImage } from '../ui/SmartImage';

/** Featured portfolio work. Rendered only when real projects have been published. */
export function FeaturedProjects() {
  const { data } = useApi<{ items: ProjectCardT[] }>('/projects?featured=true');
  const all = useApi<{ items: ProjectCardT[] }>(data && !data.items.length ? '/projects' : null);
  const items = (data?.items.length ? data.items : all.data?.items ?? []).slice(0, 4);
  if (!items.length) return null;

  return (
    <section className="section bg-surface">
      <div className="container-site">
        <SectionHeader
          eyebrow="Portfolio"
          title="Featured projects"
          description="Products we have designed and engineered for our clients."
          action={
            <div>
              <Button to="/portfolio" variant="secondary" size="sm">
                View full portfolio
              </Button>
            </div>
          }
        />
        <div className="grid gap-8 md:grid-cols-2">
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1} >
              <ProjectCard project={p} large={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Client testimonials. Rendered only when genuine testimonials have been published. */
export function Testimonials() {
  const { data } = useApi<Testimonial[]>('/testimonials');
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const items = data ?? [];

  useEffect(() => {
    if (items.length < 2) return;
    const t = window.setInterval(() => {
      setDir(1);
      setI((v) => (v + 1) % items.length);
    }, 8000);
    return () => window.clearInterval(t);
  }, [items.length, i]);

  if (!items.length) return null;
  const t = items[i]!;
  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + items.length) % items.length);
  };

  return (
    <section className="section bg-white" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="container-site">
        <SectionHeader eyebrow="Testimonials" title="What our clients say" />
        <div className="relative overflow-hidden rounded-lg border border-line bg-surface p-6 md:p-10">
          <Quote className="absolute top-6 right-6 size-12 text-primary/10" aria-hidden />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={t.id}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-4xl"
              aria-live="polite"
            >
              {t.rating && (
                <div className="mb-6 flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }, (_, k) => (
                    <Star key={k} className="size-4 fill-[#ff8a3d] text-[#ff8a3d]" aria-hidden />
                  ))}
                </div>
              )}
              <blockquote className="font-display text-lg leading-relaxed font-medium text-ink md:text-xl">“{t.feedback}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.avatar ? (
                  <SmartImage src={t.avatar} alt="" wrapperClassName="size-14 rounded-full" sizes="56px" />
                ) : (
                  <span className="flex size-14 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-white">
                    {t.clientName.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </span>
                )}
                <span>
                  <span className="block font-semibold text-ink">{t.clientName}</span>
                  <span className="block text-sm text-muted">
                    {t.designation}, {t.company}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          {items.length > 1 && (
            <div className="mt-6 flex items-center gap-2">
              <button onClick={() => go(-1)} className="flex size-11 items-center justify-center rounded-full border border-line bg-white hover:border-ink/30" aria-label="Previous testimonial">
                <ArrowLeft className="size-4" />
              </button>
              <button onClick={() => go(1)} className="flex size-11 items-center justify-center rounded-full border border-line bg-white hover:border-ink/30" aria-label="Next testimonial">
                <ArrowRight className="size-4" />
              </button>
              <span className="ml-2 text-sm text-muted">
                {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function LatestInsights() {
  const { data, loading } = useApi<Paginated<BlogCardT>>('/blog?pageSize=3');
  if (!loading && !data?.items.length) return null;
  return (
    <section className="section bg-surface">
      <div className="container-site">
        <SectionHeader
          eyebrow="Blog"
          title="Latest insights"
          description="Articles on web development, software engineering, AI and digital transformation."
          action={
            <div>
              <Button to="/blog" variant="secondary" size="sm">
                Read all articles
              </Button>
            </div>
          }
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {loading && !data
            ? Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="aspect-[16/14]" />)
            : data!.items.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08}>
                  <BlogCard post={p} />
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  );
}
