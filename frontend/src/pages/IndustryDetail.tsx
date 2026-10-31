import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { IndustryBanner, IndustryTile } from '@/components/home/IndustriesShowcase';
import { ServiceImageCard } from '@/components/home/ServicesGrid';
import { CtaBand } from '@/components/layout/CtaBand';
import { FullScreenHero } from '@/components/layout/FullScreenHero';
import { Button } from '@/components/ui/Button';
import { ImageReveal, Reveal, SplitWords, Stagger, staggerItem } from '@/components/ui/Reveal';
import { Eyebrow, SectionHeader } from '@/components/ui/Section';
import { Seo } from '@/components/ui/Seo';
import { SmartImage } from '@/components/ui/SmartImage';
import { useSite } from '@/context/SiteContext';
import { findIndustry, industries } from '@/data/industries';
import NotFound from './NotFound';

/** First sentence becomes the large statement, the rest the supporting paragraph. */
function splitOverview(text: string) {
  const i = text.indexOf('. ');
  return i === -1 ? [text, ''] : [text.slice(0, i + 1), text.slice(i + 2)];
}

export default function IndustryDetail() {
  const { slug = '' } = useParams();
  const industry = findIndustry(slug);
  const { services } = useSite();
  if (!industry) return <NotFound />;

  const relevant = services.filter((s) => industry.services.includes(s.slug));
  const idx = industries.findIndex((i) => i.slug === industry.slug);
  const others = [...industries.slice(idx + 1), ...industries.slice(0, idx)].slice(0, 4);
  const [statement, rest] = splitOverview(industry.overview);
  const quoteLink = `/contact?type=quote&service=${encodeURIComponent(industry.name + ' solution')}`;
  const Icon = industry.icon;
  const g = industry.gallery;

  return (
    <>
      <Seo title={`${industry.name} Software Solutions`} description={industry.short} image={industry.image} />

      <FullScreenHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Industries', to: '/industries' }, { label: industry.name }]}
        title={industry.name}
        description={industry.short}
        image={industry.image}
        imageAlt={industry.name}
        actions={
          <>
            <Button to={quoteLink} variant="light" size="lg">
              Get in touch
            </Button>
            <Button href="#solutions" variant="outline-light" size="lg">
              What we do
            </Button>
          </>
        }
      />

      {/* Intro statement */}
      <section className="section relative overflow-hidden bg-white">
        <Icon aria-hidden className="pointer-events-none absolute top-1/2 -right-16 hidden size-[360px] -translate-y-1/2 text-lilac lg:block" strokeWidth={0.6} />
        <div className="container-site relative">
          <div className="max-w-4xl">
            <h2 className="font-display text-[1.9rem] leading-[1.2] font-bold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem]">
              <SplitWords text={statement} delay={0.1} />
            </h2>
            {rest && (
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed font-medium text-body">{rest}</p>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Challenges beside a photograph */}
      <section className="section bg-surface">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <ImageReveal className="rounded-2xl lg:col-span-5">
            <SmartImage src={g[0]!} alt="" sizes="(min-width:1024px) 40vw, 100vw" wrapperClassName="aspect-[4/3] lg:aspect-[4/5]" />
          </ImageReveal>
          <div className="lg:col-span-7">
            <Eyebrow>Business challenges</Eyebrow>
            <h2 className="display-2 mt-2 text-ink">
              <SplitWords text="What holds teams back" delay={0.1} />
            </h2>
            <Stagger as="ul" className="mt-8 grid gap-4 sm:grid-cols-2">
              {industry.challenges.map((c) => (
                <motion.li key={c.title} variants={staggerItem} className="rounded-xl border border-line bg-white p-5 transition-shadow duration-300 hover:shadow-lift">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-[#E58A2B]/10 text-[#E58A2B]">
                    <AlertTriangle className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display font-semibold text-ink">{c.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{c.description}</p>
                </motion.li>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* What we do: one image card per solution */}
      <section id="solutions" className="section scroll-mt-20 bg-white">
        <div className="container-site">
          <SectionHeader
            eyebrow="What we do"
            title={`How we help ${industry.name.toLowerCase()} teams`}
            description="Practical technology that removes manual work, connects systems and gives people a better experience."
          />
          <Stagger as="ul" className="grid gap-8 md:grid-cols-2">
            {industry.solutions.map((sol, i) => (
              <motion.li key={sol.title} variants={staggerItem} className="group">
                <div className="relative overflow-hidden rounded-xl">
                  <SmartImage src={g[i + 1] ?? industry.image} alt="" sizes="(min-width:768px) 50vw, 100vw" wrapperClassName="aspect-[16/9]" className="group-hover:scale-[1.05]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/50 via-transparent to-transparent" aria-hidden />
                  <span className="absolute bottom-4 left-4 flex size-10 items-center justify-center rounded-lg bg-white/90 text-mint shadow-lift backdrop-blur">
                    <CheckCircle2 className="size-5" aria-hidden />
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink transition-colors group-hover:text-primary">{sol.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{sol.description}</p>
              </motion.li>
            ))}
          </Stagger>
        </div>
      </section>

      <IndustryBanner
        title={`Software shaped around how ${industry.name.toLowerCase()} really works`}
        text="We start with your workflows, regulations and users — then design and build the tools around them, not the other way round."
        action={
          <Button to={quoteLink} variant="light" size="lg">
            Talk to our team
          </Button>
        }
      />

      {/* Relevant services */}
      {relevant.length > 0 && (
        <section className="section bg-surface">
          <div className="container-site">
            <SectionHeader eyebrow="Relevant services" title={`Services for ${industry.name.toLowerCase()}`} />
            <Stagger as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relevant.map((s) => (
                <ServiceImageCard key={s.slug} service={s} />
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* Other industries */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionHeader
            eyebrow="Explore more"
            title="Other industries we serve"
            action={
              <Button to="/industries" variant="secondary" size="sm">
                View all industries
              </Button>
            }
          />
          <Stagger as="ul" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {others.map((o) => (
              <IndustryTile key={o.slug} industry={o} />
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand title={`Building something for ${industry.name.toLowerCase()}?`} />
    </>
  );
}
