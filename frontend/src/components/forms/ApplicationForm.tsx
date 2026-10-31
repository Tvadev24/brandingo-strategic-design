import { AnimatePresence, motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_OPTIONS } from '@/data/company';
import { ApiError, api } from '@/services/api';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Feedback';
import { FileInput, Input, Select, Textarea } from '../ui/Field';

const MAX_MB = 5;

interface Values {
  fullName: string;
  email: string;
  phone: string;
  positionTitle: string;
  experience: string;
  currentLocation: string;
  linkedinUrl: string;
  portfolioUrl: string;
  coverLetter: string;
}

const isUrl = (v: string) => /^https?:\/\/[^\s.]+\.[^\s]+$/i.test(v);

function validate(v: Values, resume: File | null) {
  const e: Record<string, string> = {};
  if (v.fullName.trim().length < 2) e.fullName = 'Enter your full name';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address';
  if (!/^\+?[0-9\s()\-.]{7,20}$/.test(v.phone.trim())) e.phone = 'Enter a valid phone number';
  if (!v.positionTitle.trim()) e.positionTitle = 'Position is required';
  if (!v.experience) e.experience = 'Select your experience';
  if (!v.currentLocation.trim()) e.currentLocation = 'Current location is required';
  if (v.linkedinUrl && (!isUrl(v.linkedinUrl) || !/linkedin\.com\//i.test(v.linkedinUrl))) e.linkedinUrl = 'Enter a LinkedIn profile URL';
  if (v.portfolioUrl && !isUrl(v.portfolioUrl)) e.portfolioUrl = 'Enter a full URL starting with https://';
  if (v.coverLetter.length > 5000) e.coverLetter = 'Keep your cover letter under 5,000 characters';
  if (!resume) e.resume = 'Please attach your résumé';
  return e;
}

export function ApplicationForm({ jobSlug, positionTitle, onSuccess }: { jobSlug?: string; positionTitle?: string; onSuccess?: () => void }) {
  const [values, setValues] = useState<Values>({
    fullName: '',
    email: '',
    phone: '',
    positionTitle: positionTitle ?? '',
    experience: '',
    currentLocation: '',
    linkedinUrl: '',
    portfolioUrl: '',
    coverLetter: '',
  });
  const [resume, setResume] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formError, setFormError] = useState<string>();

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest);
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    setFormError(undefined);
    const errs = validate(values, resume);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    const fd = new FormData();
    Object.entries(values).forEach(([k, v]) => fd.append(k, v.trim()));
    if (jobSlug) fd.append('jobSlug', jobSlug);
    fd.append('website', honeypot);
    fd.append('resume', resume!);

    setStatus('submitting');
    try {
      await api.post('/applications', fd);
      setStatus('success');
      onSuccess?.();
    } catch (err) {
      setStatus('idle');
      if (err instanceof ApiError) {
        setErrors(err.fieldErrors);
        setFormError(err.message);
      } else setFormError('Something went wrong. Please try again.');
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === 'success' ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-mint/30 bg-mint/5 p-10 text-center" role="status">
          <CheckCircle2 className="mx-auto size-12 text-mint" aria-hidden />
          <h3 className="mt-5 font-display text-2xl font-bold">Application submitted</h3>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Thank you, {values.fullName.split(' ')[0]}. We have received your application for <strong className="text-ink">{values.positionTitle}</strong> and sent a confirmation to {values.email}.
          </p>
          <Button to="/careers" variant="secondary" className="mt-8">
            Back to careers
          </Button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} noValidate className="space-y-6" exit={{ opacity: 0 }}>
          {formError && <Alert tone="error" title="We couldn’t submit your application">{formError}</Alert>}
          <div className="grid gap-6 sm:grid-cols-2">
            <Input label="Full Name" required autoComplete="name" value={values.fullName} onChange={set('fullName')} error={errors.fullName} />
            <Input label="Email Address" required type="email" autoComplete="email" value={values.email} onChange={set('email')} error={errors.email} />
            <Input label="Phone Number" required type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} error={errors.phone} placeholder="+91 98765 43210" />
            <Input label="Position Applied For" required value={values.positionTitle} onChange={set('positionTitle')} error={errors.positionTitle} readOnly={Boolean(jobSlug)} className={jobSlug ? 'bg-surface' : undefined} />
            <Select label="Experience" required value={values.experience} onChange={set('experience')} error={errors.experience} options={EXPERIENCE_OPTIONS} placeholder="Select experience" />
            <Input label="Current Location" required autoComplete="address-level2" value={values.currentLocation} onChange={set('currentLocation')} error={errors.currentLocation} placeholder="City, Country" />
            <Input label="LinkedIn Profile" type="url" value={values.linkedinUrl} onChange={set('linkedinUrl')} error={errors.linkedinUrl} placeholder="https://linkedin.com/in/…" />
            <Input label="Portfolio URL" type="url" value={values.portfolioUrl} onChange={set('portfolioUrl')} error={errors.portfolioUrl} placeholder="https://" />
          </div>
          <Textarea label="Cover Letter" value={values.coverLetter} onChange={set('coverLetter')} error={errors.coverLetter} rows={6} hint={`${values.coverLetter.length}/5000 — tell us why this role interests you.`} />
          <FileInput
            label="Resume / CV"
            required
            accept=".pdf,.doc,.docx"
            maxMb={MAX_MB}
            file={resume}
            onChange={(f) => {
              setResume(f);
              if (errors.resume) setErrors(({ resume: _r, ...rest }) => rest);
            }}
            error={errors.resume}
          />
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" aria-hidden />
          <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-muted">By applying you agree to our handling of your data as described in the Privacy Policy.</p>
            <Button type="submit" loading={status === 'submitting'} size="lg">
              Submit Application
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
