export type ProviderName = 'mock' | 'wialon' | 'backend';

export interface Tenant {
  id: string;
  name: string;
  timezone: string;
}

export interface User {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  role: 'dispatcher' | 'admin' | 'viewer';
}

export type VehicleStatus = 'moving' | 'idle' | 'stopped' | 'offline' | 'alarm';

export interface Vehicle {
  id: string;
  externalId?: string;
  name: string;
  plateNumber: string;
  vin?: string;
  driverName?: string;
  status: VehicleStatus;
  odometerKm: number;
  fuelLevel?: number;
  lastSeenAt: string;
}

export interface Position {
  vehicleId: string;
  latitude: number;
  longitude: number;
  speedKph: number;
  heading: number;
  ignitionOn: boolean;
  recordedAt: string;
  address?: string;
}

export type AlarmSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface Alarm {
  id: string;
  vehicleId: string;
  type: 'speeding' | 'geofence' | 'maintenance' | 'panic' | 'offline';
  severity: AlarmSeverity;
  message: string;
  createdAt: string;
  acknowledged: boolean;
}

export interface Event {
  id: string;
  vehicleId: string;
  type: 'trip_started' | 'trip_ended' | 'ignition_on' | 'ignition_off' | 'fuel_drop' | 'driver_assigned';
  message: string;
  occurredAt: string;
}

export interface TrackPoint extends Position {
  distanceFromPreviousKm: number;
}

export interface ReportSummary {
  id: string;
  title: string;
  generatedAt: string;
  vehicleCount: number;
  totalDistanceKm: number;
}

export interface ProviderConfig {
  provider: ProviderName;
  backendBaseUrl?: string;
  wialonBaseUrl?: string;
  hasWialonToken: boolean;
}

export interface LoginCredentials {
  username: string;
  password?: string;
  token?: string;
}

export interface LoginResult {
  user: User;
  tenant: Tenant;
  provider: ProviderName;
}
