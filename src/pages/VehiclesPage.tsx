import { VehicleMap } from '../components/map/VehicleMap';
import { ErrorBlock, LoadingBlock } from '../components/shared/StateBlock';
import { VehicleList } from '../components/vehicles/VehicleList';
import { useCurrentPositions, useVehicles } from '../hooks/useTelematics';

export function VehiclesPage() {
  const vehicles = useVehicles();
  const positions = useCurrentPositions();

  if (vehicles.isLoading || positions.isLoading) return <LoadingBlock />;
  if (vehicles.isError) return <ErrorBlock error={vehicles.error} />;
  if (positions.isError) return <ErrorBlock error={positions.error} />;

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950">Vehicles</h1>
        <p className="mt-2 text-slate-500">Live list and current positions from the active telematics provider.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <VehicleList vehicles={vehicles.data} />
        <VehicleMap vehicles={vehicles.data} positions={positions.data} />
      </div>
    </section>
  );
}
