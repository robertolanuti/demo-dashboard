import { useParams } from 'react-router-dom';
import { VehicleMap } from '../components/map/VehicleMap';
import { MetricCard } from '../components/shared/MetricCard';
import { ErrorBlock, LoadingBlock } from '../components/shared/StateBlock';
import { StatusBadge } from '../components/shared/StatusBadge';
import { useCurrentPositions, useSendCommand, useVehicle, useVehicleTrack, useVehicles } from '../hooks/useTelematics';
import { formatDateTime, formatNumber } from '../utils/format';

export function VehicleDetailPage() {
  const { vehicleId = '' } = useParams();
  const vehicle = useVehicle(vehicleId);
  const vehicles = useVehicles();
  const positions = useCurrentPositions();
  const track = useVehicleTrack(vehicleId);
  const command = useSendCommand();

  if (vehicle.isLoading || vehicles.isLoading || positions.isLoading || track.isLoading) return <LoadingBlock />;
  if (vehicle.isError) return <ErrorBlock error={vehicle.error} />;
  if (vehicles.isError) return <ErrorBlock error={vehicles.error} />;
  if (positions.isError) return <ErrorBlock error={positions.error} />;
  if (track.isError) return <ErrorBlock error={track.error} />;
  if (!vehicle.data) return <ErrorBlock error={new Error('Vehicle not found')} />;

  const position = positions.data.find((item) => item.vehicleId === vehicleId);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3"><h1 className="text-3xl font-bold tracking-tight text-slate-950">{vehicle.data.name}</h1><StatusBadge status={vehicle.data.status} /></div>
          <p className="mt-2 text-slate-500">{vehicle.data.plateNumber} · {vehicle.data.driverName ?? 'No driver assigned'}</p>
        </div>
        <button onClick={() => command.mutate({ vehicleId, command: 'lock' })} className="rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">Send demo command</button>
      </div>
      {command.data && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{command.data.message}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Current speed" value={`${position?.speedKph ?? 0} km/h`} />
        <MetricCard label="Fuel" value={`${vehicle.data.fuelLevel ?? 0}%`} />
        <MetricCard label="Odometer" value={`${formatNumber(vehicle.data.odometerKm)} km`} />
        <MetricCard label="Last seen" value={<span className="text-lg">{formatDateTime(vehicle.data.lastSeenAt)}</span>} />
      </div>
      <VehicleMap vehicles={vehicles.data} positions={position ? [position] : []} track={track.data} />
      <div className="rounded-2xl bg-white p-5 shadow-panel ring-1 ring-slate-200">
        <h2 className="font-semibold text-slate-950">Track history</h2>
        <div className="mt-4 grid gap-3">
          {track.data.map((point) => (
            <div key={`${point.vehicleId}-${point.recordedAt}`} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-sm">
              <span>{formatDateTime(point.recordedAt)}</span>
              <span className="font-medium">{point.speedKph} km/h · +{point.distanceFromPreviousKm} km</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
