import { env } from '../../utils/env';
import { BackendTelematicsService } from './BackendTelematicsService';
import { MockTelematicsService } from './MockTelematicsService';
import type { TelematicsService } from './TelematicsService';
import { WialonTelematicsService } from './WialonTelematicsService';

export function createTelematicsService(provider = env.provider): TelematicsService {
  switch (provider) {
    case 'backend':
      return new BackendTelematicsService();
    case 'wialon':
      return new WialonTelematicsService();
    case 'mock':
    default:
      return new MockTelematicsService();
  }
}

export const telematicsService = createTelematicsService();
export type { TelematicsService } from './TelematicsService';
