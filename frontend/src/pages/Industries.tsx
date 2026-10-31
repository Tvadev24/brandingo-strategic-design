import { IndustryBanner, IndustryCard } from '@/components/home/IndustriesShowcase';
import { FullScreenHero } from '@/components/layout/FullScreenHero';
import { Button } from '@/components/ui/Button';
import { Reveal, SplitWords, Stagger } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/Section';
import { Seo } from '@/components/ui/Seo';
import { images } from '@/data/images';
import { industries } from '@/data/industries';

export default function Industries() {
  return (
    <>
      <Seo title="Industries We Serve" description="Software, web, mobile and AI solutions for healthcare, education, e-commerce, real estate, finance, travel, manufacturing, logistics, startups and corporates." />

      <FullScreenHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
        title="Technology that understands your sector."
        description="We bring industry context to every engagement so solutions fit real workflows, regulations and users."
        image={images.boardroom}
        imageAlt="Team presenting in a meeting room"
        actions={
          <>
            <Button href="#industries" variant="light" size="lg">
              Explore industries
            </Button>
            <Button to="/contact?type=quote" variant="outline-light" size="lg">
              Get in touch
            </Button>
          </>
        }
      />

      {/* Intro statement */}
      <section className="section bg-white">
        <div className="container-site">
          <div className="max-w-4xl">
            <h2 className="font-display text-[1.9rem] leading-[1.2] font-bold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem]">
              <SplitWords text="The challenges of a hospital are not those of a warehouse." delay={0.1} />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed font-medium text-body">
                Every sector has its own workflows, regulations and customers. We learn how yours works first, then design and build technology
                that fits it — whether that is a patient portal, a learning platform or a warehouse system.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="section scroll-mt-20 bg-surface">
        <div className="container-site">
          <SectionHeader eyebrow="Sectors" title="Industries we serve" description="Choose an industry to see the common challenges we address and the solutions we build." />
          {/* two large cards, then the rest four to a row */}
          <Stagger as="ul" className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
            {industries.map((ind, i) => (
              <IndustryCard key={ind.slug} industry={ind} large={i < 2} className={i < 2 ? 'sm:col-span-1 lg:col-span-6' : 'lg:col-span-3'} />
            ))}
          </Stagger>
        </div>
      </section>

      <IndustryBanner
        title="Don’t see your industry? Let’s talk anyway."
        text="The fundamentals of good software travel well. Tell us about your sector and the problem you want to solve."
        action={
          <Button to="/contact?type=quote" variant="light" size="lg">
            Start a conversation
          </Button>
        }
      />

    </>
  );
}
