import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS } from '@/data/company';
import { motion } from 'framer-motion';
import { Stagger, staggerItem } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';

gsap.registerPlugin(ScrollTrigger);

/**
 * Development process as a compact stepper. The connecting line fills as the section
 * scrolls into view (GSAP ScrollTrigger); with reduced motion it is shown filled.
 */
export function ProcessTimeline() {
  const section = useRef<HTMLElement>(null);
  const lineX = useRef<HTMLDivElement>(null);
  const lineY = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const trigger = { trigger: section.current, start: 'top 75%', end: 'bottom 60%', scrub: 0.5 };
        gsap.fromTo(lineX.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: trigger });
        gsap.fromTo(lineY.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: trigger });
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="section section-white">
      <div className="container-site">
        <SectionHeader
          eyebrow="How we work"
          title="Our development process"
          description="Seven clear stages, each with an output you can review, so you always know where the project stands."
        />

        <div className="relative">
          {/* connecting line: horizontal on desktop, vertical on mobile */}
          <div className="absolute top-4 right-[7%] left-[7%] hidden h-px bg-line lg:block" aria-hidden>
            <div ref={lineX} className="h-full origin-left bg-primary" />
          </div>
          <div className="absolute top-4 bottom-4 left-4 w-px bg-line lg:hidden" aria-hidden>
            <div ref={lineY} className="h-full origin-top bg-primary" />
          </div>

          <Stagger as="ol" className="relative grid gap-6 lg:grid-cols-7 lg:gap-4">
            {PROCESS.map((step, i) => (
              <motion.li key={step.title} variants={staggerItem} className="group relative pl-12 lg:pl-0 lg:text-center">
                <span className="absolute top-0 left-0 flex size-8 items-center justify-center rounded-full border border-primary/30 bg-white text-sm font-semibold text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white lg:static lg:mx-auto">
                  {i + 1}
                </span>
                <h3 className="font-display font-semibold text-ink lg:mt-4">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{step.description}</p>
              </motion.li>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
