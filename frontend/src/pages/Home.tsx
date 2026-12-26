import { CtaBand } from '@/components/layout/CtaBand';
import { AboutPreview } from '@/components/home/AboutPreview';
import { FeaturedProjects, LatestInsights, Testimonials } from '@/components/home/ContentSections';
import { Hero } from '@/components/home/Hero';
import { Highlights } from '@/components/home/Highlights';
import { IndustriesShowcase } from '@/components/home/IndustriesShowcase';
import { ProcessTimeline } from '@/components/home/ProcessTimeline';
import { ServicesSection } from '@/components/home/ServicesGrid';
import { EngagementModels, HomeFaq, SolutionsShowcase, WorkGallery } from '@/components/home/ShowcaseSections';
import { TechStack } from '@/components/home/TechStack';
import { WhyChoose } from '@/components/home/WhyChoose';
import { Seo } from '@/components/ui/Seo';

export default function Home() {
  return (
    <>
      <Seo
        title="Brandingo Strategic Design — Software, Web, Mobile, Cloud & AI Solutions"
        description="Brandingo Strategic Design designs, builds and maintains websites, custom software, mobile apps, cloud platforms and AI solutions for growing businesses."
      />
      <Hero />
      <Highlights />
      <AboutPreview />
      <ServicesSection />
      <SolutionsShowcase />
      <WhyChoose />
      <ProcessTimeline />
      <WorkGallery />
      <EngagementModels />
      <TechStack />
      <IndustriesShowcase />
      <FeaturedProjects />
      <Testimonials />
      <HomeFaq />
      <CtaBand />
      <LatestInsights />
    </>
  );
}
