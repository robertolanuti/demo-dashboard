import type { ReactNode } from 'react';

export function LoadingBlock({ label = 'Loading data...' }: { label?: string }) {
  return <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-sm text-slate-500">{label}</div>;
}

export function ErrorBlock({ error }: { error: unknown }) {
  return <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">{error instanceof Error ? error.message : 'Something went wrong.'}</div>;
}

export function EmptyBlock({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-sm text-slate-500">{children}</div>;
}
