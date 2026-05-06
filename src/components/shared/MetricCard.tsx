import type { ReactNode } from 'react';

export function MetricCard({ label, value, icon }: { label: string; value: ReactNode; icon?: ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-panel ring-1 ring-slate-200">
      <div className="flex items-center justify-between text-sm font-medium text-slate-500">
        {label}
        {icon}
      </div>
      <div className="mt-3 text-3xl font-bold tracking-tight text-slate-950">{value}</div>
    </div>
  );
}
