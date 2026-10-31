import { useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { Card, ConfirmDialog, PageHeader, Pager, SearchBox, useToast } from '@/components/admin/AdminUI';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/Feedback';
import { useApi } from '@/hooks/useApi';
import { useDebounced } from '@/hooks/useDebounced';
import { ApiError, api, apiUrl, qs } from '@/services/api';
import type { Paginated } from '@/types';
import { formatDateTime } from '@/utils/format';

interface Subscriber {
  id: string;
  email: string;
  isActive: boolean;
  createdAt: string;
}

export default function Subscribers() {
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const q = useDebounced(search);
  const { data, loading, error, refetch } = useApi<Paginated<Subscriber>>(`/admin/subscribers${qs({ search: q, page })}`, { cache: false });
  const [target, setTarget] = useState<Subscriber | null>(null);
  const [busy, setBusy] = useState(false);

  async function remove() {
    if (!target) return;
    setBusy(true);
    try {
      await api.delete(`/admin/subscribers/${target.id}`);
      toast('success', 'Subscriber removed');
      setTarget(null);
      refetch();
    } catch (e) {
      toast('error', e instanceof ApiError ? e.message : 'Delete failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Newsletter subscribers"
        actions={<Button href={apiUrl('/api/admin/subscribers/export')} variant="secondary" size="sm" icon={<Download className="size-4" />}>Export CSV</Button>}
      />
      <Card>
        <div className="border-b border-line p-4">
          <SearchBox value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search email…" />
        </div>
        {error ? (
          <ErrorState className="m-4" message={error.message} onRetry={refetch} />
        ) : loading && !data ? (
          <div className="space-y-2 p-4">{Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-10" />)}</div>
        ) : !data?.items.length ? (
          <EmptyState className="m-4" title="No subscribers yet">Visitors can subscribe from the website footer.</EmptyState>
        ) : (
          <>
            <ul className="divide-y divide-line">
              {data.items.map((s) => (
                <li key={s.id} className="flex items-center gap-4 px-4 py-3 text-sm">
                  <span className="flex-1 truncate font-medium">{s.email}</span>
                  <span className="hidden text-muted sm:block">{formatDateTime(s.createdAt)}</span>
                  <button onClick={() => setTarget(s)} className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-red-50 hover:text-red-600" aria-label={`Remove ${s.email}`}>
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
            <Pager page={data.page} totalPages={data.totalPages} total={data.total} onChange={setPage} />
          </>
        )}
      </Card>
      <ConfirmDialog open={Boolean(target)} title="Remove subscriber?" message={`${target?.email} will no longer receive newsletters.`} confirmLabel="Remove" onConfirm={remove} onCancel={() => setTarget(null)} busy={busy} />
    </>
  );
}
