import { lazy, Suspense, type ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ToastProvider } from '@/components/admin/AdminUI';
import { Spinner } from '@/components/ui/Feedback';
import { useAuth } from '@/context/AuthContext';
import type { Role } from '@/types';
import { RESOURCES } from './resources';

const Login = lazy(() => import('./Login'));
const Dashboard = lazy(() => import('./Dashboard'));
const Inquiries = lazy(() => import('./Inquiries'));
const Applications = lazy(() => import('./Applications'));
const Subscribers = lazy(() => import('./Subscribers'));
const ResourcePage = lazy(() => import('./ResourcePage'));
const SettingsPage = lazy(() => import('./Settings'));
const Users = lazy(() => import('./Users'));
const Account = lazy(() => import('./Account'));

function Guard({ roles, children }: { roles: Role[]; children: ReactNode }) {
  const { can } = useAuth();
  if (!can(...roles)) {
    return (
      <div className="rounded-xl border border-line bg-white p-10 text-center">
        <h1 className="font-display text-xl font-bold">Access restricted</h1>
        <p className="mt-2 text-muted">Your role does not have permission to view this section.</p>
      </div>
    );
  }
  return <>{children}</>;
}

export default function AdminApp() {
  const { user, checking } = useAuth();
  const location = useLocation();

  if (checking) return <Spinner className="min-h-screen" />;

  if (!user) {
    return (
      <Suspense fallback={<Spinner className="min-h-screen" />}>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route path="*" element={<Navigate to="/admin/login" replace state={{ from: location.pathname }} />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <ToastProvider>
      <AdminLayout>
        <Suspense fallback={<Spinner className="min-h-[60vh]" />}>
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="login" element={<Navigate to="/admin" replace />} />
            <Route path="inquiries" element={<Guard roles={['ADMIN']}><Inquiries /></Guard>} />
            <Route path="subscribers" element={<Guard roles={['ADMIN']}><Subscribers /></Guard>} />
            <Route path="applications" element={<Guard roles={['ADMIN', 'HR']}><Applications /></Guard>} />
            {RESOURCES.map((r) => (
              <Route key={r.key} path={r.key} element={<Guard roles={r.roles}><ResourcePage key={r.key} config={r} /></Guard>} />
            ))}
            <Route path="settings" element={<Guard roles={['ADMIN', 'EDITOR']}><SettingsPage /></Guard>} />
            <Route path="users" element={<Guard roles={[]}><Users /></Guard>} />
            <Route path="account" element={<Account />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </Suspense>
      </AdminLayout>
    </ToastProvider>
  );
}
