import { useSite } from '@/context/SiteContext';
import { PROCESS } from '@/data/company';
import { industries } from '@/data/industries';
import { ALL_TECH } from '@/data/technologies';
import type { Highlight } from '@/types';
import { Counter } from '../ui/Misc';

/**
 * Company highlights. Shows verified figures entered by an admin (Settings → Highlights);
 * until then it shows capability figures that are derived from the site's own content.
 */
export function Highlights() {
  const { settings, services } = useSite();
  const uniqueTech = new Set(ALL_TECH.map((t) => t.name)).size;
  const items: Highlight[] = settings.highlights.length
    ? settings.highlights
    : [
        { value: services.length || 12, suffix: '', label: 'Service lines' },
        { value: uniqueTech, suffix: '+', label: 'Technologies' },
        { value: industries.length, suffix: '', label: 'Industries served' },
        { value: PROCESS.length, suffix: '', label: 'Step delivery process' },
      ];

  return (
    <section aria-label="Company highlights" className="border-b border-line bg-white">
      <div className="container-site grid grid-cols-2 gap-y-5 py-6 md:py-7 lg:grid-cols-4">
        {items.map((h) => (
          <div key={h.label} className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold text-ink md:text-3xl">
              <Counter value={h.value} suffix={h.suffix} />
            </span>
            <span className="text-sm text-muted">{h.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
