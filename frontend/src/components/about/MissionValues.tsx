import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  ChartColumnIncreasing,
  CloudUpload,
  Code,
  Eye,
  Gem,
  Handshake,
  Headset,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { DEFAULT_MISSION, DEFAULT_VISION, VALUES } from '@/data/company';
import { images } from '@/data/images';
import { cn } from '@/utils/cn';
import { ease, Reveal, SplitWords, Stagger, staggerItem } from '../ui/Reveal';
import { Eyebrow } from '../ui/Section';
import { SmartImage } from '../ui/SmartImage';

// Same order as VALUES
const VALUE_ICONS: LucideIcon[] = [Gem, Users, Award, Handshake, Headset, ChartColumnIncreasing];

const gradientText = 'bg-gradient-to-r from-[#005b80] via-[#0a7aa8] to-electric bg-clip-text text-transparent';

/* ─── Scene: city photo, glowing globe, glass icons and a laptop with the logo ─────────────── */

/** Wireframe globe with a halo, rotating meridians and two orbits. */
function Globe({ className }: { className?: string }) {
  const still = useReducedMotion();
  const R = 70;
  const lats = [-60, -35, -12, 12, 35, 60];
  const lights = [
    [78, 70], [92, 84], [120, 76], [134, 98], [104, 112], [70, 104], [116, 132], [88, 140], [142, 120], [62, 86],
  ];
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden>
      <defs>
        <radialGradient id="globe-fill" cx="42%" cy="36%" r="70%">
          <stop offset="0%" stopColor="#ddf2fa" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#63bcdb" stopOpacity="0.75" />
          <stop offset="75%" stopColor="#0a6c96" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#003a52" stopOpacity="0.35" />
        </radialGradient>
        <radialGradient id="globe-halo">
          <stop offset="55%" stopColor="#4eb0d4" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#4eb0d4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="orbit" x1="0" x2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#c9e8f3" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
        </linearGradient>
        <clipPath id="globe-clip">
          <circle cx="120" cy="120" r={R} />
        </clipPath>
      </defs>

      <circle cx="120" cy="120" r="112" fill="url(#globe-halo)" />
      <circle cx="120" cy="120" r={R} fill="url(#globe-fill)" stroke="#c9e8f3" strokeOpacity="0.8" strokeWidth="1" />

      <g clipPath="url(#globe-clip)" fill="none" stroke="#e8f5fa" strokeOpacity="0.45" strokeWidth="0.7">
        {lats.map((lat) => {
          const rad = (lat * Math.PI) / 180;
          const rx = R * Math.cos(rad);
          return <ellipse key={lat} cx="120" cy={120 + R * Math.sin(rad)} rx={rx} ry={rx * 0.16} />;
        })}
        <line x1="120" y1={120 - R} x2="120" y2={120 + R} />
        {/* meridians: each widens and narrows in turn, which reads as the globe turning */}
        {Array.from({ length: 6 }, (_, i) => (
          <ellipse key={i} cx="120" cy="120" rx={still ? R * Math.sin(((i + 0.5) * Math.PI) / 6) : 0} ry={R}>
            {!still && <animate attributeName="rx" values={`0;${R};0`} dur="18s" begin={`${-i * 3}s`} repeatCount="indefinite" />}
          </ellipse>
        ))}
      </g>

      {lights.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="#ffffff">
          {!still && <animate attributeName="opacity" values="1;0.25;1" dur={`${2.5 + (i % 4) * 0.7}s`} repeatCount="indefinite" />}
        </circle>
      ))}

      {/* orbits */}
      <g transform="rotate(-18 120 120)">
        <ellipse cx="120" cy="120" rx="112" ry="30" fill="none" stroke="url(#orbit)" strokeWidth="1.6" />
        {!still && (
          <circle r="2.6" fill="#ffffff">
            <animateMotion dur="9s" repeatCount="indefinite" path="M8,120 a112,30 0 1,0 224,0 a112,30 0 1,0 -224,0" />
          </circle>
        )}
      </g>
      <ellipse cx="120" cy="120" rx="100" ry="20" transform="rotate(14 120 120)" fill="none" stroke="#c9e8f3" strokeOpacity="0.35" strokeWidth="0.8" />
    </svg>
  );
}

