import { images } from '@/data/images';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';
import { VortexRing } from '../ui/VortexRing';

interface CtaBandProps {
  title?: string;
  description?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
}

export function CtaBand({
  title = 'Have an Idea? Let’s Build Something Amazing Together.',
  description = 'Tell us what you are planning. We will get back to you with questions, a suggested approach and clear next steps.',
  primary = { label: 'Start a Project', to: '/contact?type=quote' },
  secondary = { label: 'Contact Our Team', to: '/contact' },
}: CtaBandProps) {
  return (
    <section className="section section-white">
      <div className="container-site">
        <Reveal>
          <div className="group relative overflow-hidden rounded-xl bg-deep px-6 py-12 sm:px-10 md:py-16 lg:px-14">
            <SmartImage src={images.developerDark} alt="" sizes="100vw" wrapperClassName="absolute! inset-0 bg-deep!" className="group-hover:scale-105 duration-[2000ms]!" />
            <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/90 to-deep/25" aria-hidden />
            <VortexRing tone="light" className="pointer-events-none absolute top-1/2 -right-20 hidden size-[340px] -translate-y-1/2 opacity-20 md:block" />
            <div className="relative max-w-2xl">
              <h2 className="display-2 text-white">{title}</h2>
              <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">{description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to={primary.to} variant="light">
                  {primary.label}
                </Button>
                <Button to={secondary.to} variant="outline-light">
                  {secondary.label}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
