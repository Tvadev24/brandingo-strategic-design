import { AnimatePresence, motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { BUDGETS } from '@/data/company';
import { ApiError, api } from '@/services/api';
import { cn } from '@/utils/cn';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Feedback';
import { Input, Select, Textarea } from '../ui/Field';

interface Values {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceInterest: string;
  budget: string;
  message: string;
}

function validate(v: Values) {
  const e: Record<string, string> = {};
  if (v.fullName.trim().length < 2) e.fullName = 'Enter your full name';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address';
  if (v.phone && !/^\+?[0-9\s()\-.]{7,20}$/.test(v.phone.trim())) e.phone = 'Enter a valid phone number';
  if (v.message.trim().length < 20) e.message = 'Please tell us a little more (at least 20 characters)';
  if (v.message.length > 5000) e.message = 'Please keep your message under 5,000 characters';
  return e;
}

export function ContactForm({ initialService = '', type = 'contact' }: { initialService?: string; type?: 'contact' | 'quote' }) {
  const { services } = useSite();
  const empty: Values = { fullName: '', email: '', phone: '', companyName: '', serviceInterest: initialService, budget: '', message: '' };
  const [values, setValues] = useState<Values>(empty);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formError, setFormError] = useState<string>();

  const serviceOptions = [...services.map((s) => s.title), 'Other / Not sure'];
  if (initialService && !serviceOptions.includes(initialService)) serviceOptions.unshift(initialService);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest);
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    setFormError(undefined);
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.querySelector<HTMLElement>('form [aria-invalid="true"]')?.focus();
      return;
    }
    setStatus('submitting');
    try {
      await api.post('/contact', { ...values, type, website: honeypot });
      setStatus('success');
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
        <motion.div key="ok" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center rounded-xl border border-mint/30 bg-mint/5 px-6 py-14 text-center" role="status">
          <CheckCircle2 className="size-12 text-mint" aria-hidden />
          <h3 className="mt-5 font-display text-2xl font-bold">Thank you, {values.fullName.split(' ')[0]}!</h3>
          <p className="mt-3 max-w-md text-muted">
            Your {type === 'quote' ? 'project request' : 'message'} has been received. We have sent a confirmation to <strong className="text-ink">{values.email}</strong> and will get back to you shortly.
          </p>
          <Button
            variant="secondary"
            icon={false}
            className="mt-8"
            onClick={() => {
              setValues(empty);
              setStatus('idle');
            }}
          >
            Send another message
          </Button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} noValidate className="space-y-6" exit={{ opacity: 0 }}>
          {formError && <Alert tone="error" title="We couldn’t send your message">{formError}</Alert>}
          <div className="grid gap-6 sm:grid-cols-2">
            <Input label="Full Name" required autoComplete="name" value={values.fullName} onChange={set('fullName')} error={errors.fullName} />
            <Input label="Email" required type="email" autoComplete="email" value={values.email} onChange={set('email')} error={errors.email} />
            <Input label="Phone" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} error={errors.phone} placeholder="+91 98765 43210" />
            <Input label="Company Name" autoComplete="organization" value={values.companyName} onChange={set('companyName')} error={errors.companyName} />
            <Select label="Service Interested In" value={values.serviceInterest} onChange={set('serviceInterest')} error={errors.serviceInterest} options={serviceOptions} placeholder="Select a service" />
            <Select label="Project Budget" value={values.budget} onChange={set('budget')} error={errors.budget} options={BUDGETS} placeholder="Select a range" />
          </div>
          <Textarea
            label="Message"
            required
            rows={6}
            value={values.message}
            onChange={set('message')}
            error={errors.message}
            placeholder="Tell us about your project, goals and timeline…"
            hint={<span className={cn(values.message.length > 4800 && 'text-red-600')}>{values.message.length}/5000</span>}
          />
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" aria-hidden />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-muted">We never share your details. See our Privacy Policy.</p>
            <Button type="submit" size="lg" loading={status === 'submitting'}>
              {type === 'quote' ? 'Request a Quote' : 'Send Message'}
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
