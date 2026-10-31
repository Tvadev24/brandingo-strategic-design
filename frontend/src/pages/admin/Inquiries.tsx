import { useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { Card, ConfirmDialog, DetailRow, Drawer, FilterSelect, PageHeader, Pager, SearchBox, StatusBadge, useToast } from '@/components/admin/AdminUI';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/Feedback';
import { Select, Textarea } from '@/components/ui/Field';
import { useApi } from '@/hooks/useApi';
import { useDebounced } from '@/hooks/useDebounced';
import { ApiError, api, apiUrl, qs } from '@/services/api';
import type { Paginated } from '@/types';
import { formatDateTime, titleCase } from '@/utils/format';

const STATUSES = ['NEW', 'IN_PROGRESS', 'RESPONDED', 'CLOSED', 'SPAM'];

interface Inquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  companyName: string | null;
  serviceInterest: string | null;
  budget: string | null;
  message: string;
  type: string;
  status: string;
  notes: string | null;
  ipAddress: string | null;
  createdAt: string;
}

export default function Inquiries() {
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const q = useDebounced(search);
  const query = qs({ search: q, status, type, page });
  const { data, loading, error, refetch } = useApi<Paginated<Inquiry>>(`/admin/inquiries${query}`, { cache: false });

  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [edit, setEdit] = useState({ status: '', notes: '' });
  const [saving, setSaving] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const open = (i: Inquiry) => {
    setSelected(i);
    setEdit({ status: i.status, notes: i.notes ?? '' });
  };

  async function save() {
    if (!selected) return;
    setSaving(true);
    try {
      await api.patch(`/admin/inquiries/${selected.id}`, edit);
      toast('success', 'Inquiry updated');
      setSelected(null);
      refetch();
    } catch (e) {
      toast('error', e instanceof ApiError ? e.message : 'Update failed');
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!selected) return;
    setSaving(true);
    try {
      await api.delete(`/admin/inquiries/${selected.id}`);
      toast('success', 'Inquiry deleted');
      setConfirm(false);
      setSelected(null);
      refetch();
    } catch (e) {
      toast('error', e instanceof ApiError ? e.message : 'Delete failed');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Contact inquiries"
        description="Messages and quote requests submitted through the website."
        actions={
          <Button href={apiUrl(`/api/admin/inquiries/export${qs({ search: q, status, type })}`)} variant="secondary" size="sm" icon={<Download className="size-4" />}>
            Export CSV
          </Button>
        }
      />
      <Card>
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:flex-wrap">
          <SearchBox value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search name, email, company…" />
          <FilterSelect label="Status" value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={STATUSES.map((s) => ({ value: s, label: titleCase(s) }))} />
          <FilterSelect label="Type" value={type} onChange={(v) => { setType(v); setPage(1); }} options={[{ value: 'contact', label: 'Contact' }, { value: 'quote', label: 'Quote' }]} />
        </div>
        {error ? (
          <ErrorState className="m-4" message={error.message} onRetry={refetch} />
        ) : loading && !data ? (
          <div className="space-y-2 p-4">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : !data?.items.length ? (
          <EmptyState className="m-4" title="No inquiries found">New messages from the contact form will appear here.</EmptyState>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface text-xs text-muted uppercase">
                  <tr>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Service</th>
                    <th className="px-4 py-3 font-medium">Budget</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {data.items.map((i) => (
                    <tr key={i.id} onClick={() => open(i)} className="cursor-pointer hover:bg-surface/70">
                      <td className="px-4 py-3">
                        <button className="text-left font-medium text-ink hover:text-primary" onClick={(e) => { e.stopPropagation(); open(i); }}>
                          {i.fullName}
                        </button>
                        <p className="text-xs text-muted">{i.email}</p>
                      </td>
                      <td className="px-4 py-3">
                        {i.serviceInterest ?? '—'}
                        {i.type === 'quote' && <span className="ml-2 rounded bg-electric/10 px-1.5 py-0.5 text-[11px] font-semibold text-electric">Quote</span>}
                      </td>
                      <td className="px-4 py-3 text-muted">{i.budget ?? '—'}</td>
                      <td className="px-4 py-3"><StatusBadge status={i.status} /></td>
                      <td className="px-4 py-3 whitespace-nowrap text-muted">{formatDateTime(i.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pager page={data.page} totalPages={data.totalPages} total={data.total} onChange={setPage} />
          </>
        )}
      </Card>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Inquiry from ${selected.fullName}` : ''}
        footer={
          <>
            <Button variant="ghost" size="sm" icon={<Trash2 className="size-4" />} onClick={() => setConfirm(true)} className="mr-auto text-red-600">
              Delete
            </Button>
            <Button variant="secondary" size="sm" icon={false} onClick={() => setSelected(null)}>Cancel</Button>
            <Button size="sm" icon={false} loading={saving} onClick={save}>Save changes</Button>
          </>
        }
      >
        {selected && (
          <>
            <dl>
              <DetailRow label="Type">{titleCase(selected.type)}</DetailRow>
              <DetailRow label="Email"><a className="text-primary hover:underline" href={`mailto:${selected.email}`}>{selected.email}</a></DetailRow>
              <DetailRow label="Phone">{selected.phone && <a className="text-primary hover:underline" href={`tel:${selected.phone}`}>{selected.phone}</a>}</DetailRow>
              <DetailRow label="Company">{selected.companyName}</DetailRow>
              <DetailRow label="Service">{selected.serviceInterest}</DetailRow>
              <DetailRow label="Budget">{selected.budget}</DetailRow>
              <DetailRow label="Received">{formatDateTime(selected.createdAt)}</DetailRow>
              <DetailRow label="Message">{selected.message}</DetailRow>
              <DetailRow label="IP address">{selected.ipAddress}</DetailRow>
            </dl>
            <div className="mt-6 space-y-5">
              <Select label="Status" value={edit.status} onChange={(e) => setEdit((s) => ({ ...s, status: e.target.value }))} options={STATUSES.map((s) => ({ value: s, label: titleCase(s) }))} />
              <Textarea label="Internal notes" rows={4} value={edit.notes} onChange={(e) => setEdit((s) => ({ ...s, notes: e.target.value }))} hint="Visible to admins only." />
            </div>
          </>
        )}
      </Drawer>
      <ConfirmDialog open={confirm} title="Delete this inquiry?" message="This permanently removes the inquiry. This cannot be undone." onConfirm={remove} onCancel={() => setConfirm(false)} busy={saving} />
    </>
  );
}
