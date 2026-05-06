import type { Alarm, Event, Vehicle } from '../../domain/models';
import { formatDateTime } from '../../utils/format';

export function EventsTable({ events, alarms, vehicles }: { events: Event[]; alarms: Alarm[]; vehicles: Vehicle[] }) {
  const vehicleName = (vehicleId: string) => vehicles.find((vehicle) => vehicle.id === vehicleId)?.name ?? vehicleId;
  const rows = [
    ...alarms.map((alarm) => ({ id: alarm.id, kind: 'Alarm', vehicleId: alarm.vehicleId, type: alarm.type, message: alarm.message, time: alarm.createdAt, severity: alarm.severity })),
    ...events.map((event) => ({ id: event.id, kind: 'Event', vehicleId: event.vehicleId, type: event.type, message: event.message, time: event.occurredAt, severity: 'info' })),
  ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-panel ring-1 ring-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-3">Type</th>
            <th className="px-5 py-3">Vehicle</th>
            <th className="px-5 py-3">Message</th>
            <th className="px-5 py-3">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="px-5 py-4"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold capitalize text-slate-700">{row.kind}: {row.type}</span></td>
              <td className="px-5 py-4 font-medium text-slate-900">{vehicleName(row.vehicleId)}</td>
              <td className="px-5 py-4 text-slate-600">{row.message}</td>
              <td className="px-5 py-4 text-slate-500">{formatDateTime(row.time)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
