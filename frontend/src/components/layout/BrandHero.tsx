import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { Fragment, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquareText } from 'lucide-react';
import { cn } from '@/utils/cn';
import { ease, SplitWords } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';

const intro: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.7 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

/** Hexagon lattice laid over the left of the photograph. */
function HexLattice({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden>
      <defs>
        <pattern id="hero-hex" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(1.6)">
          <path d="M28 0L56 16L56 50L28 66L0 50L0 16Z" fill="currentColor" fillOpacity="0.07" stroke="currentColor" strokeWidth="1" />
          <path d="M28 66L28 100" stroke="currentColor" strokeWidth="1" />
        </pattern>
        <linearGradient id="hero-hex-fade" x1="0" x2="1" y1="0" y2="0.4">
          <stop offset="0%" stopColor="#6fd3ff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#3b5bff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#hero-hex-fade)" />
      <rect width="100%" height="100%" fill="url(#hero-hex)" />
    </svg>
  );
}

interface BrandHeroProps {
  /** Small trail in the navy strip, e.g. Services / Cloud solutions */
  crumbs: { label: string; to?: string }[];
  /** Bold line under the trail */
  stripTitle: string;
  title: string;
  /** Optional second headline line, shown in light blue */
  titleAccent?: string;
  description?: ReactNode;
  image: string;
  imageAlt: string;
  /** CSS object-position for the photograph */
  imagePosition?: string;
  actions?: ReactNode;
  /** `lg` for the home page, `md` for inner pages */
  size?: 'lg' | 'md';
  /** Content that overlaps the bottom edge of the photograph (e.g. a card row) */
  children?: ReactNode;
}

/**
 * Page hero: a navy strip under the header, then a full-width photograph with an indigo wash
 * and glass hexagon lattice on the left, carrying the headline.
 */
export function BrandHero({ crumbs, stripTitle, title, titleAccent, description, image, imageAlt, imagePosition, actions, size = 'md', children }: BrandHeroProps) {
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const latticeY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const large = size === 'lg';

  return (
    <section className="relative bg-white pt-18">
      {/* navy strip under the header */}
      <div className="bg-[#0c0629]">
        <div className="container-site flex items-center justify-between gap-6 py-4">
          <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease }} className="min-w-0">
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-[#5ca8ff]">
              {crumbs.map((c, i) => (
                <Fragment key={c.label}>
                  {i > 0 && <span className="mx-1.5 text-white/40">/</span>}
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span>{c.label}</span>
                  )}
                </Fragment>
              ))}
            </nav>
            <p className="mt-0.5 truncate font-display text-base font-bold text-white sm:text-lg">{stripTitle}</p>
          </motion.div>
          <Link
            to="/contact"
            className="hidden h-11 shrink-0 items-center gap-2 rounded-md border border-cyan px-5 text-sm font-semibold text-cyan transition-colors duration-300 hover:bg-cyan hover:text-[#0c0629] sm:inline-flex"
          >
            <MessageSquareText className="size-4" aria-hidden />
            Let’s Talk
          </Link>
        </div>
      </div>

      {/* photograph with the brand overlay */}
      <div
        ref={stage}
        className={cn(
          'relative overflow-hidden bg-[#1d2470]',
          large ? 'h-[78vh] max-h-[760px] min-h-[540px]' : 'h-[62vh] max-h-[600px] min-h-[460px]',
        )}
      >
        <motion.div className="absolute inset-0" style={{ y: photoY }} initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }}>
          <SmartImage src={image} alt={imageAlt} priority sizes="100vw" wrapperClassName="size-full bg-[#1d2470]!" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
        </motion.div>

        {/* indigo wash over the left half only, so the photo keeps its daylight colours on the right;
            on small screens it covers everything so the text stays legible */}
        <div className="absolute inset-0 bg-[#1c1d7a]/70 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgb(26_24_112/0.94)_0%,rgb(36_40_160/0.78)_34%,rgb(40_48_170/0.35)_56%,transparent_72%)]" />
        <motion.div className="absolute inset-y-[-10%] left-0 w-full lg:w-[62%]" style={{ y: latticeY }}>
          <HexLattice className="hero-lattice size-full text-[#9fdcff]/45 [mask-image:linear-gradient(90deg,black_35%,transparent_95%)]" />
        </motion.div>
        {/* cyan light band */}
        <div className="hero-streak pointer-events-none absolute inset-x-0 top-[66%] h-20 -skew-y-3 bg-gradient-to-r from-cyan/0 via-cyan/40 to-cyan/0 mix-blend-screen blur-[2px]" />

        <div className={cn('container-site relative flex h-full flex-col justify-center', children && 'pb-16')}>
          <h1
            className={cn(
              'font-display leading-[1.06] font-bold tracking-[-0.03em] text-white',
              large ? 'max-w-4xl text-[2.6rem] sm:text-6xl lg:text-[4.75rem]' : 'max-w-3xl text-[2.25rem] sm:text-5xl lg:text-[3.5rem]',
            )}
          >
            <SplitWords text={title} delay={0.3} immediate />
            {titleAccent && (
              <>
                <br />
                <SplitWords text={titleAccent} delay={0.5} immediate wordClassName="text-[#9fd6ff]" />
              </>
            )}
          </h1>
          {(description || actions) && (
            <motion.div variants={intro} initial="hidden" animate="show">
              {description && (
                <motion.div variants={rise} className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                  {description}
                </motion.div>
              )}
              {actions && (
                <motion.div variants={rise} className="mt-8 flex flex-wrap gap-3">
                  {actions}
                </motion.div>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {children && <div className="container-site relative z-10 -mt-20 pb-4 md:pb-6">{children}</div>}
    </section>
  );
}
