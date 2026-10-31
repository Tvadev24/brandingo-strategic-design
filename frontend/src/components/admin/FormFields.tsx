import { useRef, useState } from 'react';
import { ImagePlus, Loader2, Plus, Trash2, X } from 'lucide-react';
import { Input, Select, Textarea } from '@/components/ui/Field';
import { ApiError, api, apiUrl } from '@/services/api';
import type { FieldDef } from '@/pages/admin/resources';
import { cn } from '@/utils/cn';

type Value = unknown;

function Label({ field }: { field: FieldDef }) {
  return (
    <span className="text-sm font-medium text-ink">
      {field.label}
      {field.required && <span className="ml-0.5 text-electric"> *</span>}
    </span>
  );
}

const resolve = (src: string) => (src.startsWith('/uploads/') ? apiUrl(src) : src);

function ImageUpload({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string>();

  async function upload(file: File) {
    setBusy(true);
    setErr(undefined);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const r = await api.post<{ url: string }>('/admin/uploads/image', fd);
      onChange(r.url);
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Upload failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {value ? (
          <img src={resolve(value)} alt="" className="h-20 w-32 shrink-0 rounded-md border border-line object-cover" />
        ) : (
          <div className="flex h-20 w-32 shrink-0 items-center justify-center rounded-md border border-dashed border-line text-muted">
            <ImagePlus className="size-5" />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-2">
          <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="https://… or upload" className={cn('h-10 rounded-md border px-3 text-sm focus:border-electric focus:outline-none', error ? 'border-red-400' : 'border-line')} />
          <div className="flex gap-2">
            <button type="button" onClick={() => input.current?.click()} disabled={busy} className="inline-flex h-9 items-center gap-2 rounded-md border border-line px-3 text-sm font-medium hover:border-ink/30">
              {busy ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />} Upload
            </button>
            {value && (
              <button type="button" onClick={() => onChange('')} className="inline-flex h-9 items-center gap-1 rounded-md px-3 text-sm text-muted hover:text-red-600">
                <X className="size-4" /> Remove
              </button>
            )}
          </div>
        </div>
      </div>
      <input ref={input} type="file" accept=".jpg,.jpeg,.png,.webp,.avif" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      {(err || error) && <p className="text-[13px] text-red-600">{err || error}</p>}
    </div>
  );
}

function PairList({ value, onChange, keys }: { value: Record<string, string>[]; onChange: (v: Record<string, string>[]) => void; keys: [string, string] }) {
  const [a, b] = keys;
  const update = (i: number, k: string, v: string) => onChange(value.map((row, j) => (j === i ? { ...row, [k]: v } : row)));
  return (
    <div className="space-y-3">
      {value.map((row, i) => (
        <div key={i} className="flex gap-2 rounded-lg border border-line bg-surface p-3">
          <div className="flex-1 space-y-2">
            <input value={row[a] ?? ''} onChange={(e) => update(i, a, e.target.value)} placeholder={a === 'title' ? 'Title' : 'Question'} className="h-10 w-full rounded-md border border-line bg-white px-3 text-sm font-medium focus:border-electric focus:outline-none" />
            <textarea value={row[b] ?? ''} onChange={(e) => update(i, b, e.target.value)} rows={2} placeholder={b === 'description' ? 'Description' : 'Answer'} className="w-full rounded-md border border-line bg-white px-3 py-2 text-sm focus:border-electric focus:outline-none" />
          </div>
          <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="flex size-9 shrink-0 items-center justify-center rounded-md text-muted hover:bg-red-50 hover:text-red-600" aria-label="Remove item">
            <Trash2 className="size-4" />
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, { [a]: '', [b]: '' }])} className="inline-flex h-9 items-center gap-2 rounded-md border border-dashed border-ink/25 px-3 text-sm font-medium text-ink/70 hover:border-primary hover:text-primary">
        <Plus className="size-4" /> Add item
      </button>
    </div>
  );
}

/** Renders the right control for a resource field definition. */
export function ResourceField({ field, value, onChange, error }: { field: FieldDef; value: Value; onChange: (v: Value) => void; error?: string }) {
  const str = (value ?? '') as string;
  switch (field.type) {
    case 'text':
    case 'url':
      return <Input label={field.label} required={field.required} hint={field.hint} error={error} type={field.type === 'url' ? 'url' : 'text'} value={str} onChange={(e) => onChange(e.target.value)} />;
    case 'number':
      return <Input label={field.label} required={field.required} hint={field.hint} error={error} type="number" value={value === null || value === undefined ? '' : String(value)} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />;
    case 'date':
      return <Input label={field.label} required={field.required} hint={field.hint} error={error} type="date" value={str ? String(str).slice(0, 10) : ''} onChange={(e) => onChange(e.target.value || null)} />;
    case 'textarea':
      return <Textarea label={field.label} required={field.required} hint={field.hint} error={error} rows={3} value={str} onChange={(e) => onChange(e.target.value)} />;
    case 'markdown':
      return <Textarea label={field.label} required={field.required} hint={field.hint ?? 'Supports Markdown'} error={error} rows={12} className="font-mono text-[13px]" value={str} onChange={(e) => onChange(e.target.value)} />;
    case 'select':
      return <Select label={field.label} required={field.required} hint={field.hint} error={error} options={field.options ?? []} value={str} onChange={(e) => onChange(e.target.value)} />;
    case 'boolean':
      return (
        <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-line px-4 py-3">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-[#321064]" />
          <span className="text-sm font-medium">{field.label}</span>
        </label>
      );
    case 'list':
      return (
        <Textarea
          label={field.label}
          hint={field.hint}
          error={error}
          rows={5}
          value={Array.isArray(value) ? (value as string[]).join('\n') : ''}
          onChange={(e) => onChange(e.target.value.split('\n'))}
        />
      );
    case 'tags':
      return (
        <Input
          label={field.label}
          hint={field.hint}
          error={error}
          value={Array.isArray(value) ? (value as string[]).join(', ') : ''}
          onChange={(e) => onChange(e.target.value.split(','))}
        />
      );
    case 'image':
      return (
        <div className="flex flex-col gap-2">
          <Label field={field} />
          <ImageUpload value={str} onChange={onChange} error={error} />
        </div>
      );
    case 'images': {
      const list = Array.isArray(value) ? (value as string[]) : [];
      return (
        <div className="flex flex-col gap-2">
          <Label field={field} />
          <div className="space-y-3">
            {list.map((src, i) => (
              <ImageUpload key={i} value={src} onChange={(v) => onChange(v ? list.map((x, j) => (j === i ? v : x)) : list.filter((_, j) => j !== i))} />
            ))}
            <button type="button" onClick={() => onChange([...list, ''])} className="inline-flex h-9 items-center gap-2 rounded-md border border-dashed border-ink/25 px-3 text-sm font-medium text-ink/70 hover:border-primary hover:text-primary">
              <Plus className="size-4" /> Add image
            </button>
          </div>
          {error && <p className="text-[13px] text-red-600">{error}</p>}
        </div>
      );
    }
    case 'items':
    case 'faqs':
      return (
        <div className="flex flex-col gap-2">
          <Label field={field} />
          <PairList value={(value as Record<string, string>[]) ?? []} onChange={onChange} keys={field.type === 'items' ? ['title', 'description'] : ['question', 'answer']} />
          {error && <p className="text-[13px] text-red-600">{error}</p>}
        </div>
      );
  }
}

/** Normalises form values into the API payload (trims list items, drops empties). */
export function toPayload(fields: FieldDef[], values: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    const v = values[f.name];
    if (f.type === 'list' || f.type === 'tags') out[f.name] = (Array.isArray(v) ? (v as string[]) : []).map((s) => s.trim()).filter(Boolean);
    else if (f.type === 'images') out[f.name] = (Array.isArray(v) ? (v as string[]) : []).filter(Boolean);
    else if (f.type === 'items' || f.type === 'faqs') {
      const [a, b] = f.type === 'items' ? ['title', 'description'] : ['question', 'answer'];
      out[f.name] = ((v as Record<string, string>[]) ?? []).filter((r) => r[a!]?.trim() || r[b!]?.trim());
    } else if (f.type === 'boolean') out[f.name] = Boolean(v);
    else if (typeof v === 'string') out[f.name] = v.trim();
    else out[f.name] = v ?? null;
  }
  if (out.slug === '') delete out.slug;
  return out;
}

export function emptyValues(fields: FieldDef[]) {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    out[f.name] =
      f.type === 'boolean' ? false : ['list', 'tags', 'images', 'items', 'faqs'].includes(f.type) ? [] : f.type === 'select' ? (f.options?.[0]?.value ?? '') : f.type === 'number' ? null : '';
  }
  if ('order' in out) out.order = 0;
  return out;
}
