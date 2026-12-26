import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Cloud, Globe, PenTool, ShoppingBag, Smartphone, Sparkles, type LucideIcon } from 'lucide-react';
import { ENGAGEMENTS, HOME_FAQ, WORK_SCENES } from '@/data/company';
import { images } from '@/data/images';
import { cn } from '@/utils/cn';
import { Button } from '../ui/Button';
import { Accordion } from '../ui/Misc';
import { ease, ImageReveal, Reveal, Stagger, staggerItem } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';
import { SmartImage } from '../ui/SmartImage';

interface SolutionItem {
  slug: string;
  title: string;
  text: string;
  image: string;
  icon: LucideIcon;
  highlights: string[];
}

const SOLUTIONS: SolutionItem[] = [
  {
    slug: 'website-development',
    title: 'Websites & web apps',
    text: 'Fast, accessible sites and portals built for search visibility and easy updates.',
    image: images.codeDesk,
    icon: Globe,
    highlights: ['SEO-first architecture', 'Custom portals', 'CMS & API ready'],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile apps',
    text: 'Native-quality iOS and Android apps from one well-tested codebase.',
    image: images.phoneApps,
    icon: Smartphone,
    highlights: ['iOS & Android', 'Offline-first sync', 'Store deployment'],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX design',
    text: 'Research-led flows and interfaces that are simple to learn and pleasant to use.',
    image: images.wireframeSketch,
    icon: PenTool,
    highlights: ['Design systems', 'Interactive prototypes', 'Usability testing'],
  },
  {
    slug: 'ai-machine-learning',
    title: 'AI & machine learning',
    text: 'Assistants, automation and prediction features grounded in your own data.',
    image: images.aiConcept,
    icon: Sparkles,
    highlights: ['RAG & AI agents', 'Workflow automation', 'Custom models'],
  },
  {
    slug: 'cloud-solutions',
    title: 'Cloud solutions',
    text: 'Secure, observable infrastructure that scales with demand and keeps costs visible.',
    image: images.earthNetwork,
    icon: Cloud,
    highlights: ['CI/CD pipelines', 'Auto-scaling', 'Zero-downtime ops'],
  },
  {
    slug: 'e-commerce-development',
    title: 'E-commerce',
    text: 'Storefronts, payments and order workflows that are quick to run day to day.',
    image: images.retailCheckout,
    icon: ShoppingBag,
    highlights: ['Custom checkout', 'Inventory sync', 'Multi-currency'],
  },
];

/**
 * Solutions as an interactive split showcase: a selectable list of capabilities on the left
 * paired with a rich animated preview stage on the right.
 */
export function SolutionsShowcase() {
  const [active, setActive] = useState(0);
  const current = SOLUTIONS[active];
  const ActiveIcon = current.icon;

  return (
    <section className="section bg-white">
      <div className="container-site">
        <SectionHeader
          eyebrow="What we build"
          title="Solutions for every stage of your digital journey"
          description="From the first landing page to AI-powered platforms — explore what our teams design and engineer."
        />

        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: interactive solution selector */}
          <div className="flex flex-col justify-between gap-2.5 lg:col-span-5">
            {SOLUTIONS.map((s, i) => {
              const isActive = active === i;
              const Icon = s.icon;
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-pressed={isActive}
                  className={cn(
                    'group relative flex w-full items-center gap-4 overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-all duration-300',
                    isActive
                      ? 'border-primary/40 bg-surface shadow-soft dark:border-accent/40'
                      : 'border-line bg-white hover:border-primary/25 hover:bg-surface/60',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="solution-active-bar"
                      transition={{ duration: 0.35, ease }}
                      className="brand-gradient absolute inset-y-2 left-0 w-1 rounded-r-full"
                    />
                  )}

                  <span
                    className={cn(
                      'flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-300',
                      isActive
                        ? 'bg-primary text-white dark:bg-accent dark:text-white'
                        : 'bg-mist text-primary group-hover:bg-primary/10',
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate font-display text-base font-bold text-ink sm:text-lg">
                        {s.title}
                      </span>
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-muted sm:text-sm">
                      {s.text}
                    </span>
                  </span>

                  <ArrowUpRight
                    className={cn(
                      'size-4 shrink-0 transition-all duration-300',
                      isActive
                        ? 'translate-x-0 text-primary opacity-100 dark:text-accent'
                        : '-translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100',
                    )}
                    aria-hidden
                  />
                </button>
              );
            })}
          </div>

          {/* Right: animated visual stage */}
          <div className="relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-night lg:col-span-7 lg:min-h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease }}
                className="absolute inset-0"
              >
                <SmartImage
                  src={current.image}
                  alt={current.title}
                  sizes="(min-width:1024px) 58vw, 100vw"
                  wrapperClassName="size-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/15" />
              </motion.div>
            </AnimatePresence>

            {/* Top bar */}
            <div className="relative z-10 flex items-center justify-between p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/60 px-3.5 py-1.5 font-mono text-xs font-medium text-white/90 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-accent" />
                {String(active + 1).padStart(2, '0')} / {String(SOLUTIONS.length).padStart(2, '0')}
              </span>
              <span className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-night/60 text-white backdrop-blur-md">
                <ActiveIcon className="size-4" aria-hidden />
              </span>
            </div>

            {/* Bottom content */}
            <div className="relative z-10 p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <h3 className="font-display text-2xl font-bold text-white sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                    {current.text}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {current.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Link
                      to={`/services/${current.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#fff] px-5 py-2.5 text-sm font-semibold text-night transition-colors duration-300 hover:bg-accent hover:text-white"
                    >
                      Explore {current.title.toLowerCase()}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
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
