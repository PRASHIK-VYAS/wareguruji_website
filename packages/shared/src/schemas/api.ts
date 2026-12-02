import { z } from 'zod';

export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;

export type ApiEnvelope<T> = {
  data: T;
  meta?: Record<string, unknown>;
  error?: { code: string; message: string; details?: unknown } | null;
};

export function ok<T>(data: T, meta?: Record<string, unknown>): ApiEnvelope<T> {
  return { data, meta, error: null };
}

export function fail(
  code: string,
  message: string,
  details?: unknown,
): ApiEnvelope<null> {
  return { data: null, error: { code, message, details } };
}
