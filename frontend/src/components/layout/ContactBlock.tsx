import { Mail, MessageSquareText } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { ContactForm } from '../forms/ContactForm';
import { Reveal, SplitWords } from '../ui/Reveal';
import { Eyebrow } from '../ui/Section';

interface ContactBlockProps {
  title?: string;
  description?: string;
  /** Pre-selects the service in the form */
  service?: string;
}

/** Closing section with the enquiry form embedded, so visitors can get in touch without leaving the page. */
export function ContactBlock({
  title = 'Let’s talk about what you want to build',
  description = 'Tell us about your goals, timeline and budget. We’ll reply with questions, a suggested approach and clear next steps.',
  service,
}: ContactBlockProps) {
  const { settings } = useSite();
  const email = settings.company.email;
  return (
    <section id="contact" className="section scroll-mt-20 bg-white">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="display-2 mt-2 text-ink">
            <SplitWords text={title} delay={0.1} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-4 leading-relaxed text-muted">{description}</p>
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-lilac text-primary">
                  <MessageSquareText className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold text-ink">One point of contact</span>
                  <span className="text-muted">The person who replies stays with your enquiry from start to finish.</span>
                </span>
              </li>
              {email && (
                <li className="flex gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-lilac text-primary">
                    <Mail className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">Prefer email?</span>
                    <a href={`mailto:${email}`} className="text-primary hover:underline">
                      {email}
                    </a>
                  </span>
                </li>
              )}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-xl border border-line bg-surface p-6 md:p-8">
            <ContactForm type="quote" initialService={service} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
