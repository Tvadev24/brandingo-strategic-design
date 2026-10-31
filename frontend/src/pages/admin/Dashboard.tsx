import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, FileUser, FolderKanban, Inbox, Mail, Newspaper, type LucideIcon } from 'lucide-react';
import { Card, PageHeader, StatusBadge } from '@/components/admin/AdminUI';
import { ErrorState, Skeleton } from '@/components/ui/Feedback';
import { useAuth } from '@/context/AuthContext';
import { useApi } from '@/hooks/useApi';
import { formatDate, titleCase } from '@/utils/format';

interface Stats {
  inquiries: { new: number; last30d: number; total: number };
  applications: { new: number; last30d: number; total: number };
  openJobs: number;
  publishedProjects: number;
  publishedPosts: number;
  subscribers: number;
  recentInquiries: { id: string; fullName: string; email: string; serviceInterest: string | null; status: string; type: string; createdAt: string }[];
  recentApplications: { id: string; fullName: string; positionTitle: string; status: string; createdAt: string }[];
  applicationsByStatus: { status: string; count: number }[];
  daily: { date: string; inquiries: number; applications: number }[];
}

function StatTile({ icon: Icon, label, value, sub, to }: { icon: LucideIcon; label: string; value: number; sub?: string; to?: string }) {
  const body = (
    <Card className="h-full p-5 transition-shadow hover:shadow-soft">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        <Icon className="size-4 text-muted" aria-hidden />
      </div>
      <p className="mt-3 font-display text-3xl font-bold tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </Card>
  );
  return to ? <Link to={to}>{body}</Link> : body;
}

