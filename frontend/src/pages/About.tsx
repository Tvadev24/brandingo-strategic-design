import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';
import { MissionValues } from '@/components/about/MissionValues';
import { CtaBand } from '@/components/layout/CtaBand';
import { PageHero } from '@/components/layout/PageHero';
import { ProcessTimeline } from '@/components/home/ProcessTimeline';
import { WhyChoose } from '@/components/home/WhyChoose';
import { ServiceIcon } from '@/components/ui/Icon';
import { Reveal, Stagger, staggerItem } from '@/components/ui/Reveal';
import { Eyebrow, SectionHeader } from '@/components/ui/Section';
import { Seo } from '@/components/ui/Seo';
import { SmartImage } from '@/components/ui/SmartImage';
import { useSite } from '@/context/SiteContext';
import { useApi } from '@/hooks/useApi';
import { DEFAULT_INTRO, DEFAULT_STORY } from '@/data/company';
import { images } from '@/data/images';
import type { TeamMember } from '@/types';

function Team() {
  const { data } = useApi<TeamMember[]>('/team');
  const members = data ?? [];
  return (
    <section className="section bg-white">
      <div className="container-site">
        <SectionHeader
          eyebrow="Our team"
          title="The people behind the work"
          description="Designers, engineers and project leads who work as one team with our clients."
        />
        {members.length ? (
          <Stagger as="ul" className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {members.map((m) => (
              <motion.li key={m.id} variants={staggerItem}>
                {m.photo ? (
                  <SmartImage src={m.photo} alt={m.name} sizes="(min-width:1024px) 25vw, 50vw" wrapperClassName="aspect-[4/5] rounded-lg" />
                ) : (
                  <div className="flex aspect-[4/5] items-center justify-center rounded-lg bg-mist font-display text-4xl font-bold text-primary">
                    {m.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </div>
                )}
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-semibold">{m.name}</h3>
                    <p className="text-sm text-muted">{m.role}</p>
                  </div>
                  {m.linkedinUrl && (
                    <a href={m.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="text-ink/50 hover:text-primary">
                      <Linkedin className="size-4" />
                    </a>
                  )}
                </div>
                {m.bio && <p className="mt-2 text-sm leading-relaxed text-muted">{m.bio}</p>}
              </motion.li>
            ))}
          </Stagger>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            <SmartImage src={images.teamTable} alt="Our team working together" sizes="(min-width:768px) 66vw, 100vw" wrapperClassName="aspect-[16/10] rounded-lg md:col-span-2" />
            <SmartImage src={images.hackathon} alt="Engineers at work in the studio" sizes="33vw" wrapperClassName="aspect-[16/10] rounded-lg md:aspect-auto" />
          </div>
        )}
      </div>
    </section>
  );
}

export default function About() {
  const { settings, services } = useSite();
  const story = settings.about.story || DEFAULT_STORY;

  return (
    <>
      <Seo title="About Us" description="Learn about Brandingo Strategic Design — our story, mission, values and the way we design, build and support software for growing businesses." />
      <PageHero
        title="We turn ideas into dependable software"
        description={settings.about.intro || DEFAULT_INTRO}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        image={images.openOffice}
        imageAlt="Open-plan software studio"
      />

      {/* Story */}
      <section className="section bg-white">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="display-2 mt-2">Built on clarity, craft and follow-through</h2>
            {settings.company.foundedYear && <p className="mt-3 text-sm text-muted">Established {settings.company.foundedYear}</p>}
          </div>
          <Reveal className="space-y-4 leading-relaxed text-body lg:col-span-8">
            {story.split(/\n{2,}/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <MissionValues />

      {/* Expertise */}
      <section className="section bg-surface">
        <div className="container-site">
          <SectionHeader eyebrow="Our expertise" title="Full-cycle capability under one roof" description="Strategy, design, engineering, infrastructure and growth — so nothing gets lost between vendors." />
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary">
                  <ServiceIcon name={s.icon} className="size-4 text-primary" aria-hidden />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Team />
      <WhyChoose />
      <ProcessTimeline />
      <CtaBand />
    </>
  );
}
