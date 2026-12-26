import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Feedback';
import { Input } from '@/components/ui/Field';
import { BrandRing } from '@/components/ui/BrandRing';
import { useAuth } from '@/context/AuthContext';
import { ApiError } from '@/services/api';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(undefined);
    if (!email || !password) return setError('Enter your email and password');
    setBusy(true);
    try {
      await login(email, password);
      const from = (location.state as { from?: string } | null)?.from;
      navigate(from && from !== '/admin/login' ? from : '/admin', { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Sign-in failed');
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <title>Sign in | Brandingo Admin</title>
      <meta name="robots" content="noindex, nofollow" />
      <div className="relative hidden overflow-hidden bg-deep lg:block">
        <BrandRing tone="light" className="absolute top-1/2 left-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 opacity-90" />
        <img src="/brand/brandingo-logo-white.png" alt="Brandingo Strategic Design" className="absolute top-10 left-10 h-8" />
        <p className="absolute bottom-10 left-10 max-w-sm text-white/60">Content, leads and hiring — managed in one place.</p>
      </div>
      <div className="flex items-center justify-center bg-white px-4 py-16">
        <form onSubmit={submit} noValidate className="w-full max-w-sm">
          <img src="/brand/brandingo-logo.png" alt="Brandingo Strategic Design" className="mb-12 h-8 lg:hidden" />
          <span className="flex size-12 items-center justify-center rounded-full bg-mist text-primary">
            <Lock className="size-5" />
          </span>
          <h1 className="mt-6 font-display text-3xl font-bold">Admin sign in</h1>
          <p className="mt-2 text-muted">Authorised personnel only.</p>
          <div className="mt-8 space-y-5">
            {error && <Alert tone="error">{error}</Alert>}
            <Input label="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <Button type="submit" loading={busy} className="w-full" icon={false}>
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
