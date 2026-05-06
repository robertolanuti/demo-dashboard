import type { ProviderName } from '../domain/models';

const validProviders: ProviderName[] = ['mock', 'wialon', 'backend'];

export function getTelematicsProvider(): ProviderName {
  const provider = import.meta.env.VITE_TELEMATICS_PROVIDER ?? 'mock';
  return validProviders.includes(provider as ProviderName) ? (provider as ProviderName) : 'mock';
}

export const env = {
  provider: getTelematicsProvider(),
  backendBaseUrl: import.meta.env.VITE_BACKEND_BASE_URL as string | undefined,
  wialonBaseUrl: (import.meta.env.VITE_WIALON_BASE_URL as string | undefined) ?? 'https://hst-api.wialon.com',
  wialonToken: import.meta.env.VITE_WIALON_TOKEN as string | undefined,
};
