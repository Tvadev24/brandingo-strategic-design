import { PageHero } from '@/components/layout/PageHero';
import { Markdown } from '@/components/ui/Markdown';
import { Seo } from '@/components/ui/Seo';
import { useSite } from '@/context/SiteContext';
import { images } from '@/data/images';

// Template text — have it reviewed by legal counsel before going live.
const privacy = (company: string, email: string) => `
_Last updated: ${new Date().getFullYear()}_

${company} ("we", "us") respects your privacy. This policy explains what personal information we collect through this website, why we collect it and how we protect it.

## Information we collect

- **Contact and quote requests:** your name, email address, phone number, company name, the service you are interested in, budget range and message.
- **Job applications:** your name, contact details, experience, location, LinkedIn and portfolio links, cover letter and résumé.
- **Newsletter:** your email address.
- **Technical data:** IP address and browser information, used for security and to prevent abuse.

## How we use it

We use this information only to respond to your enquiry, evaluate job applications, send newsletters you have subscribed to, and keep the website secure. We do not sell your personal information.

## Storage and security

Data is stored on secured servers. Résumés are kept in private storage that is accessible only to authorised members of our hiring team. Access to our admin systems is protected by authentication and role-based permissions.

## Retention

We keep enquiries and applications only as long as needed for the purpose they were provided for, or as required by law. You can ask us to delete your data at any time.

## Your rights

You may request access to, correction of or deletion of your personal information, and you may unsubscribe from our newsletter at any time.${email ? ` To make a request, email **${email}**.` : ''}

## Changes

We may update this policy from time to time. The latest version will always be available on this page.
`;

const terms = (company: string, email: string) => `
_Last updated: ${new Date().getFullYear()}_

These terms govern your use of the ${company} website. By using the website you agree to them.

## Use of the website

You may browse the website and contact us for business purposes. You must not misuse the website, attempt to gain unauthorised access to our systems, or submit false, unlawful or harmful content through our forms.

## Content

All content on this website — including text, graphics and logos — belongs to ${company} or its licensors and may not be copied or reused without permission. Technology names and logos shown belong to their respective owners.

## Information on the website

We aim to keep information accurate and up to date, but it is provided for general information only and does not constitute a binding offer. Specific services, timelines and prices are agreed in a separate written contract.

## Third-party links

The website may link to external sites. We are not responsible for their content or privacy practices.

## Limitation of liability

To the extent permitted by law, ${company} is not liable for any loss arising from the use of this website.

## Contact

${email ? `Questions about these terms can be sent to **${email}**.` : 'Questions about these terms can be sent through our contact page.'}
`;

export default function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const { settings } = useSite();
  const name = settings.company.legalName;
  const email = settings.company.email ?? '';
  const title = kind === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions';
  return (
    <>
      <Seo title={title} description={`${title} for the ${name} website.`} />
      <PageHero title={title} breadcrumbs={[{ label: 'Home', to: '/' }, { label: title }]} image={images.typing} imageAlt="Hands typing on a laptop" />
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Markdown>{kind === 'privacy' ? privacy(name, email) : terms(name, email)}</Markdown>
        </div>
      </section>
    </>
  );
}
