import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { images } from '@/data/images';
import { industries, type Industry } from '@/data/industries';
import { cn } from '@/utils/cn';
import { Button } from '../ui/Button';
import { Reveal, SplitWords, Stagger, staggerItem } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';
import { SmartImage } from '../ui/SmartImage';

export function IndustryTile({ industry }: { industry: Industry; className?: string; tall?: boolean }) {
  return (
    <motion.li variants={staggerItem}>
      <Link to={`/industries/${industry.slug}`} className="group relative block overflow-hidden rounded-xl">
        <SmartImage src={industry.image} alt="" sizes="(min-width:1024px) 20vw, 50vw" wrapperClassName="aspect-[3/4]" className="group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent transition-colors duration-500 group-hover:from-primary/90" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
          <h3 className="font-display text-base font-semibold text-white">{industry.name}</h3>
          <span className="flex size-8 shrink-0 -translate-x-2 items-center justify-center rounded-full bg-white text-primary opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </div>
      </Link>
    </motion.li>
  );
}

export function IndustriesShowcase() {
  return (
    <section className="section section-white">
      <div className="container-site">
        <SectionHeader
          eyebrow="Industries"
          title="Industries we serve"
          description="We bring sector knowledge to every project so solutions fit real workflows, regulations and users."
          action={
            <Button to="/industries" variant="secondary" size="sm">
              View all industries
            </Button>
          }
        />
        <Stagger as="ul" className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {industries.map((ind) => (
            <IndustryTile key={ind.slug} industry={ind} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Large industry card: photo with the sector icon, then name, summary and a link. */
export function IndustryCard({ industry, large, className }: { industry: Industry; large?: boolean; className?: string }) {
  const Icon = industry.icon;
  return (
    <motion.li variants={staggerItem} className={className}>
      <Link to={`/industries/${industry.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-xl">
          <SmartImage
            src={industry.image}
            alt=""
            sizes={large ? '(min-width:1024px) 50vw, 100vw' : '(min-width:1024px) 25vw, 50vw'}
            wrapperClassName={large ? 'aspect-[16/9]' : 'aspect-[4/3]'}
            className="group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-lg border border-white/30 bg-white/15 text-white backdrop-blur-md">
            <Icon className="size-5" aria-hidden />
          </span>
        </div>
        <h3 className={cn('mt-5 font-display font-bold text-ink transition-colors group-hover:text-primary', large ? 'text-2xl' : 'text-lg')}>{industry.name}</h3>
        <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">{industry.short}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          Explore
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </span>
      </Link>
    </motion.li>
  );
}

/** Full-width statement over a photograph, with a single action. */
export function IndustryBanner({ title, text, action, image = images.earthNetwork }: { title: string; text: string; action: ReactNode; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-deep py-20 md:py-28">
      <SmartImage src={image} alt="" sizes="100vw" wrapperClassName="absolute! inset-0 bg-deep!" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/85 to-[#0b0b12]/40" aria-hidden />
      <div className="container-site relative text-white">
        <div className="max-w-3xl">
        <h2 className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
          <SplitWords text={title} delay={0.1} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>
          <div className="mt-8">{action}</div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
