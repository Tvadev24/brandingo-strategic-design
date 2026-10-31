import { useState } from 'react';
import { TECH_GROUPS } from '@/data/technologies';
import { cn } from '@/utils/cn';
import { SectionHeader } from '../ui/Section';

export function TechStack() {
  const [tab, setTab] = useState(0);
  const group = TECH_GROUPS[tab]!;

  return (
    <section className="section bg-surface">
      <div className="container-site">
        <SectionHeader
          eyebrow="Technologies"
          title="Technologies we work with"
          description="Mature, well-supported tools with healthy ecosystems — so what we build is easy to maintain and scale."
        />

        <div role="tablist" aria-label="Technology categories" className="flex gap-1 overflow-x-auto border-b border-line [scrollbar-width:none]">
          {TECH_GROUPS.map((g, i) => (
            <button
              key={g.label}
              role="tab"
              id={`tech-tab-${i}`}
              aria-selected={tab === i}
              aria-controls="tech-panel"
              onClick={() => setTab(i)}
              className={cn(
                '-mb-px shrink-0 border-b-2 px-4 py-3 text-sm font-semibold transition-colors',
                tab === i ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink',
              )}
            >
              {g.label}
            </button>
          ))}
        </div>

        <ul id="tech-panel" role="tabpanel" aria-labelledby={`tech-tab-${tab}`} className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {group.items.map((t) => (
            <li key={t.name} className="flex items-center gap-3 rounded-lg border border-line bg-white px-4 py-3">
              <img src={t.logo} alt="" width={28} height={28} loading="lazy" className="size-7 object-contain" />
              <span className="text-sm font-medium text-ink">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
