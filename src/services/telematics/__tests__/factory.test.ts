import { describe, expect, it } from 'vitest';
import { BackendTelematicsService } from '../BackendTelematicsService';
import { MockTelematicsService } from '../MockTelematicsService';
import { WialonTelematicsService } from '../WialonTelematicsService';
import { createTelematicsService } from '..';

describe('createTelematicsService', () => {
  it('selects the requested provider adapter', () => {
    expect(createTelematicsService('mock')).toBeInstanceOf(MockTelematicsService);
    expect(createTelematicsService('backend')).toBeInstanceOf(BackendTelematicsService);
    expect(createTelematicsService('wialon')).toBeInstanceOf(WialonTelematicsService);
  });
});
