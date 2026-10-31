import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Breadcrumbs } from '../ui/Misc';
import { ImageReveal, Reveal, SplitWords } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';

interface PageHeroProps {
  title: string;
  description?: ReactNode;
  breadcrumbs: { label: string; to?: string }[];
  image?: string;
  imageAlt?: string;
  actions?: ReactNode;
  aside?: ReactNode;
  className?: string;
}

/** Inner-page header: breadcrumbs, title and intro, with an optional photograph. */
export function PageHero({ title, description, breadcrumbs, image, imageAlt = '', actions, aside, className }: PageHeroProps) {
  return (
    <section className={cn('border-b border-line bg-surface pt-28 pb-12 md:pt-32 md:pb-16', className)}>
      <div className="container-site">
        <Breadcrumbs items={breadcrumbs} />
        <div className={cn('mt-6 grid gap-10', (image || aside) && 'lg:grid-cols-12 lg:items-center')}>
          <Reveal y={8} className={cn((image || aside) && 'lg:col-span-6')}>
            <h1 className="display-1 max-w-4xl text-ink">
              <SplitWords text={title} delay={0.1} immediate />
            </h1>
            {description && (
              <Reveal delay={0.3} y={12}>
                <div className="lead mt-4 max-w-2xl">{description}</div>
              </Reveal>
            )}
            {actions && (
              <Reveal delay={0.4} y={12}>
                <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
              </Reveal>
            )}
          </Reveal>
          {image && (
            <ImageReveal delay={0.15} className="rounded-xl lg:col-span-6">
              <SmartImage src={image} alt={imageAlt} priority sizes="(min-width: 1024px) 50vw, 100vw" wrapperClassName="aspect-[4/3]" />
            </ImageReveal>
          )}
          {aside && !image && <div className="lg:col-span-6">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
