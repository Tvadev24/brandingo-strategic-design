import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ServiceImageCard } from '@/components/home/ServicesGrid';
import { EngagementModels } from '@/components/home/ShowcaseSections';
import { BrandHero } from '@/components/layout/BrandHero';
import { ContactBlock } from '@/components/layout/ContactBlock';
import { Button } from '@/components/ui/Button';
import { ErrorState, Skeleton } from '@/components/ui/Feedback';
import { ImageReveal, Reveal, SplitWords, Stagger } from '@/components/ui/Reveal';
import { Eyebrow, SectionHeader } from '@/components/ui/Section';
import { Seo } from '@/components/ui/Seo';
import { SmartImage } from '@/components/ui/SmartImage';
import { useSite } from '@/context/SiteContext';
import { images } from '@/data/images';
import type { ServiceCard } from '@/types';
import { cn } from '@/utils/cn';

const FEATURED = 'ai-machine-learning';
const GROWTH = ['digital-marketing', 'seo-services', 'maintenance-support'];

function ServiceGrid({ items, cols }: { items: ServiceCard[]; cols: 3 | 4 }) {
  return (
    <Stagger as="ul" className={cn('grid gap-5 sm:grid-cols-2', cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
      {items.map((s) => (
        <ServiceImageCard key={s.slug} service={s} />
      ))}
    </Stagger>
  );
}

function FeaturedService({ service }: { service: ServiceCard }) {
  return (
    <Reveal>
      <Link
        to={`/services/${service.slug}`}
        className="group grid overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-500 hover:shadow-lift lg:grid-cols-12"
      >
        <ImageReveal className="lg:col-span-7">
          <SmartImage
            src={service.image ?? images.aiConcept}
            alt=""
            sizes="(min-width:1024px) 58vw, 100vw"
            wrapperClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[400px]"
            className="group-hover:scale-[1.04]"
          />
        </ImageReveal>
        <div className="flex flex-col justify-center p-8 md:p-10 lg:col-span-5">
          <Eyebrow>Featured service</Eyebrow>
          <h3 className="display-2 mt-2 text-ink transition-colors group-hover:text-primary">{service.title}</h3>
          <p className="mt-3 font-display text-lg font-semibold text-ink/80">{service.tagline}</p>
          <p className="mt-3 leading-relaxed text-muted">{service.summary}</p>
          <span className="mt-8 inline-flex items-center gap-2 font-semibold text-primary">
            Know more
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export default function Services() {
  const { services, servicesLoading, servicesError, retryServices } = useSite();

  const featured = services.find((s) => s.slug === FEATURED) ?? services[0];
  const growth = services.filter((s) => GROWTH.includes(s.slug) && s !== featured);
  const core = services.filter((s) => s !== featured && !growth.includes(s));

  return (
    <>
      <Seo
        title="Services"
        description="Website development, custom software, mobile apps, UI/UX, e-commerce, digital marketing, SEO, AI, cloud, APIs, IT consulting and support from Brandingo Strategic Design."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `/services/${s.slug}` })),
        }}
      />

      <BrandHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        stripTitle="Software, cloud & AI services"
        title="Technology services that move"
        titleAccent="your business forward."
        description="Pick a single service or bring us the whole journey. Either way you get one accountable team, a clear plan and software you own."
        image={images.designerDesk}
        imageAlt="A team discussing a project in a modern office"
        actions={
          <>
            <Button href="#all-services" variant="light" size="lg">
              Explore services
            </Button>
            <Button href="#contact" variant="outline-light" size="lg">
              Talk to an expert
            </Button>
          </>
        }
      />

      {/* Intro */}
      <section className="section bg-white">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="display-2 mt-2 text-ink">
              <SplitWords text="One accountable team, from first idea to long-term support" delay={0.1} />
            </h2>
          </div>
          <Reveal delay={0.1} className="space-y-4 text-[17px] leading-relaxed text-body lg:col-span-7 lg:pt-8">
            <p>
              Brandingo Strategic Design brings strategy, design, engineering, infrastructure and growth together under one roof. Each project is shaped
              around the outcome you want — more enquiries, faster operations, a new product in the market — rather than a fixed menu of
              deliverables.
            </p>
            <p>
              Every service below has its own page covering features, business benefits, the technologies we use, how we deliver it and the
              questions clients ask most often.
            </p>
          </Reveal>
        </div>
      </section>

      <div id="all-services" className="scroll-mt-20">
        {servicesError && !services.length ? (
          <div className="container-site pb-20">
            <ErrorState onRetry={retryServices} />
          </div>
        ) : servicesLoading && !services.length ? (
          <div className="container-site grid gap-5 pb-20 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <Skeleton key={i} className="h-80" />
            ))}
          </div>
        ) : (
          <>
            {/* Featured + core services */}
            <section className="bg-white pb-14 md:pb-20">
              <div className="container-site">
                {featured && <FeaturedService service={featured} />}
                <div className="mt-16 md:mt-20">
                  <SectionHeader
                    eyebrow="Build"
                    title="Engineering & product services"
                    description="Plan, design and build websites, apps and platforms — then run them on infrastructure that scales."
                  />
                  <ServiceGrid items={core} cols={4} />
                </div>
              </div>
            </section>

            {/* Additional services */}
            {growth.length > 0 && (
              <section className="section bg-surface">
                <div className="container-site">
                  <SectionHeader
                    eyebrow="Grow & sustain"
                    title="Growth and support services"
                    description="Bring the right visitors in, and keep what you have launched secure, fast and up to date."
                  />
                  <ServiceGrid items={growth} cols={3} />
                </div>
              </section>
            )}
          </>
        )}
      </div>

      <EngagementModels tone="white" />
      <ContactBlock />
    </>
  );
}
