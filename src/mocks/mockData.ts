import type { Alarm, Event, Position, ReportSummary, Tenant, TrackPoint, User, Vehicle } from '../domain/models';

export const mockTenant: Tenant = {
  id: 'tenant-northstar',
  name: 'Northstar Logistics',
  timezone: 'America/New_York',
};

export const mockUser: User = {
  id: 'user-demo-dispatcher',
  tenantId: mockTenant.id,
  name: 'Demo Dispatcher',
  email: 'dispatcher@northstar.example',
  role: 'dispatcher',
};

export const mockVehicles: Vehicle[] = [
  {
    id: 'veh-1001',
    externalId: 'wln-401001',
    name: 'Truck 1001',
    plateNumber: 'NY-4821',
    vin: '1FUJGLD57GLHF1001',
    driverName: 'Maya Chen',
    status: 'moving',
    odometerKm: 183245,
    fuelLevel: 68,
    lastSeenAt: '2026-05-06T13:08:00Z',
  },
  {
    id: 'veh-1007',
    externalId: 'wln-401007',
    name: 'Van 1007',
    plateNumber: 'NJ-77QK',
    vin: 'WD3PE8CC8F5951007',
    driverName: 'Noah Patel',
    status: 'idle',
    odometerKm: 94212,
    fuelLevel: 41,
    lastSeenAt: '2026-05-06T13:06:00Z',
  },
  {
    id: 'veh-1014',
    externalId: 'wln-401014',
    name: 'Reefer 1014',
    plateNumber: 'PA-K1822',
    vin: '3AKJHHDR2KSKL1014',
    driverName: 'Sofia Rivera',
    status: 'alarm',
    odometerKm: 221784,
    fuelLevel: 24,
    lastSeenAt: '2026-05-06T12:58:00Z',
  },
  {
    id: 'veh-1022',
    externalId: 'wln-401022',
    name: 'Sprinter 1022',
    plateNumber: 'CT-5H29',
    driverName: 'Ethan Brooks',
    status: 'offline',
    odometerKm: 71544,
    fuelLevel: 0,
    lastSeenAt: '2026-05-05T21:40:00Z',
  },
];

export const mockPositions: Position[] = [
  {
    vehicleId: 'veh-1001',
    latitude: 40.7484,
    longitude: -73.9857,
    speedKph: 62,
    heading: 38,
    ignitionOn: true,
    recordedAt: '2026-05-06T13:08:00Z',
    address: 'W 34th St, New York, NY',
  },
  {
    vehicleId: 'veh-1007',
    latitude: 40.7357,
    longitude: -74.1724,
    speedKph: 0,
    heading: 270,
    ignitionOn: true,
    recordedAt: '2026-05-06T13:06:00Z',
    address: 'Raymond Blvd, Newark, NJ',
  },
  {
    vehicleId: 'veh-1014',
    latitude: 40.4406,
    longitude: -79.9959,
    speedKph: 91,
    heading: 214,
    ignitionOn: true,
    recordedAt: '2026-05-06T12:58:00Z',
    address: 'I-376, Pittsburgh, PA',
  },
  {
    vehicleId: 'veh-1022',
    latitude: 41.7658,
    longitude: -72.6734,
    speedKph: 0,
    heading: 0,
    ignitionOn: false,
    recordedAt: '2026-05-05T21:40:00Z',
    address: 'Capitol Ave, Hartford, CT',
  },
];

export const mockAlarms: Alarm[] = [
  {
    id: 'alarm-9001',
    vehicleId: 'veh-1014',
    type: 'speeding',
    severity: 'high',
    message: 'Speed threshold exceeded for 7 minutes.',
    createdAt: '2026-05-06T12:56:00Z',
    acknowledged: false,
  },
  {
    id: 'alarm-9002',
    vehicleId: 'veh-1022',
    type: 'offline',
    severity: 'medium',
    message: 'Vehicle has not reported for more than 12 hours.',
    createdAt: '2026-05-06T09:41:00Z',
    acknowledged: false,
  },
  {
    id: 'alarm-9003',
    vehicleId: 'veh-1007',
    type: 'maintenance',
    severity: 'low',
    message: 'Preventive maintenance due in 350 km.',
    createdAt: '2026-05-05T15:20:00Z',
    acknowledged: true,
  },
];

export const mockEvents: Event[] = [
  {
    id: 'event-7001',
    vehicleId: 'veh-1001',
    type: 'trip_started',
    message: 'Trip started from Midtown depot.',
    occurredAt: '2026-05-06T12:35:00Z',
  },
  {
    id: 'event-7002',
    vehicleId: 'veh-1007',
    type: 'ignition_on',
    message: 'Ignition turned on at Newark yard.',
    occurredAt: '2026-05-06T12:52:00Z',
  },
  {
    id: 'event-7003',
    vehicleId: 'veh-1014',
    type: 'fuel_drop',
    message: 'Fuel level dropped by 9% within 15 minutes.',
    occurredAt: '2026-05-06T11:48:00Z',
  },
  {
    id: 'event-7004',
    vehicleId: 'veh-1001',
    type: 'driver_assigned',
    message: 'Maya Chen assigned to Truck 1001.',
    occurredAt: '2026-05-06T10:10:00Z',
  },
];

export const mockTrack: TrackPoint[] = [
  { ...mockPositions[0], latitude: 40.7061, longitude: -74.0086, recordedAt: '2026-05-06T12:35:00Z', speedKph: 0, distanceFromPreviousKm: 0 },
  { ...mockPositions[0], latitude: 40.7209, longitude: -74.0007, recordedAt: '2026-05-06T12:45:00Z', speedKph: 38, distanceFromPreviousKm: 2.1 },
  { ...mockPositions[0], latitude: 40.7359, longitude: -73.9911, recordedAt: '2026-05-06T12:55:00Z', speedKph: 54, distanceFromPreviousKm: 2.4 },
  { ...mockPositions[0], latitude: 40.7484, longitude: -73.9857, recordedAt: '2026-05-06T13:08:00Z', speedKph: 62, distanceFromPreviousKm: 1.8 },
];

export const mockReports: ReportSummary[] = [
  {
    id: 'report-daily-2026-05-06',
    title: 'Daily Fleet Utilization',
    generatedAt: '2026-05-06T13:10:00Z',
    vehicleCount: mockVehicles.length,
    totalDistanceKm: 612.4,
  },
];
