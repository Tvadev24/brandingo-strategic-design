import { useState, type FormEvent } from 'react';
import { Card, PageHeader, useToast } from '@/components/admin/AdminUI';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Feedback';
import { Input } from '@/components/ui/Field';
import { useAuth } from '@/context/AuthContext';
import { ApiError, api } from '@/services/api';

export default function Account() {
  const { user } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>();
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setErrors({});
    setFormError(undefined);
    if (form.newPassword !== form.confirm) return setErrors({ confirm: 'Passwords do not match' });
    setBusy(true);
    try {
      await api.post('/auth/change-password', { currentPassword: form.currentPassword, newPassword: form.newPassword });
      toast('success', 'Password updated');
      setForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      if (err instanceof ApiError) {
        setErrors(err.fieldErrors);
        setFormError(err.message);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="My account" description={`${user?.name} · ${user?.email}`} />
      <Card className="max-w-xl p-6">
        <h2 className="font-display text-lg font-bold">Change password</h2>
        <form onSubmit={submit} noValidate className="mt-6 space-y-5">
          {formError && <Alert tone="error">{formError}</Alert>}
          <Input label="Current password" type="password" autoComplete="current-password" required value={form.currentPassword} onChange={(e) => setForm((f) => ({ ...f, currentPassword: e.target.value }))} error={errors.currentPassword} />
          <Input label="New password" type="password" autoComplete="new-password" required value={form.newPassword} onChange={(e) => setForm((f) => ({ ...f, newPassword: e.target.value }))} error={errors.newPassword} hint="At least 10 characters with letters and numbers" />
          <Input label="Confirm new password" type="password" autoComplete="new-password" required value={form.confirm} onChange={(e) => setForm((f) => ({ ...f, confirm: e.target.value }))} error={errors.confirm} />
          <Button type="submit" loading={busy} icon={false}>Update password</Button>
        </form>
      </Card>
    </>
  );
}
