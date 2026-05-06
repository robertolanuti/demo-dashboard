import type { VehicleStatus } from '../../domain/models';

const styles: Record<VehicleStatus, string> = {
  moving: 'bg-emerald-100 text-emerald-700 ring-emerald-200',
  idle: 'bg-amber-100 text-amber-700 ring-amber-200',
  stopped: 'bg-slate-100 text-slate-700 ring-slate-200',
  offline: 'bg-zinc-200 text-zinc-700 ring-zinc-300',
  alarm: 'bg-rose-100 text-rose-700 ring-rose-200',
};

export function StatusBadge({ status }: { status: VehicleStatus }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ${styles[status]}`}>{status}</span>;
}
