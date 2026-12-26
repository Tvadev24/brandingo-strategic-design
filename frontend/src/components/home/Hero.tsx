import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Code2, Layers, LifeBuoy, type LucideIcon } from 'lucide-react';
import { images } from '@/data/images';
import { BrandHero } from '../layout/BrandHero';
import { Button } from '../ui/Button';
import { Stagger, staggerItem } from '../ui/Reveal';

const PROMISES: { icon: LucideIcon; title: string; text: string; to: string }[] = [
  { icon: Code2, title: 'You own the code', text: 'Source code, designs and documentation are handed over to you.', to: '/about' },
  { icon: Layers, title: 'Fixed or flexible engagement', text: 'Fixed-scope projects, dedicated teams or support retainers.', to: '/services' },
  { icon: LifeBuoy, title: 'Support after launch', text: 'Monitoring, updates and improvements once you are live.', to: '/services/maintenance-support' },
];

export function Hero() {
  return (
    <BrandHero
      size="lg"
      crumbs={[{ label: 'Software development' }, { label: 'IT solutions' }]}
      stripTitle="Websites, custom software, mobile apps, cloud & AI"
      title="Innovating today,"
      titleAccent="engineering tomorrow."
      description="Brandingo Strategic Design designs, builds and maintains websites, custom software, mobile apps, cloud platforms and AI solutions for growing businesses."
      image={images.cityDaylight}
      imageAlt="City skyline on a clear day"
      imagePosition="50% 60%"
      actions={
        <>
          <Button to="/services" variant="light" size="lg">
            Explore Our Services
          </Button>
          <Button to="/contact?type=quote" variant="outline-light" size="lg">
            Start a Project
          </Button>
        </>
      }
    >
      {/* crisp white card overlapping the bottom of the dark hero */}
      <Stagger as="ul" className="section-white grid overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-24px_rgb(0_0_0/0.6)] ring-1 ring-line md:grid-cols-3">
        {PROMISES.map(({ icon: Icon, title, text, to }) => (
          <motion.li key={title} variants={staggerItem} className="border-line not-last:border-b md:not-last:border-r md:not-last:border-b-0">
            <Link to={to} className="group flex h-full items-start gap-4 p-6 transition-colors duration-300 hover:bg-surface md:p-7">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-mist text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between gap-2 font-display font-semibold text-ink">
                  {title}
                  <ArrowUpRight className="size-4 shrink-0 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden />
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{text}</span>
              </span>
            </Link>
          </motion.li>
        ))}
      </Stagger>
    </BrandHero>
  );
}
