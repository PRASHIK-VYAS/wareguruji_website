"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiError = void 0;
exports.createApiClient = createApiClient;
class ApiError extends Error {
    code;
    status;
    details;
    constructor(code, message, status, details) {
        super(message);
        this.code = code;
        this.status = status;
        this.details = details;
        this.name = 'ApiError';
    }
}
exports.ApiError = ApiError;
function withLangQuery(path, locale) {
    if (!locale)
        return path;
    if (path.includes('lang='))
        return path;
    const sep = path.includes('?') ? '&' : '?';
    return `${path}${sep}lang=${encodeURIComponent(locale)}`;
}
function createApiClient(options) {
    const fetchImpl = options.fetchImpl ?? fetch;
    async function request(path, init = {}) {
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
        const json = (await res.json());
        if (!res.ok || json.error) {
            throw new ApiError(json.error?.code ?? 'HTTP_ERROR', json.error?.message ?? res.statusText, res.status, json.error?.details);
        }
        return json;
    }
    return {
        get: (path) => request(path),
        post: (path, body) => request(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
        patch: (path, body) => request(path, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
        put: (path, body) => request(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
        delete: (path) => request(path, { method: 'DELETE' }),
    };
}
//# sourceMappingURL=index.js.map