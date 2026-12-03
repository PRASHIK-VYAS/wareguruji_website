import { z } from 'zod';
export declare const PaginationQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
}, {
    page?: number | undefined;
    limit?: number | undefined;
}>;
export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;
export type ApiEnvelope<T> = {
    data: T;
    meta?: Record<string, unknown>;
    error?: {
        code: string;
        message: string;
        details?: unknown;
    } | null;
};
export declare function ok<T>(data: T, meta?: Record<string, unknown>): ApiEnvelope<T>;
export declare function fail(code: string, message: string, details?: unknown): ApiEnvelope<null>;
//# sourceMappingURL=api.d.ts.map