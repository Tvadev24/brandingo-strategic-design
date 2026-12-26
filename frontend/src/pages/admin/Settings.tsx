import { useEffect, useState, type ReactNode } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Card, PageHeader, useToast } from '@/components/admin/AdminUI';
import { Button } from '@/components/ui/Button';
import { Alert, ErrorState, Spinner } from '@/components/ui/Feedback';
import { Input, Textarea } from '@/components/ui/Field';
import { invalidateApi, useApi } from '@/hooks/useApi';
import { ApiError, api } from '@/services/api';
import type { SiteSettings } from '@/types';

type Key = keyof SiteSettings;

function Section({ title, description, children, onSave, saving, error }: { title: string; description: string; children: ReactNode; onSave: () => void; saving: boolean; error?: string }) {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="font-display text-lg font-bold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      {error && <Alert tone="error" className="mb-5">{error}</Alert>}
      {children}
      <div className="mt-6 flex justify-end border-t border-line pt-5">
        <Button size="sm" icon={false} loading={saving} onClick={onSave}>
          Save
        </Button>
      </div>
    </Card>
  );
}

export default function SettingsPage() {
  const toast = useToast();
  const { data, loading, error, refetch } = useApi<SiteSettings>('/admin/settings', { cache: false });
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState<Key | null>(null);
  const [errors, setErrors] = useState<Partial<Record<Key, { message: string; fields: Record<string, string> }>>>({});

  useEffect(() => {
    if (data) setForm(structuredClone(data));
  }, [data]);

  if (error) return <ErrorState message={error.message} onRetry={refetch} />;
  if (loading || !form) return <Spinner className="min-h-[50vh]" />;

  async function save(key: Key) {
    setSaving(key);
    setErrors((e) => ({ ...e, [key]: undefined }));
    try {
      await api.put(`/admin/settings/${key}`, form![key] as unknown as Record<string, unknown>);
      invalidateApi('/settings');
      toast('success', 'Settings saved — changes are live on the website');
    } catch (e) {
      if (e instanceof ApiError) setErrors((s) => ({ ...s, [key]: { message: e.message, fields: e.fieldErrors } }));
      else toast('error', 'Save failed');
    } finally {
      setSaving(null);
    }
  }

  const setCompany = (k: keyof SiteSettings['company']) => (e: { target: { value: string } }) =>
    setForm((f) => f && { ...f, company: { ...f.company, [k]: e.target.value } });
  const setSocial = (k: keyof SiteSettings['socials']) => (e: { target: { value: string } }) =>
    setForm((f) => f && { ...f, socials: { ...f.socials, [k]: e.target.value } });
  const setAbout = (k: keyof SiteSettings['about']) => (e: { target: { value: string } }) =>
    setForm((f) => f && { ...f, about: { ...f.about, [k]: e.target.value } });
  const ce = errors.company?.fields ?? {};
  const se = errors.socials?.fields ?? {};

  return (
    <>
      <PageHeader title="Website content" description="Company details, social profiles, highlights and About page text. Empty fields are hidden on the website." />
      <div className="space-y-6">
        <Section title="Company & contact details" description="Shown in the footer, Contact page and emails." onSave={() => save('company')} saving={saving === 'company'} error={errors.company?.message}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input label="Company name" required value={form.company.legalName ?? ''} onChange={setCompany('legalName')} error={ce.legalName} />
            <Input label="Tagline" value={form.company.tagline ?? ''} onChange={setCompany('tagline')} error={ce.tagline} />
            <Input label="General email" type="email" value={form.company.email ?? ''} onChange={setCompany('email')} error={ce.email} hint="Also receives inquiry notifications unless ADMIN_NOTIFY_EMAIL is set" />
            <Input label="Careers email" type="email" value={form.company.careersEmail ?? ''} onChange={setCompany('careersEmail')} error={ce.careersEmail} hint="Receives application notifications" />
            <Input label="Phone" value={form.company.phone ?? ''} onChange={setCompany('phone')} error={ce.phone} />
            <Input label="WhatsApp number" value={form.company.whatsapp ?? ''} onChange={setCompany('whatsapp')} error={ce.whatsapp} hint="With country code, e.g. +91…" />
            <Input label="Business hours" value={form.company.businessHours ?? ''} onChange={setCompany('businessHours')} error={ce.businessHours} placeholder="Mon – Fri, 10:00 – 19:00 IST" />
            <Input label="Founded year" type="number" value={form.company.foundedYear ?? ''} onChange={setCompany('foundedYear')} error={ce.foundedYear} />
            <Textarea label="Office address" rows={3} wrapperClassName="sm:col-span-2" value={form.company.address ?? ''} onChange={setCompany('address')} error={ce.address} />
            <Input label="Google Maps search" wrapperClassName="sm:col-span-2" value={form.company.mapQuery ?? ''} onChange={setCompany('mapQuery')} error={ce.mapQuery} hint="Place name or address used for the embedded map. Defaults to the office address." />
            <Input label="Google Maps link" type="url" wrapperClassName="sm:col-span-2" value={form.company.mapUrl ?? ''} onChange={setCompany('mapUrl')} error={ce.mapUrl} hint="Opened by the “Get directions” button. Falls back to a search for the map query." />
          </div>
        </Section>

        <Section title="Social media" description="Only filled profiles are displayed." onSave={() => save('socials')} saving={saving === 'socials'} error={errors.socials?.message}>
          <div className="grid gap-5 sm:grid-cols-2">
            {(['linkedin', 'instagram', 'facebook', 'x', 'github', 'youtube'] as const).map((k) => (
              <Input key={k} label={k === 'x' ? 'X (Twitter)' : k[0]!.toUpperCase() + k.slice(1)} type="url" placeholder="https://" value={form.socials[k] ?? ''} onChange={setSocial(k)} error={se[k]} />
            ))}
          </div>
        </Section>

        <Section
          title="Company highlights"
          description="Verified figures shown as animated counters on the home page (e.g. years of experience, projects delivered). Leave empty to show capability figures instead. Only enter numbers you can substantiate."
          onSave={() => save('highlights')}
          saving={saving === 'highlights'}
          error={errors.highlights?.message}
        >
          <div className="space-y-3">
            {form.highlights.map((h, i) => (
              <div key={i} className="grid gap-3 rounded-lg border border-line p-3 sm:grid-cols-[120px_80px_1fr_auto] sm:items-end">
                <Input label="Value" type="number" value={h.value} onChange={(e) => setForm((f) => f && { ...f, highlights: f.highlights.map((x, j) => (j === i ? { ...x, value: Number(e.target.value) } : x)) })} />
                <Input label="Suffix" maxLength={4} placeholder="+ or %" value={h.suffix} onChange={(e) => setForm((f) => f && { ...f, highlights: f.highlights.map((x, j) => (j === i ? { ...x, suffix: e.target.value } : x)) })} />
                <Input label="Label" value={h.label} onChange={(e) => setForm((f) => f && { ...f, highlights: f.highlights.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)) })} />
                <button type="button" onClick={() => setForm((f) => f && { ...f, highlights: f.highlights.filter((_, j) => j !== i) })} className="flex size-12 items-center justify-center rounded-md text-muted hover:bg-red-50 hover:text-red-600" aria-label="Remove highlight">
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
            {form.highlights.length < 6 && (
              <button type="button" onClick={() => setForm((f) => f && { ...f, highlights: [...f.highlights, { value: 0, suffix: '+', label: '' }] })} className="inline-flex h-9 items-center gap-2 rounded-md border border-dashed border-ink/25 px-3 text-sm font-medium text-ink/70 hover:border-primary hover:text-primary">
                <Plus className="size-4" /> Add highlight
              </button>
            )}
          </div>
        </Section>

        <Section title="About text" description="Overrides the default About copy. Leave empty to keep the default text." onSave={() => save('about')} saving={saving === 'about'} error={errors.about?.message}>
          <div className="space-y-5">
            <Textarea label="Company introduction" rows={3} value={form.about.intro ?? ''} onChange={setAbout('intro')} />
            <Textarea label="Our story" rows={8} value={form.about.story ?? ''} onChange={setAbout('story')} hint="Separate paragraphs with a blank line." />
            <div className="grid gap-5 sm:grid-cols-2">
              <Textarea label="Mission" rows={3} value={form.about.mission ?? ''} onChange={setAbout('mission')} />
              <Textarea label="Vision" rows={3} value={form.about.vision ?? ''} onChange={setAbout('vision')} />
            </div>
          </div>
        </Section>
      </div>
    </>
  );
}
