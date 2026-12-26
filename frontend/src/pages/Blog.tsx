import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { BlogCard } from '@/components/cards/Cards';
import { PageHero } from '@/components/layout/PageHero';
import { images } from '@/data/images';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/Feedback';
import { Pagination } from '@/components/ui/Misc';
import { Reveal } from '@/components/ui/Reveal';
import { Seo } from '@/components/ui/Seo';
import { SmartImage } from '@/components/ui/SmartImage';
import { useApi } from '@/hooks/useApi';
import { useDebounced } from '@/hooks/useDebounced';
import { qs } from '@/services/api';
import type { BlogCard as BlogCardT, Paginated } from '@/types';
import { cn } from '@/utils/cn';
import { formatDate } from '@/utils/format';
import { Link } from 'react-router-dom';

export default function Blog() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const page = Number(params.get('page') ?? 1);
  const [search, setSearch] = useState('');
  const q = useDebounced(search);
  const { data, loading, error, refetch } = useApi<Paginated<BlogCardT> & { categories: string[] }>(`/blog${qs({ category, page, search: q, pageSize: 9 })}`);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setParams(next);
  };

  const showFeatured = page === 1 && !category && !q && data?.items.length;
  const [featured, ...rest] = data?.items ?? [];
  const list = showFeatured ? rest : (data?.items ?? []);

  return (
    <>
      <Seo title="Insights & Blog" description="Articles on web development, software engineering, AI and digital transformation from the Brandingo Strategic Design team." />
      <PageHero
        title="Ideas worth building on."
        description="Practical articles on technology trends, software development, AI innovation and digital transformation."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
        image={images.deskTopView}
        imageAlt="A team working together at a shared desk"
      />
      <section className="section bg-white">
        <div className="container-site">
          <div className="mb-8 flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]" role="group" aria-label="Categories">
              {['', ...(data?.categories ?? [])].map((c) => (
                <button key={c || 'all'} onClick={() => update('category', c)} aria-pressed={category === c} className={cn('relative h-10 shrink-0 rounded-md px-5 text-sm font-semibold transition-colors', category === c ? 'text-white' : 'border border-line text-ink/70 hover:text-ink')}>
                  {category === c && <motion.span layoutId="blog-pill" className="absolute inset-0 rounded-md bg-primary" />}
                  <span className="relative">{c || 'All'}</span>
                </button>
              ))}
            </div>
            <label className="relative md:w-72">
              <span className="sr-only">Search articles</span>
              <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search articles" className="h-10 w-full rounded-md border border-line pr-4 pl-10 text-sm focus:border-electric focus:outline-none" />
            </label>
          </div>

          {error ? (
            <ErrorState message={error.message} onRetry={refetch} />
          ) : loading && !data ? (
            <div className="grid gap-10 md:grid-cols-3">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="aspect-[4/3]" />)}</div>
          ) : !data?.items.length ? (
            <EmptyState title="No articles found">Try another category or search term.</EmptyState>
          ) : (
            <>
              {showFeatured && featured && (
                <Reveal>
                  <article className="group relative mb-16 grid gap-8 lg:grid-cols-12 lg:items-center">
                    {featured.coverImage && <SmartImage src={featured.coverImage} alt="" priority sizes="(min-width:1024px) 60vw, 100vw" wrapperClassName="aspect-[16/10] rounded-xl lg:col-span-7" className="group-hover:scale-[1.03]" />}
                    <div className="lg:col-span-5">
                      <p className="text-sm text-muted">
                        <span className="font-semibold text-primary">{featured.category}</span> · {formatDate(featured.publishedAt)} · {featured.readMinutes} min read
                      </p>
                      <h2 className="mt-3 font-display text-3xl leading-tight font-bold md:text-4xl">
                        <Link to={`/blog/${featured.slug}`} className="after:absolute after:inset-0 group-hover:text-primary">{featured.title}</Link>
                      </h2>
                      <p className="mt-4 text-lg leading-relaxed text-muted">{featured.excerpt}</p>
                    </div>
                  </article>
                </Reveal>
              )}
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {list.map((p, i) => (
                  <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                    <BlogCard post={p} />
                  </Reveal>
                ))}
              </div>
              <Pagination page={data.page} totalPages={data.totalPages} onChange={(p) => update('page', String(p))} />
            </>
          )}
        </div>
      </section>
    </>
  );
}
