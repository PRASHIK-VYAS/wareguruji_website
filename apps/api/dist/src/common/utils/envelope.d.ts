export declare function ok<T>(data: T, meta?: Record<string, unknown>): {
    data: T;
    meta: Record<string, unknown> | undefined;
    error: null;
};
export declare function fail(code: string, message: string, details?: unknown): {
    data: null;
    error: {
        code: string;
        message: string;
        details: unknown;
    };
};
