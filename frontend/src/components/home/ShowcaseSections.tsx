import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { ENGAGEMENTS, HOME_FAQ, WORK_SCENES } from '@/data/company';
import { images } from '@/data/images';
import { cn } from '@/utils/cn';
import { Button } from '../ui/Button';
import { Accordion } from '../ui/Misc';
import { ease, ImageReveal, Reveal, Stagger, staggerItem } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';
import { SmartImage } from '../ui/SmartImage';

const SOLUTIONS = [
  { slug: 'website-development', title: 'Websites & web apps', text: 'Fast, accessible sites and portals built for search visibility and easy updates.', image: images.codeDesk },
  { slug: 'mobile-app-development', title: 'Mobile apps', text: 'Native-quality iOS and Android apps from one well-tested codebase.', image: images.phoneApps },
  { slug: 'ui-ux-design', title: 'UI/UX design', text: 'Research-led flows and interfaces that are simple to learn and pleasant to use.', image: images.wireframeSketch },
  { slug: 'ai-machine-learning', title: 'AI & machine learning', text: 'Assistants, automation and prediction features grounded in your own data.', image: images.aiConcept },
  { slug: 'cloud-solutions', title: 'Cloud solutions', text: 'Secure, observable infrastructure that scales with demand and keeps costs visible.', image: images.earthNetwork },
  { slug: 'e-commerce-development', title: 'E-commerce', text: 'Storefronts, payments and order workflows that are quick to run day to day.', image: images.retailCheckout },
];

/**
 * Solutions as image panels. On desktop the hovered (or focused) panel widens to reveal its
 * description; on smaller screens the panels become a horizontally scrolling row.
 */