/** Glass tile holding an icon, floating gently. */
function GlassIcon({ icon: Icon, className, delay }: { icon: LucideIcon; className: string; delay: number }) {
  return (
    <motion.div
      className={cn('absolute z-20', className)}
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease, delay: 0.4 + delay * 0.12 }}
    >
      <div
        className="animate-float flex size-12 items-center justify-center rounded-2xl border border-white/45 bg-gradient-to-br from-white/35 via-[#9ed0e2]/20 to-[#2b8fb8]/25 text-white shadow-[0_14px_30px_-10px_rgb(4_18_70/0.7),inset_0_1px_0_rgb(255_255_255/0.5)] backdrop-blur-md sm:size-16"
        style={{ animationDelay: `${-delay * 1.5}s` }}
      >
        <Icon className="size-6 drop-shadow-[0_0_6px_rgb(160_210_255/0.9)] sm:size-8" strokeWidth={2.2} aria-hidden />
      </div>
    </motion.div>
  );
}

function MissionScene() {
  return (
    <motion.div
      className="relative mx-4 mt-12 h-[420px] sm:mx-6 sm:h-[520px] lg:absolute lg:top-0 lg:right-0 lg:mx-0 lg:mt-0 lg:h-[640px] lg:w-[50%]"
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, ease }}
    >
      {/* violet rim that follows the curved edge */}
      <div aria-hidden className="scene-shape absolute inset-0 -translate-x-3 bg-gradient-to-b from-[#0a7aa8] via-[#005b80] to-[#2b9ac8]/0" />
      <div className="scene-shape absolute inset-0 overflow-hidden bg-[#03222f]">
        <SmartImage src={images.citySkyline} alt="" sizes="(min-width:1024px) 50vw, 100vw" wrapperClassName="absolute! inset-0 bg-[#03222f]!" className="object-[50%_70%]" />
        {/* night-blue grade over the photograph */}
        <div className="absolute inset-0 bg-[#003a52] mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#02202d]/85 via-[#003a52]/45 to-[#02202d]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgb(80_160_255/0.45),transparent_45%)]" />
        <Globe className="absolute top-[3%] right-[2%] w-[56%] overflow-visible" />
        {/* workspace: laptop showing the logo, a plant and the desk, cut out from the brand visual */}
        <img
          src="/images/about-workspace.webp"
          alt="Laptop showing the Brandingo Strategic Design logo on a desk beside a plant"
          width={1584}
          height={760}
          loading="lazy"
          decoding="async"
          className="absolute right-0 bottom-0 w-[96%] max-w-none"
        />
      </div>

      <GlassIcon icon={Code} className="top-[12%] left-[32%]" delay={0} />
      <GlassIcon icon={CloudUpload} className="top-[31%] left-[19%]" delay={1} />
      <GlassIcon icon={ShieldCheck} className="top-[38%] left-[37%]" delay={2} />
      <GlassIcon icon={ChartColumnIncreasing} className="top-[54%] left-[34%]" delay={3} />
    </motion.div>
  );
}

/* ─── Section ──────────────────────────────────────────────────────────────────────────────── */