/** Single-series daily bar chart with hover tooltip. One hue; the title names the series. */
function DailyBars({ title, data, field }: { title: string; data: Stats['daily']; field: 'inquiries' | 'applications' }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d[field]));
  const total = data.reduce((s, d) => s + d[field], 0);
  const W = 600;
  const H = 140;
  const gap = 2;
  const plotW = W - 28; // right gutter for tick labels
  const bw = plotW / data.length - gap;
  const ticks = [0, Math.ceil(max / 2), max];
  const active = hover !== null ? data[hover] : null;

  return (
    <Card className="p-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-semibold">{title}</h2>
        <span className="text-sm text-muted">{total} in the last 30 days</span>
      </div>
      <div className="relative mt-4">
        <svg viewBox={`0 0 ${W} ${H + 20}`} className="w-full overflow-visible" role="img" aria-label={`${title}: ${total} in the last 30 days`} onMouseLeave={() => setHover(null)}>
          {ticks.map((t) => {
            const y = H - (t / max) * H;
            return (
              <g key={t}>
                <line x1={0} x2={plotW} y1={y} y2={y} stroke="#E7E6EF" strokeWidth={1} />
                <text x={W} y={y + 3} textAnchor="end" className="fill-muted text-[10px]">
                  {t}
                </text>
              </g>
            );
          })}
          {data.map((d, i) => {
            const h = (d[field] / max) * H;
            const x = i * (bw + gap);
            return (
              <g key={d.date} onMouseEnter={() => setHover(i)}>
                <rect x={x} y={0} width={bw + gap} height={H} fill="transparent" />
                {h > 0 && <path d={`M${x},${H} v${-Math.max(h - 4, 0)} q0,-4 4,-4 h${bw - 8} q4,0 4,4 v${Math.max(h - 4, 0)} z`} fill="#1677FF" opacity={hover === null || hover === i ? 1 : 0.45} />}
              </g>
            );
          })}
          <text x={0} y={H + 16} className="fill-muted text-[10px]">{formatDate(data[0]!.date, { day: 'numeric', month: 'short' })}</text>
          <text x={plotW} y={H + 16} textAnchor="end" className="fill-muted text-[10px]">Today</text>
        </svg>
        {active && hover !== null && (
          <div className="pointer-events-none absolute -top-2 rounded-md border border-line bg-white px-3 py-2 text-xs shadow-soft" style={{ left: `clamp(0px, calc(${(((hover + 0.5) / data.length) * plotW / W) * 100}% - 60px), calc(100% - 120px))` }}>
            <p className="text-muted">{formatDate(active.date, { weekday: 'short', day: 'numeric', month: 'short' })}</p>
            <p className="font-semibold text-ink">
              {active[field]} {field}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const { user, can } = useAuth();
  const { data, loading, error, refetch } = useApi<Stats>('/admin/stats', { cache: false });

  if (error) return <ErrorState message={error.message} onRetry={refetch} />;
  if (loading || !data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-28" />)}</div>
      </div>
    );
  }

  const leads = can('ADMIN');
  const hiring = can('ADMIN', 'HR');
  const maxStatus = Math.max(1, ...data.applicationsByStatus.map((s) => s.count));

  return (
    <>
      <PageHeader title={`Welcome back, ${user?.name.split(' ')[0]}`} description="Here is what is happening across the website." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {leads && <StatTile icon={Inbox} label="New inquiries" value={data.inquiries.new} sub={`${data.inquiries.total} total`} to="/admin/inquiries" />}
        {hiring && <StatTile icon={FileUser} label="New applications" value={data.applications.new} sub={`${data.applications.total} total`} to="/admin/applications" />}
        {hiring && <StatTile icon={Briefcase} label="Open positions" value={data.openJobs} to="/admin/jobs" />}
        <StatTile icon={FolderKanban} label="Published projects" value={data.publishedProjects} to={can('ADMIN', 'EDITOR') ? '/admin/projects' : undefined} />
        <StatTile icon={Newspaper} label="Published articles" value={data.publishedPosts} to={can('ADMIN', 'EDITOR') ? '/admin/blog' : undefined} />
        {leads && <StatTile icon={Mail} label="Newsletter subscribers" value={data.subscribers} to="/admin/subscribers" />}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {leads && <DailyBars title="Inquiries per day" data={data.daily} field="inquiries" />}
        {hiring && <DailyBars title="Applications per day" data={data.daily} field="applications" />}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {leads && (
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-semibold">Recent inquiries</h2>
              <Link to="/admin/inquiries" className="text-sm font-semibold text-primary">View all</Link>
            </div>
            {data.recentInquiries.length ? (
              <ul className="divide-y divide-line">
                {data.recentInquiries.map((i) => (
                  <li key={i.id} className="flex items-center gap-4 px-5 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{i.fullName} {i.type === 'quote' && <span className="ml-1 text-xs text-electric">· quote</span>}</p>
                      <p className="truncate text-xs text-muted">{i.serviceInterest || i.email}</p>
                    </div>
                    <StatusBadge status={i.status} />
                    <span className="hidden text-xs text-muted sm:block">{formatDate(i.createdAt)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-10 text-center text-sm text-muted">No inquiries yet.</p>
            )}
          </Card>
        )}
        {hiring && (
          <Card>
            <div className="border-b border-line px-5 py-4">
              <h2 className="font-semibold">Applications by status</h2>
            </div>
            {data.applicationsByStatus.length ? (
              <ul className="space-y-3 px-5 py-4">
                {data.applicationsByStatus.map((s) => (
                  <li key={s.status}>
                    <div className="flex justify-between text-sm">
                      <span>{titleCase(s.status)}</span>
                      <span className="font-semibold tabular-nums">{s.count}</span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-ink/5">
                      <div className="h-2 rounded-full bg-electric" style={{ width: `${(s.count / maxStatus) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-10 text-center text-sm text-muted">No applications yet.</p>
            )}
            {data.recentApplications.length > 0 && (
              <ul className="divide-y divide-line border-t border-line">
                {data.recentApplications.map((a) => (
                  <li key={a.id} className="px-5 py-3">
                    <p className="truncate text-sm font-medium">{a.fullName}</p>
                    <p className="truncate text-xs text-muted">{a.positionTitle} · {formatDate(a.createdAt)}</p>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        )}
      </div>
    </>
  );
}
