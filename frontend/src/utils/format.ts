export const formatDate = (iso: string | Date, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(iso).toLocaleDateString('en-IN', opts);

export const formatDateTime = (iso: string | Date) =>
  new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });

export const pad2 = (n: number) => String(n).padStart(2, '0');

export const formatBytes = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export const titleCase = (s: string) => s.toLowerCase().replace(/(^|_|\s)(\w)/g, (_, p, c) => `${p === '_' ? ' ' : p}${c.toUpperCase()}`);
