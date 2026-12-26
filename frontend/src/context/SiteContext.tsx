import { createContext, useContext, type ReactNode } from 'react';
import { useApi } from '@/hooks/useApi';
import type { ServiceCard, SiteSettings } from '@/types';

const DEFAULT_SETTINGS: SiteSettings = {
  company: {
    legalName: 'Brandingo Strategic Design',
    tagline: 'Innovating Today. Engineering Tomorrow.',
    email: 'inquiry@brandingostrategicdesign.com',
    careersEmail: null,
    phone: '+91 99799 92804',
    whatsapp: null,
    address: '612, Emporis By Poddar Realty Group,\nbeside Decathlon Road, Motera,\nAhmedabad, Gujarat 380005',
    businessHours: null,
    mapQuery: 'BRANDINGO STRATEGIC DESIGN, 612, Emporis By Poddar Realty Group, beside Decathlon Road, Motera, Ahmedabad, Gujarat 380005',
    mapUrl: 'https://maps.app.goo.gl/tiUj12eWUDrgbPGX8',
    foundedYear: null,
  },
  socials: { linkedin: null, instagram: null, facebook: null, x: null, github: null, youtube: null },
  highlights: [],
  about: { intro: null, story: null, mission: null, vision: null },
};

interface SiteContextValue {
  settings: SiteSettings;
  services: ServiceCard[];
  servicesLoading: boolean;
  servicesError: boolean;
  retryServices: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

/** Loads site-wide settings and the service list once for navigation, footer and forms. */
export function SiteProvider({ children }: { children: ReactNode }) {
  const settings = useApi<SiteSettings>('/settings');
  const services = useApi<ServiceCard[]>('/services');
  return (
    <SiteContext.Provider
      value={{
        settings: settings.data ?? DEFAULT_SETTINGS,
        services: services.data ?? [],
        servicesLoading: services.loading,
        servicesError: Boolean(services.error),
        retryServices: services.refetch,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
