import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ProjectCard } from '@/components/cards/Cards';
import { ServiceImageCard } from '@/components/home/ServicesGrid';
import { BrandHero } from '@/components/layout/BrandHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { Button } from '@/components/ui/Button';
import { ErrorState, Skeleton } from '@/components/ui/Feedback';
import { ServiceIcon } from '@/components/ui/Icon';
import { Accordion } from '@/components/ui/Misc';
import { Markdown } from '@/components/ui/Markdown';
import { ImageReveal, Reveal, SplitWords, Stagger, staggerItem } from '@/components/ui/Reveal';
import { Eyebrow, SectionHeader } from '@/components/ui/Section';
import { Seo } from '@/components/ui/Seo';
import { SmartImage } from '@/components/ui/SmartImage';
import { useSite } from '@/context/SiteContext';
import { images, serviceGallery } from '@/data/images';
import { techLogo } from '@/data/technologies';
import { useApi } from '@/hooks/useApi';
import type { ServiceDetail as ServiceDetailT } from '@/types';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { services } = useSite();
  const { data: s, error, loading, refetch } = useApi<ServiceDetailT>(`/services/${slug}`);

  if (error?.status === 404) return <NotFound />;
  if (error) return <div className="container-site pt-40 pb-20"><ErrorState message={error.message} onRetry={refetch} /></div>;
  if (loading || !s) {
    return (
      <div className="container-site space-y-6 pt-40 pb-20">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-20 w-3/4" />
        <Skeleton className="h-[360px] w-full" />
      </div>
    );
  }

  const idx = Math.max(0, services.findIndex((x) => x.slug === s.slug));
  const prev = services[(idx - 1 + services.length) % services.length];
  const next = services[(idx + 1) % services.length];
  // the three services after this one, wrapping round to the start
  const related = [...services.slice(idx + 1), ...services.slice(0, idx)].slice(0, 3);
  const gallery = serviceGallery(s.slug);
  const quoteLink = `/contact?type=quote&service=${encodeURIComponent(s.title)}`;

  return (
    <div>
      <Seo
        title={s.title}
        description={s.summary}
        image={s.image ?? undefined}
        jsonLd={[
          { '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.summary, provider: { '@type': 'Organization', name: 'VORTEXX TECHNOLOGY' } },
          { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
        ]}
      />

      <BrandHero
        crumbs={[{ label: 'Services', to: '/services' }, { label: s.title }]}
        stripTitle={s.title}
        title={s.tagline}
        description={s.summary}
        image={s.image ?? images.codeDesk}
        imageAlt=""
        actions={
          <>
            <Button to={quoteLink} variant="light" size="lg">
              Discuss your project
            </Button>
            <Button href="#features" variant="outline-light" size="lg">
              Key features
            </Button>
          </>
        }
      />

      {/* Overview: photo collage beside the description */}
      <section className="section overflow-hidden bg-white">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-6">
            <ImageReveal className="rounded-2xl">
              <SmartImage src={gallery[0]!} alt="" sizes="(min-width:1024px) 45vw, 100vw" wrapperClassName="aspect-[4/3]" />
            </ImageReveal>
            <Reveal delay={0.3} className="absolute -right-4 -bottom-10 hidden w-[46%] sm:block lg:-right-8">
              <SmartImage src={gallery[1]!} alt="" sizes="260px" wrapperClassName="aspect-[4/3] rounded-xl ring-8 ring-white shadow-lift dark:ring-[#0b0918]" />
            </Reveal>
            <Reveal delay={0.45} y={12} className="absolute top-6 -left-3 sm:-left-6">
              <div className="flex items-center gap-3 rounded-xl bg-white/90 py-3 pr-5 pl-3 shadow-lift ring-1 ring-line backdrop-blur">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-white">
                  <ServiceIcon name={s.icon} className="size-5" aria-hidden />
                </span>
                <span className="font-display text-sm font-bold text-ink">{s.title}</span>
              </div>
            </Reveal>
          </div>
          <div className="mt-6 lg:col-span-6 lg:mt-0">
            <Eyebrow>Overview</Eyebrow>
            <h2 className="display-2 mt-2 text-ink">
              <SplitWords text="What this service covers" delay={0.1} />
            </h2>
            <Reveal delay={0.1} className="mt-5">
              <Markdown>{s.overview}</Markdown>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Features: sticky photograph beside the feature cards */}
      <section id="features" className="section scroll-mt-20 bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          {/* the photo stretches to the height of the cards so both columns end together */}
          <div className="flex flex-col lg:col-span-4">
            <Eyebrow>Key features</Eyebrow>
            <h2 className="display-2 mt-2 text-ink">
              <SplitWords text="What you get" delay={0.1} />
            </h2>
            <div className="relative mt-8 hidden min-h-[260px] flex-1 lg:block">
              {/* soft violet glow behind the frame */}
              <div aria-hidden className="absolute -inset-3 -z-0 rounded-[28px] bg-gradient-to-br from-[#7c3aed]/25 via-electric/15 to-transparent blur-2xl" />
              <ImageReveal className="absolute! inset-0 rounded-2xl shadow-[0_30px_60px_-24px_rgb(50_16_100/0.55)] ring-1 ring-white/60 dark:ring-white/10">
                <SmartImage src={gallery[2]!} alt="" sizes="30vw" wrapperClassName="absolute! inset-0 bg-deep!" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep/40 via-transparent to-transparent" />
              </ImageReveal>
            </div>
          </div>
          <Stagger as="ul" className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:col-span-8">
            {s.features.map((f) => (
              <motion.li
                key={f.title}
                variants={staggerItem}
                className="group relative overflow-hidden rounded-xl border border-line bg-white p-6 transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-primary/25 hover:shadow-lift"
              >
                <h3 className="font-display font-semibold text-ink transition-colors group-hover:text-primary">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.description}</p>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary via-electric to-mint transition-transform duration-500 group-hover:scale-x-100" />
              </motion.li>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Benefits, over the service photograph */}
      <section className="relative overflow-hidden bg-deep py-14 text-white md:py-20">
        <SmartImage src={s.image ?? gallery[0]!} alt="" sizes="100vw" wrapperClassName="absolute! inset-0 bg-deep!" className="opacity-30!" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/90 to-deep/60" aria-hidden />
        <div className="container-site relative">
          <SectionHeader eyebrow="Business benefits" title="Why it matters to your business" dark />
          <Stagger as="ul" className="grid gap-4 md:grid-cols-2">
            {s.benefits.map((b) => (
              <motion.li key={b.title} variants={staggerItem} className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.08]">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint">
                  <Check className="size-5" strokeWidth={2.5} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display font-semibold">{b.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/70">{b.description}</p>
                </div>
              </motion.li>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Technologies + process */}
      <section className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Technologies used</Eyebrow>
            <h2 className="display-2 mt-2">Our toolkit</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.technologies.map((t) => {
                const logo = techLogo(t);
                return (
                  <li key={t} className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-medium">
                    {logo && <img src={logo} alt="" className="size-4" loading="lazy" />}
                    {t}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>Development process</Eyebrow>
            <h2 className="display-2 mt-2">How we deliver it</h2>
            <ol className="mt-6 space-y-5">
              {s.process.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/30 text-sm font-semibold text-primary">{i + 1}</span>
                  <div>
                    <h3 className="font-display font-semibold">{p.title}</h3>
                    <p className="mt-0.5 text-[15px] text-muted">{p.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Relevant projects */}
      {s.projects.length > 0 && (
        <section className="section bg-surface">
          <div className="container-site">
            <SectionHeader eyebrow="Relevant projects" title="Related work" />
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {s.projects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {s.faqs.length > 0 && (
        <section className="section bg-white">
          <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <Eyebrow>FAQs</Eyebrow>
              <h2 className="display-2 mt-2">Common questions</h2>
              <p className="mt-3 text-muted">
                Something else on your mind?{' '}
                <Link to="/contact" className="font-semibold text-primary hover:underline">
                  Ask us directly
                </Link>
                .
              </p>
              <ImageReveal className="mt-8 hidden rounded-2xl lg:block">
                <SmartImage src={images.meetingDiscuss} alt="" sizes="30vw" wrapperClassName="aspect-[4/3]" />
              </ImageReveal>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={s.faqs} />
            </div>
          </div>
        </section>
      )}

      {/* More services */}
      {related.length > 0 && (
        <section className="section bg-surface">
          <div className="container-site">
            <SectionHeader
              eyebrow="Explore more"
              title="Related services"
              action={
                <Button to="/services" variant="secondary" size="sm">
                  View all services
                </Button>
              }
            />
            <Stagger as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ServiceImageCard key={r.slug} service={r} />
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <CtaBand title={`Ready to talk about ${s.title.toLowerCase()}?`} primary={{ label: 'Start a Project', to: quoteLink }} />

      {/* Prev / next */}
      {prev && next && services.length > 1 && (
        <nav aria-label="More services" className="border-t border-line bg-white">
          <div className="container-site grid sm:grid-cols-2">
            <Link to={`/services/${prev.slug}`} className="group flex items-center gap-4 py-6 sm:border-r sm:border-line sm:pr-8">
              <ArrowLeft className="size-5 text-muted transition-transform group-hover:-translate-x-1" aria-hidden />
              <span>
                <span className="block text-xs text-muted">Previous service</span>
                <span className="font-display font-semibold group-hover:text-primary">{prev.title}</span>
              </span>
            </Link>
            <Link to={`/services/${next.slug}`} className="group flex items-center justify-end gap-4 border-t border-line py-6 text-right sm:border-t-0 sm:pl-8">
              <span>
                <span className="block text-xs text-muted">Next service</span>
                <span className="font-display font-semibold group-hover:text-primary">{next.title}</span>
              </span>
              <ArrowRight className="size-5 text-muted transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
