import { FormEvent, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { telematicsService } from '../services/telematics';
import { useAuthStore } from '../store/authStore';
import { useLogin } from '../hooks/useTelematics';

export function LoginPage() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const login = useLogin();
  const [username, setUsername] = useState('dispatcher@northstar.example');
  const [token, setToken] = useState('');
  const provider = telematicsService.getProviderConfig();

  if (isAuthenticated) return <Navigate to="/" replace />;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    login.mutate({ username, token: token || undefined });
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-panel">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">Fleet platform</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Sign in to telematics</h1>
        <p className="mt-3 text-sm text-slate-500">Provider: <span className="font-semibold text-slate-800">{provider.provider}</span>. Mock mode works locally without Wialon.</p>
        <label className="mt-6 block text-sm font-medium text-slate-700">
          Email or username
          <input value={username} onChange={(event) => setUsername(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none ring-brand-500 transition focus:ring-2" />
        </label>
        {provider.provider === 'wialon' && (
          <label className="mt-4 block text-sm font-medium text-slate-700">
            Wialon token (optional if configured in .env)
            <input value={token} onChange={(event) => setToken(event.target.value)} type="password" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none ring-brand-500 transition focus:ring-2" />
          </label>
        )}
        {login.isError && <p className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{login.error.message}</p>}
        <button disabled={login.isPending} className="mt-6 w-full rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60">
          {login.isPending ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </main>
  );
}
