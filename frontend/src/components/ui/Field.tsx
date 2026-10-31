import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { FileText, UploadCloud, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { formatBytes } from '@/utils/format';

const control =
  'w-full rounded-md border bg-white px-4 text-[15px] text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4';
const stateCls = (error?: string) =>
  error ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-line hover:border-ink/25 focus:border-electric focus:ring-electric/10';

interface WrapProps {
  label: string;
  error?: string;
  hint?: ReactNode;
  required?: boolean;
  children: (id: string, describedBy?: string) => ReactNode;
  className?: string;
}

function FieldWrap({ label, error, hint, required, children, className }: WrapProps) {
  const id = useId();
  const msgId = `${id}-msg`;
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required && <span className="ml-0.5 text-electric" aria-hidden> *</span>}
      </label>
      {children(id, error || hint ? msgId : undefined)}
      {error ? (
        <p id={msgId} className="text-[13px] text-red-600">{error}</p>
      ) : hint ? (
        <p id={msgId} className="text-[13px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: ReactNode; wrapperClassName?: string };

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ label, error, hint, wrapperClassName, className, required, ...rest }, ref) {
  return (
    <FieldWrap label={label} error={error} hint={hint} required={required} className={wrapperClassName}>
      {(id, describedBy) => (
        <input ref={ref} id={id} aria-invalid={Boolean(error)} aria-describedby={describedBy} required={required} className={cn(control, 'h-11', stateCls(error), className)} {...rest} />
      )}
    </FieldWrap>
  );
});

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string; hint?: ReactNode; wrapperClassName?: string };

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ label, error, hint, wrapperClassName, className, required, rows = 5, ...rest }, ref) {
  return (
    <FieldWrap label={label} error={error} hint={hint} required={required} className={wrapperClassName}>
      {(id, describedBy) => (
        <textarea ref={ref} id={id} rows={rows} aria-invalid={Boolean(error)} aria-describedby={describedBy} required={required} className={cn(control, 'resize-y py-3 leading-relaxed', stateCls(error), className)} {...rest} />
      )}
    </FieldWrap>
  );
});

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  hint?: ReactNode;
  options: (string | { value: string; label: string })[];
  placeholder?: string;
  wrapperClassName?: string;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ label, error, hint, options, placeholder, wrapperClassName, className, required, ...rest }, ref) {
  return (
    <FieldWrap label={label} error={error} hint={hint} required={required} className={wrapperClassName}>
      {(id, describedBy) => (
        <select
          ref={ref}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          required={required}
          className={cn(
            control,
            'h-11 appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 stroke=%27%2377758A%27 stroke-width=%272%27%3E%3Cpath d=%27m4 6 4 4 4-4%27/%3E%3C/svg%3E")] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10',
            stateCls(error),
            className,
          )}
          {...rest}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => {
            const opt = typeof o === 'string' ? { value: o, label: o } : o;
            return (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            );
          })}
        </select>
      )}
    </FieldWrap>
  );
});

interface FileInputProps {
  label: string;
  accept: string;
  maxMb: number;
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
  required?: boolean;
  hint?: string;
}

/** Drag-and-drop file picker with client-side type and size checks. */
export function FileInput({ label, accept, maxMb, file, onChange, error, required, hint }: FileInputProps) {
  const [drag, setDrag] = useState(false);
  const [localError, setLocalError] = useState<string>();
  const allowed = accept.split(',').map((a) => a.trim().toLowerCase());

  function pick(f: File | undefined | null) {
    if (!f) return;
    const ext = `.${f.name.split('.').pop()?.toLowerCase()}`;
    if (!allowed.includes(ext)) return setLocalError(`Please choose a ${allowed.join(', ').toUpperCase()} file`);
    if (f.size > maxMb * 1024 * 1024) return setLocalError(`File must be smaller than ${maxMb} MB`);
    setLocalError(undefined);
    onChange(f);
  }

  const err = localError ?? error;
  return (
    <FieldWrap label={label} error={err} hint={hint} required={required}>
      {(id, describedBy) =>
        file ? (
          <div className="flex items-center gap-3 rounded-md border border-line bg-surface px-4 py-3">
            <FileText className="size-5 shrink-0 text-primary" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{file.name}</p>
              <p className="text-xs text-muted">{formatBytes(file.size)}</p>
            </div>
            <button type="button" onClick={() => onChange(null)} className="rounded-full p-1.5 text-muted hover:bg-ink/5 hover:text-ink" aria-label="Remove file">
              <X className="size-4" />
            </button>
          </div>
        ) : (
          <label
            htmlFor={id}
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              pick(e.dataTransfer.files[0]);
            }}
            className={cn(
              'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed px-4 py-8 text-center transition-colors',
              drag ? 'border-electric bg-electric/5' : err ? 'border-red-400' : 'border-ink/20 hover:border-primary/50 hover:bg-surface',
            )}
          >
            <UploadCloud className="size-6 text-primary" aria-hidden />
            <span className="text-sm">
              <span className="font-semibold text-primary">Choose a file</span> or drag it here
            </span>
            <span className="text-xs text-muted">
              {allowed.join(', ').toUpperCase().replace(/\./g, '')} · up to {maxMb} MB
            </span>
            <input id={id} type="file" accept={accept} className="sr-only" aria-describedby={describedBy} onChange={(e) => pick(e.target.files?.[0])} />
          </label>
        )
      }
    </FieldWrap>
  );
}
