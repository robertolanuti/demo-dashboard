import { describe, expect, it } from 'vitest';
import { MockTelematicsService } from '../MockTelematicsService';

describe('MockTelematicsService', () => {
  it('logs in and returns realistic fleet data', async () => {
    const service = new MockTelematicsService();
    const session = await service.login({ username: 'demo@example.com' });
    const vehicles = await service.getVehicles();
    const positions = await service.getCurrentPositions();

    expect(session.provider).toBe('mock');
    expect(vehicles.length).toBeGreaterThan(0);
    expect(positions).toHaveLength(vehicles.length);
  });
});
