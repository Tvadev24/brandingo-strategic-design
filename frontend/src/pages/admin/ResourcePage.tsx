import { useState } from 'react';
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import { Card, ConfirmDialog, Drawer, FilterSelect, PageHeader, Pager, SearchBox, StatusBadge, useToast } from '@/components/admin/AdminUI';
import { ResourceField, emptyValues, toPayload } from '@/components/admin/FormFields';
import { Button } from '@/components/ui/Button';
import { Alert, EmptyState, ErrorState, Skeleton } from '@/components/ui/Feedback';
import { invalidateApi, useApi } from '@/hooks/useApi';
import { useDebounced } from '@/hooks/useDebounced';
import { ApiError, api, apiUrl, qs } from '@/services/api';
import type { Paginated } from '@/types';
import { cn } from '@/utils/cn';
import { formatDate } from '@/utils/format';
import type { ResourceConfig } from './resources';

type Row = Record<string, unknown> & { id: string };

/** Generic list + create/edit drawer for any content resource defined in resources.ts. */
export default function ResourcePage({ config }: { config: ResourceConfig }) {
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const q = useDebounced(search);
  const { data, loading, error, refetch } = useApi<Paginated<Row>>(`/admin/${config.key}${qs({ search: q, page, ...filters })}`, { cache: false });

  const [editing, setEditing] = useState<Row | 'new' | null>(null);
  const [values, setValues] = useState<Record<string, unknown>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>();
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<Row | null>(null);

  const startCreate = () => {
    setValues(emptyValues(config.fields));
    setErrors({});
    setFormError(undefined);
    setEditing('new');
  };
  const startEdit = (row: Row) => {
    setValues({ ...emptyValues(config.fields), ...row });
    setErrors({});
    setFormError(undefined);
    setEditing(row);
  };

  async function save() {
    setSaving(true);
    setFormError(undefined);
    setErrors({});
    const payload = toPayload(config.fields, values);
    try {
      if (editing === 'new') await api.post(`/admin/${config.key}`, payload);
      else if (editing) await api.put(`/admin/${config.key}/${editing.id}`, payload);
      toast('success', `${config.singular[0]!.toUpperCase()}${config.singular.slice(1)} saved`);
      setEditing(null);
      invalidateApi(`/${config.key}`);
      refetch();
    } catch (e) {
      if (e instanceof ApiError) {
        // map nested errors like "features.0.title" to their top-level field
        const mapped: Record<string, string> = {};
        for (const [k, v] of Object.entries(e.fieldErrors)) mapped[k.split('.')[0]!] ??= v;
        setErrors(mapped);
        setFormError(e.message);
      } else setFormError('Save failed');
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!deleting) return;
    setSaving(true);
    try {
      await api.delete(`/admin/${config.key}/${deleting.id}`);
      toast('success', 'Deleted');
      setDeleting(null);
      refetch();
    } catch (e) {
      toast('error', e instanceof ApiError ? e.message : 'Delete failed');
    } finally {
      setSaving(false);
    }
  }

  const cell = (row: Row, col: ResourceConfig['columns'][number]) => {
    const v = row[col.key];
    switch (col.kind) {
      case 'status':
        return <StatusBadge status={v ? 'PUBLISHED' : 'DRAFT'} />;
      case 'date':
        return <span className="text-muted">{v ? formatDate(String(v)) : '—'}</span>;
      case 'image':
        return v ? <img src={String(v).startsWith('/uploads/') ? apiUrl(String(v)) : String(v)} alt="" className="h-10 w-14 rounded object-cover" /> : <span className="block h-10 w-14 rounded bg-surface" />;
      case 'muted':
        return <span className="text-muted">{v === null || v === undefined || v === '' ? '—' : String(v)}</span>;
      default:
        return <span className="font-medium text-ink">{String(v ?? '')}</span>;
    }
  };

  const title = editing === 'new' ? `New ${config.singular}` : `Edit ${config.singular}`;

  return (
    <>
      <PageHeader
        title={config.title}
        description={config.description}
        actions={
          <Button size="sm" icon={<Plus className="size-4" />} onClick={startCreate}>
            Add {config.singular}
          </Button>
        }
      />
      <Card>
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:flex-wrap">
          <SearchBox value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
          {config.filters?.map((f) => (
            <FilterSelect
              key={f.name}
              label={f.label}
              value={filters[f.name] ?? ''}
              onChange={(v) => {
                setFilters((s) => ({ ...s, [f.name]: v }));
                setPage(1);
              }}
              options={[
                { value: 'true', label: 'Yes' },
                { value: 'false', label: 'No' },
              ]}
            />
          ))}
        </div>
        {error ? (
          <ErrorState className="m-4" message={error.message} onRetry={refetch} />
        ) : loading && !data ? (
          <div className="space-y-2 p-4">{Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : !data?.items.length ? (
          <EmptyState className="m-4" title={`No ${config.title.toLowerCase()} yet`} action={<Button size="sm" icon={<Plus className="size-4" />} onClick={startCreate}>Add {config.singular}</Button>}>
            {config.description}
          </EmptyState>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface text-xs text-muted uppercase">
                  <tr>
                    {config.columns.map((c) => (
                      <th key={c.key} className={cn('px-4 py-3 font-medium', c.kind === 'image' && 'w-16')}>
                        {c.label}
                      </th>
                    ))}
                    <th className="px-4 py-3"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {data.items.map((row) => {
                    const href = config.publicPath?.(row);
                    return (
                      <tr key={row.id} className="hover:bg-surface/70">
                        {config.columns.map((c) => (
                          <td key={c.key} className="px-4 py-3">{cell(row, c)}</td>
                        ))}
                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-1">
                            {href && (
                              <a href={href} target="_blank" rel="noopener" className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-ink/5 hover:text-ink" aria-label="View on website">
                                <ExternalLink className="size-4" />
                              </a>
                            )}
                            <button onClick={() => startEdit(row)} className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-ink/5 hover:text-primary" aria-label="Edit">
                              <Pencil className="size-4" />
                            </button>
                            <button onClick={() => setDeleting(row)} className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-red-50 hover:text-red-600" aria-label="Delete">
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Pager page={data.page} totalPages={data.totalPages} total={data.total} onChange={setPage} />
          </>
        )}
      </Card>

      <Drawer
        wide
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={title}
        footer={
          <>
            <Button variant="secondary" size="sm" icon={false} onClick={() => setEditing(null)}>Cancel</Button>
            <Button size="sm" icon={false} loading={saving} onClick={save}>Save</Button>
          </>
        }
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
          className="space-y-6"
          noValidate
        >
          {formError && <Alert tone="error">{formError}</Alert>}
          <div className="grid gap-5 sm:grid-cols-2">
            {config.fields.map((f) => (
              <div key={f.name} className={cn(f.wide && 'sm:col-span-2')}>
                <ResourceField field={f} value={values[f.name]} onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))} error={errors[f.name]} />
              </div>
            ))}
          </div>
          <button type="submit" className="hidden" />
        </form>
      </Drawer>

      <ConfirmDialog
        open={Boolean(deleting)}
        title={`Delete this ${config.singular}?`}
        message="This cannot be undone."
        onConfirm={remove}
        onCancel={() => setDeleting(null)}
        busy={saving}
      />
    </>
  );
}
