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

/**
 * Ambient aurora glows, subtle dot-matrix, orbital arcs and floating light particles
 * layered over the hero photograph.
 */
const PARTICLES = [
  { left: '8%', top: '24%', size: 3, duration: 7.5, delay: 0, color: 'bg-white/60' },
  { left: '16%', top: '68%', size: 4, duration: 9.2, delay: 1.1, color: 'bg-[#5fc4e8]/70' },
  { left: '24%', top: '42%', size: 2.5, duration: 6.8, delay: 0.4, color: 'bg-white/50' },
  { left: '33%', top: '76%', size: 3.5, duration: 8.6, delay: 2.0, color: 'bg-accent/70' },
  { left: '41%', top: '20%', size: 3, duration: 10.4, delay: 0.8, color: 'bg-[#5fc4e8]/60' },
  { left: '49%', top: '58%', size: 2.5, duration: 7.9, delay: 1.6, color: 'bg-white/55' },
  { left: '57%', top: '34%', size: 4, duration: 9.5, delay: 0.3, color: 'bg-accent/60' },
  { left: '64%', top: '72%', size: 3, duration: 8.2, delay: 2.4, color: 'bg-[#5fc4e8]/75' },
  { left: '72%', top: '26%', size: 3.5, duration: 11.0, delay: 1.3, color: 'bg-white/65' },
  { left: '79%', top: '54%', size: 2.5, duration: 7.2, delay: 0.7, color: 'bg-[#5fc4e8]/65' },
  { left: '86%', top: '38%', size: 4, duration: 9.8, delay: 1.9, color: 'bg-accent/65' },
  { left: '92%', top: '66%', size: 3, duration: 8.4, delay: 0.5, color: 'bg-white/50' },
];

function HeroBackdropAnimation() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Drifting aurora light orbs */}
      <motion.div
        className="absolute -top-24 -left-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgb(10_108_150/0.35)_0%,transparent_70%)] blur-2xl"
        animate={{ x: [0, 60, 20, 0], y: [0, 35, -20, 0], scale: [1, 1.12, 0.96, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[8%] -bottom-28 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgb(255_94_0/0.20)_0%,transparent_70%)] blur-2xl"
        animate={{ x: [0, -50, 25, 0], y: [0, -40, 15, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle masked dot-grid */}
      <div className="bg-dots absolute inset-0 text-white/15 [mask-image:radial-gradient(ellipse_75%_70%_at_35%_50%,black_20%,transparent_85%)]" />

      {/* Slow rotating orbital arcs */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute top-1/2 right-[-6%] h-[520px] w-[520px] -translate-y-1/2 text-white/10 lg:right-[4%]"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="14 10" />
        <circle cx="200" cy="200" r="136" fill="none" stroke="#5fc4e8" strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="60 40 12 40" />
      </motion.svg>

      <motion.svg
        viewBox="0 0 400 400"
        className="absolute top-1/2 right-[-6%] h-[520px] w-[520px] -translate-y-1/2 text-accent/25 lg:right-[4%]"
        animate={{ rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="200" cy="200" r="96" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="36 28" />
      </motion.svg>

      {/* Floating luminous particles */}
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className={cn('absolute rounded-full shadow-[0_0_10px_currentColor]', p.color)}
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{
            y: [0, -28, 0],
            x: [0, i % 2 === 0 ? 12 : -12, 0],
            opacity: [0.25, 0.9, 0.25],
            scale: [0.9, 1.35, 0.9],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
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
 * Page hero: a navy strip under the header, then a full-width photograph with an obsidian wash
 * and ambient aurora, orbital arcs and floating particle animation, carrying the headline.
 */
export function BrandHero({ crumbs, stripTitle, title, titleAccent, description, image, imageAlt, imagePosition, actions, size = 'md', children }: BrandHeroProps) {
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const overlayY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const large = size === 'lg';

  return (
    <section className="relative bg-white pt-18">
      {/* obsidian strip under the header */}
      <div className="border-b border-white/10 bg-[#04141b]">
        <div className="container-site flex items-center justify-between gap-6 py-4">
          <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease }} className="min-w-0">
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-accent">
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
            className="hidden h-11 shrink-0 items-center gap-2 rounded-md border border-white/25 px-5 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#02161f] sm:inline-flex"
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
          'relative overflow-hidden bg-[#02161f]',
          large ? 'h-[78vh] max-h-[760px] min-h-[540px]' : 'h-[62vh] max-h-[600px] min-h-[460px]',
        )}
      >
        <motion.div className="absolute inset-0" style={{ y: photoY }} initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }}>
          <SmartImage src={image} alt={imageAlt} priority sizes="100vw" wrapperClassName="size-full bg-[#02161f]!" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
        </motion.div>

        {/* dark obsidian wash over the left half, keeping the photograph legible */}
        <div className="absolute inset-0 bg-[#02161f]/75 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgb(5_5_7/0.96)_0%,rgb(9_9_13/0.82)_38%,rgb(12_12_18/0.40)_62%,transparent_78%)]" />
        <motion.div className="pointer-events-none absolute inset-x-0 inset-y-[-10%]" style={{ y: overlayY }}>
          <HeroBackdropAnimation />
        </motion.div>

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
                <SplitWords text={titleAccent} delay={0.5} immediate wordClassName="text-zinc-400" />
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
