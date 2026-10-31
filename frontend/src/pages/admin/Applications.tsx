import { useState } from 'react';
import { Download, Eye, FileText, Trash2 } from 'lucide-react';
import { Card, ConfirmDialog, DetailRow, Drawer, FilterSelect, PageHeader, Pager, SearchBox, StatusBadge, useToast } from '@/components/admin/AdminUI';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/Feedback';
import { Select, Textarea } from '@/components/ui/Field';
import { useApi } from '@/hooks/useApi';
import { useDebounced } from '@/hooks/useDebounced';
import { ApiError, api, apiUrl, qs } from '@/services/api';
import type { Paginated } from '@/types';
import { formatBytes, formatDateTime, titleCase } from '@/utils/format';

const STATUSES = ['RECEIVED', 'REVIEWING', 'SHORTLISTED', 'INTERVIEW', 'OFFERED', 'HIRED', 'REJECTED'];

interface Application {
  id: string;
  jobId: string | null;
  positionTitle: string;
  fullName: string;
  email: string;
  phone: string;
  experience: string;
  currentLocation: string;
  linkedinUrl: string | null;
  portfolioUrl: string | null;
  coverLetter: string | null;
  resumeFileName: string;
  resumeMimeType: string;
  resumeSize: number;
  status: string;
  notes: string | null;
  createdAt: string;
}

