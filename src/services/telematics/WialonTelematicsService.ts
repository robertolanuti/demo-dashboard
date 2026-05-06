import type { Alarm, Event, LoginCredentials, LoginResult, Position, ProviderConfig, ReportSummary, TrackPoint, Vehicle } from '../../domain/models';
import { env } from '../../utils/env';
import type { CommandRequest, CommandResult, EventQueryParams, TelematicsService, VehicleTrackParams } from './TelematicsService';

interface WialonRemoteApiResponse<T> {
  error?: number;
  reason?: string;
  eid?: string;
  data?: T;
}

export class WialonTelematicsService implements TelematicsService {
  private readonly baseUrl = env.wialonBaseUrl.replace(/\/$/, '');
  private sessionId: string | undefined;

  getProviderConfig(): ProviderConfig {
    return {
      provider: 'wialon',
      wialonBaseUrl: this.baseUrl,
      hasWialonToken: Boolean(env.wialonToken),
    };
  }

  async login(credentials: LoginCredentials): Promise<LoginResult> {
    const token = credentials.token ?? env.wialonToken;
    if (!token) {
      throw new Error('Wialon token is required. Set VITE_WIALON_TOKEN or provide one at login.');
    }

    const result = await this.remoteApi<{ eid: string; user: { nm?: string; id?: number } }>('token/login', { token });
    this.sessionId = result.eid;

    return {
      provider: 'wialon',
      tenant: { id: 'wialon-account', name: 'Wialon Account', timezone: Intl.DateTimeFormat().resolvedOptions().timeZone },
      user: {
        id: String(result.user?.id ?? 'wialon-user'),
        tenantId: 'wialon-account',
        name: result.user?.nm ?? credentials.username,
        email: credentials.username,
        role: 'dispatcher',
      },
    };
  }

  async logout(): Promise<void> {
    if (!this.sessionId) return;
    await this.remoteApi('core/logout', {});
    this.sessionId = undefined;
  }

  async getVehicles(): Promise<Vehicle[]> {
    // TODO: Expand Wialon item flags and unit fields once production account schema is confirmed.
    const items = await this.remoteApi<{ items?: Array<{ id: number; nm: string; uid?: string; pos?: WialonPosition }> }>('core/search_items', {
      spec: { itemsType: 'avl_unit', propName: 'sys_name', propValueMask: '*', sortType: 'sys_name' },
      force: 1,
      flags: 0x00000001 | 0x00000400,
      from: 0,
      to: 0,
    });

    return (items.items ?? []).map((item) => ({
      id: String(item.id),
      externalId: String(item.id),
      name: item.nm,
      plateNumber: item.uid ?? 'Unknown',
      status: item.pos ? (item.pos.s > 0 ? 'moving' : 'idle') : 'offline',
      odometerKm: 0,
      lastSeenAt: item.pos ? new Date(item.pos.t * 1000).toISOString() : new Date(0).toISOString(),
    }));
  }

  async getVehicleById(vehicleId: string): Promise<Vehicle | undefined> {
    const vehicles = await this.getVehicles();
    return vehicles.find((vehicle) => vehicle.id === vehicleId);
  }

  async getCurrentPositions(): Promise<Position[]> {
    const vehicles = await this.getVehicles();
    // TODO: Read Wialon unit position sensor data and address resolver for richer position fields.
    return vehicles
      .filter((vehicle) => vehicle.status !== 'offline')
      .map((vehicle) => ({
        vehicleId: vehicle.id,
        latitude: 0,
        longitude: 0,
        speedKph: 0,
        heading: 0,
        ignitionOn: false,
        recordedAt: vehicle.lastSeenAt,
      }));
  }

  async getVehicleTrack(_params: VehicleTrackParams): Promise<TrackPoint[]> {
    // TODO: Implement messages/load_interval + messages/get_messages mapping for track history.
    return [];
  }

  async getEvents(_params?: EventQueryParams): Promise<Event[]> {
    // TODO: Map Wialon notifications/messages to domain Event records.
    return [];
  }

  async getAlarms(_params?: EventQueryParams): Promise<Alarm[]> {
    // TODO: Map Wialon notifications/violations to domain Alarm records.
    return [];
  }

  async sendCommand(request: CommandRequest): Promise<CommandResult> {
    // TODO: Implement unit command execution via Wialon unit/exec_cmd after command catalogue is known.
    return { accepted: false, commandId: `wialon-todo-${request.vehicleId}`, message: 'Wialon command adapter TODO: command catalogue not configured.' };
  }

  async getReports(): Promise<ReportSummary[]> {
    // TODO: Implement report/exec_report when Wialon report templates are configured.
    return [];
  }

  private async remoteApi<T>(svc: string, params: Record<string, unknown>): Promise<T> {
    const query = new URLSearchParams({ svc, params: JSON.stringify(params) });
    if (this.sessionId) query.set('sid', this.sessionId);

    const response = await fetch(`${this.baseUrl}/wialon/ajax.html?${query}`);
    if (!response.ok) throw new Error(`Wialon request failed: ${response.status} ${response.statusText}`);

    const payload = (await response.json()) as WialonRemoteApiResponse<T> | T;
    if (this.isWialonError(payload)) {
      throw new Error(`Wialon error ${payload.error}: ${payload.reason ?? 'Unknown error'}`);
    }
    return payload as T;
  }

  private isWialonError<T>(payload: WialonRemoteApiResponse<T> | T): payload is WialonRemoteApiResponse<T> {
    return typeof payload === 'object' && payload !== null && 'error' in payload && Boolean(payload.error);
  }
}

interface WialonPosition {
  x: number;
  y: number;
  s: number;
  c: number;
  t: number;
}
