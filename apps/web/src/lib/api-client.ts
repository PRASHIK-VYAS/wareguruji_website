import { createApiClient } from '@wareguruji/api-client';
import { env } from '@/config/env';

export function getApiClient(locale?: string) {
  return createApiClient({
    baseUrl: env.apiUrl,
    getLocale: () => locale || 'mr',
    credentials: 'include',
  });
}

export async function apiGet<T>(path: string, locale = 'mr'): Promise<T> {
  if (env.apiMode === 'mock') {
    const { mockGet } = await import('@/mocks/fixtures');
    return mockGet<T>(path);
  }
  const client = getApiClient(locale);
  const res = await client.get<T>(path);
  return res.data;
}
