import { Check } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { DEFAULT_INTRO, DEFAULT_MISSION, DEFAULT_VISION, VALUES, WHY_CHOOSE } from '@/data/company';
import { images } from '@/data/images';
import { Button } from '../ui/Button';
import { ImageReveal, Reveal, SplitWords } from '../ui/Reveal';
import { Eyebrow } from '../ui/Section';
import { SmartImage } from '../ui/SmartImage';

export function AboutPreview() {
  const { settings } = useSite();

  const pillars = [
    { title: 'Our mission', text: settings.about.mission || DEFAULT_MISSION },
    { title: 'Our vision', text: settings.about.vision || DEFAULT_VISION },
    { title: 'Our values', text: VALUES.map((v) => v.title).join(', ') + '.' },
  ];

  return (
    <section className="section bg-white">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <ImageReveal className="rounded-xl">
          <SmartImage src={images.strategySession} alt="Our team collaborating around a laptop" sizes="(min-width:1024px) 50vw, 100vw" wrapperClassName="aspect-[4/3]" />
        </ImageReveal>

        <Reveal delay={0.05}>
          <Eyebrow>About Brandingo</Eyebrow>
          <h2 className="display-2 mt-2">
            <SplitWords text="A technology partner that builds for the long run" delay={0.1} />
          </h2>
          <p className="mt-4 leading-relaxed text-muted">{settings.about.intro || DEFAULT_INTRO}</p>

          <dl className="mt-6 space-y-4">
            {pillars.map((p) => (
              <div key={p.title}>
                <dt className="font-display font-semibold text-ink">{p.title}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-muted">{p.text}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {WHY_CHOOSE.slice(0, 4).map((w) => (
              <li key={w.title} className="flex items-center gap-2 text-[15px] text-ink">
                <Check className="size-4 shrink-0 text-mint" strokeWidth={2.5} aria-hidden />
                {w.title}
              </li>
            ))}
          </ul>
          <Button to="/about" variant="secondary" className="mt-8">
            Read More
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
