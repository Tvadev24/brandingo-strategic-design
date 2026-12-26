import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { SocialLinks } from '@/components/layout/Footer';
import { PageHero } from '@/components/layout/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Section';
import { Seo } from '@/components/ui/Seo';
import { SmartImage } from '@/components/ui/SmartImage';
import { images } from '@/data/images';
import { useSite } from '@/context/SiteContext';

export default function Contact() {
  const [params] = useSearchParams();
  const type = params.get('type') === 'quote' ? 'quote' : 'contact';
  const initialService = params.get('service') ?? '';
  const { settings } = useSite();
  const c = settings.company;

  const details: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
    c.email && { icon: Mail, label: 'Email', value: c.email, href: `mailto:${c.email}` },
    c.phone && { icon: Phone, label: 'Phone', value: c.phone, href: `tel:${c.phone.replace(/\s/g, '')}` },
    c.whatsapp && { icon: MessageCircle, label: 'WhatsApp', value: c.whatsapp, href: `https://wa.me/${c.whatsapp.replace(/\D/g, '')}` },
    c.address && { icon: MapPin, label: 'Office', value: c.address },
    c.businessHours && { icon: Clock, label: 'Business hours', value: c.businessHours },
  ].filter(Boolean) as { icon: LucideIcon; label: string; value: string; href?: string }[];

  const mapQuery = c.mapQuery || c.address;
  // the pinned listing when an admin has saved one, otherwise a search for the same place
  const mapUrl = c.mapUrl || (mapQuery && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`);

  return (
    <>
      <Seo
        title={type === 'quote' ? 'Get a Quote' : 'Contact Us'}
        description="Contact Brandingo Strategic Design about websites, software, mobile apps, cloud and AI projects. Tell us about your idea and get a tailored proposal."
      />
      <PageHero
        title={type === 'quote' ? 'Get a Quote' : 'Contact Us'}
        description="Share a few details and the right person from our team will get back to you. No sales scripts — just a practical conversation about your goals."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: type === 'quote' ? 'Get a Quote' : 'Contact Us' }]}
        image={images.consult}
        imageAlt="Two colleagues celebrating progress at a meeting table"
      />

      <section className="section bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold">{type === 'quote' ? 'Project details' : 'Send us a message'}</h2>
              <p className="mt-1 mb-6 text-sm text-muted">Fields marked * are required.</p>
              <ContactForm type={type} initialService={initialService} key={`${type}-${initialService}`} />
            </div>
          </Reveal>

          <aside className="lg:col-span-5">
            <div className="space-y-6 lg:sticky lg:top-24">
              <SmartImage
                src={images.boardroom}
                alt="Team discussing a client project in a meeting room"
                sizes="(min-width:1024px) 40vw, 100vw"
                wrapperClassName="aspect-[4/3] rounded-lg"
              />
              {details.length > 0 && (
                <div>
                  <Eyebrow>Contact information</Eyebrow>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
                    {details.map(({ icon: Icon, label, value, href }) => (
                      <li key={label} className="flex gap-3 py-4">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-mist text-primary">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs text-muted">{label}</p>
                          {href ? (
                            <a href={href} className="font-semibold break-words hover:text-primary" {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                              {value}
                            </a>
                          ) : (
                            <p className="font-semibold whitespace-pre-line">{value}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-lg bg-deep p-6 text-white">
                <h3 className="font-display text-lg font-semibold">What happens next</h3>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] text-white/70 marker:text-accent">
                  <li>We read your message and reply with any questions.</li>
                  <li>A short call to understand goals, scope and timeline.</li>
                  <li>You receive a written proposal with approach and estimate.</li>
                </ol>
              </div>

              <div>
                <SocialLinks />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {mapQuery && (
        <section aria-label="Office location" className="bg-white pb-14 md:pb-20">
          <div className="container-site">
            <div className="overflow-hidden rounded-xl border border-line">
              <iframe
                title="Office location on Google Maps"
                src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                className="block h-[360px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {mapUrl && (
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                <MapPin className="size-4 text-accent" aria-hidden />
                Get directions
              </a>
            )}
          </div>
        </section>
      )}
    </>
  );
}
