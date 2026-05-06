import type { Alarm, Event, LoginCredentials, LoginResult, Position, ProviderConfig, ReportSummary, TrackPoint, Vehicle } from '../../domain/models';
import { env } from '../../utils/env';
import type { CommandRequest, CommandResult, EventQueryParams, TelematicsService, VehicleTrackParams } from './TelematicsService';

export class BackendTelematicsService implements TelematicsService {
  private readonly baseUrl = env.backendBaseUrl?.replace(/\/$/, '') ?? '';

  getProviderConfig(): ProviderConfig {
    return { provider: 'backend', backendBaseUrl: this.baseUrl || 'same-origin', hasWialonToken: false };
  }

  async login(credentials: LoginCredentials): Promise<LoginResult> {
    return this.request<LoginResult>('/api/auth/login', { method: 'POST', body: JSON.stringify(credentials) });
  }

  async logout(): Promise<void> {
    await this.request<void>('/api/auth/logout', { method: 'POST' });
  }

  getVehicles(): Promise<Vehicle[]> {
    return this.request<Vehicle[]>('/api/vehicles');
  }

  getVehicleById(vehicleId: string): Promise<Vehicle | undefined> {
    return this.request<Vehicle | undefined>(`/api/vehicles/${encodeURIComponent(vehicleId)}`);
  }

  getCurrentPositions(): Promise<Position[]> {
    return this.request<Position[]>('/api/positions/current');
  }

  getVehicleTrack(params: VehicleTrackParams): Promise<TrackPoint[]> {
    const query = new URLSearchParams({ from: params.from, to: params.to });
    return this.request<TrackPoint[]>(`/api/vehicles/${encodeURIComponent(params.vehicleId)}/track?${query}`);
  }

  getEvents(params?: EventQueryParams): Promise<Event[]> {
    return this.request<Event[]>(`/api/events${this.toQuery(params)}`);
  }

  getAlarms(params?: EventQueryParams): Promise<Alarm[]> {
    return this.request<Alarm[]>(`/api/alarms${this.toQuery(params)}`);
  }

  sendCommand(request: CommandRequest): Promise<CommandResult> {
    return this.request<CommandResult>(`/api/vehicles/${encodeURIComponent(request.vehicleId)}/commands`, {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  getReports(): Promise<ReportSummary[]> {
    return this.request<ReportSummary[]>('/api/reports');
  }

  private toQuery(params?: EventQueryParams) {
    if (!params) return '';
    const query = new URLSearchParams();
    if (params.vehicleId) query.set('vehicleId', params.vehicleId);
    if (params.from) query.set('from', params.from);
    if (params.to) query.set('to', params.to);
    const value = query.toString();
    return value ? `?${value}` : '';
  }

  private async request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      ...init,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...init?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Backend request failed: ${response.status} ${response.statusText}`);
    }

    if (response.status === 204) return undefined as T;
    return response.json() as Promise<T>;
  }
}
