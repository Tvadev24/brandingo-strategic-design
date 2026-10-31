import { createContext, useContext, type ReactNode } from 'react';
import { useApi } from '@/hooks/useApi';
import type { ServiceCard, SiteSettings } from '@/types';

const DEFAULT_SETTINGS: SiteSettings = {
  company: {
    legalName: 'VORTEXX TECHNOLOGY',
    tagline: 'Innovating Today. Engineering Tomorrow.',
    email: null,
    careersEmail: null,
    phone: null,
    whatsapp: null,
    address: null,
    businessHours: null,
    mapQuery: null,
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