export default function Applications() {
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [jobId, setJobId] = useState('');
  const [page, setPage] = useState(1);
  const q = useDebounced(search);
  const { data, loading, error, refetch } = useApi<Paginated<Application>>(`/admin/applications${qs({ search: q, status, jobId, page })}`, { cache: false });
  const jobs = useApi<Paginated<{ id: string; title: string }>>('/admin/jobs?pageSize=100');

  const [selected, setSelected] = useState<Application | null>(null);
  const [edit, setEdit] = useState({ status: '', notes: '' });
  const [saving, setSaving] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const open = (a: Application) => {
    setSelected(a);
    setEdit({ status: a.status, notes: a.notes ?? '' });
  };

  async function save() {
    if (!selected) return;
    setSaving(true);
    try {
      await api.patch(`/admin/applications/${selected.id}`, edit);
      toast('success', 'Application updated');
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
      await api.delete(`/admin/applications/${selected.id}`);
      toast('success', 'Application and résumé deleted');
      setConfirm(false);
      setSelected(null);
      refetch();
    } catch (e) {
      toast('error', e instanceof ApiError ? e.message : 'Delete failed');
    } finally {
      setSaving(false);
    }
  }

  const resumeUrl = (id: string, inline = false) => apiUrl(`/api/admin/applications/${id}/resume${inline ? '?inline=1' : ''}`);

  return (
    <>
      <PageHeader title="Career applications" description="Review candidates, update their status and download résumés." />
      <Card>
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:flex-wrap">
          <SearchBox value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search name, email, position…" />
          <FilterSelect label="Status" value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={STATUSES.map((s) => ({ value: s, label: titleCase(s) }))} />
          <FilterSelect
            label="Position"
            value={jobId}
            onChange={(v) => { setJobId(v); setPage(1); }}
            options={[{ value: 'general', label: 'General applications' }, ...(jobs.data?.items ?? []).map((j) => ({ value: j.id, label: j.title }))]}
          />
        </div>
        {error ? (
          <ErrorState className="m-4" message={error.message} onRetry={refetch} />
        ) : loading && !data ? (
          <div className="space-y-2 p-4">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : !data?.items.length ? (
          <EmptyState className="m-4" title="No applications found">Applications submitted on the careers page will appear here.</EmptyState>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface text-xs text-muted uppercase">
                  <tr>
                    <th className="px-4 py-3 font-medium">Candidate</th>
                    <th className="px-4 py-3 font-medium">Position</th>
                    <th className="px-4 py-3 font-medium">Experience</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Applied</th>
                    <th className="px-4 py-3 font-medium"><span className="sr-only">Résumé</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {data.items.map((a) => (
                    <tr key={a.id} onClick={() => open(a)} className="cursor-pointer hover:bg-surface/70">
                      <td className="px-4 py-3">
                        <button className="text-left font-medium text-ink hover:text-primary" onClick={(e) => { e.stopPropagation(); open(a); }}>{a.fullName}</button>
                        <p className="text-xs text-muted">{a.email}</p>
                      </td>
                      <td className="px-4 py-3">{a.positionTitle}</td>
                      <td className="px-4 py-3 text-muted">{a.experience}</td>
                      <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                      <td className="px-4 py-3 whitespace-nowrap text-muted">{formatDateTime(a.createdAt)}</td>
                      <td className="px-4 py-3">
                        <a href={resumeUrl(a.id)} onClick={(e) => e.stopPropagation()} className="inline-flex size-8 items-center justify-center rounded-md border border-line text-ink/70 hover:text-primary" aria-label={`Download résumé of ${a.fullName}`}>
                          <Download className="size-4" />
                        </a>
                      </td>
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
        wide
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? selected.fullName : ''}
        footer={
          <>
            <Button variant="ghost" size="sm" icon={<Trash2 className="size-4" />} onClick={() => setConfirm(true)} className="mr-auto text-red-600">Delete</Button>
            <Button variant="secondary" size="sm" icon={false} onClick={() => setSelected(null)}>Cancel</Button>
            <Button size="sm" icon={false} loading={saving} onClick={save}>Save changes</Button>
          </>
        }
      >
        {selected && (
          <>
            <div className="mb-6 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-surface p-4">
              <FileText className="size-6 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{selected.resumeFileName}</p>
                <p className="text-xs text-muted">{formatBytes(selected.resumeSize)}</p>
              </div>
              {selected.resumeMimeType === 'application/pdf' && (
                <Button href={resumeUrl(selected.id, true)} variant="secondary" size="sm" icon={<Eye className="size-4" />}>View</Button>
              )}
              <Button href={resumeUrl(selected.id)} size="sm" icon={<Download className="size-4" />}>Download</Button>
            </div>
            <dl>
              <DetailRow label="Position">{selected.positionTitle}</DetailRow>
              <DetailRow label="Email"><a className="text-primary hover:underline" href={`mailto:${selected.email}`}>{selected.email}</a></DetailRow>
              <DetailRow label="Phone"><a className="text-primary hover:underline" href={`tel:${selected.phone}`}>{selected.phone}</a></DetailRow>
              <DetailRow label="Experience">{selected.experience}</DetailRow>
              <DetailRow label="Location">{selected.currentLocation}</DetailRow>
              <DetailRow label="LinkedIn">{selected.linkedinUrl && <a className="text-primary hover:underline" href={selected.linkedinUrl} target="_blank" rel="noopener noreferrer">{selected.linkedinUrl}</a>}</DetailRow>
              <DetailRow label="Portfolio">{selected.portfolioUrl && <a className="text-primary hover:underline" href={selected.portfolioUrl} target="_blank" rel="noopener noreferrer">{selected.portfolioUrl}</a>}</DetailRow>
              <DetailRow label="Applied">{formatDateTime(selected.createdAt)}</DetailRow>
              <DetailRow label="Cover letter">{selected.coverLetter}</DetailRow>
            </dl>
            <div className="mt-6 space-y-5">
              <Select label="Status" value={edit.status} onChange={(e) => setEdit((s) => ({ ...s, status: e.target.value }))} options={STATUSES.map((s) => ({ value: s, label: titleCase(s) }))} />
              <Textarea label="Internal notes" rows={4} value={edit.notes} onChange={(e) => setEdit((s) => ({ ...s, notes: e.target.value }))} hint="Interview feedback, next steps — visible to admins only." />
            </div>
          </>
        )}
      </Drawer>
      <ConfirmDialog open={confirm} title="Delete this application?" message="The application and the uploaded résumé will be permanently deleted." onConfirm={remove} onCancel={() => setConfirm(false)} busy={saving} />
    </>
  );
}
