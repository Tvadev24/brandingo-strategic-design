import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Check, Link2 } from 'lucide-react';
import { BlogCard } from '@/components/cards/Cards';
import { CtaBand } from '@/components/layout/CtaBand';
import { ErrorState, Skeleton } from '@/components/ui/Feedback';
import { Breadcrumbs, Tag } from '@/components/ui/Misc';
import { Markdown } from '@/components/ui/Markdown';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/Section';
import { Seo } from '@/components/ui/Seo';
import { SmartImage } from '@/components/ui/SmartImage';
import { useApi } from '@/hooks/useApi';
import type { BlogDetail } from '@/types';
import { formatDate } from '@/utils/format';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const { data: post, error, loading, refetch } = useApi<BlogDetail>(`/blog/${slug}`);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [copied, setCopied] = useState(false);
  useEffect(() => setCopied(false), [slug]);

  if (error?.status === 404) return <NotFound />;
  if (error) return <div className="container-site pt-40 pb-20"><ErrorState message={error.message} onRetry={refetch} /></div>;
  if (loading || !post) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 pt-40 pb-20">
        <Skeleton className="h-14 w-full" />
        <Skeleton className="aspect-[16/9] w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        image={post.coverImage ?? undefined}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: post.coverImage,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author: { '@type': 'Organization', name: post.authorName },
          publisher: { '@type': 'Organization', name: 'VORTEXX TECHNOLOGY' },
        }}
      />
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-gradient-to-r from-primary via-electric to-mint" aria-hidden />

      <article>
        <header className="bg-surface pt-28 pb-10 md:pt-32">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Blog', to: '/blog' }, { label: post.category }]} />
            <p className="mt-10 text-sm text-muted">
              <span className="font-semibold text-primary">{post.category}</span> · <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, { day: 'numeric', month: 'long', year: 'numeric' })}</time> · {post.readMinutes} min read
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] md:text-6xl">
              {post.title}
            </h1>
            <Reveal delay={0.2}>
              <p className="lead mt-4">{post.excerpt}</p>
              <p className="mt-6 text-sm font-medium text-ink/70">By {post.authorName}</p>
            </Reveal>
          </div>
        </header>
        {post.coverImage && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SmartImage src={post.coverImage} alt="" priority wrapperClassName="-mt-2 aspect-[16/8] rounded-xl" />
          </div>
        )}
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-20">
          <Markdown>{post.content}</Markdown>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <Tag key={t}>#{t}</Tag>
              ))}
            </div>
            <button onClick={share} className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 text-sm font-semibold hover:border-ink/30">
              {copied ? <Check className="size-4 text-mint" /> : <Link2 className="size-4" />}
              {copied ? 'Link copied' : 'Copy link'}
            </button>
          </div>
        </div>
      </article>

      {post.related.length > 0 && (
        <section className="section bg-surface">
          <div className="container-site">
            <SectionHeader eyebrow="Keep reading" title="Related articles" />
            <div className="grid gap-10 md:grid-cols-3">
              {post.related.map((r) => (
                <BlogCard key={r.slug} post={r} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
