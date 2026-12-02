import type { ApiEnvelope, Locale } from '@wareguruji/shared';

export type ApiClientOptions = {
  baseUrl: string;
  getLocale?: () => Locale | string;
  credentials?: RequestCredentials;
  fetchImpl?: typeof fetch;
};

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public status: number,
    public details?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

function withLangQuery(path: string, locale?: string): string {
  if (!locale) return path;
  if (path.includes('lang=')) return path;
  const sep = path.includes('?') ? '&' : '?';
  return `${path}${sep}lang=${encodeURIComponent(locale)}`;
}

export function createApiClient(options: ApiClientOptions) {
  const fetchImpl = options.fetchImpl ?? fetch;

  async function request<T>(
    path: string,
    init: RequestInit = {},
  ): Promise<ApiEnvelope<T>> {
    const headers = new Headers(init.headers);
    if (!headers.has('Content-Type') && init.body) {
      headers.set('Content-Type', 'application/json');
    }
    const locale = options.getLocale?.();
    if (locale) {
      headers.set('Accept-Language', locale);
    }

    const method = (init.method || 'GET').toUpperCase();
    const urlPath = method === 'GET' ? withLangQuery(path, locale) : path;

    const res = await fetchImpl(`${options.baseUrl}${urlPath}`, {
      ...init,
      headers,
      credentials: options.credentials ?? 'include',
    });

    const json = (await res.json()) as ApiEnvelope<T>;
    if (!res.ok || json.error) {
      throw new ApiError(
        json.error?.code ?? 'HTTP_ERROR',
        json.error?.message ?? res.statusText,
        res.status,
        json.error?.details,
      );
    }
    return json;
  }

  return {
    get: <T>(path: string) => request<T>(path),
    post: <T>(path: string, body?: unknown) =>
      request<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
    patch: <T>(path: string, body?: unknown) =>
      request<T>(path, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
    put: <T>(path: string, body?: unknown) =>
      request<T>(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
    delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
  };
}

export type ApiClient = ReturnType<typeof createApiClient>;