/** About page: mission and vision beside a branded scene, followed by the core values. */
export function MissionValues() {
  const { settings } = useSite();
  const pillars = [
    { icon: Target, title: 'Our Mission', text: settings.about.mission || DEFAULT_MISSION },
    { icon: Eye, title: 'Our Vision', text: settings.about.vision || DEFAULT_VISION },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f4f9fb] pb-20 dark:bg-[#03151d] md:pb-28">
      {/* background shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 dark:opacity-15">
        <div className="absolute -top-40 -left-40 size-[460px] rounded-full bg-[#e3eff4]/80 blur-2xl" />
        <div className="absolute top-[52%] -left-56 size-[520px] rounded-full border-[70px] border-[#d2e9f2]/50" />
        <div className="absolute -right-32 -bottom-32 size-[380px] rounded-full bg-[#d9ebf2]/80 blur-2xl" />
        <div className="absolute top-[45%] right-[20%] size-[420px] rounded-full bg-[#e3eff4]/60 blur-3xl" />
      </div>

      {/* Mission & vision */}
      <div className="relative lg:min-h-[640px]">
        <div className="container-site relative grid lg:grid-cols-12">
          <div className="pt-16 md:pt-20 lg:col-span-6 lg:pr-4">
            <Reveal y={8}>
              <Eyebrow>Our Mission &amp; Vision</Eyebrow>
            </Reveal>
            <h2 className="mt-2 font-display text-[2.25rem] leading-[1.08] font-extrabold tracking-[-0.03em] [text-wrap:wrap] text-ink sm:text-5xl xl:text-[3.25rem]">
              <SplitWords text="Building a Smarter Digital Future" />{' '}
              <SplitWords text="Together" delay={0.35} wordClassName={gradientText} />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-body">
                At Brandingo Strategic Design, we are committed to delivering innovative and scalable technology solutions that empower businesses to
                grow, innovate and lead in the digital era.
              </p>
            </Reveal>

            <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
              {pillars.map(({ icon: Icon, title, text }) => (
                <motion.article
                  key={title}
                  variants={staggerItem}
                  className="group relative flex gap-3 rounded-2xl border border-white bg-white/90 dark:border-line p-4 pb-10 shadow-[0_18px_40px_-20px_rgb(50_16_100/0.35)] backdrop-blur transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-[0_26px_50px_-20px_rgb(50_16_100/0.45)] sm:p-5 sm:pb-11"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e8f3f7] to-[#cce2ec] text-[#004563] dark:from-[#0a2c3c] dark:to-[#072330] dark:text-[#a8d2e3] transition-colors duration-500 group-hover:from-primary group-hover:to-accent group-hover:text-white xl:size-14">
                    <Icon className="size-6 xl:size-7" strokeWidth={2.2} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-body">{text}</p>
                  </div>
                  <span
                    aria-hidden
                    className="absolute right-4 bottom-4 flex size-7 items-center justify-center rounded-full bg-[#00354d] text-white dark:bg-[#3a9ec7] transition-transform duration-500 group-hover:translate-x-1"
                  >
                    <ArrowRight className="size-4" strokeWidth={2.5} />
                  </span>
                </motion.article>
              ))}
            </Stagger>
          </div>
        </div>

        <MissionScene />
      </div>

      {/* Core values */}
      <div className="container-site relative mt-20 md:mt-24">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal y={8}>
            <Eyebrow>Our Core Values</Eyebrow>
          </Reveal>
          <h2 className="mt-2 font-display text-[2rem] leading-tight font-extrabold tracking-[-0.03em] text-ink sm:text-[2.6rem]">
            <SplitWords text="What we stand" /> <SplitWords text="for" delay={0.2} wordClassName={gradientText} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-2 text-[17px] text-body">Our core values drive everything we do and define who we are.</p>
          </Reveal>
        </div>

        <Stagger as="ul" className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
          {VALUES.map((v, i) => {
            const Icon = VALUE_ICONS[i] ?? Gem;
            const blue = i % 2 === 1;
            return (
              <motion.li
                key={v.title}
                variants={staggerItem}
                className="group flex flex-col items-center rounded-2xl border border-white bg-white px-4 dark:border-line py-6 text-center shadow-[0_18px_40px_-22px_rgb(50_16_100/0.35)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-20px_rgb(50_16_100/0.45)]"
              >
                <span
                  className={cn(
                    'flex size-16 items-center justify-center rounded-full bg-gradient-to-br transition-colors duration-500 group-hover:from-primary group-hover:to-accent group-hover:text-white',
                    blue ? 'from-[#e4f2f7] to-[#d8ecf4] text-[#0a6c96] dark:from-[#0a3347] dark:to-[#062837] dark:text-[#8ec8de]' : 'from-[#eaf4f8] to-[#d6e9f1] text-[#00354d] dark:from-[#0a2c3c] dark:to-[#072330] dark:text-[#a8d2e3]',
                  )}
                >
                  <Icon className="size-8 transition-transform duration-500 group-hover:scale-110" strokeWidth={2} fill="currentColor" fillOpacity={0.18} aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#00354d] sm:text-[17px] dark:text-[#a8d2e3]">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">{v.description}</p>
              </motion.li>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
