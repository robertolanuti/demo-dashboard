import type {
  Alarm,
  Event,
  LoginCredentials,
  LoginResult,
  Position,
  ProviderConfig,
  ReportSummary,
  TrackPoint,
  Vehicle,
} from '../../domain/models';

export interface VehicleTrackParams {
  vehicleId: string;
  from: string;
  to: string;
}

export interface EventQueryParams {
  vehicleId?: string;
  from?: string;
  to?: string;
}

export interface CommandRequest {
  vehicleId: string;
  command: 'lock' | 'unlock' | 'start_engine' | 'stop_engine' | 'custom';
  payload?: Record<string, unknown>;
}

export interface CommandResult {
  accepted: boolean;
  commandId: string;
  message: string;
}

export interface TelematicsService {
  getProviderConfig(): ProviderConfig;
  login(credentials: LoginCredentials): Promise<LoginResult>;
  logout(): Promise<void>;
  getVehicles(): Promise<Vehicle[]>;
  getVehicleById(vehicleId: string): Promise<Vehicle | undefined>;
  getCurrentPositions(): Promise<Position[]>;
  getVehicleTrack(params: VehicleTrackParams): Promise<TrackPoint[]>;
  getEvents(params?: EventQueryParams): Promise<Event[]>;
  getAlarms(params?: EventQueryParams): Promise<Alarm[]>;
  sendCommand(request: CommandRequest): Promise<CommandResult>;
  getReports(): Promise<ReportSummary[]>;
}
