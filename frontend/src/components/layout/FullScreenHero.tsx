import { motion, useScroll, useTransform } from 'framer-motion';
import { Fragment, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ease, SplitWords } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';

interface FullScreenHeroProps {
  crumbs: { label: string; to?: string }[];
  title: string;
  description?: ReactNode;
  image: string;
  imageAlt: string;
  actions?: ReactNode;
}

/**
 * Photograph that fills the screen below the header, with the title set over a dark gradient
 * at the bottom-left and a small scroll cue.
 */
export function FullScreenHero({ crumbs, title, description, image, imageAlt, actions }: FullScreenHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative mt-18 h-[calc(100svh-4.5rem)] max-h-[1080px] min-h-[560px] overflow-hidden bg-night">
      <motion.div className="absolute inset-0" style={{ y: photoY }} initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.6, ease }}>
        <SmartImage src={image} alt={imageAlt} priority sizes="100vw" wrapperClassName="size-full bg-night!" />
      </motion.div>
      {/* darken the bottom and left so the white title reads on any photo */}
      <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/35 to-night/10" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1b083a]/70 via-[#1b083a]/20 to-transparent" aria-hidden />

      <motion.div className="container-site relative flex h-full flex-col justify-end pb-16 md:pb-20" style={{ y: textY, opacity: fade }}>
        <motion.nav
          aria-label="Breadcrumb"
          className="text-sm font-medium text-white/70"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
        >
          {crumbs.map((c, i) => (
            <Fragment key={c.label}>
              {i > 0 && <span className="mx-2 text-white/40">/</span>}
              {c.to ? (
                <Link to={c.to} className="transition-colors hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span className="text-white">{c.label}</span>
              )}
            </Fragment>
          ))}
        </motion.nav>
        <h1 className="mt-4 max-w-5xl font-display text-[2.75rem] leading-[1.02] font-bold tracking-[-0.035em] text-white sm:text-6xl lg:text-[5.5rem]">
          <SplitWords text={title} delay={0.35} immediate />
        </h1>
        {description && (
          <motion.div
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.75 }}
          >
            {description}
          </motion.div>
        )}
        {actions && (
          <motion.div className="mt-8 flex flex-wrap gap-3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.9 }}>
            {actions}
          </motion.div>
        )}
      </motion.div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute right-6 bottom-8 hidden flex-col items-center gap-3 text-[11px] font-semibold tracking-[0.25em] text-white/60 uppercase md:flex lg:right-10">
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/25">
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-white" />
        </span>
      </div>
    </section>
  );
}
