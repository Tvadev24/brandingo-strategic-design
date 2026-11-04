import { cn } from '@/utils/cn';

interface RingSpec {
  r: number;
  width: number;
  color: string;
  count: number;
  speed: string; // tailwind animation class
}

/**
 * The signature graphic, derived from the "O" in the VORTEXX logo: three concentric rings of
 * rounded dashes (violet, blue, green) that rotate slowly in alternating directions.
 */
export function VortexRing({
  className,
  tone = 'brand',
  animated = true,
}: {
  className?: string;
  tone?: 'brand' | 'light' | 'muted' | 'current';
  animated?: boolean;
}) {
  const palette = {
    brand: ['#321064', '#1677FF', '#25C58A'],
    light: ['rgba(255,255,255,0.9)', '#5CA8FF', '#3EE0A6'],
    muted: ['rgba(50,16,100,0.14)', 'rgba(22,119,255,0.16)', 'rgba(37,197,138,0.18)'],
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
