import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Card, ConfirmDialog, Drawer, PageHeader, StatusBadge, useToast } from '@/components/admin/AdminUI';
import { Button } from '@/components/ui/Button';
import { Alert, ErrorState, Skeleton } from '@/components/ui/Feedback';
import { Input, Select } from '@/components/ui/Field';
import { useAuth } from '@/context/AuthContext';
import { useApi } from '@/hooks/useApi';
import { ApiError, api } from '@/services/api';
import type { Role } from '@/types';
import { formatDateTime } from '@/utils/format';

interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  lastLoginAt: string | null;
}

const ROLE_OPTIONS = [
  { value: 'SUPER_ADMIN', label: 'Super admin — full access incl. users' },
  { value: 'ADMIN', label: 'Admin — everything except users' },
  { value: 'EDITOR', label: 'Editor — website content' },
  { value: 'HR', label: 'HR — jobs & applications' },
];

export default function Users() {
  const toast = useToast();
  const { user: me } = useAuth();
  const { data, loading, error, refetch } = useApi<User[]>('/admin/users', { cache: false });
  const [editing, setEditing] = useState<User | 'new' | null>(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'EDITOR' as Role, password: '', isActive: true });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState<User | null>(null);

  const open = (u: User | 'new') => {
    setErrors({});
    setFormError(undefined);
    setForm(u === 'new' ? { name: '', email: '', role: 'EDITOR', password: '', isActive: true } : { name: u.name, email: u.email, role: u.role, password: '', isActive: u.isActive });
    setEditing(u);
  };

  async function save() {
    setBusy(true);
    setErrors({});
    setFormError(undefined);
    try {
      if (editing === 'new') await api.post('/admin/users', form);
      else if (editing) await api.put(`/admin/users/${editing.id}`, form);
      toast('success', 'User saved');
      setEditing(null);
      refetch();
    } catch (e) {
      if (e instanceof ApiError) {
        setErrors(e.fieldErrors);
        setFormError(e.message);
      }
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!deleting) return;
    setBusy(true);
    try {
      await api.delete(`/admin/users/${deleting.id}`);
      toast('success', 'User deleted');
      setDeleting(null);
      refetch();
    } catch (e) {
      toast('error', e instanceof ApiError ? e.message : 'Delete failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Admin users" description="Manage who can access the dashboard and what they can do." actions={<Button size="sm" icon={<Plus className="size-4" />} onClick={() => open('new')}>Add user</Button>} />
      <Card>
        {error ? (
          <ErrorState className="m-4" message={error.message} onRetry={refetch} />
        ) : loading && !data ? (
          <div className="space-y-2 p-4">{Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-xs text-muted uppercase">
                <tr>
                  <th className="px-4 py-3 font-medium">User</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Last sign-in</th>
                  <th className="px-4 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data?.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium">{u.name}{u.id === me?.id && <span className="ml-2 text-xs text-muted">(you)</span>}</p>
                      <p className="text-xs text-muted">{u.email}</p>
                    </td>
                    <td className="px-4 py-3">{u.role.replace('_', ' ')}</td>
                    <td className="px-4 py-3"><StatusBadge status={u.isActive ? 'PUBLISHED' : 'CLOSED'} /></td>
                    <td className="px-4 py-3 text-muted">{u.lastLoginAt ? formatDateTime(u.lastLoginAt) : 'Never'}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => open(u)} className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-ink/5 hover:text-primary" aria-label={`Edit ${u.name}`}><Pencil className="size-4" /></button>
                        {u.id !== me?.id && (
                          <button onClick={() => setDeleting(u)} className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-red-50 hover:text-red-600" aria-label={`Delete ${u.name}`}><Trash2 className="size-4" /></button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Drawer
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={editing === 'new' ? 'Add admin user' : 'Edit admin user'}
        footer={
          <>
            <Button variant="secondary" size="sm" icon={false} onClick={() => setEditing(null)}>Cancel</Button>
            <Button size="sm" icon={false} loading={busy} onClick={save}>Save</Button>
          </>
        }
      >
        <div className="space-y-5">
          {formError && <Alert tone="error">{formError}</Alert>}
          <Input label="Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} error={errors.name} />
          <Input label="Email" required type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} error={errors.email} />
          <Select label="Role" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as Role }))} options={ROLE_OPTIONS} error={errors.role} />
          <Input
            label={editing === 'new' ? 'Password' : 'New password'}
            required={editing === 'new'}
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            error={errors.password}
            hint={editing === 'new' ? 'At least 10 characters with letters and numbers' : 'Leave empty to keep the current password'}
          />
          <label className="flex items-center gap-3 rounded-lg border border-line px-4 py-3">
            <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} className="size-4 accent-[#004563]" />
            <span className="text-sm font-medium">Account active</span>
          </label>
        </div>
      </Drawer>
      <ConfirmDialog open={Boolean(deleting)} title="Delete this user?" message={`${deleting?.email} will lose access immediately.`} onConfirm={remove} onCancel={() => setDeleting(null)} busy={busy} />
    </>
  );
}
