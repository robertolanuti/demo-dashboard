import { Link } from 'react-router-dom';
import type { Vehicle } from '../../domain/models';
import { formatDateTime, formatNumber } from '../../utils/format';
import { StatusBadge } from '../shared/StatusBadge';

export function VehicleList({ vehicles }: { vehicles: Vehicle[] }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-panel ring-1 ring-slate-200">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="font-semibold text-slate-950">Vehicles</h2>
      </div>
      <div className="divide-y divide-slate-100">
        {vehicles.map((vehicle) => (
          <Link key={vehicle.id} to={`/vehicles/${vehicle.id}`} className="block px-5 py-4 transition hover:bg-slate-50">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{vehicle.name}</p>
                <p className="mt-1 text-sm text-slate-500">{vehicle.plateNumber} · {vehicle.driverName ?? 'No driver'}</p>
              </div>
              <StatusBadge status={vehicle.status} />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-slate-500">
              <span>{formatNumber(vehicle.odometerKm)} km</span>
              <span className="text-right">Seen {formatDateTime(vehicle.lastSeenAt)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
