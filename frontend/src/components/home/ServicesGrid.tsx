import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { images } from '@/data/images';
import type { ServiceCard } from '@/types';
import { ErrorState, Skeleton } from '../ui/Feedback';
import { ServiceIcon } from '../ui/Icon';
import { Stagger, staggerItem } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';
import { Button } from '../ui/Button';
import { SmartImage } from '../ui/SmartImage';

export function ServiceTile({ service }: { service: ServiceCard }) {
  return (
    <motion.li variants={staggerItem}>
      <Link
        to={`/services/${service.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift"
      >
        {/* accent line that draws across the top edge on hover */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary via-electric to-mint transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
        />
        <span className="flex size-10 items-center justify-center rounded-md bg-lilac text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
          <ServiceIcon name={service.icon} className="size-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110" aria-hidden />
        </span>
        <h3 className="mt-5 font-display text-lg font-semibold text-ink">{service.title}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{service.summary}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          Learn More
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </Link>
    </motion.li>
  );
}

/** Service as an image card: photo, title, summary and a "Know more" link. */
export function ServiceImageCard({ service }: { service: ServiceCard }) {
  return (
    <motion.li variants={staggerItem}>
      <Link
        to={`/services/${service.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-[box-shadow,transform,border-color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-primary/25 hover:shadow-lift"
      >
        <div className="relative">
          <SmartImage src={service.image ?? images.codeDesk} alt="" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" wrapperClassName="aspect-[16/10]" className="group-hover:scale-[1.06]" />
          <span className="absolute bottom-0 left-6 flex size-11 translate-y-1/2 items-center justify-center rounded-lg bg-primary text-white shadow-lift ring-4 ring-white transition-transform duration-500 group-hover:translate-y-[35%] dark:ring-[#050507]">
            <ServiceIcon name={service.icon} className="size-5" aria-hidden />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6 pt-9">
          <h3 className="font-display text-lg font-bold text-ink transition-colors group-hover:text-primary">{service.title}</h3>
          <p className="mt-2 line-clamp-3 flex-1 text-[15px] leading-relaxed text-muted">{service.summary}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
            Know more
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      </Link>
    </motion.li>
  );
}

export function ServicesIndex({ limit }: { limit?: number }) {
  const { services, servicesLoading, servicesError, retryServices } = useSite();
  if (servicesError && !services.length) return <ErrorState onRetry={retryServices} />;
  if (servicesLoading && !services.length) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-56" />
        ))}
      </div>
    );
  }
  const list = limit ? services.slice(0, limit) : services;
  return (
    <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <ServiceTile key={s.slug} service={s} />
      ))}
    </Stagger>
  );
}

export function ServicesSection() {
  return (
    <section className="section section-white" id="services">
      <div className="container-site">
        <SectionHeader
          eyebrow="Our services"
          title="End-to-end technology services"
          description="Everything you need to plan, build, launch and grow a digital product — delivered by one accountable team."
          action={
            <Button to="/services" variant="secondary" size="sm">
              View all services
            </Button>
          }
        />
        <ServicesIndex />
      </div>
    </section>
  );
}
