import { AlertTriangle, Car, Fuel, Route } from 'lucide-react';
import { VehicleMap } from '../components/map/VehicleMap';
import { MetricCard } from '../components/shared/MetricCard';
import { ErrorBlock, LoadingBlock } from '../components/shared/StateBlock';
import { VehicleList } from '../components/vehicles/VehicleList';
import { useAlarms, useCurrentPositions, useReports, useVehicles } from '../hooks/useTelematics';
import { formatNumber } from '../utils/format';

export function DashboardPage() {
  const vehicles = useVehicles();
  const positions = useCurrentPositions();
  const alarms = useAlarms();
  const reports = useReports();

  if (vehicles.isLoading || positions.isLoading || alarms.isLoading) return <LoadingBlock />;
  if (vehicles.isError) return <ErrorBlock error={vehicles.error} />;
  if (positions.isError) return <ErrorBlock error={positions.error} />;
  if (alarms.isError) return <ErrorBlock error={alarms.error} />;

  const moving = vehicles.data.filter((vehicle) => vehicle.status === 'moving').length;
  const openAlarms = alarms.data.filter((alarm) => !alarm.acknowledged).length;
  const totalFuel = vehicles.data.reduce((sum, vehicle) => sum + (vehicle.fuelLevel ?? 0), 0);
  const averageFuel = vehicles.data.length ? totalFuel / vehicles.data.length : 0;
  const distance = reports.data?.[0]?.totalDistanceKm ?? 0;

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Operations overview</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Main dashboard</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Vehicles" value={vehicles.data.length} icon={<Car size={18} />} />
        <MetricCard label="Moving now" value={moving} icon={<Route size={18} />} />
        <MetricCard label="Open alarms" value={openAlarms} icon={<AlertTriangle size={18} />} />
        <MetricCard label="Avg. fuel" value={`${formatNumber(averageFuel)}%`} icon={<Fuel size={18} />} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <VehicleMap vehicles={vehicles.data} positions={positions.data} />
        <VehicleList vehicles={vehicles.data} />
      </div>
      <p className="text-sm text-slate-500">Latest demo report distance: {formatNumber(distance, 1)} km.</p>
    </section>
  );
}
