import type { LoginCredentials, LoginResult, ProviderConfig } from '../../domain/models';
import { mockAlarms, mockEvents, mockPositions, mockReports, mockTenant, mockTrack, mockUser, mockVehicles } from '../../mocks/mockData';
import type { CommandRequest, CommandResult, EventQueryParams, TelematicsService, VehicleTrackParams } from './TelematicsService';

const delay = <T>(value: T, ms = 250) => new Promise<T>((resolve) => window.setTimeout(() => resolve(value), ms));

export class MockTelematicsService implements TelematicsService {
  getProviderConfig(): ProviderConfig {
    return { provider: 'mock', hasWialonToken: false };
  }

  async login(_credentials: LoginCredentials): Promise<LoginResult> {
    return delay({ user: mockUser, tenant: mockTenant, provider: 'mock' }, 350);
  }

  async logout(): Promise<void> {
    return delay(undefined, 150);
  }

  async getVehicles() {
    return delay(mockVehicles);
  }

  async getVehicleById(vehicleId: string) {
    return delay(mockVehicles.find((vehicle) => vehicle.id === vehicleId));
  }

  async getCurrentPositions() {
    return delay(mockPositions);
  }

  async getVehicleTrack(params: VehicleTrackParams) {
    return delay(mockTrack.map((point) => ({ ...point, vehicleId: params.vehicleId })));
  }

  async getEvents(params?: EventQueryParams) {
    return delay(params?.vehicleId ? mockEvents.filter((event) => event.vehicleId === params.vehicleId) : mockEvents);
  }

  async getAlarms(params?: EventQueryParams) {
    return delay(params?.vehicleId ? mockAlarms.filter((alarm) => alarm.vehicleId === params.vehicleId) : mockAlarms);
  }

  async sendCommand(request: CommandRequest): Promise<CommandResult> {
    return delay({
      accepted: true,
      commandId: `mock-command-${Date.now()}`,
      message: `${request.command} queued for ${request.vehicleId} in mock provider.`,
    });
  }

  async getReports() {
    return delay(mockReports);
  }
}