export function SolutionsShowcase() {
  const [active, setActive] = useState(0);
  return (
    <section className="section bg-white">
      <div className="container-site">
        <SectionHeader
          eyebrow="What we build"
          title="Solutions for every stage of your digital journey"
          description="From the first landing page to AI-powered platforms — explore what our teams design and engineer."
        />

        {/* desktop: expanding panels */}
        <Reveal className="hidden h-[520px] gap-3 lg:flex">
          {SOLUTIONS.map((s, i) => {
            const isActive = active === i;
            return (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  'group relative min-w-0 overflow-hidden rounded-xl transition-[flex-grow] duration-700 ease-[var(--ease-out-expo)]',
                  isActive ? 'grow-[5]' : 'grow',
                )}
                style={{ flexBasis: 0 }}
              >
                <SmartImage
                  src={s.image}
                  alt=""
                  sizes="(min-width:1024px) 60vw, 100vw"
                  wrapperClassName="absolute! inset-0"
                  className={cn(isActive ? 'scale-100' : 'scale-110 grayscale-[40%]')}
                />
                <div className={cn('absolute inset-0 bg-gradient-to-t from-night/90 via-night/40 to-night/10 transition-opacity duration-700', !isActive && 'bg-night/40')} />

                {/* collapsed: vertical label */}
                <span
                  className={cn(
                    'absolute bottom-6 left-1/2 origin-center -translate-x-1/2 whitespace-nowrap font-display text-lg font-semibold text-white transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180',
                    isActive ? 'opacity-0' : 'opacity-100',
                  )}
                >
                  {s.title}
                </span>

                {/* expanded: title, text and link */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease, delay: 0.2 } }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      className="absolute inset-x-0 bottom-0 p-8"
                    >
                      <span className="text-sm font-semibold text-cyan">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="mt-2 font-display text-3xl font-bold text-white">{s.title}</h3>
                      <p className="mt-3 max-w-md text-white/75">{s.text}</p>
                      <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#fff] px-4 py-2 text-sm font-semibold text-deep transition-colors group-hover:bg-cyan">
                        Explore service <ArrowUpRight className="size-4" aria-hidden />
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </Reveal>

        {/* mobile / tablet: snap-scrolling cards */}
        <Stagger as="ul" className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:hidden">
          {SOLUTIONS.map((s) => (
            <motion.li key={s.slug} variants={staggerItem} className="w-[78%] shrink-0 snap-start sm:w-[45%]">
              <Link to={`/services/${s.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-xl">
                <SmartImage src={s.image} alt="" sizes="80vw" wrapperClassName="absolute! inset-0" className="group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-white/75">{s.text}</p>
                </div>
              </Link>
            </motion.li>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Engagement models as image cards. */
export function EngagementModels({ tone = 'surface' }: { tone?: 'surface' | 'white' }) {
  return (
    <section className={cn('section', tone === 'white' ? 'bg-white' : 'bg-surface')}>
      <div className="container-site">
        <SectionHeader
          eyebrow="Engagement models"
          title="Ways to work together"
          description="Choose the model that fits your stage and budget. You can switch as the product grows."
        />
        <Stagger className="grid gap-6 md:grid-cols-3">
          {ENGAGEMENTS.map((e, i) => (
            <motion.article
              key={e.title}
              variants={staggerItem}
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-[box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="relative">
                <SmartImage src={images[e.image]} alt="" sizes="(min-width:768px) 33vw, 100vw" wrapperClassName="aspect-[16/10]" className="group-hover:scale-[1.06]" />
                <span className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-full bg-white/90 font-display text-sm font-bold text-primary backdrop-blur">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-ink">{e.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{e.description}</p>
                <p className="mt-5 text-xs font-semibold tracking-wide text-ink/50 uppercase">Ideal for</p>
                <ul className="mt-2 flex-1 space-y-2">
                  {e.idealFor.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-mint" strokeWidth={2.5} aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact?type=quote" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Discuss this model
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </Link>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function SceneRow({ scenes, reverse }: { scenes: readonly (typeof WORK_SCENES)[number][]; reverse?: boolean }) {
  // Rendered twice so the strip can loop seamlessly by sliding exactly half its width
  return (
    <div className="group/row flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <ul className={cn('marquee flex shrink-0 gap-4 pr-4 group-hover/row:[animation-play-state:paused]', reverse && 'marquee-reverse')}>
        {[...scenes, ...scenes].map((s, i) => (
          <li key={i} aria-hidden={i >= scenes.length} className="group relative w-64 shrink-0 overflow-hidden rounded-xl sm:w-80">
            <SmartImage src={images[s.image]} alt="" sizes="320px" wrapperClassName="aspect-[4/3]" className="group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="absolute bottom-3 left-3 rounded-md bg-white/90 px-3 py-1 text-sm font-semibold text-ink backdrop-blur">{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two image strips drifting in opposite directions; hovering a strip pauses it. */
export function WorkGallery() {
  const half = Math.ceil(WORK_SCENES.length / 2);
  return (
    <section className="section overflow-hidden bg-white">
      <div className="container-site">
        <SectionHeader
          eyebrow="Inside a project"
          title="From the first workshop to every release"
          description="Planning, design, engineering and testing happen side by side, with you involved at every step."
          align="center"
        />
      </div>
      <Reveal className="space-y-4">
        <SceneRow scenes={WORK_SCENES.slice(0, half)} />
        <SceneRow scenes={WORK_SCENES.slice(half)} reverse />
      </Reveal>
    </section>
  );
}

/** Frequently asked questions next to a photograph and a contact prompt. */
export function HomeFaq() {
  return (
    <section className="section bg-white">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <ImageReveal className="relative rounded-xl">
              <SmartImage src={images.meetingDiscuss} alt="A client and developer discussing a project" sizes="(min-width:1024px) 40vw, 100vw" wrapperClassName="aspect-[4/5] max-lg:aspect-[16/10]" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-display text-2xl font-bold text-white">Still have a question?</p>
                <p className="mt-2 text-white/75">Tell us about your project and we’ll reply with clear next steps.</p>
                <Button to="/contact" variant="light" size="sm" className="mt-5">
                  Talk to our team
                </Button>
              </div>
            </ImageReveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <SectionHeader eyebrow="FAQ" title="Questions we often hear" align="left" className="md:mb-8" />
          <Reveal delay={0.1}>
            <Accordion items={HOME_FAQ} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
