import type { ApiEnvelope, Locale } from '@wareguruji/shared';
export type ApiClientOptions = {
    baseUrl: string;
    getLocale?: () => Locale | string;
    credentials?: RequestCredentials;
    fetchImpl?: typeof fetch;
};
export declare class ApiError extends Error {
    code: string;
    status: number;
    details?: unknown | undefined;
    constructor(code: string, message: string, status: number, details?: unknown | undefined);
}
export declare function createApiClient(options: ApiClientOptions): {
    get: <T>(path: string) => Promise<ApiEnvelope<T>>;
    post: <T>(path: string, body?: unknown) => Promise<ApiEnvelope<T>>;
    patch: <T>(path: string, body?: unknown) => Promise<ApiEnvelope<T>>;
    put: <T>(path: string, body?: unknown) => Promise<ApiEnvelope<T>>;
    delete: <T>(path: string) => Promise<ApiEnvelope<T>>;
};
export type ApiClient = ReturnType<typeof createApiClient>;
//# sourceMappingURL=index.d.ts.map