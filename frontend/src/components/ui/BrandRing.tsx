import { cn } from '@/utils/cn';

interface RingSpec {
  r: number;
  width: number;
  color: string;
  count: number;
  speed: string; // tailwind animation class
}

/**
 * Decorative ring graphic: three concentric rings of rounded dashes that rotate slowly in
 * alternating directions. Colours are the legacy violet/blue/green set, not yet re-derived
 * from the Brandingo logo (navy #004563 + orange #ff5e00).
 */
export function BrandRing({
  className,
  tone = 'brand',
  animated = true,
}: {
  className?: string;
  tone?: 'brand' | 'light' | 'muted' | 'current';
  animated?: boolean;
}) {
  const palette = {
    brand: ['#004563', '#ff5e00', '#0a7aa8'],
    light: ['rgba(255,255,255,0.92)', '#ff8a3d', '#6fc5e6'],
    muted: ['rgba(0,69,99,0.16)', 'rgba(255,94,0,0.18)', 'rgba(10,122,168,0.18)'],
    current: ['currentColor', 'currentColor', 'currentColor'],
  }[tone];

  const rings: RingSpec[] = [
    { r: 88, width: 15, color: palette[0]!, count: 18, speed: 'animate-[spin_80s_linear_infinite]' },
    { r: 66, width: 12, color: palette[1]!, count: 18, speed: 'animate-[spin_60s_linear_infinite_reverse]' },
    { r: 47, width: 9, color: palette[2]!, count: 18, speed: 'animate-[spin_45s_linear_infinite]' },
  ];

  return (
    <svg viewBox="0 0 200 200" className={cn('block', className)} aria-hidden focusable="false">
      {rings.map((ring, i) => {
        const c = 2 * Math.PI * ring.r;
        const seg = c / ring.count;
        const dash = seg * 0.58 - ring.width * 0.35; // leave room for the rounded caps
        return (
          <g key={i} className={cn(animated && ring.speed)} style={{ transformOrigin: '100px 100px' }}>
            <circle
              cx="100"
              cy="100"
              r={ring.r}
              fill="none"
              stroke={ring.color}
              strokeWidth={ring.width}
              strokeLinecap="round"
              strokeDasharray={`${dash} ${seg - dash}`}
              transform={`rotate(${i * 5} 100 100)`}
              style={{ strokeLinejoin: 'round' }}
            />
          </g>
        );
      })}
    </svg>
  );
}
