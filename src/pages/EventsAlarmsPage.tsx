import { EventsTable } from '../components/events/EventsTable';
import { EmptyBlock, ErrorBlock, LoadingBlock } from '../components/shared/StateBlock';
import { useAlarms, useEvents, useVehicles } from '../hooks/useTelematics';

export function EventsAlarmsPage() {
  const events = useEvents();
  const alarms = useAlarms();
  const vehicles = useVehicles();

  if (events.isLoading || alarms.isLoading || vehicles.isLoading) return <LoadingBlock />;
  if (events.isError) return <ErrorBlock error={events.error} />;
  if (alarms.isError) return <ErrorBlock error={alarms.error} />;
  if (vehicles.isError) return <ErrorBlock error={vehicles.error} />;

  const hasRows = events.data.length + alarms.data.length > 0;

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950">Events & alarms</h1>
        <p className="mt-2 text-slate-500">Operational activity normalized behind TelematicsService.</p>
      </div>
      {hasRows ? <EventsTable events={events.data} alarms={alarms.data} vehicles={vehicles.data} /> : <EmptyBlock>No events or alarms returned by this provider.</EmptyBlock>}
    </section>
  );
}
