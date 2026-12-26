import { motion } from 'framer-motion';
import { CalendarCheck, Cpu, Headset, Layers, MessagesSquare, Puzzle, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import { WHY_CHOOSE } from '@/data/company';
import { Stagger, staggerItem } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';

// Same order as WHY_CHOOSE
const ICONS: LucideIcon[] = [Users, Cpu, Puzzle, MessagesSquare, ShieldCheck, CalendarCheck, Headset, Layers];

export function WhyChoose() {
  return (
    <section className="section bg-deep text-white">
      <div className="container-site">
        <SectionHeader
          eyebrow="Why choose us"
          title="Why businesses work with Brandingo"
          description="Good software comes from consistent habits. These are the standards we apply to every project."
          dark
        />
        <Stagger as="ul" className="grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((item, i) => {
            const Icon = ICONS[i] ?? ShieldCheck;
            return (
              <motion.li key={item.title} variants={staggerItem} className="bg-deep p-6">
                <Icon className="size-5 text-accent" aria-hidden />
                <h3 className="mt-4 font-display font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{item.description}</p>
              </motion.li>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
